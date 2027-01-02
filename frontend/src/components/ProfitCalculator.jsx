import { useState } from "react";

const L = {
  en: { title: "Cost and profit calculator", acres: "Acres", guntas: "Guntas", costs: "Cost per acre (₹)",
    seed: "Seed", fertilizer: "Fertilizer", pesticide: "Pesticide and fungicide", labour: "Labour", irrigation: "Irrigation / electricity", harvest: "Harvesting and transport",
    yieldLabel: "Expected yield per acre", quintals: "Quintals", bags: "Bags", bagKg: "Weight of one bag (kg)", price: "Expected price (₹ per quintal)",
    totalCost: "Total cost", revenue: "Total revenue", net: "Net profit / loss", perAcre: "Per acre", total: "Total", breakEven: "Break-even price (₹ per quintal)",
    profit: "Profit", loss: "Loss", invalid: "Enter land area above zero.", needYield: "Enter expected yield to see revenue and break-even price.",
    note: "Approximate. Land rent, loan interest and family labour are not counted unless you add them to a cost above. Use your own local prices." },
  te: { title: "ఖర్చు, లాభం లెక్కింపు", acres: "ఎకరాలు", guntas: "గుంటలు", costs: "ఎకరానికి ఖర్చు (₹)",
    seed: "విత్తనం", fertilizer: "ఎరువులు", pesticide: "పురుగు, తెగులు మందులు", labour: "కూలీ", irrigation: "నీటిపారుదల / విద్యుత్", harvest: "కోత, రవాణా",
    yieldLabel: "ఎకరానికి ఆశించిన దిగుబడి", quintals: "క్వింటాళ్లు", bags: "బస్తాలు", bagKg: "ఒక బస్తా బరువు (కిలోలు)", price: "ఆశించిన ధర (₹ / క్వింటాల్)",
    totalCost: "మొత్తం ఖర్చు", revenue: "మొత్తం ఆదాయం", net: "నికర లాభం / నష్టం", perAcre: "ఎకరానికి", total: "మొత్తం", breakEven: "బ్రేక్-ఈవెన్ ధర (₹ / క్వింటాల్)",
    profit: "లాభం", loss: "నష్టం", invalid: "సున్నా కంటే ఎక్కువ విస్తీర్ణం నమోదు చేయండి.", needYield: "ఆదాయం, బ్రేక్-ఈవెన్ ధర చూడటానికి ఆశించిన దిగుబడి నమోదు చేయండి.",
    note: "ఇవి సుమారు లెక్కలు. భూమి కౌలు, అప్పు వడ్డీ, ఇంటి శ్రమ పైన ఏదైనా ఖర్చులో చేరిస్తే తప్ప లెక్కలోకి రావు. మీ ప్రాంత ధరలే వాడండి." },
};
const COSTS = ["seed", "fertilizer", "pesticide", "labour", "irrigation", "harvest"];
const num = (v) => Math.max(0, Number(v) || 0);
const inr = (v) => `${v < 0 ? "-" : ""}₹${Math.abs(Math.round(v)).toLocaleString("en-IN")}`;

// Pure function so it can be tested.
export function profitPlan({ area, costs, yieldPerAcre, yieldUnit, bagKg, price }) {
  if (!(area > 0)) return null;
  const costPerAcre = costs.reduce((a, b) => a + b, 0);
  const quintalsPerAcre = yieldUnit === "bags" ? (yieldPerAcre * bagKg) / 100 : yieldPerAcre;
  const revenuePerAcre = quintalsPerAcre * price;
  const netPerAcre = revenuePerAcre - costPerAcre;
  return {
    costPerAcre, revenuePerAcre, netPerAcre, quintalsPerAcre,
    cost: costPerAcre * area, revenue: revenuePerAcre * area, net: netPerAcre * area,
    breakEven: quintalsPerAcre > 0 ? costPerAcre / quintalsPerAcre : null,
  };
}

export default function ProfitCalculator({ language = "en" }) {
  const lang = language === "te" ? "te" : "en";
  const t = L[lang];
  const [acres, setAcres] = useState("1");
  const [guntas, setGuntas] = useState("0");
  const [costs, setCosts] = useState(Object.fromEntries(COSTS.map((k) => [k, ""])));
  const [yieldPerAcre, setYield] = useState("");
  const [yieldUnit, setYieldUnit] = useState("quintals");
  const [bagKg, setBagKg] = useState("75");
  const [price, setPrice] = useState("");

  const area = num(acres) + num(guntas) / 40;
  const plan = profitPlan({
    area, costs: COSTS.map((k) => num(costs[k])), yieldPerAcre: num(yieldPerAcre), yieldUnit,
    bagKg: num(bagKg), price: num(price),
  });
  const field = "mt-1 min-h-12 w-full rounded-xl border bg-white p-3";
  const chip = (on) => `min-h-12 rounded-xl border px-4 font-bold ${on ? "bg-emerald-700 text-white" : "bg-white"}`;
  const hasYield = plan && plan.quintalsPerAcre > 0;
  const tone = (v) => (v < 0 ? "text-red-700" : "text-emerald-800");

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold text-emerald-900">💰 {t.title}</h2>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm font-semibold">{t.acres}
          <input className={field} type="number" min="0" step="1" inputMode="decimal" value={acres} onChange={(e) => setAcres(e.target.value)} />
        </label>
        <label className="text-sm font-semibold">{t.guntas}
          <input className={field} type="number" min="0" max="39" step="1" inputMode="numeric" value={guntas} onChange={(e) => setGuntas(e.target.value)} />
        </label>
      </div>

      <p className="text-sm font-bold">{t.costs}</p>
      <div className="grid grid-cols-2 gap-3">
        {COSTS.map((k) => (
          <label key={k} className="text-sm font-semibold">{t[k]}
            <input className={field} type="number" min="0" step="any" inputMode="decimal" value={costs[k]} onChange={(e) => setCosts({ ...costs, [k]: e.target.value })} />
          </label>
        ))}
      </div>

      <p className="text-sm font-bold">{t.yieldLabel}</p>
      <div className="flex gap-2">
        <button type="button" aria-pressed={yieldUnit === "quintals"} className={chip(yieldUnit === "quintals")} onClick={() => setYieldUnit("quintals")}>{t.quintals}</button>
        <button type="button" aria-pressed={yieldUnit === "bags"} className={chip(yieldUnit === "bags")} onClick={() => setYieldUnit("bags")}>{t.bags}</button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="text-sm font-semibold">{yieldUnit === "bags" ? t.bags : t.quintals}
          <input className={field} type="number" min="0" step="any" inputMode="decimal" value={yieldPerAcre} onChange={(e) => setYield(e.target.value)} />
        </label>
        {yieldUnit === "bags" && (
          <label className="text-sm font-semibold">{t.bagKg}
            <input className={field} type="number" min="0" step="any" inputMode="decimal" value={bagKg} onChange={(e) => setBagKg(e.target.value)} />
          </label>
        )}
        <label className="col-span-2 text-sm font-semibold">{t.price}
          <input className={field} type="number" min="0" step="any" inputMode="decimal" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
      </div>

      {plan ? (
        <div className="space-y-2 rounded-xl border bg-emerald-50 p-4" aria-live="polite">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b"><th className="p-2"></th><th className="p-2">{t.perAcre}</th><th className="p-2">{t.total}</th></tr></thead>
            <tbody>
              <tr className="border-b"><td className="p-2">{t.totalCost}</td><td className="p-2">{inr(plan.costPerAcre)}</td><td className="p-2">{inr(plan.cost)}</td></tr>
              <tr className="border-b"><td className="p-2">{t.revenue}</td><td className="p-2">{inr(plan.revenuePerAcre)}</td><td className="p-2">{inr(plan.revenue)}</td></tr>
              <tr className="font-bold">
                <td className="p-2">{t.net} ({plan.net < 0 ? t.loss : t.profit})</td>
                <td className={`p-2 ${tone(plan.netPerAcre)}`}>{inr(plan.netPerAcre)}</td>
                <td className={`p-2 ${tone(plan.net)}`}>{inr(plan.net)}</td>
              </tr>
            </tbody>
          </table>
          {hasYield
            ? <p className="font-bold">{t.breakEven}: {inr(plan.breakEven)}</p>
            : <p role="status" className="text-sm">{t.needYield}</p>}
        </div>
      ) : <p role="status">{t.invalid}</p>}
      <p className="text-xs leading-5 text-slate-600">{t.note}</p>
    </div>
  );
}