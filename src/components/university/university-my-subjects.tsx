"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  ClipboardCheckIcon,
  LibraryIcon,
  PenLineIcon,
  PlayIcon,
  PlusIcon,
  RotateCcwIcon,
  XIcon,
} from "lucide-react";
import { UniversitySubjectIcon } from "@/components/layout/subject-icons";
import {
  UNIVERSITY_SUBJECTS,
  universityCourseLabel,
  universityHref,
  universityProgressId,
  universitySubject,
  type UniversitySubject,
} from "@/content/university/catalog";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import { cn } from "@/lib/utils";
import { ApuntesBanner } from "./university-catalog";
import {
  addUniversitySubject,
  removeUniversitySubject,
  toggleUniversitySubject,
  useUniversityMySubjects,
} from "./my-subjects-storage";
import { ProgressRing, TopicSegments, UniversityPageHeader, subjectCounts } from "./university-ui";

type LessonRef = { title: string; topicNumber: number; topicTitle: string; href: string };

type SubjectProgressState = {
  subject: UniversitySubject;
  total: number;
  completed: number;
  percent: number;
  nextLesson: (LessonRef & { started: boolean }) | null;
  fallbackFirst: LessonRef | null;
};

function subjectProgress(
  subject: UniversitySubject,
  lessonsStore: ReturnType<typeof useLocalProgress>["lessons"],
): SubjectProgressState {
  let total = 0;
  let completed = 0;
  let nextLesson: SubjectProgressState["nextLesson"] = null;
  let fallbackFirst: SubjectProgressState["fallbackFirst"] = null;

  for (const topic of subject.topics) {
    for (const lesson of topic.lessons) {
      total += 1;
      const href = universityHref(subject.slug, topic.slug, lesson.slug);
      if (!fallbackFirst) {
        fallbackFirst = { title: lesson.title, topicNumber: topic.number, topicTitle: topic.title, href };
      }
      const status = lessonsStore[universityProgressId(lesson.notebook)];
      if (status === "completed") {
        completed += 1;
      } else if (!nextLesson) {
        nextLesson = {
          title: lesson.title,
          topicNumber: topic.number,
          topicTitle: topic.title,
          href,
          started: status === "started" || status === "incomplete",
        };
      }
    }
  }

  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { subject, total, completed, percent, nextLesson, fallbackFirst };
}

/** Botón para fijar o quitar una asignatura de «Mis asignaturas» desde su página (en claro o sobre la cabecera oscura). */
export function UniversitySubjectPinButton({ slug, tone = "light" }: { slug: string; tone?: "light" | "dark" }) {
  const savedSlugs = useUniversityMySubjects();
  const saved = savedSlugs.includes(slug);
  const dark = tone === "dark";

  return (
    <button
      type="button"
      onClick={() => toggleUniversitySubject(slug)}
      aria-pressed={saved}
      data-testid="university-pin-subject"
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition outline-none focus-visible:ring-2",
        dark
          ? cn(
              "focus-visible:ring-white/50",
              saved
                ? "border-white/25 bg-white/15 text-white hover:bg-white/20"
                : "border-white/20 bg-white/[0.06] text-white/85 hover:border-white/40 hover:text-white",
            )
          : cn(
              "focus-visible:ring-university/40",
              saved
                ? "border-university/30 bg-university/[0.05] text-university hover:bg-university/[0.09]"
                : "border-ink/15 bg-white text-ink hover:border-ink",
            ),
      )}
    >
      {saved ? <CheckIcon className="size-4" aria-hidden /> : <PlusIcon className="size-4" aria-hidden />}
      {saved ? "En Mis asignaturas" : "Añadir a Mis asignaturas"}
    </button>
  );
}

/** Vista «Mis asignaturas»: avance global, la lección por la que seguir y una ficha por asignatura con su avance por temas. */
export function UniversityMySubjects({ examSlugs = [] }: { examSlugs?: readonly string[] }) {
  const savedSlugs = useUniversityMySubjects();
  const progress = useLocalProgress();
  const subjects = savedSlugs.map((slug) => universitySubject(slug)).filter((s): s is UniversitySubject => Boolean(s));
  const states = subjects.map((subject) => subjectProgress(subject, progress.lessons));

  const totalLessons = states.reduce((n, s) => n + s.total, 0);
  const completedLessons = states.reduce((n, s) => n + s.completed, 0);
  const overall = totalLessons > 0 ? completedLessons / totalLessons : 0;
  const resumeState =
    states.find((state) => state.nextLesson?.started) ?? states.find((state) => Boolean(state.nextLesson));

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-6 py-10 lg:px-10">
      <UniversityPageHeader
        testId="university-my-subjects-hero"
        kicker="illi university; Tu curso"
        title="Mis asignaturas"
        description={
          states.length > 0
            ? "Retoma la lección por la que ibas y mira, tema a tema, cuánto te queda."
            : "Guarda las asignaturas que estás cursando para tenerlas a mano."
        }
        aside={
          states.length > 0 ? (
            <div className="flex items-center gap-4">
              <ProgressRing
                value={overall}
                size={52}
                stroke={5}
                label={`${Math.round(overall * 100)} % de las lecciones completadas`}
              >
                <span className="text-[11px] font-semibold tabular-nums text-ink">{`${Math.round(overall * 100)}%`}</span>
              </ProgressRing>
              <div className="text-sm">
                <p className="font-semibold tabular-nums text-ink">{`${completedLessons} de ${totalLessons} lecciones`}</p>
                <p className="text-ink-muted">
                  {`${states.length} ${states.length === 1 ? "asignatura" : "asignaturas"} en curso`}
                </p>
              </div>
            </div>
          ) : (
            <Link
              href="/universidad/catalogo"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-university"
            >
              <LibraryIcon className="size-4" aria-hidden />
              Explorar el catálogo
            </Link>
          )
        }
      />

      {states.length > 0 ? (
        <div className="space-y-8">
          {resumeState?.nextLesson ? <ResumeCard state={resumeState} /> : null}

          <section aria-labelledby="tus-asignaturas-title" className="space-y-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="tus-asignaturas-title" className="font-brand text-[1.4rem] font-medium tracking-[-0.02em] text-ink">
                En curso
              </h2>
              <Link
                href="/universidad/catalogo"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted transition hover:text-university"
              >
                <PlusIcon className="size-4" aria-hidden />
                Añadir otra asignatura
              </Link>
            </div>

            <ul className="space-y-5" data-testid="university-my-subjects-list">
              {states.map((state) => (
                <SubjectCard
                  key={state.subject.slug}
                  state={state}
                  lessons={progress.lessons}
                  hasExam={examSlugs.includes(state.subject.slug)}
                />
              ))}
            </ul>
          </section>
        </div>
      ) : (
        <EmptyOnboarding />
      )}

      <ApuntesBanner />
    </div>
  );
}

function ResumeCard({ state }: { state: SubjectProgressState }) {
  const { subject, nextLesson } = state;
  if (!nextLesson) return null;

  return (
    <section
      data-testid="university-resume-card"
      aria-label={nextLesson.started ? "Continuar" : "Siguiente lección"}
      className="group relative isolate grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-7 overflow-hidden rounded-2xl border border-university/15 bg-white px-6 py-5"
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 bg-[radial-gradient(40rem_16rem_at_100%_50%,rgb(255_122_92/0.12),transparent_70%)]"
        aria-hidden
      />
      <Link
        href={nextLesson.href}
        tabIndex={-1}
        aria-hidden
        className="flex size-12 items-center justify-center rounded-xl bg-university-gradient text-white transition group-hover:scale-105"
      >
        <PlayIcon className="ml-0.5 size-5 fill-current" />
      </Link>

      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-university">
          {nextLesson.started ? "Continúa donde lo dejaste" : "Tu siguiente lección"}
        </p>
        <p className="mt-1.5 truncate font-brand text-[1.5rem] font-medium leading-tight tracking-[-0.02em] text-ink">
          {nextLesson.title}
        </p>
        <p className="mt-1 truncate text-sm text-ink-muted">
          {`${subject.title}; Tema ${nextLesson.topicNumber}. ${nextLesson.topicTitle}`}
        </p>
      </div>

      <Link
        href={nextLesson.href}
        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition hover:bg-university focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-university/40"
      >
        {nextLesson.started ? "Continuar" : "Empezar"}
        <ArrowRightIcon className="size-4" aria-hidden />
      </Link>
    </section>
  );
}

function SubjectCard({
  state,
  lessons,
  hasExam,
}: {
  state: SubjectProgressState;
  lessons: ReturnType<typeof useLocalProgress>["lessons"];
  hasExam: boolean;
}) {
  const { subject, total, completed, percent, nextLesson, fallbackFirst } = state;
  const target = nextLesson ?? (fallbackFirst ? { ...fallbackFirst, started: false } : null);
  const ctaLabel = nextLesson ? (nextLesson.started ? "Continuar" : "Empezar") : "Repasar";
  const base = universityHref(subject.slug);

  const quick = [
    { href: base, label: "Temario", icon: BookOpenIcon },
    { href: `${base}?modo=practica`, label: "Práctica", icon: PenLineIcon },
    ...(hasExam ? [{ href: universityHref(subject.slug, "simulacro"), label: "Simulacro", icon: ClipboardCheckIcon }] : []),
  ];

  return (
    <li
      data-testid={`university-my-subject-${subject.slug}`}
      className="overflow-hidden rounded-2xl border border-ink/[0.1] bg-white"
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 px-6 pb-5 pt-5">
        <span
          className="flex size-12 items-center justify-center rounded-xl bg-university-gradient text-white"
          aria-hidden
        >
          <UniversitySubjectIcon slug={subject.slug} className="size-7" />
        </span>

        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
            {`${universityCourseLabel(subject)}; ${subjectCounts(subject).topics} temas`}
          </p>
          <h3 className="mt-1 font-brand text-[1.6rem] font-medium leading-tight tracking-[-0.02em] text-ink">
            <Link href={base} className="transition hover:text-university">
              {subject.title}
            </Link>
          </h3>
          {target ? (
            <p className="mt-1 truncate text-sm text-ink-muted">
              {nextLesson ? (
                <>
                  <span className="font-medium text-ink/80">{nextLesson.started ? "En curso: " : "Siguiente: "}</span>
                  {`Tema ${target.topicNumber}; ${target.title}`}
                </>
              ) : (
                "Has completado todas las lecciones. Buen momento para el simulacro."
              )}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-brand text-[1.7rem] font-medium leading-none tabular-nums text-ink">{`${percent}%`}</p>
            <p className="mt-1 text-xs tabular-nums text-ink-muted">{`${completed} / ${total} lecciones`}</p>
          </div>
          <ProgressRing value={percent / 100} size={56} stroke={5}>
            {percent === 100 ? <CheckIcon className="size-5 text-university" aria-hidden /> : null}
          </ProgressRing>
        </div>
      </div>

      <div className="px-6 pb-5">
        <TopicSegments subject={subject} lessons={lessons} hrefFor={(topic) => `${base}?tema=${topic.slug}`} />
      </div>

      <div className="flex items-center gap-2 border-t border-ink/[0.07] bg-[#faf9f7] px-4 py-2.5">
        {quick.map(({ href, label, icon: Icon }) => (
          <Link
            key={label}
            href={href}
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold text-ink-muted transition hover:bg-white hover:text-ink hover:shadow-[0_6px_18px_-12px_rgb(18_26_61/0.6)]"
          >
            <Icon className="size-4" aria-hidden />
            {label}
          </Link>
        ))}

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => removeUniversitySubject(subject.slug)}
            aria-label={`Quitar ${subject.title} de Mis asignaturas`}
            title="Quitar de Mis asignaturas"
            data-testid={`university-remove-${subject.slug}`}
            className="flex size-9 items-center justify-center rounded-full text-ink-muted transition hover:bg-ink/[0.06] hover:text-ink"
          >
            <XIcon className="size-4" aria-hidden />
          </button>

          {target ? (
            <Link
              href={target.href}
              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-white transition hover:bg-university"
            >
              {nextLesson ? null : <RotateCcwIcon className="size-3.5" aria-hidden />}
              {ctaLabel}
              <ArrowRightIcon className="size-3.5" aria-hidden />
            </Link>
          ) : null}
        </div>
      </div>
    </li>
  );
}

const STEPS = [
  { title: "Añade tus asignaturas", text: "Las que estés cursando este cuatrimestre." },
  { title: "Estudia a tu ritmo", text: "Libretas, ejercicios y test por tema." },
  { title: "Retoma en un clic", text: "Volverás siempre a la lección por la que ibas." },
] as const;

function EmptyOnboarding() {
  return (
    <section
      data-testid="university-my-subjects-empty"
      className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10"
    >
      <div className="rounded-2xl border border-ink/[0.08] bg-white p-7">
        <h2 className="font-brand text-[1.8rem] font-medium leading-[1.15] tracking-[-0.02em] text-ink">
          Aún no tienes ninguna asignatura guardada.
        </h2>
        <ol className="mt-6 space-y-4">
          {STEPS.map((step, k) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-university/[0.08] font-brand text-sm font-semibold text-university">
                {k + 1}
              </span>
              <span>
                <span className="block text-[15px] font-semibold text-ink">{step.title}</span>
                <span className="block text-sm text-ink-muted">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 border-t border-ink/[0.08] pt-4 text-xs text-ink-muted">
          Se guarda en este navegador; sin cuenta.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-ink/[0.1] bg-white">
        <div className="border-b border-ink/[0.08] bg-[#faf9f7] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          Disponibles en el catálogo
        </div>

        <ul className="divide-y divide-ink/[0.08]">
          {UNIVERSITY_SUBJECTS.map((subject) => {
            const counts = subjectCounts(subject);
            return (
              <li key={subject.slug} className="flex items-center gap-5 px-7 py-6">
                <span
                  className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-university-gradient text-white"
                  aria-hidden
                >
                  <UniversitySubjectIcon slug={subject.slug} className="size-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <Link
                    href={universityHref(subject.slug)}
                    className="font-brand text-[1.5rem] font-medium tracking-[-0.015em] text-ink transition hover:text-university"
                  >
                    {subject.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {`${universityCourseLabel(subject)}; ${counts.topics} temas; ${counts.lessons} lecciones; ${counts.exercises} ejercicios`}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => addUniversitySubject(subject.slug)}
                  data-testid={`university-quick-add-${subject.slug}`}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-university"
                >
                  <PlusIcon className="size-4" aria-hidden />
                  Añadir
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
