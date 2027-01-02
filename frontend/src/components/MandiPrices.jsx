import { useCallback, useEffect, useState } from "react";
import { fetchMandiPrices } from "../api";
import { MandiSummaryCard, PinButton, SavedChip, SavedEmpty } from "./MandiExtras";
import { useWatchlist } from "../utils/watchlist";

const CACHE_KEY = "cropadvisor.mandi-prices.v1";

const DISTRICTS = [
  ["Nalgonda", "నల్గొండ"],
  ["Miryalaguda", "మిర్యాలగూడ"],
  ["Suryapet", "సూర్యాపేట"],
  ["Warangal", "వరంగల్"],
  ["Khammam", "ఖమ్మం"],
  ["Hyderabad", "హైదరాబాద్"],
];

const CROPS = [
  ["Paddy", "వరి"],
  ["Cotton", "పత్తి"],
  ["Chilli", "మిర్చి"],
  ["Maize", "మొక్కజొన్న"],
  ["Red Gram", "కందులు"],
];

const text = {
  en: {
    title: "Telangana Mandi Prices",
    district: "District",
    crop: "Crop",
    allDistricts: "All districts",
    allCrops: "All crops",
    refresh: "Refresh prices",
    loading: "Loading live prices…",
    offline: "You’re offline. Showing saved prices if available.",
    empty: "No matching price records were returned.",
    error: "Live prices could not be loaded.",
    saved: "Last saved on",
    market: "Market",
    variety: "Variety",
    date: "Arrival date",
    min: "Min",
    modal: "Modal",
    max: "Max",
    source: "Source",
    noSaved: "No saved price results on this device.",
  },
  te: {
    title: "తెలంగాణ మార్కెట్ ధరలు",
    district: "జిల్లా",
    crop: "పంట",
    allDistricts: "అన్ని జిల్లాలు",
    allCrops: "అన్ని పంటలు",
    refresh: "ధరలను మళ్ళీ పొందండి",
    loading: "ప్రస్తుత ధరలు పొందుతున్నాం…",
    offline: "మీరు ఆఫ్‌లైన్‌లో ఉన్నారు. సేవ్ చేసిన ధరలు ఉంటే చూపిస్తున్నాం.",
    empty: "ఈ ఎంపికలకు సరిపడే ధరల వివరాలు లేవు.",
    error: "ప్రస్తుత ధరలను పొందలేకపోయాం.",
    saved: "చివరిగా సేవ్ చేసిన సమయం",
    market: "మార్కెట్",
    variety: "రకం",
    date: "వచ్చిన తేదీ",
    min: "కనిష్టం",
    modal: "మోడల్",
    max: "గరిష్టం",
    source: "మూలం",
    noSaved: "ఈ పరికరంలో సేవ్ చేసిన ధరలు లేవు.",
  },
};

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
  } catch {
    return null;
  }
}

function money(value) {
  if (value === null || value === undefined || value === "") return "—";
  const number = Number(value);
  return Number.isFinite(number)
    ? `₹${number.toLocaleString("en-IN")}`
    : "—";
}

export default function MandiPrices({ language = "en" }) {
  const lang = String(language).toLowerCase().startsWith("te") ? "te" : "en";
  const t = text[lang];

  const [district, setDistrict] = useState("");
  const [commodity, setCommodity] = useState("");
  const [data, setData] = useState(null);
  const [savedAt, setSavedAt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [online, setOnline] = useState(navigator.onLine);

  const { pinned, isPinned, toggle } = useWatchlist();
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);

    const saved = readSaved();
    if (saved?.data) {
      setData(saved.data);
      setSavedAt(saved.savedAt || "");
    }

    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  const load = useCallback(async () => {
    if (!navigator.onLine) {
      setOnline(false);
      setError("");
      const saved = readSaved();
      if (saved?.data) {
        setData(saved.data);
        setSavedAt(saved.savedAt || "");
      } else {
        setData(null);
      }
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await fetchMandiPrices({ district, commodity, limit: 100 });
      setData(result);
      const timestamp = new Date().toISOString();
      setSavedAt(timestamp);
      try {
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ data: result, savedAt: timestamp })
        );
      } catch {
        // Local storage may be disabled or full; live results still display.
      }
    } catch (err) {
      setError(err?.message || t.error);
      const saved = readSaved();
      if (saved?.data) {
        setData(saved.data);
        setSavedAt(saved.savedAt || "");
      }
    } finally {
      setLoading(false);
    }
  }, [district, commodity, t.error]);

  useEffect(() => {
    if (online) load();
  }, [online, load]);

  const records = data?.records || [];
  const shown = savedOnly ? records.filter((r) => isPinned(r.commodity)) : records;

  return (
    <section className="mx-auto w-full max-w-5xl space-y-4 p-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl font-bold">{t.title}</h1>
        <button
          type="button"
          onClick={load}
          disabled={loading || !online}
          className="rounded-lg bg-green-700 px-4 py-2 text-white disabled:opacity-50"
        >
          {t.refresh}
        </button>
      </header>

      {!online && (
        <p className="rounded-lg bg-amber-100 p-3 text-amber-950">{t.offline}</p>
      )}
      {loading && <p role="status">{t.loading}</p>}
      {error && <p role="alert" className="rounded-lg bg-red-100 p-3">{t.error}</p>}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="space-y-1">
          <span className="block text-sm font-medium">{t.district}</span>
          <select
            value={district}
            onChange={(event) => setDistrict(event.target.value)}
            className="w-full rounded-lg border p-3"
          >
            <option value="">{t.allDistricts}</option>
            {DISTRICTS.map(([en, te]) => (
              <option key={en} value={en}>{lang === "te" ? te : en}</option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="block text-sm font-medium">{t.crop}</span>
          <select
            value={commodity}
            onChange={(event) => setCommodity(event.target.value)}
            className="w-full rounded-lg border p-3"
          >
            <option value="">{t.allCrops}</option>
            {CROPS.map(([en, te]) => (
              <option key={en} value={en}>{lang === "te" ? te : en}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <SavedChip
          active={savedOnly}
          count={pinned.length}
          language={lang}
          onClick={() => setSavedOnly((prev) => !prev)}
        />
      </div>

      {savedAt && (
        <p className="text-sm text-gray-600">
          {t.saved}: {new Date(savedAt).toLocaleString(lang === "te" ? "te-IN" : "en-IN")}
        </p>
      )}

      {shown.length > 0 && <MandiSummaryCard records={shown} language={lang} />}

      {savedOnly && pinned.length === 0 && <SavedEmpty language={lang} />}

      {!loading && shown.length === 0 && !(savedOnly && pinned.length === 0) && (
        <p className="rounded-lg border p-4">
          {data ? t.empty : error ? t.error : t.noSaved}
        </p>
      )}

      <div className="grid gap-3">
        {shown.map((row, index) => (
          <article
            key={`${row.district}-${row.market}-${row.commodity}-${row.arrival_date}-${index}`}
            className="rounded-xl border bg-white p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-semibold">
                  {row.commodity || "—"} · {row.market || "—"}
                </h2>
                <p className="text-sm text-gray-600">{row.district}</p>
              </div>
              <PinButton
                commodity={row.commodity}
                pinned={isPinned(row.commodity)}
                onToggle={toggle}
                language={lang}
              />
            </div>

            <p className="mt-1 text-sm text-gray-600">
              {t.variety}: {row.variety || "—"} · {t.date}: {row.arrival_date || "—"}
            </p>

            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                [t.min, row.min_price],
                [t.modal, row.modal_price],
                [t.max, row.max_price],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg bg-gray-50 p-2">
                  <div className="text-xs text-gray-600">{label}</div>
                  <div className="font-semibold">{money(value)}</div>
                  <div className="text-xs text-gray-500">₹ / quintal</div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {data?.source && (
        <p className="text-xs text-gray-500">
          {t.source}: {data.source}
        </p>
      )}
    </section>
  );
}