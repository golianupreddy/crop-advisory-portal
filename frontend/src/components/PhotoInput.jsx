import { useEffect, useRef, useState } from "react";
import { compressImage } from "../utils/imageCompress";

export default function PhotoInput({ language = "en", onPhotoChange }) {
  const [photo, setPhoto] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);
  const te = language === "te";

  useEffect(() => () => {
    if (photo?.previewUrl) URL.revokeObjectURL(photo.previewUrl);
  }, [photo]);

  async function selectFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      const result = await compressImage(file);
      if (result.file.size > 4 * 1024 * 1024) throw new Error(
        te ? "చిత్రం ఇంకా పెద్దగా ఉంది. చిన్న చిత్రాన్ని ఎంచుకోండి." : "Image is still too large. Choose a smaller photo."
      );
      setPhoto(result);
      onPhotoChange(result.file);
    } catch (e) {
      setError(e.message || (te ? "చిత్రాన్ని సిద్ధం చేయలేకపోయాం." : "Could not prepare image."));
      onPhotoChange(null);
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  function remove() {
    if (photo?.previewUrl) URL.revokeObjectURL(photo.previewUrl);
    setPhoto(null);
    onPhotoChange(null);
  }

  return (
    <section className="space-y-2 rounded-xl border p-4">
      <label className="block font-bold">{te ? "ఆకు / పంట ఫోటో (ఐచ్ఛికం)" : "Leaf / crop photo (optional)"}</label>
      <input ref={inputRef} type="file" accept="image/*" capture="environment"
        onChange={selectFile} className="sr-only" />
      <button type="button" disabled={busy} onClick={() => inputRef.current?.click()}
        className="min-h-12 w-full rounded-xl bg-emerald-50 px-4 font-bold text-emerald-900 disabled:opacity-60">
        📷 {busy ? (te ? "ఫోటో సిద్ధం చేస్తోంది…" : "Preparing photo…") :
          (te ? "కెమెరా / గ్యాలరీ తెరవండి" : "Open camera / gallery")}
      </button>
      {photo && (
        <div className="flex items-center gap-3">
          <img src={photo.previewUrl} alt={te ? "ఎంచుకున్న పంట ఫోటో" : "Selected crop"} className="h-20 w-20 rounded-lg object-cover" />
          <div className="text-sm">
            <p>{te ? "అప్‌లోడ్ పరిమాణం" : "Upload size"}: {photo.sizeLabel}</p>
            <button type="button" onClick={remove} className="mt-2 min-h-10 text-red-700 underline">
              {te ? "తొలగించు / మళ్లీ ఎంచుకోండి" : "Remove / choose another"}
            </button>
          </div>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <p className="text-xs leading-5 text-slate-600">
        {te
          ? "ఫోటో AI విశ్లేషణ కోసం పంపబడుతుంది. ఫోటో ఆధారంగా మాత్రమే రోగ నిర్ధారణ లేదా మందు మోతాదు నిర్ణయించవద్దు; స్ప్రే ముందు స్థానిక AEO/ADA/KVKను సంప్రదించండి."
          : "The photo is sent for AI analysis. It cannot confirm a diagnosis or dose; check with your local AEO/ADA/KVK before spraying."}
      </p>
    </section>
  );
}
