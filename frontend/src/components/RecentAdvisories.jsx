export default function RecentAdvisories({ lang, t, items, onView, onClear }) {
  const locale = lang === "te" ? "te-IN" : "en-IN";
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 print:hidden">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">{t.recentTitle}</h2>
        {items.length > 0 && (
          <button type="button" onClick={onClear} className="text-sm font-medium text-slate-500 hover:text-red-600">
            {t.clearAll}
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <p className="text-sm text-slate-500">{t.recentEmpty}</p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {items.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-3 py-3">
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-900">
                  {e.input.crop}{" "}
                  <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-600">
                    {e.lang === "te" ? "తె" : "EN"}
                  </span>
                </p>
                <p className="truncate text-sm text-slate-600">{e.input.problem}</p>
                <p className="text-xs text-slate-400">
                  {new Date(e.createdAt).toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onView(e)}
                className="shrink-0 rounded-lg border border-emerald-600 px-3 py-1.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                {t.view}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
