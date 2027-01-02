import { useEffect, useRef, useState } from "react";
import CropPicker from "./CropPicker";
import LocationControl from "./LocationControl";
import WeatherSummary from "./WeatherSummary";
import VoiceInput from "./VoiceInput";
import PhotoInput from "./PhotoInput";
import AdvisoryResult from "./AdvisoryResult";
import { fetchWeather, submitAdvisory, submitVisionAdvisory } from "../api";
import { loadLocation, saveLocation } from "../storage";

// The value is sent to the backend in English; only the label changes with language.
const SOILS = [
  { value: "Clay Loam", te: "బంకమట్టి (క్లే లోమ్)" },
  { value: "Black Cotton", te: "నల్లరేగడి" },
  { value: "Red Loam", te: "ఎర్ర నేల" },
  { value: "Alluvial", te: "ఒండ్రు మట్టి" },
  { value: "Sandy", te: "ఇసుక నేల" },
];
const STAGES = [
  { value: "Nursery / Sowing", te: "నారుమడి / విత్తే దశ" },
  { value: "Vegetative / Tillering", te: "పెరుగుదల / పిలకల దశ" },
  { value: "Flowering", te: "పూత దశ" },
  { value: "Fruiting / Harvest", te: "కాయ / కోత దశ" },
];

// History is owned by App (one list, one storage key), so the History tab always matches.
// onAdvisoryCreated(entry) is called after each successful advisory.
// viewEntry opens a saved advisory again, for example from the History tab.
export default function AdvisoryForm({ language = "en", history = [], onAdvisoryCreated, viewEntry = null, onOpenTool }) {
  const te = language === "te";
  const [crop, setCrop] = useState("");
  const [location, setLocation] = useState(loadLocation);
  const [soil, setSoil] = useState("");
  const [stage, setStage] = useState("");
  const [problem, setProblem] = useState("");
  const [weather, setWeather] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [result, setResult] = useState(null);
  // The crop the result was made for. Editing the crop box later must not change curated matching.
  const [resultCrop, setResultCrop] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const resultRef = useRef(null);

  useEffect(() => {
    if (!viewEntry) return;
    setResult(viewEntry.result);
    setResultCrop(viewEntry.crop || "");
    setError("");
  }, [viewEntry]);

  useEffect(() => {
    if (result && typeof resultRef.current?.scrollIntoView === "function") {
      resultRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  function updateLocation(value) {
    setLocation(value);
    saveLocation(value);
  }

  async function loadWeather(latitude, longitude) {
    try {
      setWeather(await fetchWeather(latitude, longitude));
    } catch {
      setWeather(null);
    }
  }

  function addVoice(text) {
    setProblem((previous) => (previous ? `${previous} ${text}` : text));
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setError("");
    if (!crop.trim() || problem.trim().length < 3) {
      setError(te ? "పంట, సమస్య వివరాలు నమోదు చేయండి." : "Enter a crop and describe the problem.");
      return;
    }
    const payload = {
      language,
      crop: crop.trim(),
      location: location.trim(),
      soil_type: soil,
      growth_stage: stage,
      problem: problem.trim(),
      weather,
    };

    setBusy(true);
    try {
      const data = photo
        ? await submitVisionAdvisory(payload, photo)
        : await submitAdvisory(payload);
      setResult(data);
      setResultCrop(payload.crop);
      try {
        onAdvisoryCreated?.({
          id: String(Date.now()),
          createdAt: new Date().toISOString(),
          crop: payload.crop,
          location: payload.location,
          problem: payload.problem,
          language,
          result: data,
        });
      } catch {
        // A saving problem must never hide an advisory that was generated.
      }
    } catch (e) {
      setError(e.message || (te ? "సలహా పొందలేకపోయాం." : "Could not get advice."));
    } finally {
      setBusy(false);
    }
  }

  const labels = te
    ? { soil: "నేల రకం", stage: "పంట దశ", problem: "సమస్య / ప్రశ్న", send: "సలహా పొందండి", loading: "సలహా సిద్ధమవుతోంది…", history: "ఇటీవలి సలహాలు" }
    : { soil: "Soil type", stage: "Growth stage", problem: "Problem / question", send: "Get advisory", loading: "Preparing advisory…", history: "Recent advisories" };

  return (
    <div translate="no" className="notranslate mx-auto max-w-3xl space-y-5 px-4 py-5">
      <form onSubmit={submit} className="space-y-5 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
        <CropPicker language={language} value={crop} onChange={setCrop} />
        <LocationControl language={language} location={location} setLocation={updateLocation} onWeather={loadWeather} />
        <WeatherSummary language={language} weather={weather} />

        <label className="block font-bold">
          {labels.soil}
          <select value={soil} onChange={(e) => setSoil(e.target.value)}
            className="mt-1 min-h-12 w-full rounded-xl border p-3">
            <option value="">{te ? "ఎంచుకోండి" : "Select"}</option>
            {SOILS.map((x) => <option key={x.value} value={x.value}>{te ? x.te : x.value}</option>)}
          </select>
        </label>

        <label className="block font-bold">
          {labels.stage}
          <select value={stage} onChange={(e) => setStage(e.target.value)}
            className="mt-1 min-h-12 w-full rounded-xl border p-3">
            <option value="">{te ? "ఎంచుకోండి" : "Select"}</option>
            {STAGES.map((x) => <option key={x.value} value={x.value}>{te ? x.te : x.value}</option>)}
          </select>
        </label>

        <label className="block font-bold">
          {labels.problem}
          <textarea value={problem} onChange={(e) => setProblem(e.target.value)}
            rows={4} maxLength={2000}
            placeholder={te ? "ఆకులు, కాండం లేదా పండ్లలో కనిపించిన మార్పులు వివరించండి" : "Describe what you see on leaves, stems, or fruit"}
            className="mt-1 w-full rounded-xl border p-3" />
        </label>
        <VoiceInput language={language} onTranscript={addVoice} />
        <PhotoInput language={language} onPhotoChange={setPhoto} />

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{error}</p>}
        <button type="submit" disabled={busy} aria-busy={busy}
          className="min-h-14 w-full rounded-xl bg-emerald-700 px-4 text-lg font-bold text-white disabled:opacity-60">
          {busy ? labels.loading : labels.send}
        </button>
      </form>

      {result && (
        <div ref={resultRef} className="scroll-mt-20">
          <AdvisoryResult result={result} language={language} crop={resultCrop} onOpenTool={onOpenTool} />
        </div>
      )}

      {history.length > 0 && (
        <section className="rounded-2xl bg-white p-4">
          <h2 className="mb-3 font-bold">{labels.history}</h2>
          <div className="space-y-2">
            {history.map((item) => (
              <button key={item.id} type="button"
                onClick={() => { setResult(item.result); setResultCrop(item.crop || ""); setError(""); }}
                className="min-h-12 w-full rounded-xl bg-slate-50 p-3 text-left">
                <span className="font-semibold">{item.crop}</span>
                <span className="ml-2 text-sm text-slate-500">{item.location}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}