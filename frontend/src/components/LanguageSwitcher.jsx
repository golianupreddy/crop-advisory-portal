const OPTIONS = [
  ["te", "తెలుగు"],
  ["en", "English"],
];

export default function LanguageSwitcher({ lang, onChange }) {
  return (
    <div role="group" aria-label="Language" className="inline-flex rounded-full bg-emerald-900/40 p-1">
      {OPTIONS.map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => onChange(code)}
          aria-pressed={lang === code}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            lang === code ? "bg-white text-emerald-800 shadow" : "text-emerald-50 hover:bg-emerald-800/60"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
