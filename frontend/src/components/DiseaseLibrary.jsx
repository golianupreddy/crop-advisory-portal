import { useMemo, useState } from "react";
import {
  diseaseLibrary,
  diseaseLibraryDisclaimer
} from "../data/diseaseLibrary";

const crops = [
  { en: "All crops", te: "అన్ని పంటలు" },
  { en: "Paddy", te: "వరి" },
  { en: "Cotton", te: "పత్తి" },
  { en: "Maize", te: "మొక్కజొన్న" },
  { en: "Chilli", te: "మిరప" },
  { en: "Mango", te: "మామిడి" }
];

export default function DiseaseLibrary({ language = "en" }) {
  const isTe = language === "te";
  const [selectedCrop, setSelectedCrop] = useState("All crops");
  const [query, setQuery] = useState("");

  const visibleCards = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();

    return diseaseLibrary.filter((item) => {
      const matchesCrop =
        selectedCrop === "All crops" || item.crop === selectedCrop;

      const searchableText = [
        item.crop,
        item.cropTe,
        item.name,
        item.nameTe,
        ...item.signs,
        ...item.signsTe
      ]
        .join(" ")
        .toLocaleLowerCase();

      return matchesCrop && searchableText.includes(normalizedQuery);
    });
  }, [selectedCrop, query]);

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-5">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-slate-900">
          {isTe ? "పంట సమస్యల త్వరిత సూచిక" : "Crop problem quick guide"}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {isTe
            ? "సాధారణ లక్షణాలను పోల్చండి; ఇవి నిర్ధారణలు కావు."
            : "Compare common signs; these cards are not diagnoses."}
        </p>
      </div>

      <label className="mb-3 block">
        <span className="sr-only">
          {isTe ? "పంట లేదా సమస్య వెతకండి" : "Search crop or problem"}
        </span>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={
            isTe ? "పంట లేదా సమస్య వెతకండి…" : "Search crop or problem…"
          }
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-200"
        />
      </label>

      <div className="mb-4 flex gap-2 overflow-x-auto pb-2" role="group">
        {crops.map((crop) => {
          const active = crop.en === selectedCrop;
          return (
            <button
              key={crop.en}
              type="button"
              onClick={() => setSelectedCrop(crop.en)}
              aria-pressed={active}
              className={`shrink-0 rounded-full border px-3 py-2 text-sm ${
                active
                  ? "border-green-800 bg-green-800 text-white"
                  : "border-slate-300 bg-white text-slate-800"
              }`}
            >
              {isTe ? crop.te : crop.en}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {visibleCards.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-900">
                {isTe ? item.cropTe : item.crop}
              </span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-700">
                {isTe ? item.categoryTe : item.category}
              </span>
            </div>

            <h3 className="text-base font-bold text-slate-900">
              {isTe ? item.nameTe : item.name}
            </h3>

            <h4 className="mt-3 text-sm font-semibold text-slate-800">
              {isTe ? "సాధారణంగా కనిపించే సూచనలు" : "Common signs to look for"}
            </h4>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {(isTe ? item.signsTe : item.signs).map((sign) => (
                <li key={sign}>{sign}</li>
              ))}
            </ul>

            <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">
              <span className="font-semibold">
                {isTe ? "ఏమి పరిశీలించాలి: " : "What to check: "}
              </span>
              {isTe ? item.checkTe : item.check}
            </p>
          </article>
        ))}
      </div>

      {visibleCards.length === 0 && (
        <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
          {isTe ? "సరిపోలిన కార్డులు లేవు." : "No matching cards found."}
        </p>
      )}

      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">
        {isTe ? diseaseLibraryDisclaimer.te : diseaseLibraryDisclaimer.en}
      </p>
    </section>
  );
}