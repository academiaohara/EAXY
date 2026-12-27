import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ReviewBuilder, type ReviewCourseOption } from "@/components/review/review-builder";
import { curriculum, getCourseBySlug } from "@/content";
import { formatCourseContext } from "@/lib/navigation/course-levels";
import { SUBJECTS, getSubject, subjectOfCourse } from "@/lib/navigation/subjects";
import { getReviewTopics } from "@/lib/review/review-session";
import { getMyCourseSlugs } from "@/lib/study-profile/my-courses";
import { getStudyProfile } from "@/lib/study-profile/server";

export const metadata: Metadata = { title: "Repasar" };

type RepasarPageProps = {
  searchParams: Promise<{ curso?: string }>;
};

export default async function RepasarPage({ searchParams }: RepasarPageProps) {
  const [{ curso }, profile] = await Promise.all([searchParams, getStudyProfile()]);

  const mySlugs = getMyCourseSlugs(profile);
  const withLessons = curriculum.courses.filter((course) =>
    course.modules.some((courseModule) => courseModule.lessons.length > 0),
  );
  const subjectOrder = (slug: string) =>
    SUBJECTS.findIndex((subject) => subject.key === subjectOfCourse({ slug }));

  const options: ReviewCourseOption[] = [...withLessons]
    .sort(
      (a, b) =>
        subjectOrder(a.slug) - subjectOrder(b.slug) || a.orderIndex - b.orderIndex,
    )
    .map((course) => {
      const subjectKey = subjectOfCourse(course);
      return {
        slug: course.slug,
        label: formatCourseContext(course.title, getSubject(subjectKey)?.label ?? "Curso"),
        mine: mySlugs.has(course.slug),
      };
    });

  const selectedSlug =
    (curso && options.some((option) => option.slug === curso) ? curso : null) ??
    options.find((option) => option.mine)?.slug ??
    options[0]?.slug;
  const course = selectedSlug ? getCourseBySlug(selectedSlug) : undefined;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-6 py-10 lg:px-10 lg:py-12">
      <PageHero
        breadcrumbs={[{ label: "Mi curso", href: "/aprender" }, { label: "Repasar" }]}
        eyebrow="Repasar"
        title="Prepara tu examen"
        description="Elige la asignatura y los temas que entran: te damos sus preguntas mezcladas, como en un examen de verdad."
      />
      {course ? (
        <ReviewBuilder courses={options} courseSlug={course.slug} topics={getReviewTopics(course)} />
      ) : (
        <p className="text-ink-muted">Todavía no hay cursos con lecciones.</p>
      )}
    </div>
  );
}
