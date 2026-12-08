"use client";

import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "lucide-react";
import type { TopicPracticeGroupSummary } from "@/lib/curriculum/types";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import { interactiveLessonHref, topicPracticeHref } from "@/lib/navigation/learning-trail";
import { cn } from "@/lib/utils";

type TopicPracticesSectionProps = {
  courseSlug: string;
  moduleSlug: string;
  groups: TopicPracticeGroupSummary[];
};

/** Clave del progreso del ejercicio suelto (la misma que `practiceLessonSlug` en `topic-practices.ts`). */
const practiceLessonSlug = (courseSlug: string, moduleSlug: string, id: string) => `practica:${courseSlug}/${moduleSlug}/${id}`;

/**
 * Ejercicios sueltos del tema, agrupados por contenido. Cada tarjeta abre su ejercicio directamente: no hace falta
 * recorrer la lección ni haber hecho los anteriores.
 */
export function TopicPracticesSection({ courseSlug, moduleSlug, groups }: TopicPracticesSectionProps) {
  const progress = useLocalProgress();

  if (groups.length === 0) {
    return null;
  }

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  const done = (id: string) =>
    Boolean(progress.interactiveLessons?.[practiceLessonSlug(courseSlug, moduleSlug, id)]?.completed);
  const doneCount = groups.reduce((sum, group) => sum + group.items.filter((step) => done(step.id)).length, 0);
  // Numeración continua a lo largo de los grupos.
  const firstNumber = groups.map((_, i) => groups.slice(0, i).reduce((sum, g) => sum + g.items.length, 0) + 1);

  return (
    <section id="topic-practices" className="scroll-mt-24 space-y-6" aria-label="Ejercicios del tema" data-testid="topic-practices">
      <header className="space-y-1">
        <p className="text-xs text-ink-muted">
          {doneCount > 0 ? `${doneCount} de ${total} hechos` : `${total} ejercicios`}
        </p>
        <h3 className="font-brand text-2xl font-medium leading-tight text-ink">Ejercicios</h3>
        <p className="text-sm text-ink-muted">Cada ejercicio va por su cuenta: entra en el que quieras, en el orden que quieras.</p>
      </header>

      {groups.map((group, groupIndex) => (
        <div key={group.title} className="space-y-2.5">
          <div className="flex items-baseline justify-between gap-4">
            <h4 className="text-sm font-semibold text-ink">{group.title}</h4>
            {group.lessonSlug ? (
              <Link
                href={interactiveLessonHref(courseSlug, moduleSlug, group.lessonSlug)}
                className="shrink-0 text-xs text-ink-muted underline-offset-2 hover:text-indigo-brand hover:underline"
              >
                Repasar la teoría
              </Link>
            ) : null}
          </div>
          <ul className="grid gap-2.5">
            {group.items.map((step, stepIndex) => {
              const number = firstNumber[groupIndex]! + stepIndex;
              const hecho = done(step.id);
              return (
                <li key={step.id}>
                  <Link
                    href={topicPracticeHref(courseSlug, moduleSlug, step.id)}
                    className={cn(
                      "group flex h-full items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3.5 transition-colors hover:border-ink/30",
                      hecho && "border-emerald-600/25 bg-emerald-50/40",
                    )}
                    data-testid={`topic-practice-${step.id}`}
                  >
                    <span
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tabular-nums",
                        hecho ? "border-emerald-600/40 bg-emerald-600 text-white" : "border-border text-ink-muted",
                      )}
                      aria-label={hecho ? "Hecho" : undefined}
                    >
                      {hecho ? <CheckIcon className="size-4" aria-hidden /> : number}
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium leading-snug text-ink">{step.title}</span>
                    <ArrowRightIcon
                      className="size-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
