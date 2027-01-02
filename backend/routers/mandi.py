import asyncio
import os
import time
from datetime import datetime, timezone
from typing import Any

import httpx
from fastapi import APIRouter, HTTPException, Query, Request

from ratelimit import limit

router = APIRouter()

RESOURCE_URL = (
    "https://api.data.gov.in/resource/"
    "9ef84268-d588-465a-a308-a864a43d0070"
)
SOURCE = "data.gov.in (Agmarknet)"
CACHE_TTL_SECONDS = 45 * 60

_cache: dict[tuple, tuple[float, dict[str, Any]]] = {}


def _clean(value: Any) -> str:
    return str(value).strip() if value is not None else ""


def _record(row: dict[str, Any]) -> dict[str, Any]:
    # Keep prices exactly as returned by the source. Missing values stay null.
    def price(key: str):
        value = row.get(key)
        if value is None or str(value).strip() == "":
            return None
        try:
            return float(value)
        except (TypeError, ValueError):
            return None

    return {
        "arrival_date": _clean(row.get("arrival_date")),
        "district": _clean(row.get("district")),
        "market": _clean(row.get("market")),
        "commodity": _clean(row.get("commodity")),
        "variety": _clean(row.get("variety")),
        "min_price": price("min_price"),
        "max_price": price("max_price"),
        "modal_price": price("modal_price"),
    }


@router.get("/api/mandi-prices")
async def get_mandi_prices(
    request: Request,
    district: str | None = Query(default=None, max_length=80),
    commodity: str | None = Query(default=None, max_length=80),
    market: str | None = Query(default=None, max_length=80),
    limit_count: int = Query(default=100, alias="limit", ge=1, le=1000),
):
    limit(request, "mandi-prices", 30)

    api_key = (os.getenv("DATA_GOV_API_KEY") or "").strip()
    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="Live mandi prices are unavailable: API key is not configured.",
        )

    cache_key = (
        (district or "").casefold(),
        (commodity or "").casefold(),
        (market or "").casefold(),
        limit_count,
    )
    now = time.monotonic()
    cached = _cache.get(cache_key)
    if cached and now - cached[0] < CACHE_TTL_SECONDS:
        return cached[1]

    params = {
        "api-key": api_key,
        "format": "json",
        "offset": 0,
        "limit": limit_count,
        "filters[state.keyword]": "Telangana",
    }
    if district:
        params["filters[district]"] = district.strip()
    if market:
        params["filters[market]"] = market.strip()
    if commodity:
        params["filters[commodity]"] = commodity.strip()

    headers = {
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0 (compatible; TelanganaCropAdvisory/1.0)",
    }
    timeout = httpx.Timeout(35.0, connect=10.0)

    payload = None
    last_error: Exception | None = None
    for attempt in range(2):
        try:
            async with httpx.AsyncClient(timeout=timeout, follow_redirects=True) as client:
                response = await client.get(RESOURCE_URL, params=params, headers=headers)
                response.raise_for_status()
                payload = response.json()
                break
        except httpx.HTTPStatusError as exc:
            raise HTTPException(
                status_code=502,
                detail=f"data.gov.in HTTP {exc.response.status_code}: {exc.response.text[:250]}",
            )
        except (httpx.ReadTimeout, httpx.ConnectTimeout) as exc:
            last_error = exc
            if attempt == 0:
                await asyncio.sleep(1.5)
                continue
        except (httpx.HTTPError, ValueError) as exc:
            raise HTTPException(
                status_code=502,
                detail=f"data.gov.in error: {type(exc).__name__}: {exc}",
            )

    if payload is None:
        raise HTTPException(
            status_code=504,
            detail=f"data.gov.in timed out after retry: {type(last_error).__name__}",
        )

    if not isinstance(payload, dict) or not isinstance(payload.get("records"), list):
        raise HTTPException(
            status_code=502,
            detail="data.gov.in returned an unexpected mandi-price response.",
        )

    records = [_record(row) for row in payload["records"] if isinstance(row, dict)]
    result = {
        "source": SOURCE,
        "last_updated": datetime.now(timezone.utc).isoformat(),
        "records": records,
    }
    _cache[cache_key] = (now, result)
    return result