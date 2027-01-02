// Shortcut buttons from a diagnosis or a library entry to the calculators.
// The fertilizer calculator covers these four crops only.
export const FERT_CROPS = ["paddy", "cotton", "chilli", "maize"];

const T = {
  en: { spray: "Calculate spray tank", sprayHint: "You enter the dose printed on the product label. The app does not suggest one.",
    fert: "Fertilizer calculator", fertHint: "Approximate split schedule in kg and bags." },
  te: { spray: "పిచికారీ ట్యాంక్ లెక్కించండి", sprayHint: "మందు లేబుల్‌పై ఉన్న మోతాదును మీరే నమోదు చేయండి. యాప్ మోతాదును సూచించదు.",
    fert: "ఎరువుల కాలిక్యులేటర్", fertHint: "కిలోలు, బస్తాల్లో సుమారు దఫాల వివరాలు." },
};

// showSpray must be false when confidence is low, so the spray shortcut never appears there.
export default function ToolActions({ language = "en", cropId, showSpray = false, onOpenTool }) {
  if (!onOpenTool) return null;
  const t = T[language === "te" ? "te" : "en"];
  const showFert = FERT_CROPS.includes(cropId);
  if (!showSpray && !showFert) return null;
  const base = "min-h-12 rounded-xl border px-4 py-2 text-left font-bold";
  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      {showSpray && (
        <button type="button" onClick={() => onOpenTool({ tab: "spray", cropId })} className={`${base} border-amber-500 bg-amber-50 text-amber-900`}>
          🧪 {t.spray}
          <span className="block text-xs font-normal">{t.sprayHint}</span>
        </button>
      )}
      {showFert && (
        <button type="button" onClick={() => onOpenTool({ tab: "fertilizer", cropId })} className={`${base} border-emerald-600 bg-emerald-50 text-emerald-900`}>
          🧮 {t.fert}
          <span className="block text-xs font-normal">{t.fertHint}</span>
        </button>
      )}
    </div>
  );
}