import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  LayersIcon,
} from "lucide-react";
import type { CourseCatalogEntry } from "@/lib/curriculum/types";
import {
  getCourseVariantLabel,
  groupCoursesByLevel,
} from "@/lib/navigation/course-levels";
import { courseHref } from "@/lib/navigation/learning-trail";
import { SUBJECT_THEME, type SubjectKey } from "@/lib/navigation/subjects";
import { cn } from "@/lib/utils";

type CourseLevelCatalogProps = {
  courses: CourseCatalogEntry[];
  subject: SubjectKey;
};

function CourseMeta({ course }: { course: CourseCatalogEntry }) {
  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-ink-muted">
      <span className="inline-flex items-center gap-1.5">
        <LayersIcon className="size-3.5" aria-hidden />
        {course.moduleCount} {course.moduleCount === 1 ? "tema" : "temas"}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <BookOpenIcon className="size-3.5" aria-hidden />
        {course.lessonCount} {course.lessonCount === 1 ? "lección" : "lecciones"}
      </span>
    </span>
  );
}

/** Curso disponible: una franja que abre directamente el temario. */
function CourseLink({
  course,
  label,
  subject,
}: {
  course: CourseCatalogEntry;
  label: string | null;
  subject: SubjectKey;
}) {
  const theme = SUBJECT_THEME[subject];
  const math = subject === "matematicas";
  return (
    <Link
      href={courseHref(course.slug)}
      data-testid={`course-link-${course.id}`}
      className={cn(
        "group flex flex-1 items-center outline-none transition focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-brand/60",
        math
          ? "gap-2 rounded-2xl px-4 py-3 hover:bg-violet-100 lg:px-5"
          : "gap-4 px-6 py-5 hover:bg-paper",
        math && label && "bg-violet-50/80",
        math && !label && "after:absolute after:inset-0 after:rounded-2xl hover:bg-transparent",
      )}
    >
      <span className="min-w-0">
        {math && !label ? <span className="sr-only">{course.title}</span> : null}
        {label ? <span className={cn("mb-1 block font-semibold", theme.text)}>{label}</span> : null}
        <CourseMeta course={course} />
      </span>
      <span className={cn(
        "ml-auto inline-flex shrink-0 items-center gap-2",
        math && "rounded-full text-sm font-semibold text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white",
        math && (label ? "bg-white p-2" : "bg-violet-50 px-4 py-2"),
        !math && "text-ink-muted/50 group-hover:text-ink",
      )}>
        {math && !label ? "Ver temario" : null}
        <ArrowRightIcon className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
      </span>
    </Link>
  );
}

export function CourseLevelCatalog({ courses, subject }: CourseLevelCatalogProps) {
  const groups = groupCoursesByLevel(courses);
  const theme = SUBJECT_THEME[subject];
  const math = subject === "matematicas";

  return (
    <section className="space-y-8" data-testid="course-catalog" aria-label="Cursos por año">
      {(["ESO", "Bachillerato", "Otros"] as const).map((stage) => {
        const stageGroups = groups.filter((group) => group.stage === stage);
        if (stageGroups.length === 0) {
          return null;
        }

        return (
          <div key={stage} className="space-y-3">
            <h2 className={math
              ? "flex items-center gap-4 font-brand text-2xl font-medium tracking-tight text-ink after:h-px after:flex-1 after:bg-border"
              : "text-[0.72rem] font-bold uppercase tracking-[0.2em] text-ink-muted"}>
              {stage}
            </h2>

            <div className={math ? "space-y-3" : "divide-y divide-border overflow-hidden rounded-2xl border border-border bg-white"}>
              {stageGroups.map((group) => {
                const open = group.courses.filter((course) => course.lessonCount > 0);

                return (
                  <article
                    id={group.key}
                    key={group.key}
                    data-testid={`course-level-${group.key}`}
                    className={cn(
                      "flex scroll-mt-24 items-stretch",
                      math
                        ? "relative min-h-[4.5rem] rounded-3xl border border-border bg-white p-2 shadow-[0_6px_18px_-14px_#30397155] transition-colors focus-within:border-violet-400"
                        : "min-h-20",
                      math && open.length > 0 && "hover:border-violet-300",
                    )}
                  >
                    <h3
                      className={cn(
                        "flex shrink-0 items-center font-brand font-medium tracking-tight",
                        math
                          ? "w-44 gap-4 px-3 text-xl before:h-7 before:w-1 before:rounded-full before:bg-violet-400 lg:w-60 lg:px-5 lg:text-2xl"
                          : "w-56 border-r border-border px-6 text-2xl",
                        open.length > 0 ? (math ? "text-ink" : theme.text) : "text-ink/30",
                      )}
                    >
                      {group.label}
                    </h3>
                    {open.length === 0 ? (
                      <span className="flex items-center px-6 text-xs font-medium text-ink-muted">
                        Próximamente
                      </span>
                    ) : (
                      <div className={cn("flex flex-1", math ? "gap-2" : "divide-x divide-border")}>
                        {open.map((course) => (
                          <CourseLink
                            key={course.id}
                            course={course}
                            label={
                              group.courses.length > 1 ? getCourseVariantLabel(course.title) : null
                            }
                            subject={subject}
                          />
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
