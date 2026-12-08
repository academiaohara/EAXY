"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PencilLineIcon,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { SUBJECT_ICONS } from "@/components/layout/subject-icons";
import { LearningPath } from "@/components/learning/learning-path";
import { TopicExercisesSection } from "@/components/learning/topic-exercises-section";
import { TopicPracticesSection } from "@/components/learning/topic-practices-section";
import { exerciseSetFor } from "@/components/lesson/notebook/ejercicios/registry";
import { SolvedExercisesSection } from "@/components/learning/solved-exercises-section";
import { Button } from "@/components/ui/button";
import {
  findDefaultModuleId,
  isModuleAccessible,
  sortModules,
} from "@/lib/curriculum/course-navigation";
import {
  findNextLesson,
  getCourseProgress,
  getModuleProgress,
} from "@/lib/curriculum/course-progress";
import { resolveLessonHref } from "@/lib/curriculum/lesson-meta";
import type { CourseOutline, ModuleSummary } from "@/lib/curriculum/types";
import { applyLocalProgressToModules } from "@/lib/local-progress/storage";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import { formatCourseLevel, getCourseVariantLabel } from "@/lib/navigation/course-levels";
import { buildLearningTrail, stripLessonNumber, topicHref } from "@/lib/navigation/learning-trail";
import { SUBJECT_THEME, getSubject, subjectOfCourse } from "@/lib/navigation/subjects";
import { cn } from "@/lib/utils";

/** Qué enseña el panel del tema: sus lecciones (temario) o sus ejercicios. */
export type CourseMode = "lecciones" | "ejercicios";

/** Enlace a un tema conservando el modo (el de ejercicios viaja en `?modo=ejercicios`). */
function topicModeHref(courseSlug: string, moduleSlug: string, mode: CourseMode): string {
  const href = topicHref(courseSlug, moduleSlug);
  return mode === "ejercicios" ? `${href}?modo=ejercicios` : href;
}

/** Ejercicios de un tema: sueltos + resueltos paso a paso + los del propio tema. */
function topicExerciseCounts(courseSlug: string, courseModule: ModuleSummary) {
  const exercises = courseModule.topicExercises ?? [];
  const solved = exerciseSetFor(courseSlug, courseModule.slug);
  const practiceGroups = courseModule.topicPractices ?? [];
  const practices = practiceGroups.reduce((sum, group) => sum + group.items.length, 0);
  return {
    exercises,
    solved,
    practiceGroups,
    practices,
    total: exercises.length + (solved?.count ?? 0) + practices,
  };
}

type CourseWorkspaceProps = {
  outline: CourseOutline;
  /** Tema abierto (página de tema). Si falta, se abre el tema donde seguir. */
  activeModuleId?: string | null;
  /** Si false, no mezcla progreso del navegador (usuario con sesión). */
  mergeLocalProgress?: boolean;
  /** Modo con el que se abre (de `?modo=` en la URL). */
  initialMode?: CourseMode;
};

/**
 * Curso en una sola pantalla: índice de temas a la izquierda y, a la derecha,
 * las lecciones y ejercicios del tema elegido.
 */
export function CourseWorkspace({
  outline,
  activeModuleId,
  mergeLocalProgress = true,
  initialMode = "lecciones",
}: CourseWorkspaceProps) {
  const [mode, setMode] = useState<CourseMode>(initialMode);
  const changeMode = useCallback((nextMode: CourseMode) => {
    setMode(nextMode);
    // La URL guarda el modo para que sobreviva a recargar y a volver atrás.
    const url = new URL(window.location.href);
    if (nextMode === "ejercicios") url.searchParams.set("modo", "ejercicios");
    else url.searchParams.delete("modo");
    window.history.replaceState(window.history.state, "", url);
  }, []);
  const localStore = useLocalProgress();
  const modules = useMemo(() => {
    const sorted = sortModules(outline.modules);
    return mergeLocalProgress ? applyLocalProgressToModules(sorted, localStore) : sorted;
  }, [mergeLocalProgress, localStore, outline.modules]);

  const { course } = outline;
  const next = findNextLesson(modules);
  const currentModuleId = next?.module.id ?? findDefaultModuleId(modules);
  const openId = activeModuleId ?? currentModuleId;
  const openIndex = modules.findIndex((courseModule) => courseModule.id === openId);
  const open = openIndex >= 0 ? modules[openIndex] : null;

  const { totalLessons, completedLessons, percent } = getCourseProgress(modules);
  const subjectKey = subjectOfCourse(course);
  const subject = getSubject(subjectKey);
  const Icon = SUBJECT_ICONS[subjectKey];
  const variant = getCourseVariantLabel(course.title);
  const context =
    variant === subject?.label ? subject.label : `${subject?.label ?? "Curso"} · ${variant}`;
  const hasStarted = modules.some((courseModule) =>
    courseModule.lessons.some((lesson) => lesson.pathStatus !== "not_started"),
  );
  const primaryLabel = next?.isReview ? "Repasar" : hasStarted ? "Continuar" : "Empezar el curso";

  const trail = buildLearningTrail({
    course,
    topic:
      activeModuleId && open
        ? { slug: open.slug, title: open.title, number: open.orderIndex }
        : undefined,
  });

  return (
    <div className="flex w-full flex-col gap-6" data-testid="course-outline">
      {/* Cabecera del curso: una sola franja */}
      <header className="space-y-4" data-testid="course-hero">
        <Breadcrumbs items={trail} />
        <div className="flex items-center gap-5 rounded-[1.5rem] border border-border bg-white px-6 py-4">
          <span
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-2xl",
              SUBJECT_THEME[subjectKey].solid,
            )}
            aria-hidden
          >
            <Icon className="size-5" />
          </span>
          <div className="min-w-0">
            <p
              className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-indigo-brand"
              data-testid="course-hero-context"
            >
              {context}
            </p>
            <h1 className="font-brand text-3xl font-medium leading-tight tracking-[-0.015em] text-ink">
              {formatCourseLevel(course.title)}
            </h1>
          </div>

          <div className="ml-auto flex items-center gap-5">
            <div className="w-40 xl:w-56">
              <div className="flex justify-between text-xs text-ink-muted">
                <span>
                  {completedLessons}/{totalLessons} lecciones
                </span>
                <span className="font-semibold tabular-nums text-ink">{percent}%</span>
              </div>
              <div
                className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-paper"
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Progreso del curso"
                data-testid="course-progress-bar"
              >
                <div
                  className="h-full rounded-full bg-brand-gradient transition-all duration-500"
                  style={{ width: `${percent}%` }}
                  data-testid="course-progress-fill"
                />
              </div>
            </div>
            {next ? (
              <Button
                variant="brand"
                nativeButton={false}
                className="h-10 rounded-full px-5"
                render={
                  <Link
                    href={resolveLessonHref(next.lesson.id)}
                    data-testid="course-hero-primary-cta"
                    title={`Tema ${next.moduleNumber} · ${stripLessonNumber(next.lesson.title)}`}
                  />
                }
              >
                {primaryLabel}
                <ArrowRightIcon data-icon="inline-end" aria-hidden />
              </Button>
            ) : null}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-[15rem_minmax(0,1fr)] items-start gap-6 xl:grid-cols-[19rem_minmax(0,1fr)] xl:gap-8">
        <TopicIndex
          courseSlug={course.slug}
          modules={modules}
          openId={open?.id ?? null}
          currentModuleId={currentModuleId}
          mode={mode}
          onModeChange={changeMode}
        />

        <div className="min-w-0">
          {open ? (
            <TopicPanel
              courseSlug={course.slug}
              courseModule={open}
              mode={mode}
              onModeChange={changeMode}
              prev={openIndex > 0 ? modules[openIndex - 1] : null}
              nextModule={openIndex < modules.length - 1 ? modules[openIndex + 1] : null}
            />
          ) : (
            <p
              className="rounded-[1.5rem] border border-dashed border-border p-10 text-center text-ink-muted"
              data-testid="course-empty-state"
            >
              Estamos preparando los temas de este curso. Vuelve pronto.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

type TopicIndexProps = {
  courseSlug: string;
  modules: ModuleSummary[];
  openId: string | null;
  currentModuleId: string | null;
  mode: CourseMode;
  onModeChange: (mode: CourseMode) => void;
};

function TopicIndex({ courseSlug, modules, openId, currentModuleId, mode, onModeChange }: TopicIndexProps) {
  const isExercises = mode === "ejercicios";
  return (
    <nav
      aria-label={isExercises ? "Ejercicios del curso" : "Temario del curso"}
      data-testid="course-topic-picker"
      data-mode={mode}
      className={cn(
        "sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-[1.5rem] border p-2 transition-colors duration-300 scrollbar-subtle",
        isExercises ? "border-coral/30 bg-orange-50/60" : "border-border bg-white",
      )}
    >
      <ModeSwitch mode={mode} onModeChange={onModeChange} />
      <ol className="space-y-0.5">
        {modules.map((courseModule) => {
          const progress = getModuleProgress(courseModule);
          const exerciseTotal = isExercises ? topicExerciseCounts(courseSlug, courseModule).total : 0;
          // En modo ejercicios la barra deja paso al número de ejercicios del tema.
          const { total, completed, percent } = isExercises
            ? { total: 0, completed: 0, percent: 0 }
            : progress;
          const available = isModuleAccessible(courseModule);
          const isOpen = courseModule.id === openId;
          const isCurrent = courseModule.id === currentModuleId;
          const done = !isExercises && total > 0 && completed === total;
          const number = String(courseModule.orderIndex).padStart(2, "0");

          const inner = (
            <>
              <span
                className={cn(
                  "w-7 shrink-0 font-brand text-lg tabular-nums leading-none",
                  done
                    ? "text-emerald-500"
                    : isOpen
                      ? isExercises
                        ? "text-orange-600"
                        : "text-indigo-brand"
                      : "text-ink/25",
                )}
                aria-hidden
              >
                {done ? <CheckIcon className="size-4" strokeWidth={3} /> : number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="sr-only">Tema {courseModule.orderIndex}: </span>
                <span
                  className={cn(
                    "block truncate text-sm",
                    isOpen
                      ? "font-semibold text-ink"
                      : available && (!isExercises || exerciseTotal > 0)
                        ? "text-ink/80"
                        : "text-ink/35",
                  )}
                >
                  {courseModule.title}
                </span>
                {available && total > 0 ? (
                  <span className="mt-1 flex items-center gap-2">
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-paper">
                      <span
                        className={cn(
                          "block h-full rounded-full",
                          done ? "bg-emerald-500" : "bg-brand-gradient",
                        )}
                        style={{ width: `${percent}%` }}
                      />
                    </span>
                    <span className="text-[10px] tabular-nums text-ink-muted">
                      {completed}/{total}
                    </span>
                  </span>
                ) : available && isExercises ? (
                  <span
                    className={cn(
                      "mt-0.5 block text-[11px]",
                      exerciseTotal > 0 ? "text-orange-700/80" : "text-ink-muted/70",
                    )}
                  >
                    {exerciseTotal > 0
                      ? `${exerciseTotal} ${exerciseTotal === 1 ? "ejercicio" : "ejercicios"}`
                      : "Sin ejercicios todavía"}
                  </span>
                ) : !available ? (
                  <span className="text-[11px] text-ink-muted/70">Próximamente</span>
                ) : null}
              </span>
              {isCurrent && !isOpen && !isExercises ? (
                <span className="size-2 shrink-0 rounded-full bg-brand-gradient" title="Vas por aquí" />
              ) : null}
            </>
          );

          const className = cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 outline-none transition",
            isOpen
              ? isExercises
                ? "bg-orange-100/80"
                : "bg-cobalt-tint"
              : available && (isExercises ? "hover:bg-orange-100/50" : "hover:bg-paper"),
          );

          return (
            <li key={courseModule.id}>
              {available ? (
                <Link
                  href={topicModeHref(courseSlug, courseModule.slug, mode)}
                  scroll={false}
                  aria-current={isOpen ? "page" : undefined}
                  data-testid={`topic-link-${courseModule.id}`}
                  className={cn(
                    className,
                    "focus-visible:ring-2",
                    isExercises ? "focus-visible:ring-orange-500/40" : "focus-visible:ring-indigo-brand/40",
                  )}
                >
                  {inner}
                </Link>
              ) : (
                <div className={className} data-testid={`topic-link-${courseModule.id}`}>
                  {inner}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

function ModeSwitch({ mode, onModeChange }: { mode: CourseMode; onModeChange: (mode: CourseMode) => void }) {
  const options = [
    { value: "lecciones", label: "Temario", Icon: BookOpenIcon },
    { value: "ejercicios", label: "Ejercicios", Icon: PencilLineIcon },
  ] as const;
  return (
    <div
      role="radiogroup"
      aria-label="Ver el curso por"
      data-testid="course-mode-switch"
      className="relative mx-1 mb-2 mt-1 grid grid-cols-2 rounded-full border border-border bg-paper p-1"
    >
      {/* Pastilla que se desliza bajo la opción activa. */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full shadow-sm transition-all duration-300 ease-out",
          mode === "ejercicios"
            ? "translate-x-full bg-gradient-to-r from-coral to-orange-500"
            : "translate-x-0 bg-brand-gradient",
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
            data-testid={`course-mode-${value}`}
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

type TopicPanelProps = {
  courseSlug: string;
  courseModule: ModuleSummary;
  mode: CourseMode;
  onModeChange: (mode: CourseMode) => void;
  prev: ModuleSummary | null;
  nextModule: ModuleSummary | null;
};

function TopicPanel({ courseSlug, courseModule, mode, onModeChange, prev, nextModule }: TopicPanelProps) {
  const { total, completed } = getModuleProgress(courseModule);
  const hasLessons = courseModule.lessons.length > 0;
  // Ejercicios sueltos (fuera de las lecciones, cada uno con su página), resueltos con la solución animada
  // paso a paso (cuaderno de ejercicios del tema) y los del propio tema.
  const { exercises, solved, practiceGroups, practices, total: exerciseTotal } = topicExerciseCounts(courseSlug, courseModule);
  const isExercises = mode === "ejercicios";

  return (
    <div className="space-y-10" data-testid="course-topic-view">
      <section
        className="flex items-end justify-between gap-6 border-b border-border pb-5"
        data-testid="course-topic-carousel"
        aria-label="Tema abierto"
      >
        <div className="flex min-w-0 items-end gap-4">
          <span
            className={cn(
              "font-brand text-6xl font-medium leading-[0.8] tracking-tight",
              isExercises ? "text-exercise-gradient-strong" : "text-brand-gradient-strong",
            )}
            data-testid="topic-carousel-active-number"
          >
            {String(courseModule.orderIndex).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <p className={cn("text-xs", isExercises ? "font-medium text-orange-700" : "text-ink-muted")}>
              {isExercises
                ? `Ejercicios · ${exerciseTotal} ${exerciseTotal === 1 ? "ejercicio" : "ejercicios"}`
                : `${total > 0 ? `${completed} de ${total} lecciones` : "Tema"}${
                    exerciseTotal > 0 ? ` · ${exerciseTotal} ejercicios` : ""
                  }`}
            </p>
            <h2 className="line-clamp-2 font-brand text-3xl font-medium leading-tight tracking-[-0.015em] text-ink">
              {courseModule.title}
            </h2>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {!isExercises && exerciseTotal > 0 ? (
            <button
              type="button"
              onClick={() => onModeChange("ejercicios")}
              data-testid="topic-jump-to-exercises"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-white px-3.5 text-xs font-semibold text-ink transition hover:border-orange-400/40 hover:bg-orange-50 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/40"
            >
              <PencilLineIcon className="size-3.5 text-ink-muted" aria-hidden />
              <span>Ejercicios</span>
              <span className="rounded-full bg-orange-100 px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-orange-700">
                {exerciseTotal}
              </span>
            </button>
          ) : null}
          {isExercises && hasLessons ? (
            <button
              type="button"
              onClick={() => onModeChange("lecciones")}
              data-testid="topic-back-to-lessons"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-white px-3.5 text-xs font-semibold text-ink transition hover:border-indigo-brand/30 hover:bg-cobalt-tint/60 hover:text-indigo-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-brand/40"
            >
              <BookOpenIcon className="size-3.5 text-ink-muted" aria-hidden />
              <span>Lecciones</span>
              <span className="rounded-full bg-cobalt-tint px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-indigo-brand">
                {courseModule.lessons.length}
              </span>
            </button>
          ) : null}
          <div className="flex shrink-0 gap-1.5">
            <TopicStep courseSlug={courseSlug} target={prev} side="left" mode={mode} />
            <TopicStep courseSlug={courseSlug} target={nextModule} side="right" mode={mode} />
          </div>
        </div>
      </section>

      {isExercises ? (
        <>
          {practices > 0 ? <TopicPracticesSection courseSlug={courseSlug} moduleSlug={courseModule.slug} groups={practiceGroups} /> : null}

          {solved ? (
            <SolvedExercisesSection
              courseSlug={courseSlug}
              moduleSlug={courseModule.slug}
              set={solved}
              lessons={courseModule.lessons}
            />
          ) : null}

          {exercises.length > 0 ? (
            <TopicExercisesSection moduleTitle={courseModule.title} exercises={exercises} layout="full" />
          ) : null}

          {exerciseTotal === 0 ? (
            <p
              className="rounded-[1.5rem] border border-dashed border-coral/40 p-10 text-center text-ink-muted"
              data-testid="topic-no-exercises"
            >
              Este tema todavía no tiene ejercicios. Vuelve pronto.
            </p>
          ) : null}
        </>
      ) : hasLessons ? (
        <section id="course-lessons" aria-label="Lecciones del tema">
          <LearningPath modules={[courseModule]} hideModuleHeaders />
        </section>
      ) : (
        <p className="rounded-[1.5rem] border border-dashed border-border p-10 text-center text-ink-muted">
          Sin lecciones todavía en este tema. Vuelve pronto.
        </p>
      )}
    </div>
  );
}

function TopicStep({
  courseSlug,
  target,
  side,
  mode,
}: {
  courseSlug: string;
  target: ModuleSummary | null;
  side: "left" | "right";
  mode: CourseMode;
}) {
  const Chevron = side === "left" ? ChevronLeftIcon : ChevronRightIcon;
  const label = side === "left" ? "Tema anterior" : "Tema siguiente";
  const className =
    "flex size-9 items-center justify-center rounded-full border border-border bg-white transition";

  if (!target || !isModuleAccessible(target)) {
    return (
      <span className={cn(className, "text-ink/20")} aria-hidden>
        <Chevron className="size-4" />
      </span>
    );
  }

  return (
    <Link
      href={topicModeHref(courseSlug, target.slug, mode)}
      scroll={false}
      aria-label={`${label}: ${target.title}`}
      title={`${label}: ${target.title}`}
      data-testid={`topic-carousel-${side}`}
      className={cn(className, "text-ink-muted hover:border-indigo-brand/30 hover:text-indigo-brand")}
    >
      <Chevron className="size-4" />
    </Link>
  );
}
