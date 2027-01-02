import { useEffect, useState } from "react";

const TEXT = {
  en: "Offline mode: the library, calculators and saved advisories work. New AI advisories need internet.",
  te: "ఆఫ్‌లైన్ మోడ్: లైబ్రరీ, కాలిక్యులేటర్లు, సేవ్ చేసిన సలహాలు పనిచేస్తాయి. కొత్త AI సలహాలకు ఇంటర్నెట్ కావాలి.",
};

export default function OfflineNotice({ language = "en" }) {
  const [offline, setOffline] = useState(typeof navigator !== "undefined" && navigator.onLine === false);

  useEffect(() => {
    const update = () => setOffline(navigator.onLine === false);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    update();
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  if (!offline) return null;

  // In normal flow (not fixed) so it never covers the header or the language buttons.
  return (
    <div role="status" className="mx-4 mt-3 rounded-xl bg-amber-100 px-4 py-3 text-center text-sm text-amber-950 print:hidden">
      {TEXT[language === "te" ? "te" : "en"]}
    </div>
  );
}