import { useMemo, useState } from "react";
import { ISSUES, LIBRARY_CROPS, SAFETY, cropLabel, searchIssues } from "../data/diseaseLibrary";
import ToolActions from "./ToolActions";

const L = {
  en: { title: "Disease and pest library", search: "Search by name, crop or symptom", all: "All crops", anyType: "All types",
    disease: "Disease", pest: "Pest", deficiency: "Nutrient problem", symptoms: "What you see", organic: "Organic / cultural steps",
    fertilizer: "Fertilizer and nutrients", prevention: "Prevention", chemical: "Chemical active ingredients (options only)",
    label: "No dose is shown here. Use the product label and your AEO/KVK for product, dose and timing.", safety: "Safety",
    none: "Nothing found. Try another word, or ask your AEO/KVK.", noChem: "No chemical recommended here.", count: "entries",
    offline: "Works offline. General reference, not a diagnosis." },
  te: { title: "తెగుళ్లు, పురుగుల గ్రంథాలయం", search: "పేరు, పంట లేదా లక్షణం ద్వారా వెతకండి", all: "అన్ని పంటలు", anyType: "అన్ని రకాలు",
    disease: "తెగులు", pest: "పురుగు", deficiency: "పోషక లోపం", symptoms: "మీకు కనిపించేవి", organic: "సేంద్రియ / సస్యరక్షణ చర్యలు",
    fertilizer: "ఎరువులు, పోషకాలు", prevention: "నివారణ", chemical: "రసాయన క్రియాశీల పదార్థాలు (ఎంపికలు మాత్రమే)",
    label: "ఇక్కడ మోతాదు ఇవ్వలేదు. మందు, మోతాదు, సమయం కోసం లేబుల్, మీ AEO/KVK ను అనుసరించండి.", safety: "భద్రత",
    none: "ఏమీ దొరకలేదు. మరో పదం ప్రయత్నించండి, లేదా AEO/KVK ను అడగండి.", noChem: "ఇక్కడ రసాయనం సిఫార్సు లేదు.", count: "అంశాలు",
    offline: "ఇంటర్నెట్ లేకుండా పనిచేస్తుంది. సాధారణ సమాచారం మాత్రమే, నిర్ధారణ కాదు." },
};

function Block({ title, items, ordered }) {
  if (!items || !items.length) return null;
  const Tag = ordered ? "ol" : "ul";
  return (
    <div>
      <h4 className="mb-1 font-bold text-emerald-900">{title}</h4>
      <Tag className={`${ordered ? "list-decimal" : "list-disc"} space-y-1 pl-5 leading-6`}>
        {items.map((x, i) => <li key={i}>{x}</li>)}
      </Tag>
    </div>
  );
}

// Shared by the library and the advisory result.
export function IssueDetail({ issue, language = "en", showChemical = true, onOpenTool }) {
  const lang = language === "te" ? "te" : "en";
  const t = L[lang];
  const ing = issue.chemical?.ingredients || [];
  const note = issue.chemical?.[`note_${lang}`];
  return (
    <div className="space-y-3">
      <Block ordered title={t.symptoms} items={issue.symptoms[lang]} />
      <Block ordered title={t.organic} items={issue.organic_control[lang]} />
      <Block title={t.fertilizer} items={issue.fertilizer_notes[lang]} />
      <Block title={t.prevention} items={issue.prevention[lang]} />
      {showChemical && (
        <div className="rounded-xl border border-amber-400 bg-amber-50 p-3">
          <h4 className="mb-1 font-bold text-amber-900">{t.chemical}</h4>
          {ing.length ? <ul className="list-disc space-y-1 pl-5">{ing.map((x) => <li key={x}>{x}</li>)}</ul> : <p>{t.noChem}</p>}
          {note && <p className="mt-2">{note}</p>}
          <p className="mt-2 text-sm font-semibold text-amber-900">⚠️ {t.label}</p>
        </div>
      )}
      <ToolActions language={lang} cropId={issue.cropId} showSpray={showChemical && ing.length > 0} onOpenTool={onOpenTool} />
      <Block title={t.safety} items={SAFETY[lang]} />
    </div>
  );
}

export default function DiseaseLibrary({ language = "en", onOpenTool }) {
  const lang = language === "te" ? "te" : "en";
  const t = L[lang];
  const [query, setQuery] = useState("");
  const [crop, setCrop] = useState("");
  const [type, setType] = useState("");
  const [open, setOpen] = useState(null);
  const results = useMemo(() => searchIssues(query, crop, type), [query, crop, type]);
  const chip = (on) => `min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold ${on ? "bg-emerald-700 text-white" : "bg-white"}`;

  return (
    <section className="mx-auto my-6 max-w-3xl space-y-3 px-4 print:hidden">
      <div className="space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold text-emerald-900">📖 {t.title}</h2>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.search} aria-label={t.search}
          className="min-h-12 w-full rounded-xl border p-3" />
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button type="button" className={chip(!crop)} onClick={() => setCrop("")}>{t.all}</button>
          {LIBRARY_CROPS.map((id) => (
            <button key={id} type="button" className={chip(crop === id)} onClick={() => setCrop(id)}>{cropLabel(id, lang)}</button>
          ))}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          <button type="button" className={chip(!type)} onClick={() => setType("")}>{t.anyType}</button>
          {["disease", "pest", "deficiency"].map((k) => (
            <button key={k} type="button" className={chip(type === k)} onClick={() => setType(k)}>{t[k]}</button>
          ))}
        </div>
        <p className="text-xs text-slate-600">{results.length}/{ISSUES.length} {t.count} · {t.offline}</p>

        {results.length === 0 && <p role="status">{t.none}</p>}
        <ul className="space-y-2">
          {results.map((i) => {
            const isOpen = open === i.id;
            return (
              <li key={i.id} className="rounded-xl border">
                <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i.id)}
                  className="flex min-h-14 w-full items-center justify-between gap-2 p-3 text-left">
                  <span>
                    <span className="block font-bold">{lang === "te" ? i.name_te : i.name_en}</span>
                    <span className="block text-sm text-slate-600">
                      {cropLabel(i.cropId, lang)} · {t[i.type]}{lang === "te" ? "" : ""}
                    </span>
                  </span>
                  <span aria-hidden="true">{isOpen ? "▲" : "▼"}</span>
                </button>
                {isOpen && <div className="border-t p-3"><IssueDetail issue={i} language={lang} onOpenTool={onOpenTool} /></div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}