import { useEffect, useMemo, useState } from "react";
import { formatInr, priceSummary } from "../utils/mandiStats";
import { buildMandiSpeech, speakText, speechSupported, stopSpeaking } from "../utils/speech";

const T = {
  en: { title: "Price summary", highest: "Highest", lowest: "Lowest", average: "Average", perQ: "per quintal (modal price)",
    basedOn: (n) => `From ${n} price ${n === 1 ? "record" : "records"} shown below. Average is a simple mean.`,
    mixed: (d) => `Prices are from different dates: ${d}.`, date: (d) => `Price date: ${d}`, none: "No prices to summarise.",
    listen: "Listen", stop: "Stop", noVoice: "This phone has no Telugu voice. Install Telugu text-to-speech in the phone settings.",
    save: "Save crop", unsave: "Remove from saved", saved: "Saved", savedEmpty: "No saved crops yet. Tap the star on a crop to save it.",
    note: "Mandi prices are reported by markets and can be late or missing. Confirm the price at the market before you sell." },
  te: { title: "ధరల సారాంశం", highest: "అత్యధికం", lowest: "అత్యల్పం", average: "సగటు", perQ: "క్వింటాల్‌కు (మోడల్ ధర)",
    basedOn: (n) => `కింద చూపిన ${n} ధరల నమోదుల ఆధారంగా. సగటు సాధారణ సగటు మాత్రమే.`,
    mixed: (d) => `ధరలు వేర్వేరు తేదీలవి: ${d}.`, date: (d) => `ధరల తేదీ: ${d}`, none: "సారాంశం ఇవ్వడానికి ధరలు లేవు.",
    listen: "వినండి", stop: "ఆపండి", noVoice: "ఈ ఫోన్‌లో తెలుగు వాయిస్ లేదు. ఫోన్ సెట్టింగ్స్‌లో తెలుగు టెక్స్ట్-టు-స్పీచ్ ఇన్‌స్టాల్ చేయండి.",
    save: "పంటను సేవ్ చేయండి", unsave: "సేవ్ నుంచి తొలగించండి", saved: "సేవ్ చేసినవి", savedEmpty: "ఇంకా సేవ్ చేసిన పంటలు లేవు. పంటపై నక్షత్రం నొక్కి సేవ్ చేయండి.",
    note: "మండీ ధరలు మార్కెట్లు నివేదించినవి; ఆలస్యంగా రావచ్చు లేదా లేకపోవచ్చు. అమ్మే ముందు మార్కెట్‌లో ధర నిర్ధారించుకోండి." },
};
export const mandiText = (language) => T[language === "te" ? "te" : "en"];

// Give it the same array the list shows, so the summary always matches what the farmer sees.
export function MandiSummaryCard({ records, language = "en" }) {
  const lang = language === "te" ? "te" : "en";
  const t = T[lang];
  const summary = useMemo(() => priceSummary(records), [records]);
  const [speaking, setSpeaking] = useState(false);
  const [notice, setNotice] = useState("");
  const canSpeak = speechSupported();

  // Stop reading when the data or language changes, and when leaving the screen.
  useEffect(() => { stopSpeaking(); setSpeaking(false); setNotice(""); }, [summary, lang]);
  useEffect(() => () => stopSpeaking(), []);

  if (!summary) return <p role="status" className="rounded-xl border bg-white p-4 text-sm">{t.none}</p>;

  function listen() {
    const status = speakText(buildMandiSpeech(summary, lang), lang, { onEnd: () => setSpeaking(false) });
    if (status === "started") { setSpeaking(true); setNotice(""); }
    else if (status === "no-voice") setNotice(t.noVoice);
  }
  function stop() { stopSpeaking(); setSpeaking(false); }

  const tile = (label, price, who, tone) => (
    <div className={`rounded-xl border p-3 ${tone}`}>
      <p className="text-sm font-semibold">{label}</p>
      <p className="text-2xl font-bold">{formatInr(price)}</p>
      {who && <p className="text-sm leading-tight">{who.commodity}{who.market ? ` · ${who.market}` : ""}</p>}
    </div>
  );
  const dateLine = summary.dates.length === 1 ? t.date(summary.dates[0]) : summary.dates.length > 1 ? t.mixed(summary.dates.join(", ")) : "";

  return (
    <section aria-label={t.title} className="space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold text-emerald-900">📊 {t.title}</h3>
        {canSpeak && (speaking
          ? <button type="button" onClick={stop} className="min-h-12 rounded-xl bg-red-700 px-4 font-bold text-white">⏹ {t.stop}</button>
          : <button type="button" onClick={listen} className="min-h-12 rounded-xl border border-emerald-700 px-4 font-bold text-emerald-800">🔊 {t.listen}</button>)}
      </div>
      <p className="text-xs text-slate-600">{t.perQ}</p>
      <div className="grid gap-2 sm:grid-cols-3">
        {tile(t.highest, summary.highest.price, summary.highest, "border-emerald-500 bg-emerald-50")}
        {tile(t.lowest, summary.lowest.price, summary.lowest, "border-amber-500 bg-amber-50")}
        {tile(t.average, summary.average, null, "border-slate-300 bg-slate-50")}
      </div>
      {dateLine && <p className={`text-sm ${summary.dates.length > 1 ? "font-semibold text-amber-900" : "text-slate-700"}`}>{dateLine}</p>}
      <p className="text-xs text-slate-600">{t.basedOn(summary.count)}</p>
      {notice && <p role="status" className="text-sm text-amber-900">{notice}</p>}
      <p className="text-xs text-amber-900">⚠️ {t.note}</p>
    </section>
  );
}

export function PinButton({ commodity, pinned, onToggle, language = "en" }) {
  const t = T[language === "te" ? "te" : "en"];
  const label = `${pinned ? t.unsave : t.save}: ${commodity}`;
  return (
    <button type="button" onClick={() => onToggle(commodity)} aria-pressed={pinned} aria-label={label} title={label}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-2xl ${pinned ? "text-amber-500" : "text-slate-400"}`}>
      {pinned ? "★" : "☆"}
    </button>
  );
}

export function SavedChip({ active, onClick, count = 0, language = "en" }) {
  const t = T[language === "te" ? "te" : "en"];
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold ${active ? "bg-emerald-700 text-white" : "bg-white"}`}>
      ★ {t.saved}{count ? ` (${count})` : ""}
    </button>
  );
}

export const SavedEmpty = ({ language = "en" }) => (
  <p role="status" className="rounded-xl border bg-white p-4 text-sm">{mandiText(language).savedEmpty}</p>
);