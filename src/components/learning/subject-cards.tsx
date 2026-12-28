import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { SUBJECT_ICONS } from "@/components/layout/subject-icons";
import type { CourseCatalogEntry } from "@/lib/curriculum/types";
import {
  getCourseVariantLabel,
  groupCoursesByLevel,
} from "@/lib/navigation/course-levels";
import { courseHref } from "@/lib/navigation/learning-trail";
import {
  SUBJECTS,
  SUBJECT_THEME,
  subjectOfCourse,
} from "@/lib/navigation/subjects";
import { cn } from "@/lib/utils";

type SubjectCardsProps = {
  courses: CourseCatalogEntry[];
};

const YEARS = [
  { key: "1-eso", number: "1º", stage: "ESO" },
  { key: "2-eso", number: "2º", stage: "ESO" },
  { key: "3-eso", number: "3º", stage: "ESO" },
  { key: "4-eso", number: "4º", stage: "ESO" },
  { key: "1-bachillerato", number: "1º", stage: "Bachillerato" },
  { key: "2-bachillerato", number: "2º", stage: "Bachillerato" },
] as const;

const COLUMNS = "grid grid-cols-[minmax(13.5rem,1.5fr)_repeat(6,minmax(0,1fr))]";

/** Tabla materia × curso: cada casilla abre directamente su curso. */
export function SubjectCards({ courses }: SubjectCardsProps) {
  return (
    <section data-testid="subject-cards" aria-label="Materias por curso">
      <div className="overflow-hidden rounded-2xl border border-border bg-white">
        <div className={cn(COLUMNS, "border-b border-border bg-paper")} aria-hidden>
          <span className="self-center px-5 text-sm font-semibold text-ink-muted">Asignatura</span>
          {YEARS.map((year) => (
            <span
              key={year.key}
              className="border-l border-border px-2 py-3 text-center leading-tight"
            >
              <span className="block font-brand text-xl font-medium text-ink">{year.number}</span>
              <span className="block text-[11px] font-semibold text-ink-muted">
                {year.stage === "ESO" ? "ESO" : "Bach."}
              </span>
            </span>
          ))}
        </div>

        {SUBJECTS.map((subject) => {
          const theme = SUBJECT_THEME[subject.key];
          const Icon = SUBJECT_ICONS[subject.key];
          const levels = groupCoursesByLevel(
            courses.filter((course) => subjectOfCourse(course) === subject.key),
          );

          return (
            <div
              key={subject.key}
              className={cn(COLUMNS, "border-b border-border last:border-b-0")}
            >
              <Link
                href={subject.href}
                data-testid={`subject-card-${subject.key}`}
                className="group flex items-center gap-3 px-4 py-4 outline-none transition hover:bg-paper focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-brand/40"
              >
                <span
                  className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", theme.solid)}
                >
                  <Icon className="size-4" aria-hidden />
                </span>
                <h3 className="font-brand text-lg font-medium leading-tight tracking-tight text-ink">
                  {subject.label}
                </h3>
                <ArrowRightIcon
                  className="ml-auto size-4 shrink-0 text-ink-muted/50 transition group-hover:translate-x-0.5 group-hover:text-ink"
                  aria-hidden
                />
              </Link>

              {YEARS.map((year) => {
                const open =
                  levels
                    .find((level) => level.key === year.key)
                    ?.courses.filter((course) => course.lessonCount > 0) ?? [];

                return (
                  <div key={year.key} className="flex min-h-20 flex-col gap-1.5 border-l border-border p-1.5">
                    {open.length === 0 ? (
                      <span className="m-auto text-ink-muted/30" aria-hidden>
                        –
                      </span>
                    ) : (
                      open.map((course) => {
                        const variant = open.length > 1 ? getCourseVariantLabel(course.title) : null;
                        return (
                          <Link
                            key={course.id}
                            href={courseHref(course.slug)}
                            aria-label={`${course.title}; ${course.lessonCount} lecciones`}
                            className={cn(
                              "flex flex-1 flex-col items-center justify-center rounded-lg px-1 py-2 text-center outline-none transition hover:brightness-95 focus-visible:ring-2 focus-visible:ring-indigo-brand/40",
                              theme.badge,
                            )}
                          >
                            {variant ? (
                              <span className="text-xs font-semibold leading-tight">{variant}</span>
                            ) : (
                              <>
                                <span className="font-brand text-xl font-medium leading-none">
                                  {course.moduleCount}
                                </span>
                                <span className="mt-1 text-[11px] font-semibold">
                                  {course.moduleCount === 1 ? "tema" : "temas"}
                                </span>
                              </>
                            )}
                          </Link>
                        );
                      })
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </section>
  );
}
