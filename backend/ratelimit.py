"""Small in-memory per-IP rate limiter for the persistence routes."""
import os
import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request

ON_RENDER = bool(os.getenv("RENDER"))
_hits: dict[str, deque] = defaultdict(deque)

TOO_MANY = (
    "Too many requests right now. Please wait a minute and try again. / "
    "ప్రస్తుతం ఎక్కువ అభ్యర్థనలు వస్తున్నాయి. దయచేసి ఒక నిమిషం ఆగి మళ్లీ ప్రయత్నించండి."
)


def client_ip(request: Request) -> str:
    # Forwarding headers are trusted only behind Render's proxy.
    if ON_RENDER:
        ip = request.headers.get("cf-connecting-ip", "").strip()
        if not ip:
            ip = request.headers.get("x-forwarded-for", "").split(",")[0].strip()
        if ip:
            return ip[:64]
    return request.client.host if request.client else "unknown"


def limit(request: Request, bucket: str, max_hits: int, window: int = 60) -> None:
    now = time.monotonic()
    key = f"{bucket}:{client_ip(request)}"
    hits = _hits[key]
    while hits and now - hits[0] >= window:
        hits.popleft()
    if len(hits) >= max_hits:
        raise HTTPException(status_code=429, detail=TOO_MANY, headers={"Retry-After": str(window)})
    hits.append(now)
    if len(_hits) > 5000:
        for old in [k for k, v in _hits.items() if not v or now - v[-1] > window]:
            del _hits[old]