import { notFound, permanentRedirect } from "next/navigation";
import { CourseWorkspace } from "@/components/learning/course-workspace";
import { StudyBackground } from "@/components/study/study-background";
import { getAuthenticatedUserIdOrNull } from "@/lib/classrooms/authorization";
import { getCourseOutline } from "@/lib/curriculum/queries";
import { resolveModuleRef } from "@/lib/curriculum/resolve-ref";
import { topicHref } from "@/lib/navigation/learning-trail";

type CourseTopicPageProps = {
  searchParams: Promise<{ modo?: string | string[] }>;
  params: Promise<{ courseId: string; moduleId: string }>;
};

export default async function CourseTopicPage({ params, searchParams }: CourseTopicPageProps) {
  const { courseId: courseParam, moduleId: moduleParam } = await params;
  const { modo } = await searchParams;
  const resolved = resolveModuleRef(courseParam, moduleParam);
  if (!resolved) {
    notFound();
  }

  const studentId = await getAuthenticatedUserIdOrNull();
  const outline = await getCourseOutline(resolved.courseSlug, studentId);

  if (!outline) {
    notFound();
  }

  if (courseParam !== resolved.courseSlug || moduleParam !== resolved.slug) {
    permanentRedirect(topicHref(resolved.courseSlug, resolved.slug));
  }

  if (!outline.modules.some((courseModule) => courseModule.id === resolved.id)) {
    notFound();
  }

  return (
    <StudyBackground>
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-8 lg:px-10">
        <CourseWorkspace
          initialMode={modo === "ejercicios" ? "ejercicios" : "lecciones"}
          outline={outline}
          activeModuleId={resolved.id}
          mergeLocalProgress={!studentId}
        />
      </div>
    </StudyBackground>
  );
}
