import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Eternit · Catálogo Fibrocimento 2020/21",
  description:
    "Catálogo digital interativo das telhas de fibrocimento Eternit — CRFS (Cimento Reforçado com Fio Sintético). Especificações técnicas, dimensões, fixação e peças complementares.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen font-sans text-ink-900 antialiased">{children}</body>
    </html>
  );
}
