// src/components/AudioPlayer.tsx
"use client";
import { useState } from "react";

interface AudioPlayerProps {
    text: string;
}

export default function AudioPlayer({ text }: AudioPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);

    const playSpeech = () => {
        if (typeof window === "undefined" || !window.speechSynthesis) return;

        // Annule les lectures en cours pour éviter les chevauchements
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-US";
        utterance.rate = 0.85; // Rythme idéal pour le shadowing

        utterance.onstart = () => setIsPlaying(true);
        utterance.onend = () => setIsPlaying(false);
        utterance.onerror = () => setIsPlaying(false);

        window.speechSynthesis.speak(utterance);
    };

    return (
        <button
            onClick={playSpeech}
            className={`w-full py-3 px-4 rounded-xl font-medium transition flex items-center justify-center gap-2 ${
                isPlaying
                    ? "bg-indigo-100 text-indigo-700 border border-indigo-200"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
            }`}
        >
            <span>{isPlaying ? "🔈 Lecture en cours..." : "🔊 Écouter la voix off (Shadowing)"}</span>
        </button>
    );
}