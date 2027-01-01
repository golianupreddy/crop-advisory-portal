import { useMemo, useState } from "react";
import { cropCategories, popularCrops } from "../data/crops";

export default function CropPicker({ language = "en", value, onChange }) {
  const [category, setCategory] = useState("Popular");
  const [search, setSearch] = useState("");
  const te = language === "te";
  const all = cropCategories.flatMap(group =>
    group.crops.map(crop => ({ ...crop, category: group.id }))
  );
  const matches = useMemo(() => {
    const query = search.trim().toLowerCase();
    let list = all;
    if (category === "Popular") {
      list = all.filter(c => popularCrops.includes(c.id));
    } else if (category !== "All" && category !== "Other") {
      list = all.filter(c => c.category === category);
    }
    if (!query) return list;
    // A search looks through every crop, not only the selected tab.
    return all.filter(c =>
      `${c.en} ${c.te} ${c.keywords}`.toLowerCase().includes(query)
    );
  }, [category, search, all]);

  const groups = [
    { id: "Popular", en: "Popular", te: "తరచుగా ఎంచుకునేవి" },
    { id: "All", en: "All", te: "అన్ని" },
    ...cropCategories,
  ];

  return (
    <div className="space-y-3">
      <label className="block text-base font-bold">
        {te ? "పంటను ఎంచుకోండి" : "Choose crop"}
      </label>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder={te ? "పంట కోసం వెతకండి" : "Search crops"}
        className="w-full rounded-xl border p-3 text-base"
        aria-label={te ? "పంట కోసం వెతకండి" : "Search crops"}
      />
      <div className="flex gap-2 overflow-x-auto pb-1">
        {groups.map(g => (
          <button type="button" key={g.id} onClick={() => setCategory(g.id)}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${category === g.id ? "bg-emerald-700 text-white" : "bg-emerald-50 text-emerald-900"}`}>
            {te ? g.te : g.en}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2">
        {matches.map(c => (
          <button type="button" key={c.id} onClick={() => onChange(c.en)}
            className={`min-h-14 rounded-xl border px-3 py-2 text-left ${value === c.en ? "border-emerald-700 bg-emerald-50" : "border-slate-200 bg-white"}`}>
            <span className="block font-semibold">{te ? c.te : c.en}</span>
            {te && <span className="text-xs text-slate-500">{c.en}</span>}
          </button>
        ))}
      </div>
      <label className="block text-sm font-semibold">
        {te ? "పంట జాబితాలో లేకపోతే పేరు నమోదు చేయండి" : "Crop not listed? Enter its name"}
        <input value={value && !all.some(c => c.en === value) ? value : ""}
          onChange={e => onChange(e.target.value)}
          placeholder={te ? "ఇతర పంట పేరు" : "Other crop"}
          className="mt-1 min-h-12 w-full rounded-xl border p-3" />
      </label>
    </div>
  );
}