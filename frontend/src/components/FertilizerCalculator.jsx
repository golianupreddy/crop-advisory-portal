import { useMemo, useState } from "react";

// Approximate N-P2O5-K2O rates (kg/acre) based on general Telangana/Vikaspedia guides.
// Always verify against current PJTSAU Vyavasaya Panchangam / soil test / AEO-KVK advice.
const RATES = {
  paddy: {
    label: { en: "Paddy", te: "వరి" },
    variants: {
      low: {
        label: { en: "Lower N rate (48-24-20)", te: "తక్కువ నత్రజని (48-24-20)" },
        npk: [48, 24, 20],
        splits: [
          { stage: { en: "At transplanting", te: "నాట్లు వేసేటప్పుడు" }, n: 0.33, p: 1, k: 0.5 },
          { stage: { en: "Active tillering", te: "పిలకల దశ" }, n: 0.33, p: 0, k: 0 },
          { stage: { en: "Panicle initiation", te: "కంకి ఏర్పడే దశ" }, n: 0.34, p: 0, k: 0.5 },
        ],
      },
      high: {
        label: { en: "Higher N rate (60-24-20)", te: "ఎక్కువ నత్రజని (60-24-20)" },
        npk: [60, 24, 20],
        splits: [
          { stage: { en: "At transplanting", te: "నాట్లు వేసేటప్పుడు" }, n: 0.33, p: 1, k: 0.5 },
          { stage: { en: "Active tillering", te: "పిలకల దశ" }, n: 0.33, p: 0, k: 0 },
          { stage: { en: "Panicle initiation", te: "కంకి ఏర్పడే దశ" }, n: 0.34, p: 0, k: 0.5 },
        ],
      },
    },
  },
  cotton: {
    label: { en: "Cotton (Bt / Hybrid)", te: "పత్తి (Bt / హైబ్రిడ్)" },
    variants: {
      standard: {
        label: { en: "General (48-24-24)", te: "సాధారణ (48-24-24)" },
        npk: [48, 24, 24],
        splits: [
          { stage: { en: "Basal / Sowing", te: "విత్తేటప్పుడు" }, n: 0.25, p: 1, k: 0.25 },
          { stage: { en: "30 days (Square formation)", te: "30 రోజులు (మొగ్గ దశ)" }, n: 0.25, p: 0, k: 0.25 },
          { stage: { en: "60 days (Flowering)", te: "60 రోజులు (పూత దశ)" }, n: 0.25, p: 0, k: 0.25 },
          { stage: { en: "90 days (Boll development)", te: "90 రోజులు (కాయ దశ)" }, n: 0.25, p: 0, k: 0.25 },
        ],
      },
    },
  },
  maize: {
    label: { en: "Maize", te: "మొక్కజొన్న" },
    variants: {
      kharif: {
        label: { en: "Kharif (72-24-20)", te: "ఖరీఫ్ / వానాకాలం (72-24-20)" },
        npk: [72, 24, 20],
        splits: [
          { stage: { en: "Basal / Sowing", te: "విత్తేటప్పుడు" }, n: 0.33, p: 1, k: 1 },
          { stage: { en: "Knee-high (~30 days)", te: "మోకాలి ఎత్తు (~30 రోజులు)" }, n: 0.33, p: 0, k: 0 },
          { stage: { en: "Tasseling (~50 days)", te: "పూత దశ (~50 రోజులు)" }, n: 0.34, p: 0, k: 0 },
        ],
      },
      rabi: {
        label: { en: "Rabi (80-32-32)", te: "రబీ / యాసంగి (80-32-32)" },
        npk: [80, 32, 32],
        splits: [
          { stage: { en: "Basal / Sowing", te: "విత్తేటప్పుడు" }, n: 0.33, p: 1, k: 1 },
          { stage: { en: "Knee-high (~30 days)", te: "మోకాలి ఎత్తు (~30 రోజులు)" }, n: 0.33, p: 0, k: 0 },
          { stage: { en: "Tasseling (~50 days)", te: "పూత దశ (~50 రోజులు)" }, n: 0.34, p: 0, k: 0 },
        ],
      },
    },
  },
  chilli: {
    label: { en: "Chilli", te: "మిరప" },
    variants: {
      rainfed: {
        label: { en: "Rainfed (24-16-20)", te: "వర్షాధారం (24-16-20)" },
        npk: [24, 16, 20],
        splits: [
          { stage: { en: "Basal / Transplanting", te: "నాట్లు వేసేటప్పుడు" }, n: 0.34, p: 1, k: 0.5 },
          { stage: { en: "30 days", te: "30 రోజులు" }, n: 0.33, p: 0, k: 0.25 },
          { stage: { en: "60 days", te: "60 రోజులు" }, n: 0.33, p: 0, k: 0.25 },
        ],
      },
      irrigated: {
        label: { en: "Irrigated (121-24-49)", te: "నీటిపారుదల (121-24-49)" },
        npk: [121, 24, 49],
        splits: [
          { stage: { en: "Basal / Transplanting", te: "నాట్లు వేసేటప్పుడు" }, n: 0.34, p: 1, k: 0.5 },
          { stage: { en: "30 days", te: "30 రోజులు" }, n: 0.33, p: 0, k: 0.25 },
          { stage: { en: "60 days", te: "60 రోజులు" }, n: 0.33, p: 0, k: 0.25 },
        ],
      },
    },
  },
};

function calcFertilizers([n, p, k], totalAcres) {
  const dap = (p / 0.46) * totalAcres;
  const nFromDap = dap * 0.18;
  const urea = Math.max(0, (n * totalAcres - nFromDap) / 0.46);
  const mop = (k / 0.6) * totalAcres;
  return { urea, dap, mop };
}

const fmt = (val) => (val > 0.05 ? `${val.toFixed(1)} kg` : "-");

export default function FertilizerCalculator({ language = "en" }) {
  const te = language === "te";
  const [crop, setCrop] = useState("paddy");
  const [variant, setVariant] = useState("low");
  const [acres, setAcres] = useState("1");
  const [guntas, setGuntas] = useState("0");

  const cropObj = RATES[crop];
  const variantKeys = Object.keys(cropObj.variants);
  const activeVariantKey = variantKeys.includes(variant) ? variant : variantKeys[0];
  const activeVariant = cropObj.variants[activeVariantKey];

  const totalAcres = useMemo(() => {
    const a = Math.max(0, Number(acres) || 0);
    const g = Math.max(0, Number(guntas) || 0);
    return a + g / 40;
  }, [acres, guntas]);

  const rows = useMemo(() => {
    const [nTotal, pTotal, kTotal] = activeVariant.npk;
    return activeVariant.splits.map((s) => ({
      stage: te ? s.stage.te : s.stage.en,
      ...calcFertilizers([nTotal * s.n, pTotal * s.p, kTotal * s.k], totalAcres),
    }));
  }, [activeVariant, totalAcres, te]);

  const totals = useMemo(() => {
    return rows.reduce(
      (acc, r) => ({
        urea: acc.urea + r.urea,
        dap: acc.dap + r.dap,
        mop: acc.mop + r.mop,
      }),
      { urea: 0, dap: 0, mop: 0 }
    );
  }, [rows]);

  function handleCropChange(nextCrop) {
    setCrop(nextCrop);
    setVariant(Object.keys(RATES[nextCrop].variants)[0]);
  }

  return (
    <section className="mx-auto my-6 max-w-3xl px-4 print:hidden">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-bold text-emerald-900">
          🧮 {te ? "ఎరువుల లెక్కల యంత్రం" : "Fertilizer Calculator"}
        </h2>

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-semibold">
            {te ? "పంట" : "Crop"}
            <select
              value={crop}
              onChange={(e) => handleCropChange(e.target.value)}
              className="mt-1 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3"
            >
              {Object.entries(RATES).map(([id, obj]) => (
                <option key={id} value={id}>
                  {te ? obj.label.te : obj.label.en}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-semibold">
            {te ? "రకం / సీజన్" : "Type / season"}
            <select
              value={activeVariantKey}
              onChange={(e) => setVariant(e.target.value)}
              className="mt-1 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3"
            >
              {Object.entries(cropObj.variants).map(([id, v]) => (
                <option key={id} value={id}>
                  {te ? v.label.te : v.label.en}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-semibold">
            {te ? "ఎకరాలు" : "Acres"}
            <input
              type="number"
              min="0"
              step="0.5"
              value={acres}
              onChange={(e) => setAcres(e.target.value)}
              className="mt-1 min-h-12 w-full rounded-xl border border-slate-300 px-3"
            />
          </label>

          <label className="block text-sm font-semibold">
            {te ? "గుంటలు (40 గుంటలు = 1 ఎకరం)" : "Guntas (40 guntas = 1 acre)"}
            <input
              type="number"
              min="0"
              max="39"
              step="1"
              value={guntas}
              onChange={(e) => setGuntas(e.target.value)}
              className="mt-1 min-h-12 w-full rounded-xl border border-slate-300 px-3"
            />
          </label>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[360px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b bg-emerald-50 text-emerald-950">
                <th className="p-2.5 font-bold">{te ? "సమయం" : "When"}</th>
                <th className="p-2.5 font-bold">{te ? "యూరియా" : "Urea"}</th>
                <th className="p-2.5 font-bold">DAP</th>
                <th className="p-2.5 font-bold">{te ? "MOP (పొటాష్)" : "MOP (potash)"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r, i) => (
                <tr key={i}>
                  <td className="p-2.5 font-medium text-slate-800">{r.stage}</td>
                  <td className="p-2.5">{fmt(r.urea)}</td>
                  <td className="p-2.5">{fmt(r.dap)}</td>
                  <td className="p-2.5">{fmt(r.mop)}</td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-bold text-slate-900">
                <td className="p-2.5">{te ? "మొత్తం" : "Total"}</td>
                <td className="p-2.5">{fmt(totals.urea)}</td>
                <td className="p-2.5">{fmt(totals.dap)}</td>
                <td className="p-2.5">{fmt(totals.mop)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-5 text-amber-950">
          ⚠️{" "}
          {te
            ? "ఇవి సాధారణ సుమారు మోతాదులు మాత్రమే, ఖచ్చితమైన సిఫార్సు కాదు. నేల పరీక్ష ఫలితాలు మరియు మీ AEO/KVK సలహాను ముందుగా పాటించండి. SSP లేదా కాంప్లెక్స్ ఎరువులు వాడితే ఈ పరిమాణాలు మారుతాయి."
            : "Approximate general doses, not a prescription. Soil test results and your AEO/KVK advice come first. If you use SSP or complex fertilizers, these amounts change."}
        </p>
      </div>
    </section>
  );
}