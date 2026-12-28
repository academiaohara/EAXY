import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { AppSwitcher } from "@/components/layout/app-switcher";
import { OrbitMark } from "@/components/marketing/orbit-mark";
import { SchoolCard } from "@/components/marketing/school-card";
import { BRAND, BRAND_HOME } from "@/lib/brand/illi";

export const metadata: Metadata = {
  title: { absolute: "illi education — illi school e illi university" },
  description:
    "illi education: illi school para ESO y Bachillerato e illi university para el grado. Ciencias e ingeniería explicadas con dibujos que se animan y práctica guiada.",
};

/** Portada de illi education: presenta la casa y reparte a sus dos escuelas. */
export default function LandingPage() {
  const year = new Date().getFullYear();

  return (
    <div className="bg-night-sky relative isolate flex min-h-dvh flex-col overflow-hidden text-white">
      <div className="ohara-stars pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <OrbitMark className="pointer-events-none absolute -right-56 top-24 -z-10 w-[52rem] opacity-50" />

      <header className="mx-auto flex h-[4.25rem] w-full max-w-7xl items-center justify-between px-6 lg:px-8">
        <BrandLogo tone="dark" section="general" />
        <nav className="flex items-center gap-1">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-semibold text-white/75 transition hover:bg-white/10 hover:text-white"
          >
            Entrar
          </Link>
          <AppSwitcher tone="dark" />
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-20 pt-10 lg:px-8">
        <div className="ohara-rise max-w-3xl">
          <p className="font-brand text-sm font-medium uppercase italic tracking-[0.24em] text-white/55">
            {BRAND.name}
          </p>
          <h1 className="mt-5 font-brand text-[3.4rem] font-medium leading-[0.98] tracking-[-0.03em] lg:text-[4.5rem]">
            Entender, <em className="text-brand-gradient pr-1 font-normal">de verdad</em>, en cada etapa.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            La misma forma de aprender, del instituto a la universidad: la teoría se explica sobre un
            dibujo que se anima paso a paso y se practica manipulándolo.
          </p>
        </div>

        <div className="ohara-rise mt-14 grid gap-6 md:grid-cols-2 [animation-delay:150ms]">
          <SchoolCard
            school="school"
            tag="Instituto"
            level="ESO y Bachillerato"
            description="Matemáticas, física, tecnología y dibujo técnico con lecciones interactivas y práctica guiada."
            href={BRAND_HOME.school}
            cta={`Entrar en ${BRAND.school}`}
          />
          <SchoolCard
            school="university"
            tag="Grado"
            level="Universidad"
            description="Asignaturas de ingeniería con libretas animadas, ejercicios resueltos, test por tema y simulacros."
            href={BRAND_HOME.university}
            cta={`Entrar en ${BRAND.university}`}
          />
        </div>
      </main>

      <footer className="mx-auto w-full max-w-7xl border-t border-white/[0.08] px-6 py-6 text-xs text-white/40 lg:px-8">
        © {year} {BRAND.name}
      </footer>
    </div>
  );
}
