import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  ChevronDownIcon,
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

/**
 * Nombre del año en una sola pieza: numeral grande + etapa («4º ESO»).
 * Es el único sitio donde aparece el año, para no repetirlo.
 */
function YearTitle({
  label,
  muted,
  textClass,
  as: Tag = "h3",
}: {
  label: string;
  muted?: boolean;
  textClass: string;
  as?: "h3" | "span";
}) {
  const [number, ...rest] = label.split(" ");
  return (
    <Tag className="flex items-baseline gap-2 leading-none">
      <span className="sr-only">{label}</span>
      <span
        className={cn(
          "font-brand text-[2.75rem] font-medium tracking-tight",
          muted ? "text-ink/20" : textClass,
        )}
        aria-hidden
      >
        {number}
        <span className="align-super text-xl">º</span>
      </span>
      <span
        className={cn(
          "font-brand text-xl font-medium tracking-tight",
          muted ? "text-ink/40" : "text-ink",
        )}
        aria-hidden
      >
        {rest.join(" ")}
      </span>
    </Tag>
  );
}

export function CourseLevelCatalog({ courses, subject }: CourseLevelCatalogProps) {
  const groups = groupCoursesByLevel(courses);
  const theme = SUBJECT_THEME[subject];

  return (
    <section className="space-y-10" data-testid="course-catalog" aria-label="Cursos por año">
      {(["ESO", "Bachillerato", "Otros"] as const).map((stage) => {
        const stageGroups = groups.filter((group) => group.stage === stage);
        if (stageGroups.length === 0) {
          return null;
        }

        return (
          <div key={stage} className="space-y-4">
            <header className="flex items-center gap-4">
              <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-ink-muted">
                {stage}
              </h2>
              <span className="h-px flex-1 bg-border" aria-hidden />
            </header>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {stageGroups.map((group) => {
                const onlyCourse = group.courses.length === 1 ? group.courses[0] : null;
                const hasAvailable = group.courses.some((course) => course.lessonCount > 0);
                const shell = cn(
                  "relative overflow-hidden rounded-[1.5rem] border bg-white",
                  hasAvailable ? "border-border" : "border-dashed border-border bg-white/60",
                );

                if (onlyCourse && onlyCourse.lessonCount > 0) {
                  return (
                    <Link
                      id={group.key}
                      key={group.key}
                      href={courseHref(onlyCourse.slug)}
                      data-testid={`course-link-${onlyCourse.id}`}
                      className={cn(
                        shell,
                        "group flex flex-col gap-4 p-6 outline-none transition duration-300 hover:-translate-y-0.5 hover:border-indigo-brand/20 hover:shadow-[0_26px_50px_-36px_rgb(88_86_214/0.6)] focus-visible:ring-2 focus-visible:ring-indigo-brand/40",
                      )}
                    >
                      <span
                        className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", theme.bar)}
                        aria-hidden
                      />
                      <div className="flex items-start justify-between gap-3">
                        <YearTitle label={group.label} textClass={theme.text} />
                        <ArrowUpRightIcon
                          className="size-4 shrink-0 text-ink-muted/50 transition group-hover:text-indigo-brand"
                          aria-hidden
                        />
                      </div>
                      <CourseMeta course={onlyCourse} />
                    </Link>
                  );
                }

                if (!hasAvailable) {
                  return (
                    <article
                      id={group.key}
                      key={group.key}
                      data-testid={`course-level-${group.key}`}
                      className={cn(shell, "flex flex-col gap-4 p-6")}
                    >
                      <YearTitle label={group.label} muted textClass={theme.text} />
                      <span className="text-xs font-medium text-ink-muted">Próximamente</span>
                    </article>
                  );
                }

                const variants = group.courses.map((course) => getCourseVariantLabel(course.title));

                return (
                  <details
                    id={group.key}
                    key={group.key}
                    data-testid={`course-level-${group.key}`}
                    className={cn(
                      shell,
                      "group/details open:md:col-span-2 open:xl:col-span-4",
                    )}
                  >
                    <summary className="flex cursor-pointer list-none flex-col gap-4 p-6 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-brand/35 [&::-webkit-details-marker]:hidden">
                      <span
                        className={cn("absolute inset-x-0 top-0 h-1 bg-gradient-to-r", theme.bar)}
                        aria-hidden
                      />
                      <span className="flex items-start justify-between gap-3">
                        <YearTitle as="span" label={group.label} textClass={theme.text} />
                        <ChevronDownIcon
                          className="size-4 shrink-0 text-ink-muted/60 transition group-open/details:rotate-180"
                          aria-hidden
                        />
                      </span>
                      <span className="text-xs font-medium text-ink-muted">
                        {variants.length} itinerarios: {variants.join(" · ")}
                      </span>
                    </summary>
                    <div className="grid gap-3 border-t border-border bg-paper/70 p-4 md:grid-cols-2 xl:grid-cols-3">
                      {group.courses.map((course) => {
                        const label = getCourseVariantLabel(course.title);
                        if (course.lessonCount === 0) {
                          return (
                            <div
                              key={course.id}
                              className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-border bg-white/60 px-5 py-4"
                            >
                              <h3 className="font-semibold text-ink/50">{label}</h3>
                              <span className="text-[11px] font-semibold text-ink-muted">
                                Próximamente
                              </span>
                            </div>
                          );
                        }
                        return (
                          <Link
                            key={course.id}
                            href={courseHref(course.slug)}
                            data-testid={`course-link-${course.id}`}
                            className="group/variant flex items-center justify-between gap-3 rounded-2xl border border-border bg-white px-5 py-4 outline-none transition hover:border-indigo-brand/30 hover:shadow-[0_18px_40px_-30px_rgb(88_86_214/0.6)] focus-visible:ring-2 focus-visible:ring-indigo-brand/35"
                          >
                            <span className="min-w-0">
                              <h3 className="font-semibold text-ink">{label}</h3>
                              <span className="mt-1 block">
                                <CourseMeta course={course} />
                              </span>
                            </span>
                            <ArrowRightIcon
                              className="size-4 shrink-0 text-ink-muted transition-transform group-hover/variant:translate-x-0.5 group-hover/variant:text-indigo-brand"
                              aria-hidden
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
}
