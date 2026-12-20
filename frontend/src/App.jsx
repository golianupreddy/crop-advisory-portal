import { useEffect, useRef, useState } from "react";
import { ApiError, requestAdvisory, warmUpServer } from "./api";
import { CROPS, SOILS, STAGES, UI } from "./i18n";
import { clearRecent, loadLang, loadRecent, saveLang, saveRecent } from "./storage";
import LanguageSwitcher from "./components/LanguageSwitcher";
import AdvisoryForm from "./components/AdvisoryForm";
import AdvisoryResult from "./components/AdvisoryResult";
import RecentAdvisories from "./components/RecentAdvisories";

const DEFAULT_FORM = {
  cropId: "paddy_mpr606",
  customCrop: "",
  location: "Tipparthy, Nalgonda, Telangana",
  soilId: "clay_loam",
  stageId: "vegetative",
  problem: "",
};

export default function App() {
  const [lang, setLang] = useState(loadLang);
  const [form, setForm] = useState(DEFAULT_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [recent, setRecent] = useState(loadRecent);
  const resultRef = useRef(null);
  const t = UI[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  useEffect(() => {
    warmUpServer();
  }, []);

  function patchForm(patch) {
    setForm((f) => ({ ...f, ...patch }));
  }

  async function run(input, requestLang) {
    setLoading(true);
    setError("");
    try {
      const data = await requestAdvisory({ ...input, language: requestLang });
      const entry = {
        id: data.id,
        createdAt: data.generated_at,
        lang: requestLang,
        input,
        advisory: data,
      };
      setResult(entry);
      setRecent(saveRecent(entry));
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    } catch (err) {
      const code = err instanceof ApiError ? err.code : "server";
      setError(t.errors[code] || t.errors.server);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const crop = form.cropId === "custom" ? form.customCrop.trim() : CROPS.find((c) => c.id === form.cropId)?.value;
    if (!crop || crop.length < 2) {
      setError(t.needCrop);
      return;
    }
    if (form.problem.trim().length < 3) {
      setError(t.needProblem);
      return;
    }
    const input = {
      crop,
      location: form.location.trim() || "Telangana",
      soil_type: SOILS.find((s) => s.id === form.soilId)?.value,
      growth_stage: STAGES.find((s) => s.id === form.stageId)?.value,
      problem: form.problem.trim(),
    };
    run(input, lang);
  }

  function handleClear() {
    setRecent(clearRecent());
  }

  function handleView(entry) {
    setError("");
    setResult(entry);
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-br from-emerald-700 to-emerald-900 text-white print:hidden">
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl" aria-hidden="true">🌾</span>
            <div>
              <h1 className="text-xl font-bold leading-tight sm:text-2xl">{t.title}</h1>
              <p className="text-sm text-emerald-100">{t.subtitle}</p>
            </div>
          </div>
          <LanguageSwitcher lang={lang} onChange={setLang} />
        </div>
      </header>

      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6">
        <div className="print:hidden">
          <AdvisoryForm
            lang={lang}
            t={t}
            form={form}
            onChange={patchForm}
            onSubmit={handleSubmit}
            loading={loading}
            error={error}
          />
        </div>

        {result && (
          <div ref={resultRef} className="scroll-mt-4">
            <AdvisoryResult
              entry={result}
              lang={lang}
              t={t}
              regenerating={loading}
              onRegenerate={() => run(result.input, lang)}
            />
          </div>
        )}

        <RecentAdvisories lang={lang} t={t} items={recent} onView={handleView} onClear={handleClear} />
      </main>

      <footer className="mx-auto max-w-3xl px-4 pb-10 text-xs leading-relaxed text-slate-500 print:hidden">
        {t.footer}
      </footer>
    </div>
  );
}