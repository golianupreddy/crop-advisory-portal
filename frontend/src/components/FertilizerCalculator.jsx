import { useState } from "react";

// Approximate doses in kg per acre: n, p (P2O5), k (K2O).
// Review with your AEO/KVK against the current PJTSAU Vyavasaya Panchangam.
// splits: [timing key, share of N, share of K]. All P (as DAP) goes in the first dose.
const PADDY_SPLITS = [["planting", 1 / 3, 0.5], ["tillering", 1 / 3, 0], ["panicle", 1 / 3, 0.5]];
const COTTON_SPLITS = [["sowing", 0, 0], ...["d20", "d40", "d60", "d80"].map((d) => [d, 0.25, 0.25])];
const CHILLI_SPLITS = ["planting", "d30", "d51", "d72"].map((d) => [d, 0.25, 0.25]);
const MAIZE_SPLITS = [["sowing", 1 / 3, 1], ["knee", 1 / 3, 0], ["flower", 1 / 3, 0]];

const CROPS = {
  paddy: { en: "Paddy", te: "వరి", splits: PADDY_SPLITS, types: [
    { en: "Lower nitrogen rate", te: "తక్కువ నత్రజని మోతాదు", n: 48, p: 24, k: 20 },
    { en: "Higher nitrogen rate", te: "ఎక్కువ నత్రజని మోతాదు", n: 60, p: 24, k: 20 }] },
  cotton: { en: "Cotton", te: "పత్తి", splits: COTTON_SPLITS, types: [
    { en: "Bt / hybrid", te: "బి.టి / హైబ్రిడ్", n: 48, p: 24, k: 24 }] },
  chilli: { en: "Chilli", te: "మిరప", splits: CHILLI_SPLITS, types: [
    { en: "Irrigated", te: "నీటి వసతి", n: 121, p: 24, k: 49 },
    { en: "Rainfed", te: "వర్షాధారం", n: 24, p: 16, k: 20 }] },
  maize: { en: "Maize", te: "మొక్కజొన్న", splits: MAIZE_SPLITS, types: [
    { en: "Kharif (Vanakalam)", te: "ఖరీఫ్ (వానాకాలం)", n: 72, p: 24, k: 20 },
    { en: "Rabi (Yasangi)", te: "రబీ (యాసంగి)", n: 80, p: 32, k: 32 }] },
};

const L = {
  en: { title: "Fertilizer calculator", crop: "Crop", type: "Type / season", acres: "Acres", guntas: "Guntas", total: "Total", when: "When", urea: "Urea", dap: "DAP", mop: "MOP (potash)",
    invalid: "Enter a land area above zero.", bags: "bags", bagNote: "Bag sizes: urea 45 kg, DAP and MOP 50 kg. Check the size printed on your bag.",
    note: "Approximate general doses, not a prescription. Soil test results and your AEO/KVK advice come first. If you use SSP or complex fertilizers, these amounts change.",
    sowing: "At sowing", planting: "At transplanting", tillering: "Active tillering", panicle: "Panicle initiation", knee: "Knee-high stage", flower: "Flowering",
    d20: "20 days after sowing", d40: "40 days after sowing", d60: "60 days after sowing", d80: "80 days after sowing",
    d30: "30 days after planting", d51: "About 51 days after planting", d72: "About 72 days after planting" },
  te: { title: "ఎరువుల లెక్కింపు", crop: "పంట", type: "రకం / కాలం", acres: "ఎకరాలు", guntas: "గుంటలు", total: "మొత్తం", when: "ఎప్పుడు", urea: "యూరియా", dap: "డీఏపీ (DAP)", mop: "పొటాష్ (MOP)",
    invalid: "సున్నా కంటే ఎక్కువ విస్తీర్ణం నమోదు చేయండి.", bags: "బస్తాలు", bagNote: "బస్తా బరువు: యూరియా 45 కిలోలు, డీఏపీ, MOP 50 కిలోలు. మీ బస్తాపై ముద్రించిన బరువు చూడండి.",
    note: "ఇవి సుమారు సాధారణ మోతాదులు మాత్రమే. భూసార పరీక్ష ఫలితాలు, మీ AEO/KVK సలహాకే ప్రాధాన్యం ఇవ్వండి. SSP లేదా కాంప్లెక్స్ ఎరువులు వాడితే ఈ పరిమాణాలు మారుతాయి.",
    sowing: "విత్తే సమయంలో", planting: "నాటే సమయంలో", tillering: "పిలకల దశ", panicle: "అంకురం ఏర్పడే దశ", knee: "మోకాలు ఎత్తు దశ", flower: "పూత దశ",
    d20: "విత్తిన 20 రోజులకు", d40: "విత్తిన 40 రోజులకు", d60: "విత్తిన 60 రోజులకు", d80: "విత్తిన 80 రోజులకు",
    d30: "నాటిన 30 రోజులకు", d51: "నాటిన సుమారు 51 రోజులకు", d72: "నాటిన సుమారు 72 రోజులకు" },
};

export function schedule(dose, splits, area) {
  const dap = dose.p / 0.46;
  const dapN = dap * 0.18;
  const [, firstN] = splits[0];
  // Nitrogen already in DAP is subtracted so it is not applied twice.
  const firstDoseN = Math.max(dose.n * firstN, dapN);
  const restShare = 1 - firstN;
  return splits.map(([when, n, k], i) => ({
    when,
    urea: (area * (i === 0 ? firstDoseN - dapN : ((dose.n - firstDoseN) * n) / restShare)) / 0.46,
    dap: i === 0 ? area * dap : 0,
    mop: (area * dose.k * k) / 0.6,
  }));
}

export default function FertilizerCalculator({ language = "en", embedded = false, initialCrop }) {
  const [crop, setCrop] = useState(CROPS[initialCrop] ? initialCrop : "paddy");
  const [type, setType] = useState(0);
  const [acres, setAcres] = useState("1");
  const [guntas, setGuntas] = useState("0");
  const lang = language === "te" ? "te" : "en";
  const t = L[lang];
  const info = CROPS[crop];
  const area = Math.max(0, Number(acres) || 0) + Math.max(0, Number(guntas) || 0) / 40;
  const rows = schedule(info.types[type] || info.types[0], info.splits, area);
  const sum = (key) => rows.reduce((total, r) => total + r[key], 0);
  // Bag sizes: urea 45 kg, DAP and MOP 50 kg.
  const amt = (v, bag) => (v > 0.05
    ? <>{v.toFixed(1)} kg<span className="block text-xs text-slate-600">≈ {(v / bag).toFixed(2)} {t.bags}</span></>
    : "-");
  const field = "mt-1 min-h-12 w-full rounded-xl border bg-white p-3";

  return (
    <section className={embedded ? "" : "mx-auto my-6 max-w-3xl px-4 print:hidden"}>
      <div className="space-y-3 rounded-2xl border bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold text-emerald-900">🧮 {t.title}</h2>
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-semibold">{t.crop}
            <select className={field} value={crop} onChange={(e) => { setCrop(e.target.value); setType(0); }}>
              {Object.entries(CROPS).map(([id, c]) => <option key={id} value={id}>{c[lang]}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">{t.type}
            <select className={field} value={type} onChange={(e) => setType(Number(e.target.value))}>
              {info.types.map((v, i) => <option key={i} value={i}>{v[lang]}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">{t.acres}
            <input className={field} type="number" min="0" step="1" inputMode="decimal" value={acres} onChange={(e) => setAcres(e.target.value)} />
          </label>
          <label className="text-sm font-semibold">{t.guntas}
            <input className={field} type="number" min="0" max="39" step="1" inputMode="numeric" value={guntas} onChange={(e) => setGuntas(e.target.value)} />
          </label>
        </div>

        {area > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr className="border-b">
                {[t.when, t.urea, t.dap, t.mop].map((h) => <th key={h} className="p-2">{h}</th>)}
              </tr></thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.when} className="border-b">
                    <td className="p-2">{t[r.when]}</td>
                    <td className="p-2">{amt(r.urea, 45)}</td><td className="p-2">{amt(r.dap, 50)}</td><td className="p-2">{amt(r.mop, 50)}</td>
                  </tr>
                ))}
                <tr className="font-bold">
                  <td className="p-2">{t.total}</td>
                  <td className="p-2">{amt(sum("urea"), 45)}</td><td className="p-2">{amt(sum("dap"), 50)}</td><td className="p-2">{amt(sum("mop"), 50)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : <p role="status">{t.invalid}</p>}

        <p className="text-xs leading-5 text-slate-600">{t.bagNote}</p>
        <p className="text-xs leading-5 text-amber-900">⚠️ {t.note}</p>
      </div>
    </section>
  );
}