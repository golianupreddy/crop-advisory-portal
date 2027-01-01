from db import database
import json
import logging
import re
from typing import Any, Literal
from uuid import UUID

from fastapi import APIRouter, Query
from pydantic import BaseModel, ConfigDict, Field, field_validator

from backend.db import database

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api", tags=["persistence"])

# Strip likely image/blob fields before storage. Uploaded images should be
# stored separately with explicit consent and an access-controlled object store.
IMAGE_KEY_PATTERN = re.compile(
    r"(image|photo|picture|thumbnail|base64|dataurl|data_url|blob)",
    re.IGNORECASE,
)


def sanitize_payload(value: Any, key: str = "") -> Any:
    """Remove image-like fields and blank chemical dosage fields recursively."""
    if IMAGE_KEY_PATTERN.search(key):
        return None

    if key.lower() == "dosage_per_acre":
        return ""

    if isinstance(value, dict):
        result = {}
        for child_key, child_value in value.items():
            if IMAGE_KEY_PATTERN.search(str(child_key)):
                continue
            result[str(child_key)] = sanitize_payload(child_value, str(child_key))
        return result

    if isinstance(value, list):
        return [sanitize_payload(item) for item in value]

    if isinstance(value, (str, int, float, bool)) or value is None:
        return value

    # Avoid attempting to serialize arbitrary Python objects.
    return str(value)


class AdvisorySaveRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    crop: str = Field(min_length=1, max_length=100)
    district: str | None = Field(default=None, max_length=120)
    state: str = Field(default="Telangana", max_length=100)
    problem_label: str | None = Field(default=None, max_length=300)
    confidence_level: Literal["low", "medium", "high"] | None = None
    disease_or_pest: str | None = Field(default=None, max_length=300)
    language: Literal["en", "te"] = "en"
    payload: dict[str, Any] = Field(default_factory=dict)

    @field_validator("crop", "district", "state", "problem_label", "disease_or_pest")
    @classmethod
    def trim_strings(cls, value: str | None) -> str | None:
        return value.strip() if value is not None else None


class FeedbackRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    advisory_id: UUID
    helpful: bool
    comment: str | None = Field(default=None, max_length=1000)

    @field_validator("comment")
    @classmethod
    def trim_comment(cls, value: str | None) -> str | None:
        return value.strip() if value is not None else None


def fallback_response(data: Any = None) -> dict:
    return {
        "storage": "local_fallback",
        "message": "Cloud storage is unavailable. Keep or save this record locally and retry later.",
        "data": data,
    }


@router.post("/advisories/save")
async def save_advisory(body: AdvisorySaveRequest) -> dict:
    if not database.database_available():
        return fallback_response({"saved": False})

    safe_payload = sanitize_payload(body.payload)
    payload_json = json.dumps(safe_payload, ensure_ascii=False)

    try:
        row = await database.fetch_one(
            """
            INSERT INTO advisories (
                crop, district, state, problem_label, confidence_level,
                disease_or_pest, language, payload_jsonb
            )
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s::jsonb)
            RETURNING id, created_at
            """,
            (
                body.crop,
                body.district,
                body.state,
                body.problem_label,
                body.confidence_level,
                body.disease_or_pest,
                body.language,
                payload_json,
            ),
        )
        return {
            "storage": "database",
            "data": {
                "saved": True,
                "id": str(row["id"]),
                "created_at": row["created_at"].isoformat(),
            },
        }
    except Exception:
        logger.exception("Could not save advisory.")
        return fallback_response({"saved": False})


@router.get("/advisories")
async def list_advisories(
    crop: str | None = Query(default=None, max_length=100),
    district: str | None = Query(default=None, max_length=120),
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0, le=100_000),
) -> dict:
    if not database.database_available():
        return fallback_response([])

    try:
        rows = await database.fetch_all(
            """
            SELECT id, crop, district, state, problem_label, confidence_level,
                   disease_or_pest, language, payload_jsonb, created_at
            FROM advisories
            WHERE (%s IS NULL OR crop ILIKE %s)
              AND (%s IS NULL OR district ILIKE %s)
            ORDER BY created_at DESC
            LIMIT %s OFFSET %s
            """,
            (
                crop,
                crop,
                district,
                district,
                limit,
                offset,
            ),
        )

        data = []
        for row in rows:
            item = dict(row)
            item["id"] = str(item["id"])
            item["created_at"] = item["created_at"].isoformat()
            data.append(item)

        return {"storage": "database", "data": data}
    except Exception:
        logger.exception("Could not list advisories.")
        return fallback_response([])


@router.post("/feedback")
async def submit_feedback(body: FeedbackRequest) -> dict:
    if not database.database_available():
        return fallback_response({"saved": False})

    try:
        await database.execute(
            """
            INSERT INTO feedback (advisory_id, helpful, comment)
            VALUES (%s, %s, %s)
            """,
            (body.advisory_id, body.helpful, body.comment),
        )
        return {"storage": "database", "data": {"saved": True}}
    except Exception:
        logger.exception("Could not save feedback.")
        return fallback_response({"saved": False})


@router.get("/alerts")
async def get_crop_alerts(
    district: str | None = Query(default=None, max_length=120),
    crop: str | None = Query(default=None, max_length=100),
) -> dict:
    if not database.database_available():
        return fallback_response([])

    try:
        rows = await database.fetch_all(
            """
            SELECT district, crop, problem_label, report_count
            FROM crop_alerts
            WHERE (%s IS NULL OR district ILIKE %s)
              AND (%s IS NULL OR crop ILIKE %s)
            ORDER BY report_count DESC, district, crop
            LIMIT 100
            """,
            (district, district, crop, crop),
        )
        return {"storage": "database", "data": rows}
    except Exception:
        logger.exception("Could not load crop alerts.")
        return fallback_response([])