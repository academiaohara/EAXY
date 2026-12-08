import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { SUBJECT_ICONS } from "@/components/layout/subject-icons";
import type { CurriculumCourse } from "@/content/types";
import { groupCoursesByLevel } from "@/lib/navigation/course-levels";
import {
  SUBJECTS,
  SUBJECT_THEME,
  subjectOfCourse,
} from "@/lib/navigation/subjects";
import { cn } from "@/lib/utils";

type HomeCourseExplorerProps = {
  courses: readonly CurriculumCourse[];
};

export function HomeCourseExplorer({ courses }: HomeCourseExplorerProps) {
  return (
    <div
      className="grid gap-4 md:grid-cols-2"
      data-testid="home-course-explorer"
    >
      {SUBJECTS.map((subject) => {
        const Icon = SUBJECT_ICONS[subject.key];
        const theme = SUBJECT_THEME[subject.key];
        const ownCourses = courses.filter(
          (course) => subjectOfCourse(course) === subject.key,
        );
        const levels = groupCoursesByLevel(ownCourses);

        return (
          <article
            key={subject.key}
            className="group relative overflow-hidden rounded-[1.75rem] border border-border bg-white p-7 shadow-[0_18px_45px_-38px_rgb(18_26_61/0.45)] transition duration-300 hover:-translate-y-1 hover:border-indigo-brand/20 hover:shadow-[0_34px_60px_-40px_rgb(88_86_214/0.55)]"
            data-testid={`home-subject-${subject.key}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex size-12 items-center justify-center rounded-2xl",
                    theme.badge,
                  )}
                >
                  <Icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-brand text-2xl font-medium tracking-tight text-ink">
                    {subject.label}
                  </h3>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    {subject.tagline}
                  </p>
                </div>
              </div>
              <Link
                href={subject.href}
                aria-label={`Ver ${subject.label}`}
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full outline-none transition group-hover:rotate-45 focus-visible:ring-2 focus-visible:ring-offset-2",
                  theme.badge,
                  theme.ring,
                )}
              >
                <ArrowUpRightIcon className="size-4" aria-hidden />
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-border/70 pt-5">
              {levels.map((level) => {
                const available = level.courses.some((course) =>
                  course.modules.some(
                    (courseModule) => courseModule.lessons.length > 0,
                  ),
                );

                return available ? (
                  <Link
                    key={level.key}
                    href={`${subject.href}#${level.key}`}
                    className="rounded-full border border-border bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink outline-none transition hover:border-indigo-brand/30 hover:bg-cobalt-tint hover:text-indigo-brand focus-visible:ring-2 focus-visible:ring-indigo-brand/30"
                  >
                    {level.label}
                  </Link>
                ) : (
                  <span
                    key={level.key}
                    className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-border bg-paper/65 px-3 py-1.5 text-xs font-bold text-ink-muted/70"
                    aria-label={`${level.label}, próximamente`}
                  >
                    {level.label}
                    <span className="text-[9px] font-extrabold uppercase tracking-wide">
                      Próx.
                    </span>
                  </span>
                );
              })}
            </div>
          </article>
        );
      })}
    </div>
  );
}
