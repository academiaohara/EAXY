"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { EXERCISE_INDEX, type ExerciseIndexEntry } from "@/components/lesson/notebook/ejercicios/indice";
import { exerciseHref, type ExerciseSet } from "@/components/lesson/notebook/ejercicios/registry";
import { resolveLessonHref } from "@/lib/curriculum/lesson-meta";
import type { LessonSummary } from "@/lib/curriculum/types";
import { stripLessonNumber } from "@/lib/navigation/learning-trail";
import { cn } from "@/lib/utils";

type SolvedExercisesSectionProps = {
  courseSlug: string;
  moduleSlug: string;
  set: ExerciseSet;
  /** Lecciones del tema, para agrupar los ejercicios por la lección que practican. */
  lessons?: LessonSummary[];
};

type Group = {
  key: string;
  /** Número de la lección (null: repaso que mezcla varias). */
  number: number | null;
  title: string;
  lessonId?: string;
  items: { exercise: ExerciseIndexEntry; numero: number }[];
};

/** Nombre de la lección sin número ni curso: `ecuaciones-bicuadradas-ccss1` → `ecuaciones-bicuadradas`. */
export function lessonStem(slug: string): string {
  return slug.replace(/^\d+-/, "").replace(/-[^-]+$/, "");
}

/**
 * Lecciones iguales que se llaman distinto según el curso: nombre en el curso que registra el cuaderno → nombres en
 * los demás. Sin equivalente, el ejercicio va al repaso del tema.
 */
const LESSON_ALIASES: Record<string, string[]> = {
  "media-varianza": ["esperanza-varianza"],
  "parametros-binomial": ["binomial-parametros"],
  "variables-continuas-densidad": ["variable-continua-densidad"],
  "tipificacion-tabla-normal": ["tipificacion"],
  "binomial-a-normal": ["binomial-normal"],
  "problemas-normal": ["distribucion-normal"],
  "sistemas-parametro-2": ["sistemas-parametro-1"],
  "indeterminacion-uno-infinito": ["otras-indeterminaciones"],
};

/** ¿El ejercicio, de un cuaderno compartido, practica esta lección del curso que se ve? */
export function sameLesson(lessonKey: string, stem: string | null): boolean {
  return stem !== null && (lessonKey === stem || (LESSON_ALIASES[lessonKey]?.includes(stem) ?? false));
}

/** Agrupa por lección en el orden del tema; los que no tienen lección van al final, como repaso. */
export function groupByLesson(list: ExerciseIndexEntry[], lessons: LessonSummary[]): Group[] {
  const items = list.map((exercise, index) => ({ exercise, numero: index + 1 }));
  if (!items.some(({ exercise }) => exercise.lesson)) {
    return [{ key: "todo", number: null, title: "Ejercicios del tema", items }];
  }
  const sorted = [...lessons].sort((a, b) => a.orderIndex - b.orderIndex);
  const groups: Group[] = [];
  const placed = new Set<number>();
  sorted.forEach((lesson, index) => {
    const number = index + 1;
    const stem = lesson.interactiveSlug ? lessonStem(lesson.interactiveSlug) : null;
    // En un cuaderno compartido, el número es el del curso que lo registra primero: aquí manda el nombre.
    const own = items.filter(({ exercise }) =>
      exercise.lessonKey ? sameLesson(exercise.lessonKey, stem) : exercise.lesson === number,
    );
    if (own.length > 0) {
      own.forEach(({ numero }) => placed.add(numero));
      groups.push({ key: lesson.id, number, title: stripLessonNumber(lesson.title), lessonId: lesson.id, items: own });
    }
  });
  const rest = items.filter(({ numero }) => !placed.has(numero));
  if (rest.length > 0) {
    groups.push({ key: "repaso", number: null, title: "Repaso del tema", items: rest });
  }
  return groups;
}

/**
 * Ejercicios resueltos del tema, agrupados por la lección que practican, con cabeceras que se pliegan. Cada ejercicio
 * se abre por su cuenta; se numeran desde 1 dentro de cada lección.
 */
export function SolvedExercisesSection({ courseSlug, moduleSlug, set, lessons = [] }: SolvedExercisesSectionProps) {
  const list = EXERCISE_INDEX[set.id] ?? [];
  const groups = groupByLesson(list, lessons);
  const [closed, setClosed] = useState<Set<string>>(() => new Set());
  const toggle = (key: string) =>
    setClosed((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  return (
    <section
      id="topic-solved-exercises"
      className="scroll-mt-24 space-y-5"
      aria-label="Ejercicios del tema"
      data-testid="topic-solved-exercises"
    >
      <header>
        <p className="text-sm text-ink-muted">
          Entra en el que quieras. Primero lo intentas en tu libreta; después ves la solución animada, paso a paso.
        </p>
      </header>

      <div className="space-y-3">
        {groups.map((group) => {
          const open = !closed.has(group.key);
          const panelId = `ejercicios-${group.key}`;
          return (
            <div
              key={group.key}
              className="overflow-hidden rounded-2xl border border-orange-200/70 bg-white"
              data-testid={`topic-exercise-group-${group.number ?? group.key}`}
            >
              <div className="flex items-center gap-3 pr-4">
                <button
                  type="button"
                  onClick={() => toggle(group.key)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-orange-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-orange-500/40"
                >
                  <ChevronDownIcon
                    className={cn("size-4 shrink-0 text-orange-600 transition-transform duration-200", !open && "-rotate-90")}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.68rem] font-bold uppercase tracking-[0.14em] text-orange-700/80">
                      {group.number ? `Lección ${group.number}` : group.key === "repaso" ? "Mezcla varias lecciones" : "Tema"}
                    </span>
                    <span className="block truncate text-sm font-semibold text-ink">{group.title}</span>
                  </span>
                  <span className="shrink-0 rounded-full bg-orange-100 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-orange-700">
                    {group.items.length}
                  </span>
                </button>
                {group.lessonId ? (
                  <Link
                    href={resolveLessonHref(group.lessonId)}
                    className="shrink-0 text-xs text-ink-muted underline-offset-2 hover:text-indigo-brand hover:underline"
                  >
                    Repasar la teoría
                  </Link>
                ) : null}
              </div>

              <div
                id={panelId}
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="min-h-0 overflow-hidden" inert={!open}>
                  <ul className="grid gap-2 border-t border-orange-100 p-3 sm:grid-cols-2 xl:grid-cols-3">
                    {group.items.map(({ exercise, numero }, index) => (
                      <li key={numero}>
                        <Link
                          href={exerciseHref(courseSlug, moduleSlug, numero)}
                          title={exercise.title}
                          className="group flex h-full items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-orange-50"
                          data-testid={`topic-solved-exercise-${numero}`}
                        >
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-orange-300 bg-orange-50 text-xs font-semibold tabular-nums text-orange-800">
                            {index + 1}
                          </span>
                          <span className="min-w-0 flex-1 text-sm leading-snug text-ink group-hover:text-orange-800">
                            {exercise.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
