import { PageHero } from "@/components/layout/page-hero";
import { TopicExercisesSection } from "@/components/learning/topic-exercises-section";
import type { TopicExerciseSummary } from "@/lib/curriculum/types";
import { formatCourseContext } from "@/lib/navigation/course-levels";
import { getSubject, subjectOfCourse } from "@/lib/navigation/subjects";

type PracticeTopicViewProps = {
  courseTitle: string;
  moduleTitle: string;
  exercises: TopicExerciseSummary[];
};

export function PracticeTopicView({
  courseTitle,
  moduleTitle,
  exercises,
}: PracticeTopicViewProps) {
  const subject = getSubject(subjectOfCourse({ title: courseTitle }));
  const courseContext = formatCourseContext(
    courseTitle,
    subject?.label ?? "Curso",
  );

  return (
    <div
      className="mx-auto w-full max-w-7xl space-y-12 px-6 py-10 lg:px-10 lg:py-12"
      data-testid="practice-topic-view"
    >
      <PageHero
        breadcrumbs={[
          { label: "Mi curso", href: "/aprender" },
          { label: "Practicar", href: "/practicar" },
          { label: moduleTitle },
        ]}
        eyebrow={courseContext}
        title={
          <>
            <span className="text-ink-muted">Práctica:</span> {moduleTitle}
          </>
        }
        description="Ejercicios de refuerzo del tema. Ábrelos, intenta resolverlos y consulta la solución cuando lo necesites."
      />

      <TopicExercisesSection
        moduleTitle={moduleTitle}
        exercises={exercises}
        layout="full"
      />
    </div>
  );
}
