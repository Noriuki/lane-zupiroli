// Next
import type { Metadata } from "next";
import type { ReactNode } from "react";
// Components
import Footer from "@/components/Layout/Footer";
// Fonts
import { Poppins } from "next/font/google";
// Styles
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Lane Zupiroli",
  description: "Full Stack Developer",
  icons: {
    icon: "/icons/app/favicon.png",
    apple: "/icons/app/favicon.png",
    shortcut: "/icons/app/favicon.png",
  },
};

const poppins = Poppins({
  display: "swap",
  subsets: ["latin"],
  weight: ["100", "300", "500", "700"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={poppins.className} lang="pt-BR">
      <body className="text-zinc-100 antialiased">
        <div className="flex flex-wrap flex-col">
          <main className="flex-1 flex flex-wrap">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
