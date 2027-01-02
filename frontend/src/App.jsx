import { useEffect, useState } from "react";
import { warmUpServer } from "./api";
import { UI } from "./i18n";
import { addHistory, loadHistory, loadLang, saveHistory, saveLang } from "./storage";
import AppShell from "./components/AppShell";
import OfflineNotice from "./components/OfflineNotice";
import AdvisoryForm from "./components/AdvisoryForm";
import CalculatorHub from "./components/CalculatorHub";
import DiseaseLibrary from "./components/DiseaseLibrary";
import MandiPrices from "./components/MandiPrices";
import HistoryPanel from "./components/HistoryPanel";

export default function App() {
  const [lang, setLang] = useState(loadLang);
  const [activeTab, setActiveTab] = useState("home");
  const t = UI[lang] || UI.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  // One history list for the whole app. AdvisoryForm adds to it, the History tab edits it.
  const [history, setHistory] = useState(loadHistory);
  const [viewing, setViewing] = useState(null);
  // Where the Calculator tab should open when reached from a diagnosis or the library.
  const [calcTarget, setCalcTarget] = useState(null);

  function handleTabChange(id) {
    setCalcTarget(null); // opening the tab from the menu starts at the default
    setActiveTab(id);
  }

  function handleOpenTool({ tab, cropId }) {
    setCalcTarget({ tab, crop: cropId, n: Date.now() });
    setActiveTab("calculator");
    window.scrollTo?.({ top: 0 });
  }

  function handleAdvisoryCreated(entry) {
    setHistory(addHistory(entry));
  }

  function handleHistoryChange(next) {
    setHistory(saveHistory(next));
  }

  function handleView(entry) {
    setViewing({ ...entry }); // new object each time so the same record can be reopened
    setActiveTab("home");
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
      onTabChange={handleTabChange}
    >
      <OfflineNotice language={lang} />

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

      {/* Kept mounted so typing and results survive a visit to another tab. */}
      <div hidden={activeTab !== "home"}>
        <AdvisoryForm
          language={lang}
          history={history}
          onAdvisoryCreated={handleAdvisoryCreated}
          viewEntry={viewing}
          onOpenTool={handleOpenTool}
        />
      </div>
      {activeTab === "library" && <DiseaseLibrary language={lang} onOpenTool={handleOpenTool} />}
      {activeTab === "calculator" && (
        <CalculatorHub
          key={calcTarget ? calcTarget.n : "default"}
          language={lang}
          initialTab={calcTarget?.tab}
          initialCrop={calcTarget?.crop}
        />
      )}
      {activeTab === "mandi" && <MandiPrices language={lang} />}
      {activeTab === "history" && (
        <HistoryPanel
          language={lang}
          items={history}
          onItemsChange={handleHistoryChange}
          onView={handleView}
        />
      )}

      <footer className="mx-auto max-w-3xl px-4 pb-10 pt-4 text-xs leading-relaxed text-slate-500 print:hidden">
        {t.footer}
      </footer>
    </AppShell>
  );
}