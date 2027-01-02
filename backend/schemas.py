from typing import Literal
from pydantic import BaseModel, Field, ConfigDict, model_validator

class WeatherSnapshot(BaseModel):
    temperature_c: float | None = None
    relative_humidity: int | None = None
    precipitation_probability: int | None = None
    wind_kmh: float | None = None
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

class ChemicalControl(BaseModel):
    active_ingredient: str = ""
    dosage_per_acre: str = ""
    safety_notes: str = ""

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
    # Plantix-style fields, added alongside the old ones
    disease_or_pest: str = ""
    confidence_level: Literal["low", "medium", "high"] = "low"
    escalation_required: bool = True
    symptoms: list[str] = Field(default_factory=list)
    organic_control: list[str] = Field(default_factory=list)
    chemical_control: ChemicalControl = Field(default_factory=ChemicalControl)
    prevention: list[str] = Field(default_factory=list)
    fertilizer_notes: str = ""

    @model_validator(mode="after")
    def apply_safety_rules(self):
        # No model-written doses until a reviewed PJTSAU/KVK table exists.
        self.chemical_control.dosage_per_acre = ""
        if self.confidence_level == "low":
            self.escalation_required = True
            self.chemical_control.active_ingredient = ""
        return self

class ReverseGeocodeResponse(BaseModel):
    district: str | None = None
    mandal: str | None = None
    village: str | None = None
    display_name: str | None = None
    attribution: str = "© OpenStreetMap contributors"

class WeatherResponse(WeatherSnapshot):
    pass