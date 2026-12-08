import { SUBJECT_ICONS } from "@/components/layout/subject-icons";
import { HeroChips, PageHero } from "@/components/layout/page-hero";
import { SUBJECT_THEME, type Subject } from "@/lib/navigation/subjects";
import { cn } from "@/lib/utils";

type SubjectHeroProps = {
  subject: Subject;
  courseCount: number;
  lessonCount: number;
};

export function SubjectHero({ subject, courseCount, lessonCount }: SubjectHeroProps) {
  const theme = SUBJECT_THEME[subject.key];
  const Icon = SUBJECT_ICONS[subject.key];

  return (
    <PageHero
      testId="subject-hero"
      breadcrumbs={[{ label: "Explorar", href: "/aprender/explorar" }, { label: subject.label }]}
      leading={
        <span
          className={cn(
            "flex size-14 items-center justify-center rounded-2xl shadow-[0_14px_30px_-12px_rgb(0_0_0/0.6)] ring-1 ring-white/20",
            theme.solid,
          )}
        >
          <Icon className="size-6" aria-hidden />
        </span>
      }
      eyebrow="Materia"
      title={subject.label}
      description={
        <>
          <p>{subject.description}</p>
          <HeroChips
            items={
              courseCount > 0
                ? [
                    `${courseCount} ${courseCount === 1 ? "curso" : "cursos"}`,
                    `${lessonCount} ${lessonCount === 1 ? "lección" : "lecciones"}`,
                  ]
                : ["Cursos en preparación"]
            }
          />
        </>
      }
    />
  );
}
