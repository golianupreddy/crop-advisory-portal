import { useState } from "react";
import FertilizerCalculator from "./FertilizerCalculator";
import SprayCalculator from "./SprayCalculator";
import ProfitCalculator from "./ProfitCalculator";

const TABS = [
  { id: "fertilizer", en: "🧮 Fertilizer", te: "🧮 ఎరువులు" },
  { id: "spray", en: "🧪 Spray mix", te: "🧪 పిచికారీ లెక్క" },
  { id: "profit", en: "💰 Cost and profit", te: "💰 ఖర్చు, లాభం" },
];
const TITLE = { en: "Farmer tools", te: "రైతు సాధనాలు" };

export default function CalculatorHub({ language = "en", initialTab = "fertilizer", initialCrop }) {
  const lang = language === "te" ? "te" : "en";
  const [tab, setTab] = useState(TABS.some((x) => x.id === initialTab) ? initialTab : "fertilizer");
  return (
    <section className="mx-auto my-6 max-w-3xl px-4 print:hidden">
      <div className="space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="sr-only">{TITLE[lang]}</h2>
        <div role="tablist" aria-label={TITLE[lang]} className="flex gap-2 overflow-x-auto pb-1">
          {TABS.map((x) => (
            <button key={x.id} type="button" role="tab" id={`tool-${x.id}`} aria-selected={tab === x.id} aria-controls={`panel-${x.id}`}
              onClick={() => setTab(x.id)}
              className={`min-h-12 shrink-0 rounded-full border px-4 font-bold ${tab === x.id ? "bg-emerald-700 text-white" : "bg-white"}`}>
              {x[lang]}
            </button>
          ))}
        </div>
        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tool-${tab}`}>
          {tab === "fertilizer" && <FertilizerCalculator language={lang} embedded initialCrop={initialCrop} />}
          {tab === "spray" && <SprayCalculator language={lang} />}
          {tab === "profit" && <ProfitCalculator language={lang} />}
        </div>
      </div>
    </section>
  );
}