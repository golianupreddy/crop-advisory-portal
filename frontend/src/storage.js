const RECENT_KEY = "cropadvisor.recent.v1";
const LANG_KEY = "cropadvisor.lang";
const MAX_ITEMS = 5;

export function loadRecent() {
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, MAX_ITEMS) : [];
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
