import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Mona_Sans } from "next/font/google";
import "@/styles/globals.css";

const monaSans = Mona_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Lane Zupiroli",
  description: "Full stack developer. Aplicações web e mobile de ponta a ponta, da interface ao servidor.",
};

export const viewport: Viewport = {
  themeColor: "#0c0a12",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={monaSans.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
