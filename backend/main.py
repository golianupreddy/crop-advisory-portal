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


def valid_coordinates(latitude: