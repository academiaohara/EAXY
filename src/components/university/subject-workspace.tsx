"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpenIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  LayoutGridIcon,
  ListChecksIcon,
  PencilLineIcon,
  PlayIcon,
  RotateCcwIcon,
  XIcon,
} from "lucide-react";
import { MathRenderer } from "@/components/lesson/MathRenderer";
import { Button } from "@/components/ui/button";
import type { LocalLessonStatus } from "@/lib/local-progress/types";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import { cn } from "@/lib/utils";
import { questionStatus, useTopicQuizRound } from "./quiz-storage";
import { TheoryCards } from "./theory-cards";
import type { TheoryCard } from "@/content/university/theory-cards";

export type WorkspaceLesson = { slug: string; title: string; summary: string; href: string; progressId: string };

/** Estado de una lección para su tarjeta: sin empezar, en curso o completada. */
export type LessonState = "nueva" | "en-curso" | "completada";

const lessonState = (status: LocalLessonStatus | undefined): LessonState =>
  status === "completed" ? "completada" : status ? "en-curso" : "nueva";

export type WorkspaceExercise = {
  title: string;
  level: "basico" | "medio" | "reto";
  lessonTitle: string | null;
  /** Lección del tema que practica (desde 1); null si mezcla varias. */
  lesson: number | null;
  /** De qué apuntes sale, si es un problema de la asignatura («Problemas de clase; A.1»). */
  source: string | null;
  /** Tipo de problema; agrupa la lista en secciones. */
  kind: string | null;
  href: string;
};

export type WorkspaceQuestion = { id: string; answer: number; q: string; lessonTitle: string; href: string };

export type WorkspaceTopic = {
  slug: string;
  number: number;
  title: string;
  /** Parcial, si la asignatura tiene parciales; si ninguno lo tiene, la lista va seguida. */
  term?: 1 | 2;
  summary: string;
  lessons: WorkspaceLesson[];
  exercises: number;
  exercisesHref: string | null;
  exerciseList: WorkspaceExercise[];
  theory?: TheoryCard[];
  testCount: number;
  testHref: string | null;
  testId: string | null;
  questions: WorkspaceQuestion[];
};

export type WorkspaceMode = "temario" | "practica";

type Props = {
  topics: WorkspaceTopic[];
  initialTopic: string | null;
  initialMode: WorkspaceMode;
};

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Asignatura de illi university con la misma disposición que un curso de School:
 * índice de temas a la izquierda (Temario / Práctica) y el tema abierto a la derecha.
 */
export function UniversitySubjectWorkspace({ topics, initialTopic, initialMode }: Props) {
  const [openSlug, setOpenSlug] = useState(
    topics.some((t) => t.slug === initialTopic) ? initialTopic! : (topics.find((t) => t.lessons.length > 0) ?? topics[0])?.slug,
  );
  const [mode, setMode] = useState<WorkspaceMode>(initialMode);
  const openIndex = topics.findIndex((t) => t.slug === openSlug);
  const open = topics[openIndex];
  const progress = useLocalProgress();

  const sync = (slug: string, nextMode: WorkspaceMode) => {
    const params = new URLSearchParams(window.location.search);
    params.set("tema", slug);
    if (nextMode === "practica") params.set("modo", "practica");
    else params.delete("modo");
    window.history.replaceState(null, "", `${window.location.pathname}?${params.toString()}`);
  };
  const openTopic = (slug: string) => {
    setOpenSlug(slug);
    sync(slug, mode);
  };
  const changeMode = (next: WorkspaceMode) => {
    setMode(next);
    if (open) sync(open.slug, next);
  };

  return (
    <div className="grid grid-cols-[15rem_minmax(0,1fr)] items-start gap-6 xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-8" data-testid="university-workspace">
      <nav
        aria-label={mode === "practica" ? "Práctica de la asignatura" : "Temario de la asignatura"}
        className={cn(
          "sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-[1.5rem] border p-2 transition-colors duration-300 scrollbar-subtle",
          mode === "practica" ? "border-coral/30 bg-orange-50/60" : "border-border bg-white",
        )}
        data-testid="university-topic-picker"
      >
        <ModeSwitch mode={mode} onModeChange={changeMode} />
        {(topics.some((t) => t.term) ? [1, 2] : [null]).map((term) => (
          <div key={term ?? "todos"} className="mt-1">
            {term ? (
              <p className="px-3 pb-1 pt-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-muted/70">{`${term}.er parcial`}</p>
            ) : (
              <p className="px-3 pb-1 pt-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-muted/70">Temas</p>
            )}
            <ol className="space-y-0.5">
              {topics
                .filter((t) => term === null || t.term === term)
                .map((topic) => {
                  const isOpen = topic.slug === openSlug;
                  const available = topic.lessons.length > 0;
                  return (
                    <li key={topic.slug}>
                      <button
                        type="button"
                        onClick={() => available && openTopic(topic.slug)}
                        disabled={!available}
                        aria-current={isOpen ? "page" : undefined}
                        data-testid={`university-topic-link-${topic.number}`}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left outline-none transition focus-visible:ring-2 focus-visible:ring-university/40",
                          isOpen
                            ? mode === "practica"
                              ? "bg-orange-100/80"
                              : "bg-university/[0.08]"
                            : available && (mode === "practica" ? "hover:bg-orange-100/50" : "hover:bg-paper"),
                        )}
                      >
                        <span
                          className={cn(
                            "w-7 shrink-0 font-brand text-lg tabular-nums leading-none",
                            isOpen ? (mode === "practica" ? "text-orange-600" : "text-university") : "text-ink/25",
                          )}
                          aria-hidden
                        >
                          {pad(topic.number)}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="sr-only">{`Tema ${topic.number}: `}</span>
                          <span className={cn("block truncate text-sm", isOpen ? "font-semibold text-ink" : available ? "text-ink/80" : "text-ink/35")}>
                            {topic.title}
                          </span>
                          <span className={cn("mt-0.5 block text-[11px]", mode === "practica" ? "text-orange-700/80" : "text-ink-muted")}>
                            {!available
                              ? "Próximamente"
                              : mode === "practica"
                                ? `${topic.exercises} ejercicios; ${topic.testCount} de test`
                                : `${topic.lessons.length} lecciones${topic.exercises > 0 ? `; ${topic.exercises} ejercicios` : ""}`}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
            </ol>
          </div>
        ))}
      </nav>

      {open ? (
        <div className="min-w-0 space-y-10" data-testid="university-topic-view">
          <section className="flex items-end justify-between gap-6 border-b border-border pb-5" aria-label="Tema abierto">
            <div className="flex min-w-0 items-end gap-4">
              <span
                className={cn(
                  "font-brand text-6xl font-medium leading-[0.8] tracking-tight",
                  mode === "practica" ? "text-exercise-gradient-strong" : "text-university-gradient-strong",
                )}
              >
                {pad(open.number)}
              </span>
              <div className="min-w-0">
                <p className={cn("text-xs", mode === "practica" ? "font-medium text-orange-700" : "text-ink-muted")}>
                  {mode === "practica"
                    ? `Práctica; ${open.exercises} ejercicios; ${open.testCount} preguntas de test`
                    : `${open.lessons.length} lecciones${open.exercises > 0 ? `; ${open.exercises} ejercicios` : ""}`}
                </p>
                <h2 className="line-clamp-2 font-brand text-3xl font-medium leading-tight tracking-[-0.015em] text-ink">{open.title}</h2>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {mode === "temario" ? (
                <button
                  type="button"
                  onClick={() => changeMode("practica")}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-white px-3.5 text-xs font-semibold text-ink transition hover:border-orange-400/40 hover:bg-orange-50 hover:text-orange-700"
                >
                  <PencilLineIcon className="size-3.5 text-ink-muted" aria-hidden />
                  Práctica
                  <span className="rounded-full bg-orange-100 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-orange-700">
                    {open.exercises + open.testCount}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => changeMode("temario")}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-white px-3.5 text-xs font-semibold text-ink transition hover:border-university/30 hover:bg-university/[0.05] hover:text-university"
                >
                  <BookOpenIcon className="size-3.5 text-ink-muted" aria-hidden />
                  Lecciones
                  <span className="rounded-full bg-university/[0.08] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-university">
                    {open.lessons.length}
                  </span>
                </button>
              )}
              <div className="flex shrink-0 gap-1.5">
                <TopicStep target={topics[openIndex - 1]} side="left" onOpen={openTopic} />
                <TopicStep target={topics[openIndex + 1]} side="right" onOpen={openTopic} />
              </div>
            </div>
          </section>

          {mode === "temario" && open.theory?.length ? <TheoryCards key={open.slug} cards={open.theory} /> : null}

          {mode === "temario" ? (
            <ol className="relative min-w-0 space-y-1" aria-label="Lecciones del tema">
              {open.lessons.map((lesson, index) => (
                <LessonRow
                  key={lesson.slug}
                  lesson={lesson}
                  position={index + 1}
                  state={lessonState(progress.lessons[lesson.progressId])}
                  nextDone={lessonState(progress.lessons[open.lessons[index + 1]?.progressId ?? ""]) === "completada"}
                  isLast={index === open.lessons.length - 1}
                />
              ))}
            </ol>
          ) : (
            <PracticeList key={open.slug} topic={open} />
          )}
        </div>
      ) : (
        <p className="rounded-[1.5rem] border border-dashed border-border p-10 text-center text-ink-muted">
          Estamos preparando los temas de esta asignatura. Vuelve pronto.
        </p>
      )}
    </div>
  );
}

function ModeSwitch({ mode, onModeChange }: { mode: WorkspaceMode; onModeChange: (mode: WorkspaceMode) => void }) {
  const options = [
    { value: "temario", label: "Temario", Icon: BookOpenIcon },
    { value: "practica", label: "Práctica", Icon: PencilLineIcon },
  ] as const;
  return (
    <div role="radiogroup" aria-label="Ver la asignatura por" className="relative mx-1 mb-1 mt-1 grid grid-cols-2 rounded-full border border-border bg-paper p-1">
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full shadow-sm transition-all duration-300 ease-out",
          mode === "practica" ? "translate-x-full bg-gradient-to-r from-coral to-orange-500" : "translate-x-0 bg-university-gradient",
        )}
      />
      {options.map(({ value, label, Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onModeChange(value)}
            data-testid={`university-mode-${value}`}
            className={cn(
              "relative z-10 flex h-8 items-center justify-center gap-1.5 rounded-full text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/20",
              active ? "text-white" : "text-ink-muted hover:text-ink",
            )}
          >
            <Icon className="size-3.5" aria-hidden />
            {label}
          </button>
        );
      })}
    </div>
  );
}

const STATE_COPY: Record<LessonState, { tag: string | null; action: string; Icon: typeof PlayIcon | null }> = {
  nueva: { tag: null, action: "Empezar", Icon: null },
  "en-curso": { tag: "En curso", action: "Continuar", Icon: PlayIcon },
  completada: { tag: "Completada", action: "Repasar", Icon: RotateCcwIcon },
};

/**
 * Tarjeta de una lección en sus tres estados:
 * sin empezar (neutra), en curso (color de University y botón lleno) y completada (verde con marca).
 */
function LessonRow({
  lesson,
  position,
  state,
  nextDone,
  isLast,
}: {
  lesson: WorkspaceLesson;
  position: number;
  state: LessonState;
  nextDone: boolean;
  isLast: boolean;
}) {
  const copy = STATE_COPY[state];
  const done = state === "completada";
  const current = state === "en-curso";
  return (
    <li className="relative grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-4 pb-3.5" data-state={state} data-testid={`university-lesson-${lesson.slug}`}>
      {!isLast ? (
        <span
          className={cn(
            "pointer-events-none absolute left-6 top-12 z-0 h-[calc(100%-0.5rem)] w-0.5 -translate-x-1/2",
            done && nextDone ? "bg-emerald-300" : done ? "bg-gradient-to-b from-emerald-300 to-border" : "bg-border",
          )}
          aria-hidden
        />
      ) : null}
      <div
        className={cn(
          "relative z-[1] flex size-12 items-center justify-center rounded-full border-2 font-brand text-lg font-medium tabular-nums transition",
          done
            ? "border-emerald-500 bg-emerald-500 text-white"
            : current
              ? "border-university bg-white text-university ring-4 ring-university/10"
              : "border-border bg-white text-ink-muted",
        )}
        aria-hidden
      >
        {done ? <CheckIcon className="size-5" strokeWidth={3} /> : position}
      </div>
      <div
        className={cn(
          "relative z-[1] flex min-w-0 items-center gap-4 rounded-2xl border px-5 py-4 transition",
          done
            ? "border-emerald-200/80 bg-emerald-50/40 hover:border-emerald-300"
            : current
              ? "border-university/35 bg-white shadow-[0_6px_20px_-12px_rgba(0,0,0,0.25)] hover:border-university/55"
              : "border-border bg-white hover:border-university/30",
        )}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-base font-semibold leading-snug text-ink">{lesson.title}</p>
            {copy.tag ? (
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold",
                  done ? "bg-emerald-100 text-emerald-700" : "bg-university/[0.08] text-university",
                )}
              >
                {current ? <span className="size-1.5 animate-pulse rounded-full bg-university" aria-hidden /> : null}
                {done ? <CheckIcon className="size-3" strokeWidth={3} aria-hidden /> : null}
                {copy.tag}
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-[13px] text-ink-muted">{lesson.summary}</p>
        </div>
        <Button
          nativeButton={false}
          variant={current ? "default" : "outline"}
          size="sm"
          className={cn(
            "h-9 shrink-0 gap-1.5 rounded-full px-4 font-semibold",
            current
              ? "border-transparent bg-university-gradient text-white shadow-sm hover:opacity-90"
              : done
                ? "border-emerald-200 bg-white text-emerald-700 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-800"
                : "hover:border-university/40 hover:text-university",
          )}
          render={<Link href={lesson.href} data-testid={`university-lesson-link-${lesson.slug}`} />}
        >
          {copy.Icon ? <copy.Icon className="size-3.5" aria-hidden /> : null}
          {copy.action}
          <span className="sr-only">{`: ${lesson.title}`}</span>
        </Button>
      </div>
    </li>
  );
}

/**
 * Ejercicios del tema agrupados por tipo de problema (`kind`: los que se resuelven con el mismo esquema), cada grupo
 * contraíble y en el orden en que aparecen. Si el tema no tiene tipos, sale una lista sin secciones. El número de cada
 * ejercicio es su posición en el cuaderno, que es la que lleva su enlace.
 */
function ExerciseGroups({ exercises }: { exercises: WorkspaceExercise[] }) {
  const items = exercises.map((exercise, index) => ({ exercise, number: index + 1 }));
  if (!exercises.some((exercise) => exercise.kind)) {
    return (
      <ol className="space-y-2" aria-label="Ejercicios del tema" data-testid="university-exercise-groups">
        {items.map((item) => (
          <ExerciseRow key={item.exercise.href} {...item} />
        ))}
      </ol>
    );
  }
  const groups = new Map<string, typeof items>();
  for (const item of items) {
    const kind = item.exercise.kind ?? "Otros problemas";
    groups.set(kind, [...(groups.get(kind) ?? []), item]);
  }

  return (
    <div className="space-y-3" aria-label="Ejercicios del tema" data-testid="university-exercise-groups">
      {[...groups.entries()].map(([kind, group], index) => (
        <details
          key={kind}
          open
          className="group/sec rounded-2xl border border-border bg-white/70"
          data-testid={`university-exercise-group-${index + 1}`}
        >
          <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-3.5 [&::-webkit-details-marker]:hidden">
            <ChevronRightIcon className="size-4 shrink-0 text-orange-700 transition-transform group-open/sec:rotate-90" aria-hidden />
            <span className="min-w-0 flex-1 font-semibold text-ink">{kind}</span>
            <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[12px] font-semibold tabular-nums text-orange-700">
              {group.length}
            </span>
          </summary>
          <ol className="space-y-2 px-3 pb-3">
            {group.map((item) => (
              <ExerciseRow key={item.exercise.href} {...item} />
            ))}
          </ol>
        </details>
      ))}
    </div>
  );
}

function ExerciseRow({ exercise, number }: { exercise: WorkspaceExercise; number: number }) {
  const subtitle = [exercise.source, exercise.lessonTitle].filter(Boolean).join("; ") || "Ejercicio de práctica";
  return (
    <li>
      <Link
        href={exercise.href}
        data-testid={`university-exercise-${number}`}
        className="group flex items-center gap-4 rounded-2xl border border-border bg-white px-5 py-3.5 transition hover:border-orange-400/40 hover:bg-orange-50/40"
      >
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-orange-300 bg-orange-50 font-brand text-base tabular-nums text-orange-800">
          {number}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold leading-snug text-ink group-hover:text-orange-800">{exercise.title}</span>
          <span className="mt-0.5 block truncate text-[13px] text-ink-muted">{subtitle}</span>
        </span>
      </Link>
    </li>
  );
}

/** Práctica del tema: arriba se elige qué ver (ejercicios o test) y debajo sale cada uno por separado. */
function PracticeList({ topic }: { topic: WorkspaceTopic }) {
  const [view, setView] = useState<"ejercicios" | "test">(topic.exerciseList.length > 0 ? "ejercicios" : "test");
  const quizRound = useTopicQuizRound(topic.testId);
  const statuses = topic.questions.map((q) => questionStatus(quizRound, q.id, q.answer));
  const rightCount = statuses.filter((s) => s === "right").length;
  const wrongCount = statuses.filter((s) => s === "wrong").length;
  const options = [
    { value: "ejercicios", label: "Ejercicios del tema", count: topic.exerciseList.length, Icon: PencilLineIcon },
    { value: "test", label: "Test del tema", count: topic.questions.length, Icon: ListChecksIcon },
  ] as const;

  return (
    <section className="space-y-5" aria-label="Práctica del tema" data-testid="university-practice">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Qué practicar" className="inline-flex rounded-full border border-border bg-white p-1">
          {options.map(({ value, label, count, Icon }) => {
            const active = view === value;
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={active}
                disabled={count === 0}
                onClick={() => setView(value)}
                data-testid={`university-practice-${value}`}
                className={cn(
                  "inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-semibold transition disabled:opacity-40",
                  active ? "bg-gradient-to-r from-coral to-orange-500 text-white shadow-sm" : "text-ink-muted hover:text-ink",
                )}
              >
                <Icon className="size-4" aria-hidden />
                {label}
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 text-[11px] tabular-nums",
                    active ? "bg-white/25 text-white" : "bg-orange-100 text-orange-700",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        {view === "ejercicios" && topic.exercisesHref ? (
          <Link href={topic.exercisesHref} className="text-sm font-semibold text-orange-700 hover:underline">
            Verlos todos seguidos
          </Link>
        ) : null}
        {view === "test" && topic.testHref ? (
          <div className="flex flex-wrap items-center gap-2">
            {rightCount + wrongCount > 0 ? (
              <>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-emerald-700">
                  <CheckIcon className="size-3.5" strokeWidth={3} aria-hidden />
                  {`${rightCount} ${rightCount === 1 ? "acertada" : "acertadas"}`}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-red-700">
                  <XIcon className="size-3.5" strokeWidth={3} aria-hidden />
                  {`${wrongCount} ${wrongCount === 1 ? "fallada" : "falladas"}`}
                </span>
                <Button
                  nativeButton={false}
                  variant="outline"
                  size="sm"
                  className="h-9 gap-1.5 rounded-full border-border bg-white px-4 font-semibold text-ink hover:border-orange-400/40 hover:bg-orange-50 hover:text-orange-800"
                  render={<Link href={`${topic.testHref}?resumen=1`} data-testid={`university-test-summary-${topic.number}`} />}
                >
                  <LayoutGridIcon className="size-3.5" aria-hidden />
                  Ver resumen
                </Button>
              </>
            ) : null}
            <Button
              nativeButton={false}
              size="sm"
              className="h-9 rounded-full bg-gradient-to-r from-coral to-orange-500 px-4 font-semibold text-white"
              render={<Link href={topic.testHref} data-testid={`university-test-link-${topic.number}`} />}
            >
              Hacer el test completo
            </Button>
          </div>
        ) : null}
      </div>

      {view === "ejercicios" ? (
        <ExerciseGroups exercises={topic.exerciseList} />
      ) : (
        <ol className="space-y-2.5" aria-label="Preguntas de test del tema">
          {topic.questions.map((question, index) => {
            const status = statuses[index] ?? "unanswered";
            const isRight = status === "right";
            const isWrong = status === "wrong";
            return (
              <li key={question.href}>
                <Link
                  href={question.href}
                  data-state={status}
                  data-testid={`university-question-${index + 1}`}
                  className={cn(
                    "group flex items-start gap-4 rounded-2xl border px-5 py-4 transition",
                    isRight
                      ? "border-emerald-200/90 bg-emerald-50/45 hover:border-emerald-300 hover:bg-emerald-50/75"
                      : isWrong
                        ? "border-red-200/90 bg-red-50/45 hover:border-red-300 hover:bg-red-50/75"
                        : "border-border bg-white hover:border-orange-400/40 hover:bg-orange-50/40",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border font-brand text-base tabular-nums transition",
                      isRight
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : isWrong
                          ? "border-red-500 bg-red-500 text-white"
                          : "border-orange-300 bg-orange-50 text-orange-800",
                    )}
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        "block text-[15px] font-medium leading-relaxed text-ink",
                        !isRight && !isWrong && "group-hover:text-orange-800",
                      )}
                    >
                      <MathRenderer text={question.q} />
                    </span>
                    <span className="mt-1.5 block text-[13px] text-ink-muted">{question.lessonTitle}</span>
                  </span>
                  {isRight ? (
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                      <CheckIcon className="size-3.5" strokeWidth={3} aria-hidden />
                      Acertada
                    </span>
                  ) : isWrong ? (
                    <span className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700">
                      <XIcon className="size-3.5" strokeWidth={3} aria-hidden />
                      Fallada
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}

function TopicStep({ target, side, onOpen }: { target: WorkspaceTopic | undefined; side: "left" | "right"; onOpen: (slug: string) => void }) {
  const Chevron = side === "left" ? ChevronLeftIcon : ChevronRightIcon;
  const label = side === "left" ? "Tema anterior" : "Tema siguiente";
  const className = "flex size-9 items-center justify-center rounded-full border border-border bg-white transition";
  if (!target || target.lessons.length === 0) {
    return (
      <span className={cn(className, "text-ink/20")} aria-hidden>
        <Chevron className="size-4" />
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onOpen(target.slug)}
      aria-label={`${label}: ${target.title}`}
      title={`${label}: ${target.title}`}
      className={cn(className, "text-ink-muted hover:border-university/30 hover:text-university")}
    >
      <Chevron className="size-4" />
    </button>
  );
}
