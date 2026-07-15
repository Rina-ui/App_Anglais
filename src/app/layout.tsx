// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Speak 3M - Apprendre l'anglais à voix haute",
  description: "Parler anglais couramment en moins de 3 mois grâce au shadowing.",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="fr">
      <body className="antialiased bg-slate-50">{children}</body>
      </html>
  );
}