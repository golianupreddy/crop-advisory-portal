const RECENT_KEY = "cropadvisor.recent.v1";
const LANG_KEY = "cropadvisor.lang";
const MAX_ITEMS = 5;
const LOCATION_KEY = "cropadvisor.location";

export function loadRecent() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    // Skip damaged entries so one bad record cannot blank the page.
    return Array.isArray(parsed)
      ? parsed.filter((e) => e && typeof e === "object" && e.id != null).slice(0, MAX_ITEMS)
      : [];
  } catch {
    return [];
  }
}

export function saveRecent(entry) {
  const next = [entry, ...loadRecent().filter((e) => e.id !== entry.id)].slice(0, MAX_ITEMS);
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {}
  return next;
}

export function clearRecent() {
  try {
    localStorage.removeItem(RECENT_KEY);
  } catch {}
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