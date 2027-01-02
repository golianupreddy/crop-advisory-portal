import { API_BASE } from "./config";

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

export async function fetchMandiPrices({ district, commodity, market, limit = 100 } = {}) {
  const params = new URLSearchParams({ limit: String(limit) });
  if (district) params.set("district", district);
  if (commodity) params.set("commodity", commodity);
  if (market) params.set("market", market);
  return parseResponse(await fetch(`${API_BASE}/api/mandi-prices?${params.toString()}`));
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