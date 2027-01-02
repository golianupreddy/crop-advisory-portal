const TABS = [
  { id: "home", en: "Diagnose", te: "నిర్ధారణ", icon: "⌂" },
  { id: "library", en: "Library", te: "సూచిక", icon: "▤" },
  { id: "calculator", en: "Calculator", te: "లెక్కింపు", icon: "▦" },
  { id: "mandi", en: "Mandi", te: "మార్కెట్", icon: "₹" },
  { id: "history", en: "History", te: "చరిత్ర", icon: "◷" }
];

export default function AppShell({
  language = "en",
  onLanguageChange,
  activeTab,
  onTabChange,
  children
}) {
  const isTe = language === "te";

  return (
    <div className="min-h-dvh bg-slate-100 text-slate-900">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold"
      >
        {isTe ? "ప్రధాన కంటెంట్‌కు వెళ్లండి" : "Skip to main content"}
      </a>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
          <span className="truncate text-base font-bold text-green-900">
            {isTe ? "పంట సలహా" : "Crop Advisory"}
          </span>

          <div
            className="flex rounded-full border border-slate-200 bg-slate-50 p-1"
            role="group"
            aria-label={isTe ? "భాష ఎంచుకోండి" : "Choose language"}
          >
            {["en", "te"].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onLanguageChange?.(code)}
                aria-pressed={language === code}
                className={`min-h-11 min-w-12 rounded-full px-3 text-sm font-semibold ${
                  language === code
                    ? "bg-green-800 text-white"
                    : "text-slate-700"
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto flex min-h-[calc(100dvh-3.5rem)] max-w-6xl">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-56 shrink-0 border-r border-slate-200 bg-white p-3 md:block">
          <nav aria-label={isTe ? "ప్రధాన నావిగేషన్" : "Main navigation"}>
            <NavItems
              tabs={TABS}
              activeTab={activeTab}
              onTabChange={onTabChange}
              isTe={isTe}
              vertical
            />
          </nav>
        </aside>

        <main id="main" tabIndex={-1} className="min-w-0 flex-1 pb-20 outline-none md:pb-6">
          <div className="mx-auto w-full max-w-4xl">{children}</div>
        </main>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label={isTe ? "ప్రధాన నావిగేషన్" : "Main navigation"}
      >
        <NavItems
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={onTabChange}
          isTe={isTe}
        />
      </nav>
    </div>
  );
}

function NavItems({ tabs, activeTab, onTabChange, isTe, vertical = false }) {
  return (
    <div className={vertical ? "space-y-1" : "grid grid-cols-5"}>
      {tabs.map((tab) => {
        const active = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange?.(tab.id)}
            aria-current={active ? "page" : undefined}
            className={
              vertical
                ? `flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium ${
                    active
                      ? "bg-green-50 text-green-900"
                      : "text-slate-600 hover:bg-slate-50"
                  }`
                : `flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium leading-tight ${
                    active ? "text-green-900" : "text-slate-500"
                  }`
            }
          >
            <span className={vertical ? "w-5 text-center text-lg" : "text-lg"} aria-hidden="true">
              {tab.icon}
            </span>
            <span>{isTe ? tab.te : tab.en}</span>
          </button>
        );
      })}
    </div>
  );
}