"use client";
import { useState, useEffect, Suspense, useRef } from "react";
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
    const [error, setError] = useState<string | null>(null);

    // États pour le défi et le timer
    const [timer, setTimer] = useState(300); // 5 minutes en secondes
    const [isTimerActive, setIsTimerActive] = useState(false);
    const [isTimeUp, setIsTimeUp] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [analysisResult, setAnalysisResult] = useState<any>(null);

    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Charger l'exercice
    useEffect(() => {
        setLoading(true);
        fetch(`/api/phrase?week=${week}&day=${day}`)
            .then((res) => {
                if (!res.ok) throw new Error("Erreur serveur");
                return res.json();
            })
            .then((data) => {
                if (data.error) setError(data.error);
                else setExercice(data);
                setLoading(false);
            })
            .catch(() => {
                setError("Impossible de charger l'exercice.");
                setLoading(false);
            });
    }, [week, day]);

    // Gestion du compte à rebours de 5 minutes
    useEffect(() => {
        if (isTimerActive && timer > 0) {
            intervalRef.current = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else if (timer === 0) {
            setIsTimerActive(false);
            setIsTimeUp(true);
            handleTimeOut();
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isTimerActive, timer]);

    const startChallenge = () => {
        setHasStarted(true);
        setIsTimerActive(true);
    };

    // Formatage des secondes en MM:SS
    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = time % 60;
        return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    };

    // Callback quand le temps est écoulé
    const handleTimeOut = () => {
        // Déclenche automatiquement l'analyse de ce qui a été dit jusqu'ici
        triggerAIAnalysis("Temps écoulé ! Analyse en cours...");
    };

    // Simulation de l'analyse IA de la grammaire et du vocabulaire
    const triggerAIAnalysis = (transcript: string) => {
        setIsTimerActive(false);
        // Ici, tu feras plus tard un appel API vers ton LLM (OpenAI/Claude) pour analyser la transcription du VoiceRecorder.
        // On mock le retour pour l'instant :
        setAnalysisResult({
            score: 78,
            wordUsed: transcript.toLowerCase().includes(exercice.phrase_to_repeat.toLowerCase()),
            grammarFeedback: "Bonne structure générale. Attention à l'utilisation du présent continu à la place du futur proche.",
            vocabularyFeedback: `Excellent choix de synonymes. Le mot clé "${exercice.phrase_to_repeat}" a bien été intégré à ta phrase.`,
            suggestions: ["Essaie d'utiliser 'I am going to' plutôt que 'I will' pour planifier."]
        });
    };

    const handleSpeechFinished = (transcript: string, score: number) => {
        triggerAIAnalysis(transcript || "Texte enregistré par l'utilisateur");
    };

    if (loading) return <div className="text-center p-12 text-slate-600 font-medium">Chargement de l'exercice...</div>;
    if (error || !exercice) return <div className="text-center p-12 text-red-500">Exercice introuvable.</div>;

    return (
        <div className="max-w-md mx-auto bg-white rounded-3xl p-6 shadow-xl border border-slate-100 mt-10">
            {/* Header / Retour */}
            <button onClick={() => router.push("/")} className="text-sm text-indigo-600 hover:underline mb-6 block">
                ← Retour au tableau de bord
            </button>

            <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-semibold px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full uppercase">
                    Semaine {week} • Jour {day}
                </span>
                {hasStarted && (
                    <span className={`text-sm font-mono font-bold px-3 py-1 rounded-full ${timer < 60 ? "bg-red-100 text-red-600 animate-pulse" : "bg-slate-100 text-slate-700"}`}>
                        ⏱️ {formatTime(timer)}
                    </span>
                )}
            </div>

            {/* ÉCRAN INITIAL : Présentation du mot imposé */}
            {!hasStarted && (
                <div className="text-center py-6">
                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Ton mot imposé pour ce défi :</h2>
                    <h1 className="text-3xl font-black text-indigo-900 my-4">
                        "{exercice.phrase_to_repeat}"
                    </h1>
                    <p className="text-sm text-slate-500 mb-6">
                        Traduction : <span className="italic">"{exercice.translation}"</span>
                    </p>

                    <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-xl text-left mb-6">
                        <p className="text-xs text-amber-800 font-bold uppercase">Conseil d'intégration</p>
                        <p className="text-sm text-amber-900 mt-1">{exercice.tip}</p>
                    </div>

                    <button
                        onClick={startChallenge}
                        className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition"
                    >
                        🚀 Lancer le défi (5 min)
                    </button>
                </div>
            )}

            {/* ÉCRAN DE JEU : Le chronomètre tourne, l'utilisateur s'enregistre */}
            {hasStarted && !analysisResult && (
                <div className="space-y-6">
                    <div className="text-center bg-slate-50 p-4 rounded-2xl">
                        <p className="text-xs text-slate-400 uppercase font-bold">Rappel du mot à placer absolument :</p>
                        <p className="text-xl font-bold text-slate-800 mt-1">"{exercice.phrase_to_repeat}"</p>
                    </div>

                    {isTimeUp ? (
                        <div className="text-center p-4 bg-red-50 text-red-700 font-bold rounded-xl">
                            Temps écoulé ! Génération de tes retours linguistiques...
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-200 rounded-3xl">
                            <p className="text-xs text-slate-400 text-center mb-4">
                                Clique ci-dessous pour parler et utiliser le mot. Tu as 5 minutes max.
                            </p>
                            <VoiceRecorder
                                phraseToRepeat={exercice.phrase_to_repeat}
                                onValidation={(score) => handleSpeechFinished(exercice.phrase_to_repeat, score)}
                            />
                        </div>
                    )}
                </div>
            )}

            {/* ÉCRAN DE RÉSULTAT : Feedback IA Grammaire / Vocabulaire */}
            {analysisResult && (
                <div className="space-y-6 animate-fadeIn">
                    <div className="text-center bg-indigo-50 p-6 rounded-3xl">
                        <h2 className="text-lg font-bold text-indigo-900">Analyse de ton Speaking</h2>
                        <div className="text-4xl font-black text-indigo-600 mt-2">{analysisResult.score}%</div>
                        <p className="text-xs text-indigo-400 mt-1">Score global de fluidité</p>
                    </div>

                    {/* Statut du mot imposé */}
                    <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-2xl">
                        <span className="text-lg">{analysisResult.wordUsed ? "✅" : "❌"}</span>
                        <p className="text-xs font-semibold text-slate-700">
                            {analysisResult.wordUsed ? "Mot clé correctement intégré !" : "Aïe ! Tu as oublié d'utiliser le mot imposé."}
                        </p>
                    </div>

                    {/* Grammaire */}
                    <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl">
                        <h3 className="text-xs font-bold text-blue-800 uppercase">📝 Analyse de ta Grammaire</h3>
                        <p className="text-sm text-slate-700 mt-1">{analysisResult.grammarFeedback}</p>
                    </div>

                    {/* Vocabulaire */}
                    <div className="p-4 bg-emerald-50/50 border border-emerald-100 rounded-2xl">
                        <h3 className="text-xs font-bold text-emerald-800 uppercase">📚 Richesse du Vocabulaire</h3>
                        <p className="text-sm text-slate-700 mt-1">{analysisResult.vocabularyFeedback}</p>
                    </div>

                    {/* Suggestions d'amélioration */}
                    <div>
                        <h3 className="text-xs font-bold text-slate-400 uppercase mb-2">Axes d'amélioration :</h3>
                        <ul className="space-y-1">
                            {analysisResult.suggestions.map((suggestion: string, index: number) => (
                                <li key={index} className="text-sm text-slate-600 flex gap-2">
                                    <span>💡</span> {suggestion}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <button
                        onClick={() => {
                            setHasStarted(false);
                            setAnalysisResult(null);
                            setTimer(300);
                            setIsTimeUp(false);
                        }}
                        className="w-full py-3 border border-indigo-200 text-indigo-600 font-bold rounded-2xl hover:bg-indigo-50 transition text-center"
                    >
                        Recommencer le défi
                    </button>
                </div>
            )}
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