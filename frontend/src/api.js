const API_BASE = (import.meta.env.VITE_API_URL || "http://127.0.0.1:8000")
  .replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, status = 500, body = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

async function parseResponse(response) {
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiError(
      body.detail || `Request failed (${response.status}).`,
      response.status,
      body
    );
  }
  return body;
}

export async function fetchHealth() {
  return parseResponse(await fetch(`${API_BASE}/health`));
}

export async function warmUpServer() {
  try {
    return await fetchHealth();
  } catch {
    return null;
  }
}

export async function fetchReverseGeocode(latitude, longitude) {
  const query = new URLSearchParams({ latitude, longitude });
  return parseResponse(await fetch(`${API_BASE}/api/location/reverse?${query}`));
}

export async function fetchWeather(latitude, longitude) {
  const query = new URLSearchParams({ latitude, longitude });
  return parseResponse(await fetch(`${API_BASE}/api/weather?${query}`));
}

export async function submitAdvisory(payload) {
  return parseResponse(await fetch(`${API_BASE}/api/advisory`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }));
}

export const requestAdvisory = submitAdvisory;

export async function submitVisionAdvisory(payload, imageFile) {
  const form = new FormData();
  form.append("payload", JSON.stringify(payload));
  form.append("image", imageFile, imageFile.name);
  return parseResponse(await fetch(`${API_BASE}/api/advisory/vision`, {
    method: "POST",
    body: form,
  }));
}
