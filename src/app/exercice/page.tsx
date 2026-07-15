"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import VoiceRecorder from "@/src/component/VoiceRecorder";
import AudioPlayer from "@/src/component/AudioPlayer";


function ExerciceContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const week = searchParams.get("week") || "1";
    const day = searchParams.get("day") || "1";

    const [exercice, setExercice] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [showTranslation, setShowTranslation] = useState(false);

    useEffect(() => {
        fetch(`/api/phrase?week=${week}&day=${day}`)
            .then((res) => res.json())
            .then((data) => {
                if (!data.error) setExercice(data);
                setLoading(false);
            });
    }, [week, day]);

    const handleValidation = async (score: number) => {
        if (score < 80) return; // Seuls les scores >= 80% valident l'exercice

        let userId = localStorage.getItem("speak3m_user_id");
        if (!userId) {
            userId = "user_" + Math.random().toString(36).substr(2, 9);
            localStorage.setItem("speak3m_user_id", userId);
        }

        await fetch("/api/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                userId,
                exerciseId: exercice.exercise_id,
                score,
            }),
        });
    };

    if (loading) return <div className="text-center p-12">Chargement de exerciser...</div>;
    if (!exercice) return <div className="text-center p-12">Exercice introuvable.</div>;

    return (
        <div className="max-w-md mx-auto bg-white rounded-3xl p-6 shadow-xl border border-slate-100 mt-10">
            <button onClick={() => router.push("/")} className="text-sm text-indigo-600 hover:underline mb-6 block">
                ← Retour au tableau de bord
            </button>

            <span className="text-xs font-semibold px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full uppercase">
        Semaine {week} • Jour {day}
      </span>

            <h1 className="text-2xl font-extrabold text-slate-800 mt-4 leading-snug">
                &#34;{exercice.phrase_to_repeat}&#34;
            </h1>

            <button
                onClick={() => setShowTranslation(!showTranslation)}
                className="text-xs text-indigo-500 underline mt-2 block hover:text-indigo-700"
            >
                {showTranslation ? "Masquer la traduction" : "Afficher la traduction"}
            </button>
            {showTranslation && <p className="text-slate-500 italic mt-2 text-sm">&#34;{exercice.translation}&#34;</p>}

            <div className="my-6">
                <AudioPlayer text={exercice.phrase_to_repeat} />
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl mb-6">
                <p className="text-xs text-amber-800 font-bold uppercase">Astuce prononciation</p>
                <p className="text-sm text-amber-900 mt-1">{exercice.tip}</p>
            </div>

            <VoiceRecorder phraseToRepeat={exercice.phrase_to_repeat} onValidation={handleValidation} />
        </div>
    );
}

export default function ExercicePage() {
    return (
        <main className="min-h-screen bg-slate-50 p-4">
            <Suspense fallback={<div className="text-center p-12">Chargement...</div>}>
                <ExerciceContent />
            </Suspense>
        </main>
    );
}