import { useMemo, useState } from "react";

function getDate(item) {
  const value =
    item.createdAt ?? item.timestamp ?? item.date ?? item.savedAt ?? "";
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function getCrop(item) {
  return item.crop ?? item.crop_name ?? item.input?.crop ?? "";
}

function getProblem(item) {
  return (
    item.problem ??
    item.disease_or_pest ??
    item.result?.disease_or_pest ??
    item.advisory?.disease_or_pest ??
    item.summary ??
    item.result?.summary ??
    item.advisory?.summary ??
    ""
  );
}

function getAdvisory(item) {
  return item.advisory ?? item.result ?? item;
}

function getId(item, index) {
  return String(item.id ?? item.createdAt ?? item.timestamp ?? index);
}

function formatDate(item, locale) {
  const date = getDate(item);
  return date
    ? new Intl.DateTimeFormat(locale, {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(date)
    : "";
}

function getConfidence(item) {
  const advisory = getAdvisory(item);
  return item.confidence_level ?? advisory.confidence_level ?? "";
}

function confidenceLabel(value, isTe) {
  const labels = {
    low: isTe ? "తక్కువ నమ్మకం" : "Low confidence",
    medium: isTe ? "మధ్యస్థ నమ్మకం" : "Medium confidence",
    high: isTe ? "ఎక్కువ నమ్మకం" : "High confidence"
  };
  return labels[String(value).toLowerCase()] || (value || (isTe ? "తెలియదు" : "Not provided"));
}

function getImage(item) {
  // Use a thumbnail URL only if your app stores one.
  // Do not generate a data URL or persist large uploaded images here.
  return item.thumbnailUrl ?? item.thumbnail_url ?? item.imageUrl ?? "";
}

function shareText(item, isTe) {
  const crop = getCrop(item);
  const problem = getProblem(item);
  const date = formatDate(item, isTe ? "te-IN" : "en-IN");
  const advisory = getAdvisory(item);
  const summary = advisory.summary ?? "";

  return [
    isTe ? "పంట సలహా రికార్డు" : "Crop advisory record",
    crop && `${isTe ? "పంట" : "Crop"}: ${crop}`,
    problem && `${isTe ? "సమస్య" : "Problem"}: ${problem}`,
    date && `${isTe ? "తేదీ" : "Date"}: ${date}`,
    summary,
    isTe
      ? "చర్యకు ముందు AEO/ADA/KVK వద్ద నిర్ధారించండి."
      : "Verify with AEO/ADA/KVK before taking action."
  ]
    .filter(Boolean)
    .join("\n");
}

function whatsappUrl(item, isTe) {
  return `https://wa.me/?text=${encodeURIComponent(shareText(item, isTe))}`;
}

export default function HistoryPanel({
  language = "en",
  items = [],
  onItemsChange,
  onView
}) {
  const isTe = language === "te";
  const [query, setQuery] = useState("");
  const [cropFilter, setCropFilter] = useState("");
  const [compareMode, setCompareMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  const safeItems = Array.isArray(items) ? items : [];

  const crops = useMemo(
    () => [...new Set(safeItems.map(getCrop).filter(Boolean))].sort(),
    [safeItems]
  );

  const visibleItems = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();

    return safeItems
      .map((item, index) => ({ item, index, id: getId(item, index) }))
      .filter(({ item }) => {
        const matchesCrop = !cropFilter || getCrop(item) === cropFilter;
        const text = `${getCrop(item)} ${getProblem(item)}`.toLocaleLowerCase();
        return matchesCrop && (!needle || text.includes(needle));
      })
      .sort((a, b) => {
        const dateA = getDate(a.item)?.getTime() ?? 0;
        const dateB = getDate(b.item)?.getTime() ?? 0;
        return dateB - dateA;
      });
  }, [safeItems, query, cropFilter]);

  const selectedItems = selectedIds
    .map((id) => visibleItems.find((entry) => entry.id === id)?.item)
    .filter(Boolean)
    .slice(0, 2);

  function updateItems(next) {
    onItemsChange?.(next);
  }

  function deleteItem(targetId) {
    const next = safeItems.filter(
      (item, index) => getId(item, index) !== targetId
    );
    updateItems(next);
    setSelectedIds((current) => current.filter((id) => id !== targetId));
  }

  function clearAll() {
    if (!window.confirm(isTe ? "మొత్తం చరిత్రను తొలగించాలా?" : "Clear all saved advisories?")) {
      return;
    }
    updateItems([]);
    setSelectedIds([]);
  }

  function toggleCompare(id) {
    setSelectedIds((current) => {
      if (current.includes(id)) return current.filter((entry) => entry !== id);
      if (current.length >= 2) return [current[1], id];
      return [...current, id];
    });
  }

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">
            {isTe ? "సలహా చరిత్ర" : "Advisory history"}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {isTe
              ? `${safeItems.length} సేవ్ చేసిన రికార్డులు`
              : `${safeItems.length} saved record${safeItems.length === 1 ? "" : "s"}`}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setCompareMode((value) => !value);
              setSelectedIds([]);
            }}
            className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium"
          >
            {compareMode
              ? isTe ? "పోలిక ఆపండి" : "Exit compare"
              : isTe ? "పోల్చండి" : "Compare"}
          </button>

          {safeItems.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="min-h-11 rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-700"
            >
              {isTe ? "అన్నీ తొలగించు" : "Clear all"}
            </button>
          )}
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_12rem]">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={isTe ? "పంట లేదా సమస్య వెతకండి…" : "Search crop or problem…"}
          className="rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm"
        />
        <select
          value={cropFilter}
          onChange={(event) => setCropFilter(event.target.value)}
          aria-label={isTe ? "పంట ప్రకారం వడపోత" : "Filter by crop"}
          className="rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm"
        >
          <option value="">{isTe ? "అన్ని పంటలు" : "All crops"}</option>
          {crops.map((crop) => (
            <option key={crop} value={crop}>{crop}</option>
          ))}
        </select>
      </div>

      {compareMode && (
        <p className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-950">
          {isTe
            ? "పోల్చడానికి రెండు రికార్డులను ఎంచుకోండి."
            : `Select two records to compare. Selected: ${selectedIds.length}/2.`}
        </p>
      )}

      {selectedItems.length === 2 && compareMode && (
        <CompareView items={selectedItems} language={language} />
      )}

      <div className="mt-4 space-y-3">
        {visibleItems.map(({ item, id }) => {
          const crop = getCrop(item);
          const problem = getProblem(item);
          const confidence = getConfidence(item);
          const image = getImage(item);
          const checked = selectedIds.includes(id);

          return (
            <article
              key={id}
              className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
            >
              {image ? (
                <img
                  src={image}
                  alt=""
                  loading="lazy"
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-green-50 text-2xl"
                >
                  🌱
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold text-slate-900">
                    {crop || (isTe ? "తెలియని పంట" : "Crop not specified")}
                  </h2>
                  {confidence && (
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
                      {confidenceLabel(confidence, isTe)}
                    </span>
                  )}
                </div>

                <p className="mt-1 line-clamp-2 text-sm text-slate-700">
                  {problem || (isTe ? "సమస్య వివరాలు లేవు" : "No problem label saved")}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {formatDate(item, isTe ? "te-IN" : "en-IN")}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {compareMode && (
                    <label className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCompare(id)}
                        aria-label={isTe ? "పోలికకు ఎంచుకోండి" : "Select for comparison"}
                      />
                      {isTe ? "పోల్చు" : "Compare"}
                    </label>
                  )}

                  {onView && (
                    <button
                      type="button"
                      onClick={() => onView(item)}
                      className="min-h-11 rounded-lg border border-green-700 px-3 py-2 text-sm font-medium text-green-800"
                    >
                      {isTe ? "చూడండి" : "View"}
                    </button>
                  )}

                  <a
                    href={whatsappUrl(item, isTe)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center rounded-lg bg-green-700 px-3 py-2 text-sm font-medium text-white"
                  >
                    {isTe ? "WhatsAppలో పంచుకోండి" : "Share"}
                  </a>

                  <button
                    type="button"
                    onClick={() => deleteItem(id)}
                    className="min-h-11 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700"
                  >
                    {isTe ? "తొలగించు" : "Delete"}
                  </button>
                </div>
              </div>
            </article>
          );
        })}

        {visibleItems.length === 0 && (
          <p className="rounded-xl bg-white p-5 text-sm text-slate-600">
            {isTe ? "రికార్డులు కనబడలేదు." : "No matching saved advisories."}
          </p>
        )}
      </div>
    </section>
  );
}

function CompareView({ items, language }) {
  const isTe = language === "te";
  const labels = {
    symptoms: isTe ? "లక్షణాలు" : "Symptoms",
    organic: isTe ? "సేంద్రీయ / బయో" : "Organic / bio",
    chemical: isTe ? "రసాయన భద్రత" : "Chemical safety",
    plan: isTe ? "7 రోజుల ప్రణాళిక" : "7-day plan"
  };

  return (
    <section className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <h2 className="px-4 pt-4 font-bold">
        {isTe ? "సలహాల పోలిక" : "Advisory comparison"}
      </h2>

      <div className="grid min-w-[40rem] grid-cols-2 divide-x divide-slate-200">
        {items.map((item, index) => {
          const advisory = getAdvisory(item);
          const chemical = advisory.chemical_control ?? {};
          const steps = Array.isArray(advisory.seven_day_plan)
            ? advisory.seven_day_plan
            : [];

          return (
            <div key={getId(item, index)} className="p-4">
              <p className="mb-3 font-semibold">
                {getCrop(item) || (isTe ? "పంట" : "Crop")} — {getProblem(item) || "—"}
              </p>

              <CompareField
                label={labels.symptoms}
                value={advisory.symptoms ?? advisory.visual_observations}
              />
              <CompareField
                label={labels.organic}
                value={advisory.organic_control}
              />
              <CompareField
                label={labels.chemical}
                value={[
                  chemical.active_ingredient &&
                    `${isTe ? "క్రియాశీల పదార్థం" : "Active ingredient"}: ${chemical.active_ingredient}`,
                  chemical.dosage_per_acre
                    ? `${isTe ? "మోతాదు" : "Dose"}: ${chemical.dosage_per_acre}`
                    : isTe
                      ? "మోతాదు ఇవ్వబడలేదు. పిచికారీకి ముందు AEO/ADA/KVK వద్ద నిర్ధారించండి."
                      : "No dose provided. Verify with AEO/ADA/KVK before spraying.",
                  chemical.safety_notes
                ]
                  .filter(Boolean)
                  .join("\n")}
              />
              <CompareField
                label={labels.plan}
                value={steps.length ? steps : advisory.seven_day_plan}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

function CompareField({ label, value }) {
  let text = "—";
  if (Array.isArray(value)) {
    text = value
      .map((entry) => {
        if (typeof entry === "string") return entry;
        if (!entry || typeof entry !== "object") return String(entry ?? "");
        return entry.day
          ? `${entry.day}: ${entry.task ?? entry.action ?? JSON.stringify(entry)}`
          : entry.task ?? entry.action ?? JSON.stringify(entry);
      })
      .filter(Boolean)
      .join("\n");
  } else if (value && typeof value === "object") {
    text = Object.values(value).filter(Boolean).join("\n") || "—";
  } else if (value) {
    text = String(value);
  }

  return (
    <div className="border-t border-slate-100 py-3">
      <h3 className="text-sm font-semibold text-slate-800">{label}</h3>
      <p className="mt-1 whitespace-pre-line text-sm text-slate-600">{text}</p>
    </div>
  );
}