"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowRightIcon, ListIcon, PlayIcon } from "lucide-react";
import { SUBJECT_ICONS } from "@/components/layout/subject-icons";
import { Button } from "@/components/ui/button";
import { useSaveStudyProfile } from "@/components/study/use-study-profile";
import { sortModules } from "@/lib/curriculum/course-navigation";
import { findNextLesson, getCourseProgress } from "@/lib/curriculum/course-progress";
import { resolveLessonHref } from "@/lib/curriculum/lesson-meta";
import type { CourseOutline } from "@/lib/curriculum/types";
import { applyLocalProgressToModules } from "@/lib/local-progress/storage";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import { courseHref, stripLessonNumber, topicHref } from "@/lib/navigation/learning-trail";
import { SUBJECT_THEME, getSubject, type SubjectKey } from "@/lib/navigation/subjects";
import type { StudyProfile } from "@/lib/study-profile/profile";
import { cn } from "@/lib/utils";

export type MySubjectRow = {
  subject: SubjectKey;
  /** Itinerarios disponibles ese año (si hay más de uno, se muestra el selector). */
  options: { slug: string; label: string }[];
  outline: CourseOutline | null;
};

type MySubjectsProps = {
  profile: StudyProfile;
  rows: MySubjectRow[];
  /** Fusiona el progreso guardado en el navegador (alumno sin cuenta). */
  mergeLocalProgress: boolean;
};

type RowState = {
  row: MySubjectRow;
  percent: number;
  completed: number;
  total: number;
  next: ReturnType<typeof findNextLesson>;
};

export function MySubjects({ profile, rows, mergeLocalProgress }: MySubjectsProps) {
  const localStore = useLocalProgress();
  const { save, pending } = useSaveStudyProfile();

  const states = useMemo<RowState[]>(
    () =>
      rows.map((row) => {
        if (!row.outline) {
          return { row, percent: 0, completed: 0, total: 0, next: null };
        }
        const sorted = sortModules(row.outline.modules);
        const modules = mergeLocalProgress ? applyLocalProgressToModules(sorted, localStore) : sorted;
        const { percent, completedLessons, totalLessons } = getCourseProgress(modules);
        return {
          row,
          percent,
          completed: completedLessons,
          total: totalLessons,
          next: findNextLesson(modules),
        };
      }),
    [rows, mergeLocalProgress, localStore],
  );

  // Lo primero que se propone: una lección empezada; si no hay, la siguiente de la primera asignatura.
  const resume =
    states.find(
      (state) =>
        state.next &&
        (state.next.lesson.pathStatus === "started" || state.next.lesson.pathStatus === "incomplete"),
    ) ?? states.find((state) => state.next && !state.next.isReview);

  return (
    <div className="space-y-10">
      {resume?.next && resume.row.outline ? (
        <ResumeStrip state={resume} />
      ) : null}

      <section aria-labelledby="mis-asignaturas-title" className="space-y-4" data-testid="my-subjects">
        <h2
          id="mis-asignaturas-title"
          className="font-brand text-3xl font-medium tracking-[-0.015em] text-ink"
        >
          Tus asignaturas
        </h2>
        <ul className="overflow-hidden rounded-[1.75rem] border border-border bg-white">
          {states.map((state, index) => (
            <SubjectRow
              key={state.row.subject}
              state={state}
              first={index === 0}
              pending={pending}
              onPickVariant={(slug) =>
                save({ ...profile, picks: { ...profile.picks, [state.row.subject]: slug } })
              }
              selectedSlug={state.row.outline?.course.slug ?? null}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}

function ResumeStrip({ state }: { state: RowState }) {
  const { next, row } = state;
  if (!next || !row.outline) return null;
  const subject = getSubject(row.subject);
  const Icon = SUBJECT_ICONS[row.subject];
  const started = next.lesson.pathStatus === "started" || next.lesson.pathStatus === "incomplete";

  return (
    <section
      className="bg-night-sky relative isolate flex items-center gap-5 overflow-hidden rounded-[1.75rem] px-7 py-5 text-white"
      data-testid="resume-strip"
      aria-label={started ? "Continúa donde lo dejaste" : "Tu siguiente lección"}
    >
      <div className="ohara-stars pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden />
      <span
        className={cn(
          "flex size-12 shrink-0 items-center justify-center rounded-2xl",
          SUBJECT_THEME[row.subject].solid,
        )}
        aria-hidden
      >
        <Icon className="size-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-sky">
          {started ? "Continúa donde lo dejaste" : "Tu siguiente lección"}
        </p>
        <p className="mt-1 truncate font-brand text-2xl font-medium">
          {stripLessonNumber(next.lesson.title)}
        </p>
        <p className="truncate text-sm text-white/55">
          {subject?.label} · Tema {next.moduleNumber}: {next.module.title}
        </p>
      </div>
      <Button
        variant="brand"
        size="lg"
        nativeButton={false}
        className="h-11 shrink-0 rounded-full px-6"
        render={<Link href={resolveLessonHref(next.lesson.id)} data-testid="resume-strip-cta" />}
      >
        <PlayIcon data-icon="inline-start" className="fill-current" aria-hidden />
        {started ? "Continuar" : "Empezar"}
      </Button>
    </section>
  );
}

type SubjectRowProps = {
  state: RowState;
  first: boolean;
  pending: boolean;
  selectedSlug: string | null;
  onPickVariant: (slug: string) => void;
};

function SubjectRow({ state, first, pending, selectedSlug, onPickVariant }: SubjectRowProps) {
  const { row, next, percent, completed, total } = state;
  const subject = getSubject(row.subject);
  const theme = SUBJECT_THEME[row.subject];
  const Icon = SUBJECT_ICONS[row.subject];
  const outline = row.outline;

  return (
    <li
      className={cn("flex items-center gap-6 px-7 py-6", !first && "border-t border-border/70")}
      data-testid={`my-subject-${row.subject}`}
    >
      <span
        className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl", theme.solid)}
        aria-hidden
      >
        <Icon className="size-5" />
      </span>

      <div className="w-44 shrink-0 xl:w-56">
        <h3 className="font-brand text-xl font-medium tracking-tight text-ink">{subject?.label}</h3>
        {row.options.length > 1 ? (
          <div
            className="mt-1.5 inline-flex gap-0.5 rounded-full bg-paper p-0.5"
            role="group"
            aria-label={`Itinerario de ${subject?.label}`}
          >
            {row.options.map((option) => (
              <button
                key={option.slug}
                type="button"
                disabled={pending}
                aria-pressed={option.slug === selectedSlug}
                onClick={() => option.slug !== selectedSlug && onPickVariant(option.slug)}
                className={cn(
                  "rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition",
                  option.slug === selectedSlug
                    ? "bg-white text-ink shadow-sm"
                    : "text-ink-muted hover:text-ink",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {outline ? (
        <>
          <div className="min-w-0 flex-1">
            {next ? (
              <Link
                href={topicHref(outline.course.slug, next.module.slug)}
                className="group block min-w-0"
              >
                <p className="text-xs text-ink-muted">
                  {next.isReview ? "Curso completado · repasa" : "Ahora"}: Tema {next.moduleNumber}
                </p>
                <p className="truncate font-semibold text-ink transition group-hover:text-indigo-brand">
                  {next.module.title}
                  <span className="font-normal text-ink-muted">
                    {" "}
                    · {stripLessonNumber(next.lesson.title)}
                  </span>
                </p>
              </Link>
            ) : (
              <p className="text-sm text-ink-muted">Sin lecciones todavía.</p>
            )}
            <div className="mt-2.5 flex items-center gap-3">
              <div className="h-1.5 w-48 overflow-hidden rounded-full bg-paper">
                <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${percent}%` }} />
              </div>
              <span className="text-xs tabular-nums text-ink-muted">
                {completed}/{total} lecciones
              </span>
              {next && !next.isReview ? (
                <TopicRemaining lessons={next.module.lessons} />
              ) : null}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              variant="ghost"
              nativeButton={false}
              className="h-9 rounded-full px-3 text-ink-muted"
              render={<Link href={courseHref(outline.course.slug)} />}
            >
              <ListIcon data-icon="inline-start" aria-hidden />
              Temario
            </Button>
            {next ? (
              <Button
                variant="outline"
                nativeButton={false}
                className="h-9 rounded-full px-4"
                render={<Link href={resolveLessonHref(next.lesson.id)} />}
              >
                {next.lesson.pathStatus === "started" || next.lesson.pathStatus === "incomplete"
                  ? "Continuar"
                  : next.isReview
                    ? "Repasar"
                    : "Empezar"}
                <ArrowRightIcon data-icon="inline-end" aria-hidden />
              </Button>
            ) : null}
          </div>
        </>
      ) : (
        <p className="flex-1 text-sm text-ink-muted">Estamos preparando este curso.</p>
      )}
    </li>
  );
}

/** «Te quedan 2 lecciones para terminar el tema»: una meta cercana y concreta. */
function TopicRemaining({ lessons }: { lessons: { pathStatus: string }[] }) {
  const remaining = lessons.filter((lesson) => lesson.pathStatus !== "completed").length;
  const done = lessons.length - remaining;
  if (remaining === 0 || done === 0) {
    return null;
  }
  return (
    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
      {remaining === 1
        ? "Te queda 1 lección para terminar el tema"
        : `Te quedan ${remaining} lecciones para terminar el tema`}
    </span>
  );
}
