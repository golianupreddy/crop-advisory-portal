import asyncio
import logging
import os
import time
from collections import defaultdict
from contextlib import asynccontextmanager
from functools import lru_cache
from typing import Annotated

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, File, Form, HTTPException, Query, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from google import genai
from google.genai import errors as genai_errors
from google.genai import types

from db.database import close_database, open_database
from prompts import build_prompt
from routers.mandi import router as mandi_router
from routers.persistence import router as persistence_router
from schemas import (
    AdvisoryRequest,
    AdvisoryResponse,
    ReverseGeocodeResponse,
    WeatherResponse,
)

load_dotenv()
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("crop-advisory")


@asynccontextmanager
async def lifespan(app: FastAPI):
    await open_database()
    try:
        yield
    finally:
        await close_database()


app = FastAPI(title="Telangana Crop Advisory", version="2.0.0", lifespan=lifespan)

origins_raw = os.getenv("ALLOWED_ORIGINS", "*").strip()
origins = ["*"] if origins_raw == "*" else [
    value.strip().rstrip("/")
    for value in origins_raw.split(",")
    if value.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

app.include_router(persistence_router)
app.include_router(mandi_router)

MAX_IMAGE_BYTES = max(64_000, int(os.getenv("MAX_IMAGE_BYTES", "4000000")))
NOMINATIM_BASE_URL = os.getenv(
    "NOMINATIM_BASE_URL", "https://nominatim.openstreetmap.org"
).rstrip("/")
NOMINATIM_USER_AGENT = os.getenv(
    "NOMINATIM_USER_AGENT",
    "TelanganaCropAdvisory/1.0 (contact: golianupreddy@example.com)",
)
ALLOWED_MIME = {
    "image/jpeg": "jpeg",
    "image/png": "png",
    "image/webp": "webp",
}
OSM_ATTRIBUTION = "© OpenStreetMap contributors"

_geo_cache: dict[tuple[float, float], tuple[float, dict]] = {}
_weather_cache: dict[tuple[float, float], tuple[float, dict]] = {}
_geo_lock = asyncio.Lock()
_geo_last_request = 0.0
_rate_buckets: dict[str, list[float]] = defaultdict(list)
_rate_lock = asyncio.Lock()

ON_RENDER = bool(os.getenv("RENDER"))
GLOBAL_AI_LIMIT = int(os.getenv("GLOBAL_AI_LIMIT_PER_MINUTE", "30"))
MODEL_TIMEOUT = float(os.getenv("GEMINI_TIMEOUT_SECONDS", "30"))
TOTAL_TIMEOUT = float(os.getenv("GEMINI_TOTAL_TIMEOUT_SECONDS", "60"))
MAX_OUTPUT_TOKENS = int(os.getenv("GEMINI_MAX_OUTPUT_TOKENS", "4096"))

ERROR_MESSAGES = {
    429: (
        "rate_limited",
        "Too many requests right now. Please wait a minute and try again.",
        "ప్రస్తుతం ఎక్కువ అభ్యర్థనలు వస్తున్నాయి. దయచేసి ఒక నిమిషం ఆగి మళ్లీ ప్రయత్నించండి.",
    ),
    502: (
        "ai_unavailable",
        "We could not prepare advice. Please try again later or contact your AEO/KVK.",
        "సలహా సిద్ధం చేయలేకపోయాము. కాసేపటి తర్వాత మళ్లీ ప్రయత్నించండి లేదా మీ AEO/KVKని సంప్రదించండి.",
    ),
    504: (
        "ai_timeout",
        "The advice took too long. Please check your network and try again.",
        "సలహా రావడానికి ఎక్కువ సమయం పట్టింది. మీ నెట్‌వర్క్ చూసుకుని మళ్లీ ప్రయత్నించండి.",
    ),
}


class FarmerError(Exception):
    def __init__(self, status: int, language: str | None = None, retry_after: int | None = None):
        self.status = status
        self.language = language
        self.retry_after = retry_after


@app.exception_handler(FarmerError)
async def farmer_error_handler(request: Request, exc: FarmerError):
    code, en, te = ERROR_MESSAGES[exc.status]
    detail = {"en": en, "te": te}.get(exc.language, f"{en} / {te}")
    headers = {"Retry-After": str(exc.retry_after)} if exc.retry_after else None
    return JSONResponse(
        status_code=exc.status,
        content={"detail": detail, "code": code, "message_en": en, "message_te": te},
        headers=headers,
    )


@lru_cache
def get_client():
    key = os.getenv("GEMINI_API_KEY", "").strip()
    if not key:
        raise RuntimeError("GEMINI_API_KEY is not configured")
    return genai.Client(
        api_key=key,
        http_options=types.HttpOptions(timeout=int(MODEL_TIMEOUT * 1000)),
    )


def configured_models() -> list[str]:
    raw = os.getenv("GEMINI_MODELS", "gemini-3.5-flash-lite")
    return [m.strip() for m in raw.split(",") if m.strip()]


def get_client_ip(request: Request) -> str:
    if ON_RENDER:
        ip = request.headers.get("cf-connecting-ip", "").strip()
        if not ip:
            ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip()
        if ip:
            return ip[:64]
    return request.client.host if request.client else "unknown"


async def hit_bucket(key: str, limit: int, window: int, language: str | None):
    now = time.monotonic()
    async with _rate_lock:
        if len(_rate_buckets) > 5000:
            for old in [k for k, v in _rate_buckets.items() if not v or now - v[-1] > 60]:
                del _rate_buckets[old]
        recent = [t for t in _rate_buckets[key] if now - t < window]
        if len(recent) >= limit:
            _rate_buckets[key] = recent
            wait = int(window - (now - recent[0])) + 1 if recent else window
            raise FarmerError(429, language, wait)
        recent.append(now)
        _rate_buckets[key] = recent


async def enforce_rate_limit(
    request: Request, bucket: str, limit: int, window: int, language: str | None = None
):
    await hit_bucket(f"{bucket}:{get_client_ip(request)}", limit, window, language)


@app.get("/health")
def health():
    return {
        "status": "ok",
        "models": configured_models(),
        "ai_configured": bool(os.getenv("GEMINI_API_KEY", "").strip()),
    }


def valid_coordinates(latitude: float, longitude: float) -> None:
    if not (-90 <= latitude <= 90 and -180 <= longitude <= 180):
        raise HTTPException(status_code=422, detail="Invalid coordinates.")


def normalize_location(address: dict, display_name: str | None) -> dict:
    village = (
        address.get("village")
        or address.get("hamlet")
        or address.get("town")
        or address.get("city")
        or address.get("suburb")
    )
    mandal = (
        address.get("county")
        or address.get("municipality")
        or address.get("subdistrict")
    )
    district = address.get("state_district") or address.get("district")
    state = address.get("state", "")
    if state and "telangana" not in state.lower():
        district = None
        mandal = None
        village = None

    return ReverseGeocodeResponse(
        district=district,
        mandal=mandal,
        village=village,
        display_name=display_name,
        attribution=OSM_ATTRIBUTION,
    ).model_dump()


@app.get("/api/location/reverse", response_model=ReverseGeocodeResponse)
async def reverse_geocode(
    request: Request,
    latitude: Annotated[float, Query(ge=-90, le=90)],
    longitude: Annotated[float, Query(ge=-180, le=180)],
):
    await enforce_rate_limit(request, "reverse", 8, 60)
    valid_coordinates(latitude, longitude)

    key = (round(latitude, 3), round(longitude, 3))
    now = time.monotonic()
    cached = _geo_cache.get(key)
    if cached and cached[0] > now:
        return cached[1]

    global _geo_last_request
    async with _geo_lock:
        cached = _geo_cache.get(key)
        if cached and cached[0] > time.monotonic():
            return cached[1]

        wait = 1.05 - (time.monotonic() - _geo_last_request)
        if wait > 0:
            await asyncio.sleep(wait)

        params = {
            "format": "jsonv2",
            "lat": latitude,
            "lon": longitude,
            "zoom": 10,
            "addressdetails": 1,
        }
        try:
            async with httpx.AsyncClient(timeout=httpx.Timeout(5.0)) as client:
                response = await client.get(
                    f"{NOMINATIM_BASE_URL}/reverse",
                    params=params,
                    headers={
                        "User-Agent": NOMINATIM_USER_AGENT,
                        "Accept": "application/json",
                    },
                )
            _geo_last_request = time.monotonic()
            response.raise_for_status()
            body = response.json()
            result = normalize_location(
                body.get("address") or {},
                body.get("display_name"),
            )
            _geo_cache[key] = (time.monotonic() + 86400, result)
            return result
        except Exception as exc:
            logger.warning("Nominatim failed (%r), trying BigDataCloud fallback", exc)
            try:
                async with httpx.AsyncClient(timeout=httpx.Timeout(10.0), follow_redirects=True) as client:
                    fb = await client.get(
                        "https://api.bigdatacloud.net/data/reverse-geocode-client",
                        params={"latitude": latitude, "longitude": longitude, "localityLanguage": "en"},
                    )
                fb.raise_for_status()
                fb_data = fb.json()
                subdiv = (fb_data.get("principalSubdivision") or "").lower()
                if subdiv and "telangana" not in subdiv:
                    return ReverseGeocodeResponse(attribution="BigDataCloud / OpenStreetMap")
                admin = fb_data.get("localityInfo", {}).get("administrative", [])
                district = fb_data.get("city") or next(
                    (a.get("name") for a in admin if "district" in (a.get("description") or "").lower()),
                    None,
                )
                village = fb_data.get("locality") or None
                display = ", ".join(x for x in [village, district, fb_data.get("principalSubdivision")] if x) or None
                result = ReverseGeocodeResponse(
                    district=district,
                    mandal=None,
                    village=village,
                    display_name=display,
                    attribution="BigDataCloud / OpenStreetMap",
                ).model_dump()
                if district or village:
                    _geo_cache[key] = (time.monotonic() + 86400, result)
                return result
            except Exception as fb_exc:
                logger.warning("BigDataCloud fallback failed: %r", fb_exc)
                return ReverseGeocodeResponse(attribution=OSM_ATTRIBUTION)


@app.get("/api/weather", response_model=WeatherResponse)
async def get_weather(
    request: Request,
    latitude: Annotated[float, Query(ge=-90, le=90)],
    longitude: Annotated[float, Query(ge=-180, le=180)],
):
    await enforce_rate_limit(request, "weather", 20, 60)
    valid_coordinates(latitude, longitude)

    cache_key = (round(latitude, 2), round(longitude, 2))
    now = time.monotonic()
    cached = _weather_cache.get(cache_key)
    if cached and cached[0] > now:
        return cached[1]

    params = {
        "latitude": latitude,
        "longitude": longitude,
        "current": "temperature_2m,relative_humidity_2m,wind_speed_10m",
        "hourly": "precipitation_probability",
        "forecast_days": 2,
        "timezone": "auto",
    }
    headers = {
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; TelanganaCropAdvisory/1.0)",
    }
    try:
        async with httpx.AsyncClient(
            timeout=httpx.Timeout(10.0, connect=6.0),
            follow_redirects=True,
        ) as client:
            response = await client.get(
                "https://api.open-meteo.com/v1/forecast",
                params=params,
                headers=headers,
            )
        response.raise_for_status()
        body = response.json()
        current = body.get("current") or {}
        hourly = body.get("hourly") or {}

        times = hourly.get("time") or []
        probs = hourly.get("precipitation_probability") or []
        observed_at = str(current.get("time") or "")
        current_hour_prefix = observed_at[:13]

        probability = None
        if probs:
            start_idx = next(
                (i for i, t in enumerate(times) if str(t).startswith(current_hour_prefix)),
                0,
            )
            window = [p for p in probs[start_idx : start_idx + 3] if isinstance(p, (int, float))]
            probability = int(max(window)) if window else None

        result = WeatherResponse(
            temperature_c=current.get("temperature_2m"),
            relative_humidity=current.get("relative_humidity_2m"),
            precipitation_probability=probability,
            wind_kmh=current.get("wind_speed_10m"),
            observed_at=current.get("time"),
            source="Open-Meteo model forecast",
        ).model_dump()
        _weather_cache[cache_key] = (time.monotonic() + 1800, result)
        return result
    except Exception as exc:
        logger.warning("Open-Meteo failed (%r), trying wttr.in fallback", exc)
        try:
            async with httpx.AsyncClient(
                timeout=httpx.Timeout(12.0, connect=6.0),
                follow_redirects=True,
            ) as client:
                fb = await client.get(
                    f"https://wttr.in/{latitude},{longitude}",
                    params={"format": "j1"},
                    headers=headers,
                )
            fb.raise_for_status()
            fb_body = fb.json()
            cur = (fb_body.get("current_condition") or [{}])[0]
            hourly_fb = ((fb_body.get("weather") or [{}])[0]).get("hourly") or []
            rain_chances = [
                int(h["chanceofrain"])
                for h in hourly_fb
                if str(h.get("chanceofrain", "")).isdigit()
            ]
            result = WeatherResponse(
                temperature_c=float(cur["temp_C"]) if cur.get("temp_C") is not None else None,
                relative_humidity=int(cur["humidity"]) if cur.get("humidity") is not None else None,
                precipitation_probability=max(rain_chances) if rain_chances else None,
                wind_kmh=float(cur["windspeedKmph"]) if cur.get("windspeedKmph") is not None else None,
                observed_at=cur.get("localObsDateTime"),
                source="wttr.in fallback forecast",
            ).model_dump()
            _weather_cache[cache_key] = (time.monotonic() + 1800, result)
            return result
        except Exception as fb_exc:
            logger.exception("Weather fallback failed: %r", fb_exc)
            raise HTTPException(
                status_code=503,
                detail="Weather is temporarily unavailable.",
            )


async def generate_advisory(
    data: AdvisoryRequest,
    image_bytes: bytes | None = None,
    mime_type: str | None = None,
) -> AdvisoryResponse:
    try:
        client = get_client()
    except Exception:
        logger.exception("Gemini client unavailable")
        raise HTTPException(status_code=503, detail="Advisory service is not configured.")

    prompt = build_prompt(data, include_vision=image_bytes is not None)
    contents: list = [prompt]
    if image_bytes is not None and mime_type is not None:
        contents.append(types.Part.from_bytes(data=image_bytes, mime_type=mime_type))

    failed = []
    statuses = []
    deadline = time.monotonic() + TOTAL_TIMEOUT
    for model in configured_models():
        remaining = deadline - time.monotonic()
        if remaining <= 1:
            statuses.append(504)
            break
        try:
            response = await asyncio.wait_for(
                asyncio.to_thread(
                    client.models.generate_content,
                    model=model,
                    contents=contents,
                    config=types.GenerateContentConfig(
                        response_mime_type="application/json",
                        response_schema=AdvisoryResponse,
                        max_output_tokens=MAX_OUTPUT_TOKENS,
                    ),
                ),
                timeout=min(MODEL_TIMEOUT, remaining),
            )
            if isinstance(getattr(response, "parsed", None), AdvisoryResponse):
                result = response.parsed
            elif response.text:
                result = AdvisoryResponse.model_validate_json(response.text)
            else:
                raise ValueError("Empty model response")
            if not result.summary.strip():
                raise ValueError("Blank summary")
            return result
        except (asyncio.TimeoutError, httpx.TimeoutException):
            logger.warning("Gemini model %s timed out", model)
            statuses.append(504)
        except genai_errors.APIError as exc:
            logger.warning("Gemini model %s API error: %s", model, exc)
            statuses.append(exc.code if exc.code in (429, 504) else 502)
        except Exception as exc:
            logger.warning("Gemini model %s failed: %s", model, exc)
            statuses.append(502)
        failed.append(model)

    logger.error("All configured Gemini models failed: %s", failed)
    last = statuses[-1] if statuses else 502
    raise FarmerError(last, data.language, 60 if last == 429 else None)


@app.post("/api/advisory", response_model=AdvisoryResponse)
async def text_advisory(request: Request, data: AdvisoryRequest):
    await enforce_rate_limit(request, "advisory", 10, 60, data.language)
    await hit_bucket("global:ai", GLOBAL_AI_LIMIT, 60, data.language)
    return await generate_advisory(data)


def image_signature_matches(data: bytes, mime_type: str) -> bool:
    if mime_type == "image/jpeg":
        return data.startswith(b"\xff\xd8\xff")
    if mime_type == "image/png":
        return data.startswith(b"\x89PNG\r\n\x1a\n")
    if mime_type == "image/webp":
        return len(data) >= 12 and data[:4] == b"RIFF" and data[8:12] == b"WEBP"
    return False


async def read_limited(upload: UploadFile, limit: int) -> bytes:
    chunks = []
    total = 0
    while True:
        chunk = await upload.read(64 * 1024)
        if not chunk:
            break
        total += len(chunk)
        if total > limit:
            raise HTTPException(status_code=413, detail="Image exceeds the upload limit.")
        chunks.append(chunk)
    return b"".join(chunks)


@app.post("/api/advisory/vision", response_model=AdvisoryResponse)
async def vision_advisory(
    request: Request,
    payload: Annotated[str, Form()],
    image: Annotated[UploadFile, File()],
):
    await enforce_rate_limit(request, "vision", 4, 60)
    try:
        data = AdvisoryRequest.model_validate_json(payload)
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid advisory payload.")

    mime_type = (image.content_type or "").lower().split(";")[0].strip()
    if mime_type not in ALLOWED_MIME:
        raise HTTPException(status_code=415, detail="Use a JPEG, PNG, or WebP image.")

    image_bytes = await read_limited(image, MAX_IMAGE_BYTES)
    if not image_bytes or not image_signature_matches(image_bytes, mime_type):
        raise HTTPException(status_code=415, detail="Image content does not match an accepted image format.")

    await hit_bucket("global:ai", GLOBAL_AI_LIMIT, 60, data.language)
    result = await generate_advisory(data, image_bytes, mime_type)
    if result.visual_observations is None:
        result.visual_observations = []
    if not result.image_limitations:
        result.image_limitations = (
            "A photo cannot confirm a crop diagnosis. Image quality, lighting, and "
            "field context can limit interpretation."
        )
    if not result.confirmation_warning:
        result.confirmation_warning = (
            "Confirm with a local AEO/ADA/KVK or qualified agronomist before chemical spraying."
        )
    return result