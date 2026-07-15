// src/components/VoiceRecorder.tsx
"use client";
import { useState, useEffect } from "react";

interface VoiceRecorderProps {
    phraseToRepeat: string;
    onValidation: (score: number) => void;
}

export default function VoiceRecorder({ phraseToRepeat, onValidation }: VoiceRecorderProps) {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState("");
    const [score, setScore] = useState<number | null>(null);
    const [recognition, setRecognition] = useState<any>(null);

    useEffect(() => {
        const SpeechRecognition =
            (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

        if (SpeechRecognition) {
            const rec = new SpeechRecognition();
            rec.lang = "en-US";
            rec.continuous = false;
            rec.interimResults = false;

            rec.onresult = (event: any) => {
                const spokenText = event.results[0][0].transcript;
                setTranscript(spokenText);
                evaluatePronunciation(spokenText);
            };

            rec.onend = () => setIsListening(false);
            setRecognition(rec);
        }
    }, [phraseToRepeat]);

    const startListening = () => {
        if (!recognition) {
            alert("Micro non supporté ou bloqué. Utilisez Chrome ou Safari.");
            return;
        }
        setTranscript("");
        setScore(null);
        setIsListening(true);
        recognition.start();
    };

    const evaluatePronunciation = (spoken: string) => {
        const clean = (str: string) =>
            str.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim();

        const expectedWords = clean(phraseToRepeat).split(" ");
        const spokenWords = clean(spoken).split(" ");

        const matchedWords = expectedWords.filter((word) => spokenWords.includes(word));
        const calculatedScore = Math.round((matchedWords.length / expectedWords.length) * 100);

        setScore(calculatedScore);
        onValidation(calculatedScore);
    };

    return (
        <div className="flex flex-col items-center gap-6 w-full">
            <button
                onClick={startListening}
                disabled={isListening}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                    isListening
                        ? "bg-red-500 animate-pulse text-white shadow-lg"
                        : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg"
                }`}
            >
                {isListening ? (
                    <span className="text-xs font-bold">Écoute...</span>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z" />
                    </svg>
                )}
            </button>

            {transcript && (
                <div className="bg-slate-50 p-4 rounded-xl border w-full text-center">
                    <p className="text-xs text-slate-400 uppercase font-semibold">J'ai entendu :</p>
                    <p className="text-slate-700 font-medium italic mt-1">"{transcript}"</p>

                    {score !== null && (
                        <div className="mt-3">
                            <p className={`text-md font-bold ${score >= 80 ? "text-green-600" : "text-amber-600"}`}>
                                Précision : {score}% {score >= 80 ? "— Validé ! 🎉" : "— Réessaie encore ! 🔁"}
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}