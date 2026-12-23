import { useState } from "react";
import CropPicker from "./CropPicker";
import LocationControl from "./LocationControl";
import WeatherSummary from "./WeatherSummary";
import VoiceInput from "./VoiceInput";
import PhotoInput from "./PhotoInput";
import AdvisoryResult from "./AdvisoryResult";
import { fetchWeather, submitAdvisory, submitVisionAdvisory } from "../api";

const historyKey = "crop-advisory-history-v2";

export default function AdvisoryForm({ language = "en" }) {
  const te = language === "te";
  const [crop, setCrop] = useState("");
  const [location, setLocation] = useState("");
  const [soil, setSoil] = useState("");
  const [stage, setStage] = useState("");
  const [problem, setProblem] = useState("");
  const [weather, setWeather] = useState(null);
  const [photo, setPhoto] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(() => {
    try { return JSON.parse(localStorage.getItem(historyKey) || "[]"); }
    catch { return []; }
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function loadWeather(latitude, longitude) {
    try {
      setWeather(await fetchWeather(latitude, longitude));
    } catch {
      setWeather(null);
    }
  }

  function addVoice(text) {
    setProblem(previous => previous ? `${previous} ${text}` : text);
  }

  async function submit(event) {
    event.preventDefault();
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
      const entry = {
        id: Date.now(),
        createdAt: new Date().toISOString(),
        crop: payload.crop,
        location: payload.location,
        result: data,
      };
      const next = [entry, ...history].slice(0, 5);
      setHistory(next);
      localStorage.setItem(historyKey, JSON.stringify(next));
    } catch (e) {
      setError(e.message || (te ? "సలహా పొందలేకపోయాం." : "Could not get advice."));
    } finally {
      setBusy(false);
    }
  }

  const labels = te
    ? { soil: "నేల రకం", stage: "పంట దశ", problem: "సమస్య / ప్రశ్న", send: "సలహా పొందండి", loading: "సలహా సిద్ధమవుతోంది…", history: "ఇటీవలి సలహాలు" }
    : { soil: "Soil type", stage: "Growth stage", problem: "Problem / question", send: "Get advisory", loading: "Preparing advisory…", history: "Recent advisories" };

  const soils = ["Clay Loam", "Black Cotton", "Red Loam", "Alluvial", "Sandy"];
  const stages = ["Nursery / Sowing", "Vegetative / Tillering", "Flowering", "Fruiting / Harvest"];

  return (
    <main translate="no" className="notranslate mx-auto max-w-3xl space-y-5 px-4 py-5">
      <form onSubmit={submit} className="space-y-5 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
        <CropPicker language={language} value={crop} onChange={setCrop} />
        <LocationControl language={language} location={location} setLocation={setLocation} onWeather={loadWeather} />
        <WeatherSummary language={language} weather={weather} />

        <label className="block font-bold">
          {labels.soil}
          <select value={soil} onChange={e => setSoil(e.target.value)}
            className="mt-1 min-h-12 w-full rounded-xl border p-3">
            <option value="">{te ? "ఎంచుకోండి" : "Select"}</option>
            {soils.map(x => <option key={x} value={x}>{x}</option>)}
          </select>
        </label>

        <label className="block font-bold">
          {labels.stage}
          <select value={stage} onChange={e => setStage(e.target.value)}
            className="mt-1 min-h-12 w-full rounded-xl border p-3">
            <option value="">{te ? "ఎంచుకోండి" : "Select"}</option>
            {stages.map(x => <option key={x} value={x}>{x}</option>)}
          </select>
        </label>

        <label className="block font-bold">
          {labels.problem}
          <textarea value={problem} onChange={e => setProblem(e.target.value)}
            rows={4} maxLength={2000}
            placeholder={te ? "ఆకులు, కాండం లేదా పండ్లలో కనిపించిన మార్పులు వివరించండి" : "Describe what you see on leaves, stems, or fruit"}
            className="mt-1 w-full rounded-xl border p-3" />
        </label>
        <VoiceInput language={language} onTranscript={addVoice} />
        <PhotoInput language={language} onPhotoChange={setPhoto} />

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-red-800">{error}</p>}
        <button disabled={busy}
          className="min-h-14 w-full rounded-xl bg-emerald-700 px-4 text-lg font-bold text-white disabled:opacity-60">
          {busy ? labels.loading : labels.send}
        </button>
      </form>

      {result && <AdvisoryResult result={result} language={language} />}

      {history.length > 0 && (
        <section className="rounded-2xl bg-white p-4">
          <h2 className="mb-3 font-bold">{labels.history}</h2>
          <div className="space-y-2">
            {history.map(item => (
              <button key={item.id} type="button" onClick={() => setResult(item.result)}
                className="min-h-12 w-full rounded-xl bg-slate-50 p-3 text-left">
                <span className="font-semibold">{item.crop}</span>
                <span className="ml-2 text-sm text-slate-500">{item.location}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
