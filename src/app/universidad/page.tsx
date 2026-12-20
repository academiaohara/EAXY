import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, BookOpenIcon, FolderArchiveIcon, LayoutGridIcon } from "lucide-react";
import { OrbitMark } from "@/components/marketing/orbit-mark";
import { UniversityHeader } from "@/components/university/university-shell";
import { UNIVERSITY_SUBJECTS } from "@/content/university/catalog";
import { BRAND, BRAND_HOME } from "@/lib/brand/illi";

export const metadata: Metadata = {
  title: { absolute: "illi university — Asignaturas de ingeniería" },
  description:
    "illi university: asignaturas de la carrera explicadas con libretas interactivas, ejercicios resueltos, test y retos que se resuelven manipulando el dibujo.",
};

/** Portada de illi university: mismo aire que illi education, con acceso a Mis asignaturas, Catálogo y Banco de apuntes. */
export default function UniversityHome() {
  const year = new Date().getFullYear();
  const lessonTotal = UNIVERSITY_SUBJECTS.reduce(
    (n, s) => n + s.topics.reduce((m, t) => m + t.lessons.length, 0),
    0,
  );

  return (
    <div className="bg-night-university campus-motion relative isolate flex min-h-dvh flex-col overflow-hidden text-white">
      <div className="ohara-stars pointer-events-none absolute inset-0 -z-10" aria-hidden />
      <OrbitMark className="pointer-events-none absolute -right-56 top-24 -z-10 w-[52rem] opacity-40" />

      <UniversityHeader tone="dark" />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-20 pt-10 lg:px-8">
        <div className="ohara-rise max-w-3xl" data-testid="university-hero">
          <p className="font-brand text-sm font-medium uppercase italic tracking-[0.24em] text-white/55">
            {BRAND.university}; Grado
          </p>
          <h1 className="mt-5 font-brand text-[3.4rem] font-medium leading-[0.98] tracking-[-0.03em] lg:text-[4.5rem]">
            La ingeniería, <em className="text-university-gradient pr-1 font-normal">entendida</em> de verdad.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
            Asignaturas de la carrera explicadas sobre dibujos que se animan paso a paso, con ejercicios resueltos
            y, donde el examen lo pide, test por tema y simulacros.
          </p>
        </div>

        <div className="ohara-rise mt-14 grid gap-6 md:grid-cols-3 [animation-delay:150ms]">
          <Link
            href="/universidad/mis-asignaturas"
            data-testid="university-home-mis-asignaturas"
            className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.05] p-8 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#ff8a6a]/45 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-45" aria-hidden />
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-university-gradient text-white shadow-sm" aria-hidden>
                <BookOpenIcon className="size-5" />
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-xs font-semibold text-white/80">
                Tu curso
              </span>
            </div>
            <h2 className="mt-8 font-brand text-3xl font-medium tracking-tight text-white">
              Mis asignaturas
            </h2>
            <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-white/75">
              Guarda las asignaturas que estás cursando, retoma tu última lección y sigue tu avance.
            </p>
            <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#7a0020] transition group-hover:bg-[#ffe9e6]">
              Ir a Mis asignaturas
              <ArrowRightIcon className="size-4" aria-hidden />
            </span>
          </Link>

          <Link
            href="/universidad/catalogo"
            data-testid="university-home-catalogo"
            className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.05] p-8 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#ff8a6a]/45 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-45" aria-hidden />
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-[#ff8a6a]" aria-hidden>
                <LayoutGridIcon className="size-5" />
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-xs font-semibold text-white/80">
                {`${UNIVERSITY_SUBJECTS.length} ${UNIVERSITY_SUBJECTS.length === 1 ? "asignatura" : "asignaturas"} · ${lessonTotal} lecciones`}
              </span>
            </div>
            <h2 className="mt-8 font-brand text-3xl font-medium tracking-tight text-white">
              Catálogo
            </h2>
            <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-white/75">
              Explora todas las asignaturas de ingeniería con sus temas, libretas, ejercicios y test.
            </p>
            <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#7a0020] transition group-hover:bg-[#ffe9e6]">
              Ver el catálogo
              <ArrowRightIcon className="size-4" aria-hidden />
            </span>
          </Link>

          <Link
            href="/comunidad"
            data-testid="university-home-apuntes"
            className="group relative isolate flex flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.05] p-8 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-[#ff8a6a]/45 hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-45" aria-hidden />
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 text-[#ff8a6a]" aria-hidden>
                <FolderArchiveIcon className="size-5" />
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-xs font-semibold text-white/80">
                Comunidad · EPI Gijón
              </span>
            </div>
            <h2 className="mt-8 font-brand text-3xl font-medium tracking-tight text-white">
              Banco de apuntes
            </h2>
            <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-white/75">
              Apuntes, exámenes y problemas compartidos por estudiantes de la EPI, gratis y sin cuenta.
            </p>
            <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#7a0020] transition group-hover:bg-[#ffe9e6]">
              Abrir banco de apuntes
              <ArrowRightIcon className="size-4" aria-hidden />
            </span>
          </Link>
        </div>
      </main>

      <footer className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-white/[0.08] px-6 py-6 text-xs text-white/45 lg:px-8">
        <p>© {year} {BRAND.university}</p>
        <div className="flex items-center gap-5 font-semibold">
          <Link href={BRAND_HOME.general} className="transition hover:text-white">
            {BRAND.name}
          </Link>
          <Link href={BRAND_HOME.school} className="transition hover:text-white">
            {BRAND.school}
          </Link>
        </div>
      </footer>
    </div>
  );
}
