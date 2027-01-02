// Single source of truth for saved advisories.
// Entry shape: { id, createdAt, crop, location, problem, language, result }
const HISTORY_KEY = "cropadvisor.history.v2";
// Older builds wrote to these keys, in different shapes. They are merged once, then removed.
const LEGACY_KEYS = ["crop-advisory-history-v2", "advisoryHistory", "cropadvisor.recent.v1"];
const LANG_KEY = "cropadvisor.lang";
const LOCATION_KEY = "cropadvisor.location";
export const MAX_HISTORY = 5;

function readJson(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

function normalizeEntry(e, index) {
  if (!e || typeof e !== "object") return null;
  const result = e.result ?? e.advisory;
  if (!result || typeof result !== "object") return null; // nothing to show, drop it
  const input = e.input && typeof e.input === "object" ? e.input : {};
  const time = new Date(e.createdAt ?? e.timestamp ?? e.date ?? "");
  return {
    id: String(e.id ?? `${Date.now()}-${index}`),
    createdAt: Number.isNaN(time.getTime()) ? new Date().toISOString() : time.toISOString(),
    crop: String(e.crop ?? input.crop ?? ""),
    location: String(e.location ?? input.location ?? ""),
    problem: String(e.problem ?? input.problem ?? ""),
    language: e.language === "te" || e.lang === "te" ? "te" : "en",
    result,
  };
}

function clean(list) {
  const seen = new Set();
  return (Array.isArray(list) ? list : [])
    .map(normalizeEntry)
    .filter((e) => e && !seen.has(e.id) && seen.add(e.id))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, MAX_HISTORY);
}

function removeLegacy() {
  for (const key of LEGACY_KEYS) {
    try {
      localStorage.removeItem(key);
    } catch {}
  }
}

export function saveHistory(items) {
  const next = clean(items);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    removeLegacy();
  } catch {
    // Storage full or blocked: the in-memory list still works for this session.
  }
  return next;
}

export function loadHistory() {
  const current = readJson(HISTORY_KEY);
  if (Array.isArray(current)) return clean(current);
  // First run on this version: merge whatever the older builds saved.
  const merged = LEGACY_KEYS.flatMap((key) => {
    const value = readJson(key);
    return Array.isArray(value) ? value : [];
  });
  return saveHistory(merged);
}

export function addHistory(entry) {
  return saveHistory([entry, ...loadHistory()]);
}

export function clearHistory() {
  try {
    localStorage.setItem(HISTORY_KEY, "[]");
  } catch {}
  removeLegacy();
  return [];
}

export function loadLang() {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === "en" || v === "te" ? v : "te";
  } catch {
    return "te";
  }
}

export function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
}

export function loadLocation() {
  try {
    return localStorage.getItem(LOCATION_KEY) || "";
  } catch {
    return "";
  }
}

export function saveLocation(value) {
  try {
    if (value.trim()) localStorage.setItem(LOCATION_KEY, value);
    else localStorage.removeItem(LOCATION_KEY);
  } catch {}
}