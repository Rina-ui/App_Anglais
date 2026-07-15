// src/lib/programData.ts

export interface DayExercise {
    dayNumber: number; // 1 to 7
    title: string;
    phraseToRepeat: string;
    translation: string;
    tip: string;
}

export interface Week {
    id: number;
    focusTitle: string;
    explanation: string; // L'explication du lundi (Jour 1)
    exercises: DayExercise[];
}

export const englishProgram: Week[] = [
    {
        id: 1,
        focusTitle: "S'exprimer sur le futur proche (Going to / Gonna)",
        explanation: "En anglais parlé, on utilise presque toujours 'gonna' au lieu de 'going to' pour annoncer ce qu'on va faire immédiatement. Entraîne-toi à lier les mots sans faire de pause.",
        exercises: [
            {
                dayNumber: 1,
                title: "Lundi - L'explication et premier essai",
                phraseToRepeat: "I am going to make a coffee.",
                translation: "Je vais faire un café.",
                tip: "Prononce 'going to' très vite, presque comme 'gonna' : /gənə/."
            },
            {
                dayNumber: 2,
                title: "Mardi - Le plan d'action",
                phraseToRepeat: "What are you going to do tonight?",
                translation: "Qu'est-ce que tu vas faire ce soir ?",
                tip: "Lie 'What are' pour que ça sonne comme 'Wada'."
            },
            {
                dayNumber: 3,
                title: "Mercredi - L'imprévu",
                phraseToRepeat: "It is going to rain in a few minutes.",
                translation: "Il va pleuvoir dans quelques minutes.",
                tip: "Accentue bien 'rain' et 'minutes'."
            },
            {
                dayNumber: 4,
                title: "Jeudi - La décision",
                phraseToRepeat: "I am not going to let this happen.",
                translation: "Je ne vais pas laisser cela se produire.",
                tip: "Insiste sur le 'not' pour marquer le refus."
            },
            {
                dayNumber: 5,
                title: "Vendredi - L'invitation",
                phraseToRepeat: "Are you going to join us for dinner?",
                translation: "Est-ce que tu vas te joindre à nous pour dîner ?",
                tip: "Monte l'intonation à la fin de la phrase car c'est une question."
            },
            {
                dayNumber: 6,
                title: "Samedi - Le bilan",
                phraseToRepeat: "Everything is going to be alright.",
                translation: "Tout va bien se passer.",
                tip: "Fais glisser le son entre 'going to' et 'be' de manière fluide."
            },
            {
                dayNumber: 7,
                title: "Dimanche - Shadowing final",
                phraseToRepeat: "We are going to have an amazing week.",
                translation: "Nous allons passer une semaine incroyable.",
                tip: "C'est le jour du shadowing complet. Écoute le rythme global et répète d'un seul bloc !"
            }
        ]
    }
    // Tu pourras rajouter la Semaine 2, 3, etc. ici facilement !
];