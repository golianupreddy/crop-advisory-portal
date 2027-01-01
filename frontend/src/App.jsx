import { useEffect, useState } from "react";
import { warmUpServer } from "./api";
import { UI } from "./i18n";
import { loadLang, saveLang } from "./storage";
import AppShell from "./components/AppShell";
import OfflineNotice from "./components/OfflineNotice";
import AdvisoryForm from "./components/AdvisoryForm";
import FertilizerCalculator from "./components/FertilizerCalculator";
import DiseaseLibrary from "./components/DiseaseLibrary";
import HistoryPanel from "./components/HistoryPanel";

export default function App() {
  const [lang, setLang] = useState(loadLang);
  const [activeTab, setActiveTab] = useState("home");
  const t = UI[lang] || UI.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("advisoryHistory") || "[]");
    } catch {
      return [];
    }
  });

  function saveHistory(next) {
    setHistory(next);
    try {
      localStorage.setItem("advisoryHistory", JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }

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
    <AppShell
      language={lang}
      onLanguageChange={setLang}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      <OfflineNotice />

      {(server === "waking" || server === "offline") && activeTab === "home" && (
        <div role="status" className="mx-auto mt-3 max-w-3xl px-4 print:hidden">
          <div className="rounded-xl border border-amber-400 bg-amber-50 p-3 text-sm text-amber-900">
            {server === "waking" ? (
              <p>
                <span className="mr-2 inline-block animate-spin" aria-hidden="true">⏳</span>
                {t.wakeNote}
              </p>
            ) : (
              <>
                <p>{t.errors.network}</p>
                <button
                  type="button"
                  className="mt-2 min-h-12 rounded-lg border border-amber-600 px-4 font-bold"
                  onClick={() => {
                    setServer("waking");
                    setAttempt((n) => n + 1);
                  }}
                >
                  {lang === "te" ? "మళ్లీ ప్రయత్నించండి" : "Try again"}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {activeTab === "home" && <AdvisoryForm language={lang} />}
      {activeTab === "library" && <DiseaseLibrary language={lang} />}
      {activeTab === "calculator" && <FertilizerCalculator language={lang} />}
      {activeTab === "history" && (
        <HistoryPanel
          language={lang}
          items={history}
          onItemsChange={saveHistory}
        />
      )}

      <footer className="mx-auto max-w-3xl px-4 pb-10 pt-4 text-xs leading-relaxed text-slate-500 print:hidden">
        {t.footer}
      </footer>
    </AppShell>
  );
}