// src/app/api/progress/route.ts
import { NextResponse } from 'next/server';
import {sql} from "@/src/lib/db";

export async function POST(request: Request) {
    try {
        const { userId, exerciseId, score } = await request.json();

        if (!userId || !exerciseId || score === undefined) {
            return NextResponse.json({ error: "Données manquantes" }, { status: 400 });
        }

        // Insère ou met à jour le score si l'exercice a déjà été tenté
        await sql`
      INSERT INTO user_progress (user_id, exercise_id, score)
      VALUES (${userId}, ${exerciseId}, ${score})
      ON CONFLICT (user_id, exercise_id)
      DO UPDATE SET score = GREATEST(user_progress.score, EXCLUDED.score), completed_at = CURRENT_TIMESTAMP
    `;

        return NextResponse.json({ success: true });
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}