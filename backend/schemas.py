from typing import Literal
from pydantic import BaseModel, Field, ConfigDict

class WeatherSnapshot(BaseModel):
    temperature_c: float | None = None
    relative_humidity: int | None = None
    precipitation_probability: int | None = None
    observed_at: str | None = None
    source: str = "Open-Meteo forecast"

class AdvisoryRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")
    language: Literal["en", "te"] = "en"
    crop: str = Field(min_length=1, max_length=120)
    location: str = Field(default="", max_length=200)
    soil_type: str = Field(default="", max_length=100)
    growth_stage: str = Field(default="", max_length=120)
    problem: str = Field(min_length=3, max_length=2000)
    weather: WeatherSnapshot | None = None

class AdvisoryResponse(BaseModel):
    summary: str
    likely_causes: list[str] = Field(default_factory=list)
    inspection_checklist: list[str] = Field(default_factory=list)
    recommended_steps: list[str] = Field(default_factory=list)
    seven_day_plan: list[str] = Field(default_factory=list)
    safety_note: str = ""
    disclaimer: str = ""
    expert_contact: str = ""
    visual_observations: list[str] | None = None
    image_limitations: str | None = None
    confirmation_warning: str | None = None

class ReverseGeocodeResponse(BaseModel):
    district: str | None = None
    mandal: str | None = None
    village: str | None = None
    display_name: str | None = None
    attribution: str = "© OpenStreetMap contributors"

class WeatherResponse(WeatherSnapshot):
    pass
