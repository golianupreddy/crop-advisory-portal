import asyncio
import json
import logging
import os
import random
import re
import time
import uuid
from collections import defaultdict, deque
from datetime import datetime, timezone

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from google import genai
from google.genai import errors, types
from pydantic import ValidationError

load_dotenv()

from prompts import SYSTEM_INSTRUCTION, build_prompt
from schemas import AdvisoryRequest, AdvisoryResponse, GeminiAdvisory

logging.basicConfig(level=logging.INFO)
log = logging.getLogger("crop-advisory")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
MODELS = [
    m.strip()
    for m in os.getenv(
        "GEMINI_MODELS", "gemini-2.5-flash,gemini-3.5-flash,gemini-2.5-flash-lite"
    ).split(",")
    if m.strip()
]
ALLOWED_ORIGINS = [
    o.strip().rstrip("/") for o in os.getenv("ALLOWED_ORIGINS", "*").split(",") if o.strip()
]
RATE_LIMIT = int(os.getenv("RATE_LIMIT_PER_10_MIN", "15"))

RETRYABLE_CODES = {429, 500, 502, 503, 504}
RETRIES_PER_MODEL = 2
ATTEMPT_TIMEOUT_SECONDS = 40
BASE_BACKOFF_SECONDS = 1.5

app = FastAPI(title="AI Crop Advisory Portal API", version="1.0.0")

allow_all = "*" in ALLOWED_ORIGINS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"] if allow_all else ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

_client: genai.Client | None = None


def get_client() -> genai.Client:
    global _client
    if not GEMINI_API_KEY:
        raise HTTPException(status_code=503, detail="AI service is not configured.")
    if _client is None:
        _client = genai.Client(api_key=GEMINI_API_KEY)
    return _client


_hits: dict[str, deque] = defaultdict(deque)


def check_rate_limit(request: Request) -> None:
    forwarded = request.headers.get("x-forwarded-for")
    ip = forwarded.split(",")[0].strip() if forwarded else (request.client.host if request.client else "unknown")
    now = time.monotonic()
    q = _hits[ip]
    while q and now - q[0] > 600:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        raise HTTPException(status_code=429, detail="Too many requests. Please wait a few minutes.")
    q.append(now)


def parse_model_json(text: str) -> dict:
    cleaned = text.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    return json.loads(cleaned)


async def generate_advisory(req: AdvisoryRequest) -> tuple[GeminiAdvisory, str]:
    client = get_client()
    prompt = build_prompt(req)
    config = types.GenerateContentConfig(
        system_instruction=SYSTEM_INSTRUCTION,
        response_mime_type="application/json",
        response_schema=GeminiAdvisory,
        max_output_tokens=4096,
    )

    last_error: Exception | None = None

    for model in MODELS:
        for attempt in range(RETRIES_PER_MODEL):
            try:
                response = await asyncio.wait_for(
                    client.aio.models.generate_content(model=model, contents=prompt, config=config),
                    timeout=ATTEMPT_TIMEOUT_SECONDS,
                )
                text = response.text
                if not text:
                    raise ValueError("Empty response from model")
                advisory = GeminiAdvisory.model_validate(parse_model_json(text))
                if not advisory.likely_causes or not advisory.seven_day_plan:
                    raise ValueError("Incomplete advisory from model")
                return advisory, model

            except errors.APIError as exc:
                last_error = exc
                code = getattr(exc, "code", None)
                message = str(exc)
                log.warning("Gemini API error model=%s code=%s attempt=%s", model, code, attempt + 1)
                if code in (401, 403) or "API key" in message:
                    raise HTTPException(status_code=500, detail="AI service credentials are invalid.")
                if code in RETRYABLE_CODES and attempt < RETRIES_PER_MODEL - 1:
                    await asyncio.sleep(BASE_BACKOFF_SECONDS * (2**attempt) + random.random())
                    continue
                break

            except asyncio.TimeoutError as exc:
                last_error = exc
                log.warning("Gemini timeout model=%s", model)
                break

            except (ValueError, ValidationError) as exc:
                last_error = exc
                log.warning("Bad model output model=%s attempt=%s: %s", model, attempt + 1, exc)
                if attempt < RETRIES_PER_MODEL - 1:
                    await asyncio.sleep(BASE_BACKOFF_SECONDS)
                    continue
                break

            except Exception as exc:
                last_error = exc
                log.exception("Unexpected error model=%s", model)
                break

    log.error("All models failed. Last error: %r", last_error)
    raise HTTPException(
        status_code=502,
        detail="The AI service is temporarily unavailable. Please try again shortly.",
    )


@app.get("/")
async def root():
    return {"service": "AI Crop Advisory Portal API", "docs": "/docs", "health": "/health"}


@app.get("/health")
async def health():
    return {
        "status": "ok",
        "models": MODELS,
        "ai_configured": bool(GEMINI_API_KEY),
        "time": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/api/advisory", response_model=AdvisoryResponse)
async def create_advisory(payload: AdvisoryRequest, request: Request):
    check_rate_limit(request)
    advisory, model_used = await generate_advisory(payload)
    return AdvisoryResponse(
        **advisory.model_dump(),
        id=uuid.uuid4().hex,
        language=payload.language,
        model_used=model_used,
        generated_at=datetime.now(timezone.utc).isoformat(),
    )