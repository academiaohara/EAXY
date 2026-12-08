import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRightIcon } from "lucide-react";
import { HeroChips, PageHero, SectionHeading } from "@/components/layout/page-hero";
import { UNIVERSITY_SUBJECTS, universityHref } from "@/content/university/catalog";

export const metadata: Metadata = {
  title: { absolute: "illi university — Asignaturas de ingeniería" },
  description:
    "illi university: asignaturas de la carrera explicadas con libretas interactivas, ejercicios resueltos, test y retos que se resuelven manipulando el dibujo.",
};

export default function UniversityHome() {
  const lessonTotal = UNIVERSITY_SUBJECTS.reduce(
    (n, s) => n + s.topics.reduce((m, t) => m + t.lessons.length, 0),
    0,
  );

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 py-10 lg:px-10 lg:py-12">
      <PageHero
        variant="university"
        testId="university-hero"
        eyebrow="illi university · Grado"
        title="Asignaturas"
        description={
          <>
            <p>
              Cada tema se estudia en libretas: la teoría se explica sobre un dibujo que se anima paso a paso, se ve
              cómo se calcula cada cosa y, aparte, hay ejercicios resueltos y test de cada tema.
            </p>
            <HeroChips
              items={[
                `${UNIVERSITY_SUBJECTS.length} ${UNIVERSITY_SUBJECTS.length === 1 ? "asignatura" : "asignaturas"}`,
                `${lessonTotal} lecciones`,
              ]}
            />
          </>
        }
      />

      <section aria-labelledby="asignaturas-title" className="space-y-6">
        <SectionHeading id="asignaturas-title" eyebrow="Ingeniería" title="Elige tu asignatura" />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {UNIVERSITY_SUBJECTS.map((subject) => {
            const lessons = subject.topics.reduce((n, t) => n + t.lessons.length, 0);
            return (
              <Link
                key={subject.slug}
                href={universityHref(subject.slug)}
                data-testid={`university-subject-${subject.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-border bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-university/30 hover:shadow-[0_30px_60px_-40px_rgb(224_41_26/0.55)]"
              >
                <span className="absolute inset-x-0 top-0 h-1 bg-university-gradient" aria-hidden />
                <p className="flex items-baseline gap-2">
                  <span className="font-brand text-4xl font-medium leading-none text-university">{`${subject.year}.º`}</span>
                  <span className="text-sm font-semibold text-ink-muted">curso</span>
                </p>
                <h2 className="mt-4 font-brand text-2xl font-medium tracking-tight text-ink">{subject.title}</h2>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-muted">{subject.description}</p>
                <p className="mt-5 flex items-center justify-between text-xs font-medium text-ink-muted">
                  <span>{`${subject.topics.length} temas · ${lessons} lecciones`}</span>
                  <ArrowRightIcon className="size-4 text-university transition-transform group-hover:translate-x-0.5" aria-hidden />
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
