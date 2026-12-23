export default function WeatherSummary({ language = "en", weather }) {
  if (!weather) return null;
  const te = language === "te";
  return (
    <aside className="rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm">
      <h3 className="font-bold">{te ? "ప్రాంతీయ వాతావరణ అంచనా" : "Area weather estimate"}</h3>
      <p className="mt-2">
        {te ? "ఉష్ణోగ్రత" : "Temperature"}: {weather.temperature_c ?? "—"}°C ·{" "}
        {te ? "తేమ" : "Humidity"}: {weather.relative_humidity ?? "—"}% ·{" "}
        {te ? "వర్ష అవకాశం" : "Rain chance"}: {weather.precipitation_probability ?? "—"}%
      </p>
      <p className="mt-1 text-xs text-slate-600">
        {weather.source} · {weather.observed_at || ""}
        {" — "}
        {te ? "ఇది పొలంలో కొలిచిన సమాచారం కాదు." : "Forecast/model data, not a field measurement."}
      </p>
    </aside>
  );
}
