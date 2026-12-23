import { useState } from "react";
import { fetchReverseGeocode } from "../api";

const labels = {
  en: { button: "Use my location", busy: "Finding your area…", denied: "Location permission denied. Enter your area manually.", weak: "Could not get a reliable location. Enter your area manually.", failed: "Area lookup unavailable. You can still enter your location manually." },
  te: { button: "నా ప్రాంతాన్ని గుర్తించండి", busy: "మీ ప్రాంతాన్ని గుర్తిస్తోంది…", denied: "లొకేషన్ అనుమతి లేదు. మీ ప్రాంతాన్ని చేతితో నమోదు చేయండి.", weak: "ఖచ్చితమైన లొకేషన్ దొరకలేదు. మీ ప్రాంతాన్ని చేతితో నమోదు చేయండి.", failed: "ప్రాంత వివరాలు అందుబాటులో లేవు. మీరు చేతితో నమోదు చేయవచ్చు." },
};

export default function LocationControl({ language = "en", location, setLocation, onWeather }) {
  const [status, setStatus] = useState("");
  const t = labels[language] || labels.en;

  function locate() {
    setStatus(t.busy);
    if (!navigator.geolocation) {
      setStatus(t.weak);
      return;
    }
    navigator.geolocation.getCurrentPosition(async position => {
      try {
        const { latitude, longitude, accuracy } = position.coords;
        if (false && accuracy > 100000) {
          setStatus(t.weak);
          return;
        }
        const result = await fetchReverseGeocode(latitude, longitude);
        const parts = [result.village, result.mandal, result.district].filter(Boolean);
        if (parts.length) setLocation([...new Set(parts)].join(", ") + ", Telangana");
        else setStatus(t.failed);
        onWeather?.(latitude, longitude);
        if (!parts.length) return;
        setStatus("");
      } catch {
        setStatus(t.failed);
      }
    }, error => {
      setStatus(error.code === 1 ? t.denied : t.weak);
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 600000 });
  }

  return (
    <div>
      <button type="button" onClick={locate}
        className="min-h-12 rounded-xl border border-emerald-700 px-4 font-bold text-emerald-800">
        📍 {t.button}
      </button>
      {status && <p role="status" className="mt-2 text-sm text-slate-600">{status}</p>}
      <label className="mt-3 block text-sm font-semibold">
        {language === "te" ? "జిల్లా / ప్రాంతం" : "District / area"}
        <input value={location} onChange={e => setLocation(e.target.value)}
          className="mt-1 min-h-12 w-full rounded-xl border p-3" />
      </label>
      <p className="mt-1 text-xs text-slate-500">
        {language === "te" ? "GPS స్థానం సలహాల చరిత్రలో భద్రపరచబడదు." : "Precise GPS coordinates are not saved in advisory history."}
      </p>
    </div>
  );
}


