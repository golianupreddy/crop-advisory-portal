import { useEffect, useRef, useState } from "react";

export default function VoiceInput({ language = "en", onTranscript }) {
  const recognitionRef = useRef(null);
  const [listening, setListening] = useState(false);

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  useEffect(() => () => recognitionRef.current?.stop(), []);

  if (!SpeechRecognition) return null;

  function toggle() {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === "te" ? "te-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = event => onTranscript(event.results[0][0].transcript);
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setListening(true);
    recognition.start();
  }

  return (
    <button type="button" onClick={toggle}
      className="min-h-12 rounded-xl border px-4 font-semibold"
      aria-pressed={listening}>
      🎙️ {listening
        ? (language === "te" ? "వింటోంది… ఆపడానికి నొక్కండి" : "Listening… tap to stop")
        : (language === "te" ? "మాట్లాడి నమోదు చేయండి" : "Speak your problem")}
    </button>
  );
}
