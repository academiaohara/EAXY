import { notFound, permanentRedirect } from "next/navigation";
import { CourseWorkspace } from "@/components/learning/course-workspace";
import { StudyBackground } from "@/components/study/study-background";
import { getAuthenticatedUserIdOrNull } from "@/lib/classrooms/authorization";
import { getCourseOutline } from "@/lib/curriculum/queries";
import { resolveCourseRef } from "@/lib/curriculum/resolve-ref";
import { courseHref } from "@/lib/navigation/learning-trail";

type CoursePageProps = {
  searchParams: Promise<{ modo?: string | string[] }>;
  params: Promise<{ courseId: string }>;
};

export default async function CoursePage({ params, searchParams }: CoursePageProps) {
  const { courseId: courseParam } = await params;
  const { modo } = await searchParams;
  const resolved = resolveCourseRef(courseParam);
  if (!resolved) {
    notFound();
  }

  const studentId = await getAuthenticatedUserIdOrNull();
  const outline = await getCourseOutline(resolved.slug, studentId);

  if (!outline) {
    notFound();
  }

  if (courseParam !== resolved.slug) {
    permanentRedirect(courseHref(resolved.slug));
  }

  return (
    <StudyBackground>
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 lg:px-10">
        <CourseWorkspace
          initialMode={modo === "ejercicios" ? "ejercicios" : "lecciones"}
          outline={outline}
          mergeLocalProgress={!studentId}
        />
      </div>
    </StudyBackground>
  );
}
