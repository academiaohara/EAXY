import type { Metadata } from "next";
import { Caveat, Fraunces, IBM_Plex_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { DesktopOnlyGate } from "@/components/layout/desktop-only-gate";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const fraunces = Fraunces({
  variable: "--font-brand",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "illi education — illi school e illi university",
    template: "%s — illi school",
  },
  description:
    "illi education: illi school (matemáticas, física, tecnología y dibujo técnico para ESO y Bachillerato) e illi university (asignaturas de ingeniería), con lecciones interactivas y práctica guiada.",
  applicationName: "illi education",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${plusJakarta.variable} ${inter.variable} ${ibmPlexMono.variable} ${caveat.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">
        <DesktopOnlyGate>{children}</DesktopOnlyGate>
      </body>
    </html>
  );
}
