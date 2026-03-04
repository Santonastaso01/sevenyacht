import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import { PublicShell } from "@/components/layout/PublicShell";
import { Toaster } from "@/components/ui/Toaster";

export const metadata: Metadata = {
  title: "Seven Yacht – Noleggio Gommoni e Yacht a Porto Cervo, Sardegna",
  description:
    "Noleggio gommoni, yacht e SeaBob a Porto Cervo. Scopri la Costa Smeralda e l\u2019Arcipelago di La Maddalena con Seven Yacht.",
  keywords: ["noleggio gommoni", "Porto Cervo", "Costa Smeralda", "yacht charter", "Sardinia", "boat rental", "La Maddalena"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={GeistSans.variable}>
      <body className="bg-white text-black min-h-screen font-sans">
        <PublicShell>{children}</PublicShell>
        <Toaster />
      </body>
    </html>
  );
}
