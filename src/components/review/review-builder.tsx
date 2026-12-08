"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckIcon, PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ReviewTopicSummary } from "@/lib/review/review-session";
import { cn } from "@/lib/utils";

export type ReviewCourseOption = { slug: string; label: string; mine: boolean };

type ReviewBuilderProps = {
  courses: ReviewCourseOption[];
  courseSlug: string;
  topics: ReviewTopicSummary[];
};

const LENGTHS = [
  { count: 10, label: "Corto", hint: "≈ 10 min" },
  { count: 20, label: "Normal", hint: "≈ 20 min" },
  { count: 35, label: "Examen", hint: "≈ 35 min" },
];

/** Elige asignatura, temas y duración, y arranca una sesión de repaso. */
export function ReviewBuilder({ courses, courseSlug, topics }: ReviewBuilderProps) {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);
  const [count, setCount] = useState(20);

  const available = topics.filter((topic) => topic.questionCount > 0);
  const questionTotal = topics
    .filter((topic) => selected.includes(topic.slug))
    .reduce((sum, topic) => sum + topic.questionCount, 0);

  const toggle = (slug: string) =>
    setSelected((current) =>
      current.includes(slug) ? current.filter((value) => value !== slug) : [...current, slug],
    );

  const start = () => {
    const seed = Math.floor(Date.now() % 1_000_000);
    const params = new URLSearchParams({
      curso: courseSlug,
      temas: selected.join(","),
      n: String(count),
      s: String(seed),
    });
    router.push(`/repasar/sesion?${params.toString()}`);
  };

  const mine = courses.filter((course) => course.mine);
  const others = courses.filter((course) => !course.mine);

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <section className="space-y-5" aria-labelledby="temas-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <label htmlFor="review-course" className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
              Asignatura
            </label>
            <select
              id="review-course"
              value={courseSlug}
              onChange={(event) => {
                setSelected([]);
                router.push(`/repasar?curso=${event.target.value}`);
              }}
              data-testid="review-course"
              className="block h-11 w-80 rounded-xl border border-border bg-white px-3 text-sm font-semibold text-ink outline-none focus-visible:ring-2 focus-visible:ring-indigo-brand/40"
            >
              {mine.length > 0 ? (
                <optgroup label="Tu curso">
                  {mine.map((course) => (
                    <option key={course.slug} value={course.slug}>
                      {course.label}
                    </option>
                  ))}
                </optgroup>
              ) : null}
              <optgroup label="Otros cursos">
                {others.map((course) => (
                  <option key={course.slug} value={course.slug}>
                    {course.label}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
          <div className="flex gap-2 text-sm">
            <button
              type="button"
              onClick={() => setSelected(available.map((topic) => topic.slug))}
              className="rounded-full px-3 py-1.5 font-semibold text-indigo-brand hover:bg-cobalt-tint"
            >
              Todos
            </button>
            <button
              type="button"
              onClick={() => setSelected([])}
              className="rounded-full px-3 py-1.5 font-semibold text-ink-muted hover:bg-paper"
            >
              Ninguno
            </button>
          </div>
        </div>

        <h2 id="temas-title" className="sr-only">
          Temas que entran
        </h2>
        <ul className="grid gap-2 md:grid-cols-2" data-testid="review-topics">
          {topics.map((topic) => {
            const checked = selected.includes(topic.slug);
            const disabled = topic.questionCount === 0;
            return (
              <li key={topic.slug}>
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => toggle(topic.slug)}
                  aria-pressed={checked}
                  data-testid={`review-topic-${topic.slug}`}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left outline-none transition focus-visible:ring-2 focus-visible:ring-indigo-brand/40",
                    checked
                      ? "border-indigo-brand/40 bg-cobalt-tint"
                      : "border-border bg-white hover:border-indigo-brand/25",
                    disabled && "cursor-not-allowed opacity-50",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-5 shrink-0 items-center justify-center rounded-md border",
                      checked ? "border-transparent bg-indigo-brand text-white" : "border-border bg-white",
                    )}
                    aria-hidden
                  >
                    {checked ? <CheckIcon className="size-3.5" strokeWidth={3} /> : null}
                  </span>
                  <span className="w-7 shrink-0 font-brand text-lg tabular-nums text-ink/30">
                    {String(topic.number).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-ink">{topic.title}</span>
                    <span className="block text-xs text-ink-muted">
                      {disabled ? "Sin preguntas todavía" : `${topic.questionCount} preguntas`}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <aside className="sticky top-24 space-y-5 rounded-[1.5rem] border border-border bg-white p-6">
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-ink-muted">Duración</p>
          <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Duración">
            {LENGTHS.map((option) => (
              <button
                key={option.count}
                type="button"
                role="radio"
                aria-checked={count === option.count}
                onClick={() => setCount(option.count)}
                className={cn(
                  "rounded-xl border px-2 py-2.5 text-center transition",
                  count === option.count
                    ? "border-transparent bg-ink text-white"
                    : "border-border text-ink hover:border-indigo-brand/30",
                )}
              >
                <span className="block text-sm font-semibold">{option.label}</span>
                <span
                  className={cn(
                    "block text-[11px]",
                    count === option.count ? "text-white/60" : "text-ink-muted",
                  )}
                >
                  {option.count} preguntas
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-paper px-4 py-3 text-sm text-ink-muted">
          {selected.length === 0 ? (
            "Marca los temas que entran en tu examen."
          ) : (
            <>
              <span className="font-semibold text-ink">
                {selected.length} {selected.length === 1 ? "tema" : "temas"}
              </span>{" "}
              · {Math.min(count, questionTotal)} preguntas mezcladas de {questionTotal} posibles
            </>
          )}
        </div>

        <Button
          variant="brand"
          size="lg"
          disabled={selected.length === 0}
          onClick={start}
          className="h-12 w-full rounded-full text-base"
          data-testid="review-start"
        >
          <PlayIcon data-icon="inline-start" className="fill-current" aria-hidden />
          Empezar repaso
        </Button>
        <p className="text-xs leading-relaxed text-ink-muted">
          Cada sesión mezcla preguntas distintas de las lecciones de esos temas. Si fallas, verás la
          pista y la explicación como en la lección.
        </p>
      </aside>
    </div>
  );
}
