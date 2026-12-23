export function advisoryText(result, language = "en") {
  const labels = language === "te"
    ? ["సారాంశం", "సాధ్యమైన కారణాలు", "పొలంలో పరిశీలన", "తదుపరి సూచనలు", "7 రోజుల ప్రణాళిక", "భద్రత", "ఫోటో పరిమితులు"]
    : ["Summary", "Likely causes", "Field checklist", "Recommended steps", "7-day plan", "Safety", "Image limitations"];

  return [
    `${labels[0]}: ${result.summary}`,
    `${labels[1]}: ${(result.likely_causes || []).join("; ")}`,
    `${labels[2]}: ${(result.inspection_checklist || []).join("; ")}`,
    `${labels[3]}: ${(result.recommended_steps || []).join("; ")}`,
    `${labels[4]}: ${(result.seven_day_plan || []).join("; ")}`,
    `${labels[5]}: ${result.safety_note || ""}`,
    result.visual_observations?.length ? `Visual observations: ${result.visual_observations.join("; ")}` : "",
    result.image_limitations ? `${labels[6]}: ${result.image_limitations}` : "",
    result.confirmation_warning || "",
    result.disclaimer || "",
  ].filter(Boolean).join("\n\n");
}

export default function AdvisoryResult({ result, language = "en" }) {
  if (!result) return null;
  const te = language === "te";
  const sections = [
    [te ? "సారాంశం" : "Summary", result.summary],
    [te ? "చిత్రంలో కనిపించిన అంశాలు" : "Visible observations", result.visual_observations],
    [te ? "సాధ్యమైన కారణాలు" : "Likely causes", result.likely_causes],
    [te ? "పొలంలో పరిశీలించాల్సినవి" : "Field checklist", result.inspection_checklist],
    [te ? "సిఫార్సు చేసిన IPM చర్యలు" : "Recommended IPM steps", result.recommended_steps],
    [te ? "తదుపరి 7 రోజుల ప్రణాళిక" : "Next 7-day plan", result.seven_day_plan],
    [te ? "ఫోటో పరిమితులు" : "Image limitations", result.image_limitations],
    [te ? "భద్రతా సూచన" : "Safety note", result.safety_note],
    [te ? "నిపుణుడిని ఎప్పుడు సంప్రదించాలి" : "When to contact an expert", result.expert_contact],
    [te ? "నిర్ధారణ హెచ్చరిక" : "Confirmation warning", result.confirmation_warning],
    [te ? "ముఖ్యమైనది" : "Important", result.disclaimer],
  ].filter(([, value]) => value && (!Array.isArray(value) || value.length));

  return (
    <article id="advisory-result" className="space-y-3">
      <div className="no-print flex flex-wrap gap-2">
        <button type="button" onClick={() => navigator.clipboard.writeText(advisoryText(result, language))}
          className="min-h-12 rounded-xl border px-4 font-bold">
          📋 {te ? "సలహా కాపీ" : "Copy advisory"}
        </button>
        <button type="button" onClick={() => window.print()}
          className="min-h-12 rounded-xl bg-slate-800 px-4 font-bold text-white">
          🖨️ {te ? "ప్రింట్ / PDF" : "Print / Save PDF"}
        </button>
      </div>
      {sections.map(([title, value]) => (
        <section key={title} className="rounded-xl border bg-white p-4 print:break-inside-avoid">
          <h3 className="mb-2 font-bold text-emerald-900">{title}</h3>
          {Array.isArray(value)
            ? <ul className="list-disc space-y-2 pl-5 leading-6">{value.map((x, i) => <li key={i}>{x}</li>)}</ul>
            : <p className="leading-6">{value}</p>}
        </section>
      ))}
      <p className="text-xs leading-5 text-slate-600">
        {te
          ? "AI సలహా నిర్ధారిత రోగ నిర్ధారణ కాదు. మందు పిచికారీకి ముందు స్థానిక వ్యవసాయ అధికారిని / AEO / ADA / KVKను సంప్రదించండి; ఉత్పత్తి లేబుల్‌ను పాటించండి."
          : "AI advice is not a confirmed diagnosis. Consult a local agriculture officer/AEO/ADA/KVK before spraying and follow the exact product label."}
      </p>
    </article>
  );
}
