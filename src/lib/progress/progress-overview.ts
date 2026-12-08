import { curriculum } from "@/content";
import { shouldUseLocalCatalog } from "@/lib/curriculum/local-catalog";
import type { LessonSummary } from "@/lib/curriculum/types";
import type { CourseLevelKey } from "@/lib/navigation/course-levels";
import { formatCourseContext, getCourseLevel } from "@/lib/navigation/course-levels";
import { getSubject, subjectOfCourse, type SubjectKey } from "@/lib/navigation/subjects";
import { createServerSupabaseClient } from "@/lib/supabase";

/** Temario reducido a lo que hace falta para medir el avance (viaja al cliente). */
export type ProgressCourse = {
  slug: string;
  context: string;
  subject: SubjectKey;
  level: CourseLevelKey | null;
  modules: {
    slug: string;
    title: string;
    number: number;
    lessons: { id: string; slug?: string }[];
  }[];
};

export function getProgressCourses(): ProgressCourse[] {
  return curriculum.courses
    .filter((course) => course.modules.some((courseModule) => courseModule.lessons.length > 0))
    .map((course) => {
      const subject = subjectOfCourse(course);
      return {
        slug: course.slug,
        context: formatCourseContext(course.title, getSubject(subject)?.label ?? "Curso"),
        subject,
        level: getCourseLevel(course.title)?.key ?? null,
        modules: [...course.modules]
          .sort((a, b) => a.orderIndex - b.orderIndex)
          .filter((courseModule) => courseModule.lessons.length > 0)
          .map((courseModule) => ({
            slug: courseModule.slug,
            title: courseModule.title,
            number: courseModule.orderIndex,
            lessons: courseModule.lessons.map((lesson) => ({
              id: lesson.id,
              slug: lesson.interactiveSlug,
            })),
          })),
      };
    });
}

/** Estado de cada lección guardado en la cuenta (vacío sin sesión: entonces manda el navegador). */
export async function getAccountLessonStatuses(
  studentId: string | null,
): Promise<Record<string, LessonSummary["pathStatus"]>> {
  if (!studentId || shouldUseLocalCatalog(studentId)) {
    return {};
  }
  try {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase
      .from("learning_paths")
      .select("lesson_id, status")
      .eq("student_id", studentId);
    const statuses: Record<string, LessonSummary["pathStatus"]> = {};
    for (const row of (data ?? []) as { lesson_id: string; status: "started" | "completed" }[]) {
      statuses[row.lesson_id] = row.status;
    }
    return statuses;
  } catch {
    return {};
  }
}
