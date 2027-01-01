const API_BASE = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");

function apiUrl(path) {
  return `${API_BASE}${path}`;
}

async function request(path, options = {}) {
  const response = await fetch(apiUrl(path), {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers
    }
  });

  if (!response.ok) {
    throw new Error(`Persistence request failed: ${response.status}`);
  }

  return response.json();
}

export async function syncAdvisory(record) {
  if (!navigator.onLine) {
    return { storage: "local_fallback", data: { saved: false } };
  }

  const advisory = record.advisory ?? record.result ?? record;

  const body = {
    crop: record.crop ?? record.input?.crop ?? "Unknown",
    district: record.district ?? record.input?.district ?? null,
    state: record.state ?? "Telangana",
    problem_label:
      record.problem ??
      advisory.disease_or_pest ??
      advisory.summary ??
      null,
    confidence_level: advisory.confidence_level ?? null,
    disease_or_pest: advisory.disease_or_pest ?? null,
    language: record.language === "te" ? "te" : "en",
    payload: advisory
  };

  try {
    return await request("/api/advisories/save", {
      method: "POST",
      body: JSON.stringify(body)
    });
  } catch {
    return { storage: "local_fallback", data: { saved: false } };
  }
}

export async function syncPendingAdvisories(records, isSynced = () => false) {
  if (!navigator.onLine || !Array.isArray(records)) return [];

  const results = [];
  for (const record of records) {
    if (isSynced(record)) continue;
    results.push({ record, result: await syncAdvisory(record) });
  }
  return results;
}

export async function submitAdvisoryFeedback({ advisoryId, helpful, comment }) {
  if (!navigator.onLine) {
    return { storage: "local_fallback", data: { saved: false } };
  }

  try {
    return await request("/api/feedback", {
      method: "POST",
      body: JSON.stringify({
        advisory_id: advisoryId,
        helpful,
        comment: comment || null
      })
    });
  } catch {
    return { storage: "local_fallback", data: { saved: false } };
  }
}