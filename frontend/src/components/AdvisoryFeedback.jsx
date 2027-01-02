import { useState } from "react";
import { submitAdvisoryFeedback } from "../services/syncService";

export default function AdvisoryFeedback({ advisoryId, language = "en" }) {
  const isTe = language === "te";
  const [choice, setChoice] = useState(null);
  const [status, setStatus] = useState("");

  async function sendFeedback(helpful) {
    setChoice(helpful);
    setStatus(isTe ? "ధన్యవాదాలు" : "Thanks for your feedback");

    if (!advisoryId) return;

    const result = await submitAdvisoryFeedback({
      advisoryId,
      helpful
    });

    if (result.storage !== "database") {
      setStatus(
        isTe
          ? "ఆఫ్‌లైన్‌లో ఉంది; అభిప్రాయం పరికరంలోనే ఉంటుంది."
          : "Offline or unavailable; feedback remains on this device."
      );
    }
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-slate-900">
        {isTe ? "ఈ సలహా ఉపయోగపడిందా?" : "Was this helpful?"}
      </p>

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          aria-pressed={choice === true}
          onClick={() => void sendFeedback(true)}
          className="min-h-12 rounded-lg border border-slate-300 px-4 py-2 text-base"
        >
          👍 {isTe ? "అవును" : "Yes"}
        </button>
        <button
          type="button"
          aria-pressed={choice === false}
          onClick={() => void sendFeedback(false)}
          className="min-h-12 rounded-lg border border-slate-300 px-4 py-2 text-base"
        >
          👎 {isTe ? "కాదు" : "No"}
        </button>
      </div>

      {status && (
        <p role="status" className="mt-2 text-xs text-slate-600">
          {status}
        </p>
      )}
    </section>
  );
}