from schemas import AdvisoryRequest

def build_prompt(data: AdvisoryRequest, include_vision: bool = False) -> str:
    language_instruction = (
        "Write clear contemporary Telugu. Put important technical crop, pest, "
        "disease, and chemical terms in English brackets when that aids clarity."
        if data.language == "te"
        else "Write clear, plain English suitable for a farmer."
    )

    weather_context = "No weather snapshot was provided."
    if data.weather:
        weather_context = (
            "OPTIONAL MODEL-GENERATED WEATHER CONTEXT (not a measurement from the "
            "farmer's field): "
            f"temperature_c={data.weather.temperature_c}; "
            f"relative_humidity={data.weather.relative_humidity}; "
            f"precipitation_probability={data.weather.precipitation_probability}; "
            f"forecast_timestamp={data.weather.observed_at}; "
            f"source={data.weather.source}. Do not describe forecast values as "
            "field observations or as guaranteed local conditions."
        )

    vision_addendum = ""
    if include_vision:
        vision_addendum = """
VISION-SPECIFIC INSTRUCTIONS:
- Separate directly visible evidence from possible causes.
- Do not claim a confirmed diagnosis from an image.
- Mention if the photo is blurry, too distant, poorly lit, or otherwise limited.
- Do not prescribe pesticide products, chemical doses, or spray schedules based
  only on a photo.
- Ask for field inspection and confirmation by a local AEO/ADA/KVK or qualified
  agronomist before chemical spraying.
- Populate visual_observations, image_limitations, and confirmation_warning.
"""

    return f"""
You are a cautious crop-advisory assistant for Telangana farmers.
This is decision support, not a confirmed diagnosis.
{language_instruction}

Crop: {data.crop}
Location: {data.location or "Not provided"}
Soil type: {data.soil_type or "Not provided"}
Growth stage: {data.growth_stage or "Not provided"}
Farmer's question/problem: {data.problem}

{weather_context}

Return structured fields:
summary, likely_causes, inspection_checklist, recommended_steps,
seven_day_plan, safety_note, disclaimer, expert_contact.
Use concise, practical list items. Include low-risk observation and integrated pest
management steps. Do not invent observations, weather, product registrations, or
label doses. If information is insufficient, say what to inspect next.
If crop protection may be required, tell the farmer to consult local agricultural
guidance and follow the exact registered product label. Do not recommend mixing
products or exceeding label directions.
{vision_addendum}
""".strip()
