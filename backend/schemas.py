from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class AdvisoryRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    crop: str = Field(..., min_length=2, max_length=120)
    location: str = Field(default="Tipparthy, Nalgonda, Telangana", min_length=2, max_length=160)
    soil_type: str = Field(..., min_length=2, max_length=60)
    growth_stage: str = Field(..., min_length=2, max_length=80)
    problem: str = Field(..., min_length=3, max_length=1500)
    language: Literal["en", "te"] = "en"


class CauseItem(BaseModel):
    title: str = Field(description="Short name of the likely cause")
    category: str = Field(description="One of: pest, disease, nutrient, weather_water, other")
    likelihood: str = Field(description="One of: high, medium, low")
    explanation: str = Field(description="1-3 sentences on why this is likely and what it looks like")


class ActionStep(BaseModel):
    title: str = Field(description="Short action heading")
    details: str = Field(description="Practical steps: what to do, when, and how")


class DayPlan(BaseModel):
    day: str = Field(description="Day label, e.g. 'Day 1'")
    irrigation: str = Field(description="Irrigation / water management action for this day")
    monitoring: str = Field(description="What to observe or record in the field this day")


class GeminiAdvisory(BaseModel):
    summary: str = Field(description="2-3 sentence plain-language summary of the situation")
    likely_causes: list[CauseItem]
    inspection_checklist: list[str]
    recommendations: list[ActionStep]
    safety_note: str = Field(description="Brief safety and label-dose disclaimer")
    seven_day_plan: list[DayPlan]
    when_to_call_expert: str = Field(description="When to contact the local agriculture officer / KVK")


class AdvisoryResponse(GeminiAdvisory):
    id: str
    language: Literal["en", "te"]
    model_used: str
    generated_at: str