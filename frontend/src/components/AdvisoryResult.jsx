import { useEffect, useState } from "react";
import { normalizeAdvisory } from "../format";
import { UI } from "../i18n";
import { findIssue, cropLabel, cropIdFromName } from "../data/diseaseLibrary";
import { IssueDetail } from "./DiseaseLibrary";
import ToolActions from "./ToolActions";

const L = {
  en: { overview: "Overview", symptoms: "Symptoms", organic: "Organic / Bio", chemical: "Chemical", prevention: "Prevention",
    summary: "Summary", observed: "Visible observations", causes: "Likely causes", checklist: "Field checklist", steps: "Recommended steps",
    plan: "7-day plan", limits: "Image limitations", fertilizer: "Fertilizer notes", safety: "Safety note", expert: "When to contact an expert",
    warning: "Confirmation warning", important: "Important", problem: "Likely problem", confidence: "Confidence",
    level: { low: "Low", medium: "Medium", high: "High" },
    ingredient: "Active ingredient", dose: "Approximate dose per acre", ask: "Ask your AEO/KVK",
    spray: "Do not spray without confirmation. Wear gloves and a mask, and follow the product label.",
    escalate: "Get expert confirmation before acting. Contact your AEO or KVK.", call: "Kisan Call Centre: 1800-180-1551",
    copy: "Copy advisory", copied: "Copied ✓", share: "Share on WhatsApp", print: "Print / Save PDF",
    ai: "AI advice is not a confirmed diagnosis. Consult your AEO/ADA/KVK before spraying and follow the exact product label." },
  te: { overview: "అవలోకనం", symptoms: "లక్షణాలు", organic: "సేంద్రియ / జీవ", chemical: "రసాయన", prevention: "నివారణ",
    summary: "సారాంశం", observed: "చిత్రంలో కనిపించిన అంశాలు", causes: "సాధ్యమైన కారణాలు", checklist: "పొలంలో పరిశీలించాల్సినవి", steps: "సిఫార్సు చేసిన చర్యలు",
    plan: "7 రోజుల ప్రణాళిక", limits: "ఫోటో పరిమితులు", fertilizer: "ఎరువుల సూచనలు", safety: "భద్రతా సూచన", expert: "నిపుణుడిని ఎప్పుడు సంప్రదించాలి",
    warning: "నిర్ధారణ హెచ్చరిక", important: "ముఖ్యమైనది", problem: "సంభావ్య సమస్య", confidence: "నమ్మక స్థాయి",
    level: { low: "తక్కువ", medium: "మధ్యస్థం", high: "ఎక్కువ" },
    ingredient: "క్రియాశీల పదార్థం", dose: "ఎకరానికి సుమారు మోతాదు", ask: "మీ AEO/KVKని అడగండి",
    spray: "నిర్ధారణ లేకుండా పిచికారీ చేయవద్దు. చేతి తొడుగులు, మాస్క్ ధరించి, లేబుల్ సూచనలు పాటించండి.",
    escalate: "చర్య తీసుకునే ముందు నిపుణుల నిర్ధారణ పొందండి. మీ AEO లేదా KVKని సంప్రదించండి.", call: "కిసాన్ కాల్ సెంటర్: 1800-180-1551",
    copy: "సలహా కాపీ", copied: "కాపీ అయింది ✓", share: "WhatsApp లో పంపండి", print: "ప్రింట్ / PDF",
    ai: "AI సలహా నిర్ధారిత రోగ నిర్ధారణ కాదు. పిచికారీకి ముందు AEO/ADA/KVKని సంప్రదించి, ఉత్పత్తి లేబుల్‌ను పాటించండి." },
};

const has = (v) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

export function advisoryText(result, language = "en") {
  const s = L[language] || L.en;
  const a = normalizeAdvisory(result, UI[language]);
  return [
    [s.problem, a.disease_or_pest], [s.summary, a.summary], [s.observed, a.visual_observations],
    [s.symptoms, a.symptoms], [s.causes, a.likely_causes], [s.checklist, a.inspection_checklist],
    [s.steps, a.recommended_steps], [s.organic, a.organic_control], [s.prevention, a.prevention],
    [s.plan, a.seven_day_plan], [s.safety, a.safety_note], [s.limits, a.image_limitations],
    [s.warning, a.confirmation_warning], [s.expert, a.expert_contact],
    [s.important, a.disclaimer || s.ai],
  ].filter(([, v]) => has(v)).map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join("; ") : v}`).join("\n\n");
}

// Kept short because very long wa.me links can fail, especially in Telugu.
function shareText(a, s) {
  const clip = (v, n) => { const c = Array.from(v || ""); return c.length > n ? c.slice(0, n).join("") + "…" : v || ""; };
  return [
    a.disease_or_pest && `${s.problem}: ${clip(a.disease_or_pest, 100)}`,
    a.confidence_level && `${s.confidence}: ${s.level[a.confidence_level] || a.confidence_level}`,
    a.escalate && `⚠️ ${s.escalate}`,
    clip(a.summary, 350),
    a.recommended_steps.length > 0 && clip(a.recommended_steps.slice(0, 3).map((x) => `• ${x}`).join("\n"), 400),
    s.ai,
  ].filter(Boolean).join("\n\n");
}

function Card({ title, value, steps = false }) {
  const ListTag = steps ? "ol" : "ul";
  if (!has(value)) return null;
  return (
    <section className="rounded-xl border bg-white p-4 print:break-inside-avoid">
      <h3 className="mb-2 font-bold text-emerald-900">{title}</h3>
      {Array.isArray(value)
        ? <ListTag className={`${steps ? "list-decimal" : "list-disc"} space-y-2 pl-5 leading-6`}>{value.map((x, i) => <li key={i}>{x}</li>)}</ListTag>
        : <p className="whitespace-pre-line leading-6">{value}</p>}
    </section>
  );
}

export default function AdvisoryResult({ result, language = "en", crop = "", onOpenTool }) {
  const [tab, setTab] = useState("overview");
  const [copied, setCopied] = useState(false);
  useEffect(() => { setTab("overview"); setCopied(false); }, [result]);
  if (!result) return null;

  const s = L[language] || L.en;
  const a = normalizeAdvisory(result, UI[language]);
  const chem = a.chemical_control;
  // Curated table match. Chemical ingredients are hidden when confidence is low.
  const curated = a.disease_or_pest ? findIssue(a.disease_or_pest, crop) : null;
  // Spray shortcut only when chemical options are actually shown (never at low confidence).
  const toolCropId = cropIdFromName(crop) || curated?.cropId || "";
  const canSpray = a.confidence_level !== "low" && Boolean(curated?.chemical?.ingredients?.length || chem.active_ingredient);
  const curatedText = {
    en: { title: "Curated guidance", from: "Matched in the offline library" },
    te: { title: "నిర్ధారిత మార్గదర్శకం", from: "ఆఫ్‌లైన్ గ్రంథాలయంలో సరిపోలింది" },
  }[language === "te" ? "te" : "en"];
  const hasChem = Object.values(chem).some(Boolean) || Boolean(result.chemical_control);

  const panels = [
    ["overview", true, <>
      <Card title={s.summary} value={a.summary} />
      <Card title={s.observed} value={a.visual_observations} />
      <Card title={s.causes} value={a.likely_causes} />
      <Card title={s.checklist} value={a.inspection_checklist} />
      <Card title={s.steps} value={a.recommended_steps} />
      <Card title={s.plan} value={a.seven_day_plan} />
      <Card title={s.fertilizer} value={a.fertilizer_notes} />
      <Card title={s.limits} value={a.image_limitations} />
    </>],
    ["symptoms", has(a.symptoms), <Card steps title={s.symptoms} value={a.symptoms} />],
    ["organic", has(a.organic_control), <Card steps title={s.organic} value={a.organic_control} />],
    ["chemical", hasChem, <section className="space-y-2 rounded-xl border border-amber-400 bg-amber-50 p-4">
      <p><b>{s.ingredient}:</b> {chem.active_ingredient || s.ask}</p>
      <p><b>{s.dose}:</b> {chem.dosage_per_acre || s.ask}</p>
      {chem.safety_notes && <p>{chem.safety_notes}</p>}
      <p className="font-bold text-amber-900">⚠️ {s.spray}</p>
    </section>],
    ["prevention", has(a.prevention), <Card steps title={s.prevention} value={a.prevention} />],
  ].filter(([, show]) => show);
  const active = panels.some(([id]) => id === tab) ? tab : "overview";

  async function copy() {
    try {
      await navigator.clipboard.writeText(advisoryText(result, language));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const button = "inline-flex min-h-12 items-center rounded-xl px-4 font-bold";
  return (
    <article id="advisory-result" className="space-y-3">
      <div className="no-print flex flex-wrap gap-2 print:hidden">
        <button type="button" onClick={copy} className={`${button} border`}>📋 {copied ? s.copied : s.copy}</button>
        <a href={`https://wa.me/?text=${encodeURIComponent(shareText(a, s))}`} target="_blank" rel="noopener noreferrer"
          className={`${button} bg-green-700 text-white`}>💬 {s.share}</a>
        <button type="button" onClick={() => window.print()} className={`${button} bg-slate-800 text-white`}>🖨️ {s.print}</button>
      </div>

      {a.escalate && (
        <div role="alert" className="rounded-xl border-2 border-red-500 bg-red-50 p-4 text-red-900">
          <p className="font-bold">⚠️ {s.escalate}</p>
          <a href="tel:18001801551" className="underline">{s.call}</a>
        </div>
      )}
      {a.disease_or_pest && (
        <p className="rounded-xl border bg-white p-4">
          <b>{s.problem}:</b> {a.disease_or_pest}
          {a.confidence_level && <span className="block text-sm text-slate-600">{s.confidence}: {s.level[a.confidence_level] || a.confidence_level}</span>}
        </p>
      )}

      <ToolActions language={language} cropId={toolCropId} showSpray={canSpray} onOpenTool={onOpenTool} />

      {curated && (
        <details className="rounded-xl border-2 border-emerald-600 bg-emerald-50 p-4">
          <summary className="cursor-pointer font-bold text-emerald-900">
            📖 {curatedText.title}: {language === "te" ? curated.name_te : curated.name_en}
            <span className="block text-sm font-normal text-slate-600">{curatedText.from} · {cropLabel(curated.cropId, language)}</span>
          </summary>
          <div className="mt-3">
            <IssueDetail issue={curated} language={language} showChemical={a.confidence_level !== "low"} />
          </div>
        </details>
      )}

      {panels.length > 1 && (
        <div role="tablist" className="flex gap-2 overflow-x-auto print:hidden">
          {panels.map(([id]) => (
            <button key={id} type="button" role="tab" aria-selected={active === id} onClick={() => setTab(id)}
              className={`min-h-12 shrink-0 rounded-full border px-4 font-bold ${active === id ? "bg-emerald-700 text-white" : "bg-white"}`}>
              {s[id]}
            </button>
          ))}
        </div>
      )}
      {panels.map(([id, , body]) => (
        <div key={id} role="tabpanel" className={`space-y-3 ${active === id ? "" : "hidden print:block"}`}>{body}</div>
      ))}

      <Card title={s.safety} value={a.safety_note} />
      <Card title={s.expert} value={a.expert_contact} />
      <Card title={s.warning} value={a.confirmation_warning} />
      <Card title={s.important} value={a.disclaimer} />
      <p className="text-xs leading-5 text-slate-600">{s.ai}</p>
    </article>
  );
}