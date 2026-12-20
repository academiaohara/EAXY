import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, BookOpenIcon, LayoutGridIcon } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { OrbitMark } from "@/components/marketing/orbit-mark";
import { curriculum } from "@/content";
import { BRAND, BRAND_HOME } from "@/lib/brand/illi";
import { SUBJECTS } from "@/lib/navigation/subjects";

function countCatalog() {
  let lessons = 0;
  for (const course of curriculum.courses) {
    lessons += course.modules.reduce((total, m) => total + m.lessons.length, 0);
  }
  return { lessons, subjects: SUBJECTS.length };
}

export const metadata: Metadata = {
  title: { absolute: "illi school — Matemáticas, física y tecnología para ESO y Bachillerato" },
};

/** Portada de illi school: mismo aire que illi education, con acceso directo a Mi curso y Explorar. */
export default function SchoolHomePage() {
  const year = new Date().getFullYear();
  const stats = countCatalog();

  return (
    <div className="bg-night-sky campus-motion relative isolate flex min-h-dvh flex-col overflow-hidden text-white">
      <div className="ohara-stars pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <OrbitMark className="pointer-events-none absolute -right-56 top-24 -z-10 w-[52rem] opacity-50" />

      <SiteHeader tone="dark" section="school" />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-20 pt-10 lg:px-8">
        <div className="ohara-rise max-w-3xl">
          <p className="font-brand text-sm font-medium uppercase italic tracking-[0.24em] text-white/55">
            {BRAND.school}; ESO y Bachillerato
          </p>
          <h1 className="mt-5 font-brand text-[3.4rem] font-medium leading-[0.98] tracking-[-0.03em] lg:text-[4.5rem]">
            Las ciencias, <em className="text-brand-gradient pr-1 font-normal">por fin</em> claras.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Matemáticas, física, tecnología y dibujo técnico explicados sobre dibujos que se animan paso a
            paso y práctica guiada.
          </p>
        </div>

        <div className="ohara-rise mt-14 grid gap-6 md:grid-cols-2 [animation-delay:150ms]">
          <Link
            href="/aprender"
            data-testid="school-home-mis-asignaturas"
            className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.05] p-9 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-sky/40 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky/60"
          >
            <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-45" aria-hidden />
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-sm" aria-hidden>
                <BookOpenIcon className="size-5" />
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-xs font-semibold text-white/80">
                Tu curso
              </span>
            </div>
            <h2 className="mt-10 font-brand text-3xl font-medium tracking-tight text-white">
              Mi curso
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/75">
              Elige tu curso y sigue tus materias con tu progreso guardado y el siguiente paso siempre a mano.
            </p>
            <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-night transition group-hover:bg-sky-tint">
              Ir a Mi curso
              <ArrowRightIcon className="size-4" aria-hidden />
            </span>
          </Link>

          <Link
            href="/aprender/explorar"
            data-testid="school-home-catalogo"
            className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.05] p-9 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-sky/40 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky/60"
          >
            <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-45" aria-hidden />
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-sky" aria-hidden>
                <LayoutGridIcon className="size-5" />
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-xs font-semibold text-white/80">
                {`${stats.subjects} materias · ${stats.lessons} lecciones`}
              </span>
            </div>
            <h2 className="mt-10 font-brand text-3xl font-medium tracking-tight text-white">
              Explorar
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/75">
              Todas las asignaturas de 1.º ESO a 2.º de Bachillerato, para repasar o adelantarte a tu ritmo.
            </p>
            <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-night transition group-hover:bg-sky-tint">
              Explorar todos los cursos
              <ArrowRightIcon className="size-4" aria-hidden />
            </span>
          </Link>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/[0.08] px-6 py-6 text-xs text-white/45 lg:px-8">
        <p>© {year} {BRAND.school}</p>
        <div className="flex items-center gap-5 font-semibold">
          <Link href={BRAND_HOME.general} className="transition hover:text-white">
            {BRAND.name}
          </Link>
          <Link href={BRAND_HOME.university} className="transition hover:text-white">
            {BRAND.university}
          </Link>
        </div>
      </footer>
    </div>
  );
}
