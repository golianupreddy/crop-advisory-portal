import { useState } from "react";
import { advisoryToText } from "../format";

const CATEGORY_STYLE = {
  pest: "bg-orange-100 text-orange-800",
  disease: "bg-rose-100 text-rose-800",
  nutrient: "bg-yellow-100 text-yellow-800",
  weather_water: "bg-sky-100 text-sky-800",
  other: "bg-slate-100 text-slate-700",
};
const LIKELIHOOD_STYLE = {
  high: "bg-emerald-600 text-white",
  medium: "bg-emerald-200 text-emerald-900",
  low: "bg-slate-200 text-slate-700",
};

function Card({ title, children, tone = "white" }) {
  const tones = {
    white: "border-slate-200 bg-white",
    amber: "border-amber-300 bg-amber-50",
    slate: "border-slate-300 bg-slate-100",
    green: "border-emerald-200 bg-emerald-50",
  };
  return (
    <section className={`break-inside-avoid rounded-2xl border p-4 shadow-sm sm:p-5 ${tones[tone]}`}>
      <h3 className="mb-3 text-lg font-bold text-emerald-900">{title}</h3>
      {children}
    </section>
  );
}

export default function AdvisoryResult({ entry, lang, t, onRegenerate, regenerating }) {
  const [copied, setCopied] = useState(false);
  const a = entry.advisory;
  const i = entry.input;
  const mismatch = entry.lang !== lang;
  const locale = lang === "te" ? "te-IN" : "en-IN";

  async function handleCopy() {
    const text = advisoryToText(entry, t);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-4" id="advisory-print">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{t.resultTitle}</h2>
          <p className="text-sm text-slate-600">
            {i.crop} · {i.location} · {t.generatedOn}{" "}
            {new Date(entry.createdAt).toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 print:hidden">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-xl border border-emerald-600 bg-white px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            {copied ? t.copied : t.copy}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900"
          >
            {t.print}
          </button>
        </div>
      </div>

      {mismatch && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 print:hidden">
          <span>{t.mismatchText}</span>
          <button
            type="button"
            disabled={regenerating}
            onClick={onRegenerate}
            className="rounded-lg bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700 disabled:bg-emerald-400"
          >
            {regenerating ? t.submitting : t.mismatchButton}
          </button>
        </div>
      )}

      <Card title={t.summary} tone="green">
        <p className="text-base text-slate-800">{a.summary}</p>
      </Card>

      <Card title={t.causes}>
        <ul className="space-y-3">
          {a.likely_causes.map((c, n) => (
            <li key={n} className="rounded-xl border border-slate-200 p-3">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <span className="font-semibold text-slate-900">{c.title}</span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_STYLE[c.category] || CATEGORY_STYLE.other}`}>
                  {t.category[c.category] || c.category}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${LIKELIHOOD_STYLE[c.likelihood] || LIKELIHOOD_STYLE.low}`}>
                  {t.likelihood[c.likelihood] || c.likelihood}
                </span>
              </div>
              <p className="text-slate-700">{c.explanation}</p>
            </li>
          ))}
        </ul>
      </Card>

      <Card title={t.checklist}>
        <ul className="space-y-2">
          {a.inspection_checklist.map((x, n) => (
            <li key={n} className="flex gap-3 text-slate-800">
              <span aria-hidden="true" className="mt-0.5 text-emerald-600">☐</span>
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card title={t.actions}>
        <ol className="space-y-3">
          {a.recommendations.map((r, n) => (
            <li key={n} className="flex gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                {n + 1}
              </span>
              <div>
                <p className="font-semibold text-slate-900">{r.title}</p>
                <p className="text-slate-700">{r.details}</p>
              </div>
            </li>
          ))}
        </ol>
      </Card>

      <Card title={t.safety} tone="amber">
        <p className="text-slate-800">{a.safety_note}</p>
      </Card>

      <Card title={t.plan}>
        <div className="grid gap-3 sm:grid-cols-2">
          {a.seven_day_plan.map((d, n) => (
            <div key={n} className="break-inside-avoid rounded-xl border border-slate-200 p-3">
              <p className="mb-1 font-bold text-emerald-800">{d.day}</p>
              <p className="text-sm text-slate-800">
                <span className="font-semibold">💧 {t.irrigation}:</span> {d.irrigation}
              </p>
              <p className="mt-1 text-sm text-slate-800">
                <span className="font-semibold">🔍 {t.monitoring}:</span> {d.monitoring}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card title={t.expert} tone="slate">
        <p className="text-slate-800">{a.when_to_call_expert}</p>
      </Card>

      <p className="hidden text-xs text-slate-500 print:block">{t.footer}</p>
    </div>
  );
}
