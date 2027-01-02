import { useState } from "react";

// No pesticide doses are stored here. The farmer types the dose printed on the product label.
const L = {
  en: { title: "Spray tank calculator", acres: "Acres", guntas: "Guntas", tank: "Sprayer tank size", litres: "L", water: "Water per acre (litres)",
    dose: "Dose from the product label", unitMl: "ml per litre of water", unitG: "g per litre of water",
    invalid: "Enter land area, water per acre and the label dose, all above zero.",
    totalWater: "Total water needed", tanks: "Number of tanks", perTank: "Product in each full tank", totalProduct: "Total product needed",
    lastTank: "Last tank", fullTanks: "full", ofWater: "of water",
    warn: "Enter only the dose printed on the product label. This app does not suggest doses. If the label gives a dose per acre, ask your AEO/KVK or dealer before converting it.",
    ppe: "Wear gloves, mask and full sleeves. Do not spray against the wind. Fill the tank half with water, add the product, stir, then add the rest. Never mix products unless the label allows it. Keep children and animals away and dispose of empty packs safely.",
    check: "Check: tanks you will fill" },
  te: { title: "పిచికారీ ట్యాంక్ లెక్కింపు", acres: "ఎకరాలు", guntas: "గుంటలు", tank: "పంపు (ట్యాంక్) పరిమాణం", litres: "లీ.", water: "ఎకరానికి నీరు (లీటర్లు)",
    dose: "మందు లేబుల్‌పై ఉన్న మోతాదు", unitMl: "మి.లీ. / లీటరు నీటికి", unitG: "గ్రా. / లీటరు నీటికి",
    invalid: "విస్తీర్ణం, ఎకరానికి నీరు, లేబుల్ మోతాదు — అన్నీ సున్నా కంటే ఎక్కువ నమోదు చేయండి.",
    totalWater: "మొత్తం నీరు అవసరం", tanks: "ట్యాంకుల సంఖ్య", perTank: "ప్రతి నిండు ట్యాంకుకు మందు", totalProduct: "మొత్తం మందు అవసరం",
    lastTank: "చివరి ట్యాంక్", fullTanks: "నిండినవి", ofWater: "నీరు",
    warn: "మందు లేబుల్‌పై ముద్రించిన మోతాదునే నమోదు చేయండి. ఈ యాప్ మోతాదును సూచించదు. లేబుల్‌లో ఎకరానికి మోతాదు ఉంటే, మార్చే ముందు AEO/KVK లేదా డీలర్‌ను అడగండి.",
    ppe: "చేతి తొడుగులు, మాస్క్, పూర్తి చేతుల దుస్తులు ధరించండి. గాలికి ఎదురుగా పిచికారీ చేయవద్దు. ట్యాంకులో సగం నీరు పోసి, మందు వేసి, కలిపి, మిగిలిన నీరు పోయండి. లేబుల్ అనుమతిస్తే తప్ప మందులు కలపవద్దు. పిల్లలు, పశువులను దూరంగా ఉంచండి; ఖాళీ ప్యాకెట్లను జాగ్రత్తగా పారవేయండి.",
    check: "" },
};

const num = (v) => Math.max(0, Number(v) || 0);

// Pure function so it can be tested.
export function sprayPlan({ acres, guntas, waterPerAcre, tankL, dosePerL }) {
  const area = num(acres) + num(guntas) / 40;
  const water = area * num(waterPerAcre);
  if (!(area > 0 && water > 0 && num(tankL) > 0 && num(dosePerL) > 0)) return null;
  const fullTanks = Math.floor(water / tankL + 1e-9);
  const lastWater = water - fullTanks * tankL;
  const last = lastWater > 0.05 ? lastWater : 0;
  return {
    area, water, tanks: fullTanks + (last ? 1 : 0), fullTanks, lastWater: last,
    perTank: dosePerL * tankL, lastProduct: dosePerL * last, totalProduct: dosePerL * water,
  };
}

export default function SprayCalculator({ language = "en" }) {
  const lang = language === "te" ? "te" : "en";
  const t = L[lang];
  const [acres, setAcres] = useState("1");
  const [guntas, setGuntas] = useState("0");
  const [tankL, setTankL] = useState(16);
  const [water, setWater] = useState("200");
  const [dose, setDose] = useState("");
  const [unit, setUnit] = useState("ml");

  const plan = sprayPlan({ acres, guntas, waterPerAcre: water, tankL, dosePerL: num(dose) });
  const u = unit === "ml" ? { small: "ml", big: "L", f: 1000 } : { small: "g", big: "kg", f: 1000 };
  const amount = (v) => (v >= u.f ? `${(v / u.f).toFixed(2)} ${u.big} (${Math.round(v)} ${u.small})` : `${v.toFixed(v < 10 ? 1 : 0)} ${u.small}`);
  const field = "mt-1 min-h-12 w-full rounded-xl border bg-white p-3";
  const chip = (on) => `min-h-12 rounded-xl border px-4 font-bold ${on ? "bg-emerald-700 text-white" : "bg-white"}`;

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold text-emerald-900">🧪 {t.title}</h2>
      <p className="rounded-xl border border-amber-400 bg-amber-50 p-3 text-sm text-amber-900">⚠️ {t.warn}</p>

      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm font-semibold">{t.acres}
          <input className={field} type="number" min="0" step="1" inputMode="decimal" value={acres} onChange={(e) => setAcres(e.target.value)} />
        </label>
        <label className="text-sm font-semibold">{t.guntas}
          <input className={field} type="number" min="0" max="39" step="1" inputMode="numeric" value={guntas} onChange={(e) => setGuntas(e.target.value)} />
        </label>
        <label className="text-sm font-semibold">{t.water}
          <input className={field} type="number" min="0" step="10" inputMode="decimal" value={water} onChange={(e) => setWater(e.target.value)} />
        </label>
        <label className="text-sm font-semibold">{t.dose}
          <input className={field} type="number" min="0" step="any" inputMode="decimal" value={dose} onChange={(e) => setDose(e.target.value)} />
        </label>
      </div>

      <div>
        <p className="text-sm font-semibold">{t.tank}</p>
        <div className="mt-1 flex gap-2">
          {[15, 16, 20].map((v) => (
            <button key={v} type="button" aria-pressed={tankL === v} className={chip(tankL === v)} onClick={() => setTankL(v)}>{v} {t.litres}</button>
          ))}
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" aria-pressed={unit === "ml"} className={chip(unit === "ml")} onClick={() => setUnit("ml")}>{t.unitMl}</button>
        <button type="button" aria-pressed={unit === "g"} className={chip(unit === "g")} onClick={() => setUnit("g")}>{t.unitG}</button>
      </div>

      {plan ? (
        <dl className="space-y-2 rounded-xl border bg-emerald-50 p-4" aria-live="polite">
          <div><dt className="text-sm text-slate-600">{t.totalWater}</dt><dd className="text-lg font-bold">{plan.water.toFixed(0)} {t.litres}</dd></div>
          <div><dt className="text-sm text-slate-600">{t.tanks}</dt>
            <dd className="text-lg font-bold">{plan.tanks}
              <span className="ml-2 text-sm font-normal">({plan.fullTanks} {t.fullTanks}{plan.lastWater ? `, ${t.lastTank}: ${plan.lastWater.toFixed(1)} ${t.litres} ${t.ofWater}` : ""})</span></dd></div>
          <div><dt className="text-sm text-slate-600">{t.perTank}</dt><dd className="text-lg font-bold">{amount(plan.perTank)}</dd></div>
          {plan.lastWater > 0 && <div><dt className="text-sm text-slate-600">{t.lastTank}</dt><dd className="text-lg font-bold">{amount(plan.lastProduct)}</dd></div>}
          <div><dt className="text-sm text-slate-600">{t.totalProduct}</dt><dd className="text-xl font-bold text-emerald-900">{amount(plan.totalProduct)}</dd></div>
        </dl>
      ) : <p role="status">{t.invalid}</p>}

      <p className="text-xs leading-5 text-amber-900">⚠️ {t.ppe}</p>
    </div>
  );
}