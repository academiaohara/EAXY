"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ArrowRightIcon, BookOpenCheckIcon, LayersIcon, TrophyIcon } from "lucide-react";
import { SUBJECT_ICONS } from "@/components/layout/subject-icons";
import { StudySignals } from "@/components/study/study-signals";
import { Button } from "@/components/ui/button";
import type { LessonSummary } from "@/lib/curriculum/types";
import { pickStrongerLessonStatus } from "@/lib/local-progress/lesson-status-rank";
import { useLocalProgress } from "@/lib/local-progress/use-local-progress";
import { courseHref, topicHref } from "@/lib/navigation/learning-trail";
import { SUBJECT_THEME } from "@/lib/navigation/subjects";
import type { ProgressCourse } from "@/lib/progress/progress-overview";
import { cn } from "@/lib/utils";

type ProgressOverviewProps = {
  courses: ProgressCourse[];
  accountStatuses: Record<string, LessonSummary["pathStatus"]>;
  /** Slugs de los cursos del alumno (uno por asignatura de su año). */
  myCourseSlugs: string[];
};

type TopicStat = { slug: string; title: string; number: number; done: number; total: number };
type CourseStat = {
  course: ProgressCourse;
  done: number;
  started: number;
  total: number;
  topics: TopicStat[];
  topicsDone: number;
  mine: boolean;
};

/** Avance real por asignatura y tema, mezclando la cuenta y lo guardado en este navegador. */
export function ProgressOverview({ courses, accountStatuses, myCourseSlugs }: ProgressOverviewProps) {
  const store = useLocalProgress();

  const stats = useMemo<CourseStat[]>(() => {
    const statusOf = (lesson: { id: string; slug?: string }): LessonSummary["pathStatus"] => {
      let status = pickStrongerLessonStatus(
        accountStatuses[lesson.id] ?? "not_started",
        store.lessons[lesson.id],
      );
      // Una lección interactiva abierta y a medias cuenta como empezada.
      const saved = lesson.slug ? store.interactiveLessons?.[lesson.slug] : undefined;
      if (status === "not_started" && saved && saved.visitedSteps?.some(Boolean)) {
        status = "started";
      }
      return status;
    };

    return courses.map((course) => {
      let done = 0;
      let started = 0;
      let total = 0;
      const topics = course.modules.map((courseModule) => {
        let topicDone = 0;
        for (const lesson of courseModule.lessons) {
          const status = statusOf(lesson);
          if (status === "completed") topicDone += 1;
          else if (status !== "not_started") started += 1;
        }
        done += topicDone;
        total += courseModule.lessons.length;
        return {
          slug: courseModule.slug,
          title: courseModule.title,
          number: courseModule.number,
          done: topicDone,
          total: courseModule.lessons.length,
        };
      });
      return {
        course,
        done,
        started,
        total,
        topics,
        topicsDone: topics.filter((topic) => topic.total > 0 && topic.done === topic.total).length,
        mine: myCourseSlugs.includes(course.slug),
      };
    });
  }, [courses, accountStatuses, store, myCourseSlugs]);

  const visible = stats
    .filter((stat) => stat.done > 0 || stat.started > 0 || stat.mine)
    .sort(
      (a, b) =>
        Number(b.done + b.started > 0) - Number(a.done + a.started > 0) ||
        Number(b.mine) - Number(a.mine) ||
        b.done / Math.max(b.total, 1) - a.done / Math.max(a.total, 1),
    );

  const lessonsDone = stats.reduce((sum, stat) => sum + stat.done, 0);
  const topicsDone = stats.reduce((sum, stat) => sum + stat.topicsDone, 0);
  const coursesActive = stats.filter((stat) => stat.done + stat.started > 0).length;

  return (
    <div className="space-y-10">
      <dl className="grid grid-cols-3 gap-4" data-testid="progress-totals">
        {[
          { label: "lecciones terminadas", value: lessonsDone, Icon: BookOpenCheckIcon },
          { label: "temas completos", value: topicsDone, Icon: TrophyIcon },
          { label: "cursos en marcha", value: coursesActive, Icon: LayersIcon },
        ].map(({ label, value, Icon }) => (
          <div
            key={label}
            className="flex items-center gap-4 rounded-[1.25rem] border border-border bg-white px-5 py-4"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-cobalt-tint text-indigo-brand">
              <Icon className="size-5" aria-hidden />
            </span>
            <div className="flex flex-col-reverse">
              <dt className="text-xs text-ink-muted">{label}</dt>
              <dd className="font-brand text-3xl font-medium tabular-nums leading-none text-ink">{value}</dd>
            </div>
          </div>
        ))}
      </dl>

      <StudySignals />

      <section className="space-y-4" aria-labelledby="progreso-cursos-title">
        <h2
          id="progreso-cursos-title"
          className="font-brand text-3xl font-medium tracking-[-0.015em] text-ink"
        >
          Por asignatura
        </h2>

        {visible.length === 0 ? (
          <div className="rounded-[1.5rem] border border-dashed border-border bg-white p-10 text-center">
            <p className="font-brand text-2xl text-ink">Aún no has empezado ninguna lección</p>
            <p className="mt-2 text-ink-muted">Cuando avances, aquí verás tu progreso tema a tema.</p>
            <Button
              variant="brand"
              nativeButton={false}
              className="mt-6 rounded-full px-5"
              render={<Link href="/aprender" />}
            >
              Ir a Mi curso
              <ArrowRightIcon data-icon="inline-end" aria-hidden />
            </Button>
          </div>
        ) : (
          <ul className="space-y-4">
            {visible.map((stat) => (
              <CourseProgressCard key={stat.course.slug} stat={stat} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function CourseProgressCard({ stat }: { stat: CourseStat }) {
  const { course, done, total, topics, topicsDone } = stat;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const Icon = SUBJECT_ICONS[course.subject];

  return (
    <li
      className="rounded-[1.5rem] border border-border bg-white p-6"
      data-testid={`progress-course-${course.slug}`}
    >
      <div className="flex items-center gap-4">
        <span
          className={cn(
            "flex size-11 shrink-0 items-center justify-center rounded-2xl",
            SUBJECT_THEME[course.subject].solid,
          )}
          aria-hidden
        >
          <Icon className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-brand text-xl font-medium text-ink">
            {course.context}
            {stat.mine ? (
              <span className="ml-2 align-middle rounded-full bg-cobalt-tint px-2 py-0.5 font-sans text-[10px] font-semibold text-indigo-brand">
                Tu curso
              </span>
            ) : null}
          </h3>
          <p className="text-xs text-ink-muted">
            {done}/{total} lecciones · {topicsDone}/{topics.length} temas completos
          </p>
        </div>
        <p className="font-brand text-3xl font-medium tabular-nums text-ink">
          {percent}
          <span className="text-lg text-ink-muted">%</span>
        </p>
        <Button
          variant="outline"
          nativeButton={false}
          className="h-9 rounded-full px-4"
          render={<Link href={courseHref(course.slug)} />}
        >
          Temario
          <ArrowRightIcon data-icon="inline-end" aria-hidden />
        </Button>
      </div>

      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-paper">
        <div className="h-full rounded-full bg-brand-gradient" style={{ width: `${percent}%` }} />
      </div>

      {/* Un cuadro por tema: cuanto más relleno, más avanzado. */}
      <ol className="mt-4 flex flex-wrap gap-1.5" aria-label="Avance por tema">
        {topics.map((topic) => {
          const ratio = topic.total > 0 ? topic.done / topic.total : 0;
          const complete = ratio === 1;
          return (
            <li key={topic.slug}>
              <Link
                href={topicHref(course.slug, topic.slug)}
                title={`Tema ${topic.number}: ${topic.title} — ${topic.done}/${topic.total} lecciones`}
                aria-label={`Tema ${topic.number}: ${topic.title}, ${topic.done} de ${topic.total} lecciones`}
                className={cn(
                  "relative flex size-9 items-center justify-center overflow-hidden rounded-lg border font-brand text-sm tabular-nums transition hover:-translate-y-0.5",
                  complete
                    ? "border-transparent bg-emerald-500 text-white"
                    : ratio > 0
                      ? "border-indigo-brand/30 text-indigo-brand"
                      : "border-border text-ink/30",
                )}
              >
                {!complete && ratio > 0 ? (
                  <span
                    className="absolute inset-x-0 bottom-0 bg-cobalt-tint"
                    style={{ height: `${Math.round(ratio * 100)}%` }}
                    aria-hidden
                  />
                ) : null}
                <span className="relative">{topic.number}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </li>
  );
}
