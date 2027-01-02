import { formatInr } from "./mandiStats";

export const speechSupported = () =>
  typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";

const TAGS = { en: "en-IN", te: "te-IN" };

function findVoice(lang) {
  const tag = TAGS[lang] || TAGS.en;
  const base = tag.split("-")[0].toLowerCase();
  const voices = window.speechSynthesis.getVoices?.() || [];
  return voices.find((v) => v.lang?.toLowerCase().replace("_", "-") === tag.toLowerCase())
    || voices.find((v) => v.lang?.toLowerCase().startsWith(base)) || null;
}

// Returns "unsupported", "no-voice" or "started". Telugu text is never read by an English voice.
export function speakText(text, lang, { onEnd } = {}) {
  if (!speechSupported()) return "unsupported";
  const voice = findVoice(lang);
  const voices = window.speechSynthesis.getVoices?.() || [];
  if (lang === "te" && !voice && voices.length > 0) return "no-voice";
  window.speechSynthesis.cancel();
  const u = new window.SpeechSynthesisUtterance(text);
  u.lang = TAGS[lang] || TAGS.en;
  if (voice) u.voice = voice;
  u.rate = 0.9;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
  return "started";
}

export function stopSpeaking() {
  try {
    if (speechSupported()) window.speechSynthesis.cancel();
  } catch {}
}

const say = (n) => formatInr(n).replace("₹", "");

export function buildMandiSpeech(summary, lang) {
  if (!summary) return "";
  const { highest: h, lowest: l, average: a, dates } = summary;
  const date = dates.length === 1 ? dates[0] : "";
  if (lang === "te") {
    return [
      date ? `ధరల తేదీ ${date}.` : "",
      `అత్యధిక ధర: ${h.commodity}, ${h.market}, క్వింటాల్‌కు ${say(h.price)} రూపాయలు.`,
      `అత్యల్ప ధర: ${l.commodity}, ${l.market}, క్వింటాల్‌కు ${say(l.price)} రూపాయలు.`,
      `సగటు ధర క్వింటాల్‌కు ${say(a)} రూపాయలు.`,
    ].filter(Boolean).join(" ");
  }
  return [
    date ? `Prices dated ${date}.` : "",
    `Highest: ${h.commodity} at ${h.market}, ${say(h.price)} rupees per quintal.`,
    `Lowest: ${l.commodity} at ${l.market}, ${say(l.price)} rupees per quintal.`,
    `Average: ${say(a)} rupees per quintal.`,
  ].filter(Boolean).join(" ");
}