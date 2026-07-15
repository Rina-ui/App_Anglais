// src/app/api/phrase/route.ts
import { NextResponse } from 'next/server';
import { sql } from '@/src/lib/db';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const weekId = searchParams.get('week') || '1';
    const dayNumber = searchParams.get('day') || '1';

    try {
        const data = await sql`
            SELECT
                e.id as exercise_id,
                e.day_number,
                e.title,
                e.phrase_to_repeat,
                e.translation,
                e.tip,
                w.focus_title,
                w.explanation
            FROM exercises e
                     JOIN weeks w ON e.week_id = w.id
            WHERE w.id = ${parseInt(weekId)} AND e.day_number = ${parseInt(dayNumber)}
                LIMIT 1
        `;

        if (data.length === 0) {
            return NextResponse.json({ error: "Exercice non trouvé" }, { status: 404 });
        }

        return NextResponse.json(data[0]);
    } catch (error: any) {
        // CE LOG VA TOUT TE DIRE dans ton terminal VS Code :
        console.error("ERREUR API PHRASE (CONNEXION NEON) :", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}