import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
    throw new Error("La variable d'environnement DATABASE_URL est manquante.");
}

export const sql = neon(process.env.DATABASE_URL);