import { useEffect, useState } from "react";
import { warmUpServer } from "./api";
import { UI } from "./i18n";
import { loadLang, saveLang } from "./storage";
import LanguageSwitcher from "./components/LanguageSwitcher";
import AdvisoryForm from "./components/AdvisoryForm";

export default function App() {
  const [lang, setLang] = useState(loadLang);
  const t = UI[lang] || UI.en;

  useEffect(() => {
    document.documentElement.lang = lang;
    saveLang(lang);
  }, [lang]);

  useEffect(() => {
    warmUpServer();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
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

      <AdvisoryForm language={lang} />

      <footer className="mx-auto max-w-3xl px-4 pb-10 text-xs leading-relaxed text-slate-500 print:hidden">
        {t.footer}
      </footer>
    </div>
  );
}
