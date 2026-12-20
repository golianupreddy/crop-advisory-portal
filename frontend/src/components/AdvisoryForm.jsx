import { CROPS, SOILS, STAGES, CHIPS } from "../i18n";

const field =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200";
const label = "mb-1.5 block text-sm font-semibold text-slate-700";

export default function AdvisoryForm({ lang, t, form, onChange, onSubmit, loading, error }) {
  function addChip(text) {
    const current = form.problem.trim();
    if (current.includes(text)) return;
    onChange({ problem: current ? `${current}, ${text}` : text });
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
      <div>
        <span className={label}>{t.cropLabel}</span>
        <div className="flex flex-wrap gap-2">
          {CROPS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onChange({ cropId: c.id })}
              aria-pressed={form.cropId === c.id}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                form.cropId === c.id
                  ? "border-emerald-600 bg-emerald-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:border-emerald-500 hover:bg-emerald-50"
              }`}
            >
              {c.label[lang]}
            </button>
          ))}
        </div>
        {form.cropId === "custom" && (
          <div className="mt-3">
            <label htmlFor="customCrop" className={label}>{t.customCropLabel}</label>
            <input
              id="customCrop"
              type="text"
              maxLength={120}
              value={form.customCrop}
              onChange={(e) => onChange({ customCrop: e.target.value })}
              placeholder={t.customCropPlaceholder}
              className={field}
            />
          </div>
        )}
      </div>

      <div>
        <label htmlFor="location" className={label}>{t.locationLabel}</label>
        <input
          id="location"
          type="text"
          maxLength={160}
          value={form.location}
          onChange={(e) => onChange({ location: e.target.value })}
          className={field}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="soil" className={label}>{t.soilLabel}</label>
          <select id="soil" value={form.soilId} onChange={(e) => onChange({ soilId: e.target.value })} className={field}>
            {SOILS.map((s) => (
              <option key={s.id} value={s.id}>{s.label[lang]}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="stage" className={label}>{t.stageLabel}</label>
          <select id="stage" value={form.stageId} onChange={(e) => onChange({ stageId: e.target.value })} className={field}>
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>{s.label[lang]}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="problem" className={label}>{t.problemLabel}</label>
        <textarea
          id="problem"
          rows={4}
          maxLength={1500}
          value={form.problem}
          onChange={(e) => onChange({ problem: e.target.value })}
          placeholder={t.problemPlaceholder}
          className={field}
        />
        <p className="mb-2 mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">{t.chipsLabel}</p>
        <div className="flex flex-wrap gap-2">
          {CHIPS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => addChip(c.label[lang])}
              className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm text-emerald-800 transition hover:bg-emerald-100"
            >
              + {c.label[lang]}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 text-lg font-semibold text-white shadow transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-400"
      >
        {loading && (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" aria-hidden="true" />
        )}
        {loading ? t.submitting : t.submit}
      </button>
      {loading && <p className="text-center text-sm text-slate-500">{t.wakeNote}</p>}
    </form>
  );
}
