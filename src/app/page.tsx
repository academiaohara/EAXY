import type { Metadata } from "next";
import { LandingLauncher } from "@/components/marketing/landing-launcher";

export const metadata: Metadata = {
  title: { absolute: "illi education — illi school e illi university" },
  description:
    "illi education: illi school para ESO y Bachillerato e illi university para el grado. Ciencias e ingeniería explicadas con dibujos que se animan y práctica guiada.",
};

/** Portada de illi education: una lanzadera a sus programas. */
export default function LandingPage() {
  return <LandingLauncher />;
}
