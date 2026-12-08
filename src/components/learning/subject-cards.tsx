import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { SUBJECT_ICONS } from "@/components/layout/subject-icons";
import { SectionHeading } from "@/components/layout/page-hero";
import type { CourseCatalogEntry } from "@/lib/curriculum/types";
import { groupCoursesByLevel } from "@/lib/navigation/course-levels";
import {
  SUBJECTS,
  SUBJECT_THEME,
  subjectOfCourse,
} from "@/lib/navigation/subjects";
import { cn } from "@/lib/utils";

type SubjectCardsProps = {
  courses: CourseCatalogEntry[];
};

export function SubjectCards({ courses }: SubjectCardsProps) {
  return (
    <section className="space-y-6" data-testid="subject-cards" aria-labelledby="materias-title">
      <SectionHeading
        id="materias-title"
        eyebrow="Materias"
        title="Tus materias"
        description="Elige una materia para ver sus cursos y temarios."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {SUBJECTS.map((subject) => {
          const theme = SUBJECT_THEME[subject.key];
          const Icon = SUBJECT_ICONS[subject.key];
          const own = courses.filter((course) => subjectOfCourse(course) === subject.key);
          const available = own.filter((course) => course.lessonCount > 0);
          const lessons = available.reduce((sum, course) => sum + course.lessonCount, 0);
          const levels = groupCoursesByLevel(own);

          return (
            <Link
              key={subject.key}
              href={subject.href}
              data-testid={`subject-card-${subject.key}`}
              className="group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-border bg-white p-7 outline-none transition duration-300 hover:-translate-y-1 hover:border-indigo-brand/20 hover:shadow-[0_34px_60px_-40px_rgb(88_86_214/0.6)] focus-visible:ring-2 focus-visible:ring-indigo-brand/40"
            >
              <span
                className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r opacity-80", theme.bar)}
                aria-hidden
              />
              <span
                className={cn(
                  "pointer-events-none absolute -bottom-8 -right-2 select-none font-brand text-[9rem] leading-none opacity-[0.06]",
                  theme.text,
                )}
                aria-hidden
              >
                {subject.glyph}
              </span>

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl shadow-sm",
                      theme.solid,
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-brand text-2xl font-medium tracking-tight text-ink">
                      {subject.label}
                    </h3>
                    <p className="text-sm text-ink-muted">{subject.tagline}</p>
                  </div>
                </div>
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-ink-muted transition group-hover:rotate-45 group-hover:border-transparent group-hover:bg-ink group-hover:text-white"
                  aria-hidden
                >
                  <ArrowUpRightIcon className="size-4" />
                </span>
              </div>

              <p className="relative mt-5 max-w-md text-[0.95rem] leading-relaxed text-ink-muted">
                {subject.description}
              </p>

              <div className="relative mt-6 flex items-center justify-between gap-4 border-t border-border/70 pt-5">
                <div className="flex flex-wrap gap-1.5" aria-label={`Años de ${subject.label}`}>
                  {levels.map((level) => {
                    const open = level.courses.some((course) => course.lessonCount > 0);
                    return (
                      <span
                        key={level.key}
                        className={cn(
                          "rounded-full px-2.5 py-1 text-xs font-semibold",
                          open
                            ? theme.badge
                            : "border border-dashed border-border text-ink-muted/60",
                        )}
                      >
                        {level.label}
                      </span>
                    );
                  })}
                </div>
                <p className="shrink-0 text-xs font-semibold text-ink-muted">
                  {available.length > 0
                    ? `${lessons} ${lessons === 1 ? "lección" : "lecciones"}`
                    : "Próximamente"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
