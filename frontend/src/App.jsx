import { useEffect, useState } from "react";
import { warmUpServer } from "./api";
import { UI } from "./i18n";
import { loadLang, saveLang } from "./storage";
import LanguageSwitcher from "./components/LanguageSwitcher";
import AdvisoryForm from "./components/AdvisoryForm";
import FertilizerCalculator from "./components/FertilizerCalculator";
import OfflineNotice from "./components/OfflineNotice";
import DiseaseLibrary from "./components/DiseaseLibrary";

export default function App() {
  const [lang, setLang] = useState(loadLang);
  const t = UI[lang] || UI.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  const [server, setServer] = useState("checking");
  const [attempt, setAttempt] = useState(0);

  // Render's free server sleeps when idle, so show progress while it wakes.
  useEffect(() => {
    let cancelled = false;
    const slow = setTimeout(() => !cancelled && setServer("waking"), 2500);
    (async () => {
      for (let i = 0; i < 8 && !cancelled; i++) {
        if (await warmUpServer()) {
          clearTimeout(slow);
          if (!cancelled) setServer("ready");
          return;
        }
        await new Promise((done) => setTimeout(done, 8000));
      }
      clearTimeout(slow);
      if (!cancelled) setServer("offline");
    })();
    return () => {
      cancelled = true;
      clearTimeout(slow);
    };
  }, [attempt]);

  return (
    <div className="min-h-screen bg-slate-50">
      <OfflineNotice />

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

      {(server === "waking" || server === "offline") && (
        <div role="status" className="mx-auto mt-3 max-w-3xl px-4 print:hidden">
          <div className="rounded-xl border border-amber-400 bg-amber-50 p-3 text-sm text-amber-900">
            {server === "waking" ? (
              <p><span className="mr-2 inline-block animate-spin" aria-hidden="true">⏳</span>{t.wakeNote}</p>
            ) : (
              <>
                <p>{t.errors.network}</p>
                <button type="button" className="mt-2 min-h-12 rounded-lg border border-amber-600 px-4 font-bold"
                  onClick={() => { setServer("waking"); setAttempt((n) => n + 1); }}>
                  {lang === "te" ? "మళ్లీ ప్రయత్నించండి" : "Try again"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <AdvisoryForm language={lang} />
      <FertilizerCalculator language={lang} />
      <DiseaseLibrary language={lang} />

      <footer className="mx-auto max-w-3xl px-4 pb-10 text-xs leading-relaxed text-slate-500 print:hidden">
        {t.footer}
      </footer>
    </div>
  );
}