"use client";

import Link from "next/link";
import { useState } from "react";
import {
  BookOpenIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ListChecksIcon,
  PencilLineIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type WorkspaceLesson = { slug: string; title: string; summary: string; href: string };

export type WorkspaceExercise = { title: string; level: "basico" | "medio" | "reto"; lessonTitle: string | null; href: string };

export type WorkspaceQuestion = { q: string; lessonTitle: string; href: string };

export type WorkspaceTopic = {
  slug: string;
  number: number;
  title: string;
  term: 1 | 2;
  summary: string;
  lessons: WorkspaceLesson[];
  exercises: number;
  exercisesHref: string | null;
  exerciseList: WorkspaceExercise[];
  testCount: number;
  testHref: string | null;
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
        {[1, 2].map((term) => (
          <div key={term} className="mt-1">
            <p className="px-3 pb-1 pt-2 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-ink-muted/70">{`${term}.er parcial`}</p>
            <ol className="space-y-0.5">
              {topics
                .filter((t) => t.term === term)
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
                                ? `${topic.exercises} ejercicios · ${topic.testCount} de test`
                                : `${topic.lessons.length} lecciones${topic.exercises > 0 ? ` · ${topic.exercises} ejercicios` : ""}`}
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
                    ? `Práctica · ${open.exercises} ejercicios · ${open.testCount} preguntas de test`
                    : `${open.lessons.length} lecciones${open.exercises > 0 ? ` · ${open.exercises} ejercicios` : ""}`}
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

          {mode === "temario" ? (
            <ol className="relative min-w-0 space-y-1" aria-label="Lecciones del tema">
              {open.lessons.map((lesson, index) => (
                <LessonRow key={lesson.slug} lesson={lesson} position={index + 1} isLast={index === open.lessons.length - 1} />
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

function LessonRow({ lesson, position, isLast }: { lesson: WorkspaceLesson; position: number; isLast: boolean }) {
  return (
    <li className="relative grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-4 pb-3.5">
      {!isLast ? (
        <span className="pointer-events-none absolute left-6 top-12 z-0 h-[calc(100%-0.5rem)] w-0.5 -translate-x-1/2 bg-border" aria-hidden />
      ) : null}
      <div
        className="relative z-[1] flex size-12 items-center justify-center rounded-full border-2 border-border bg-white font-brand text-lg font-medium tabular-nums text-ink-muted"
        aria-hidden
      >
        {position}
      </div>
      <div className="relative z-[1] flex min-w-0 items-center gap-4 rounded-2xl border border-border bg-white px-5 py-4 transition hover:border-university/30">
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold leading-snug text-ink">{lesson.title}</p>
          <p className="mt-1 text-[13px] text-ink-muted">{lesson.summary}</p>
        </div>
        <Button
          nativeButton={false}
          variant="outline"
          size="sm"
          className="h-9 shrink-0 rounded-full px-4 font-semibold hover:border-university/40 hover:text-university"
          render={<Link href={lesson.href} data-testid={`university-lesson-link-${lesson.slug}`} />}
        >
          Abrir
        </Button>
      </div>
    </li>
  );
}

const LEVEL_LABEL: Record<WorkspaceExercise["level"], string> = { basico: "Básico", medio: "Medio", reto: "Reto" };

/** Práctica del tema: arriba se elige qué ver (ejercicios o test) y debajo sale cada uno por separado. */
function PracticeList({ topic }: { topic: WorkspaceTopic }) {
  const [view, setView] = useState<"ejercicios" | "test">(topic.exerciseList.length > 0 ? "ejercicios" : "test");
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
          <Button
            nativeButton={false}
            size="sm"
            className="h-9 rounded-full bg-gradient-to-r from-coral to-orange-500 px-4 font-semibold text-white"
            render={<Link href={topic.testHref} data-testid={`university-test-link-${topic.number}`} />}
          >
            Hacer el test completo
          </Button>
        ) : null}
      </div>

      {view === "ejercicios" ? (
        <ol className="space-y-2" aria-label="Ejercicios del tema">
          {topic.exerciseList.map((exercise, index) => (
            <li key={exercise.href}>
              <Link
                href={exercise.href}
                data-testid={`university-exercise-${index + 1}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-white px-5 py-3.5 transition hover:border-orange-400/40 hover:bg-orange-50/40"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-orange-300 bg-orange-50 font-brand text-base tabular-nums text-orange-800">
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug text-ink group-hover:text-orange-800">{exercise.title}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-ink-muted">
                    {exercise.lessonTitle ? `Practica: ${exercise.lessonTitle}` : "Repaso de varias lecciones"}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                    exercise.level === "reto" ? "bg-orange-100 text-orange-800" : exercise.level === "medio" ? "bg-amber-50 text-amber-800" : "bg-paper text-ink-muted",
                  )}
                >
                  {LEVEL_LABEL[exercise.level]}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <ol className="space-y-2" aria-label="Preguntas de test del tema">
          {topic.questions.map((question, index) => (
            <li key={question.href}>
              <Link
                href={question.href}
                data-testid={`university-question-${index + 1}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-white px-5 py-3.5 transition hover:border-orange-400/40 hover:bg-orange-50/40"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-orange-300 bg-orange-50 font-brand text-base tabular-nums text-orange-800">
                  {index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 block leading-snug text-ink group-hover:text-orange-800">{question.q}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-ink-muted">{question.lessonTitle}</span>
                </span>
              </Link>
            </li>
          ))}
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
