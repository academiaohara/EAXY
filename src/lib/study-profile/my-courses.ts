import { curriculum } from "@/content";
import { getCourseLevel } from "@/lib/navigation/course-levels";
import { SUBJECTS, subjectOfCourse } from "@/lib/navigation/subjects";
import type { StudyProfile } from "@/lib/study-profile/profile";

/**
 * Cursos del alumno: uno por asignatura de su año. Si hay itinerarios, el elegido;
 * si no eligió, el primero con lecciones (lo mismo que muestra «Mi curso»).
 */
export function getMyCourseSlugs(profile: StudyProfile | null): Set<string> {
  const mine = new Set<string>();
  if (!profile) return mine;

  for (const subject of SUBJECTS) {
    const options = curriculum.courses
      .filter((course) => subjectOfCourse(course) === subject.key)
      .filter((course) => getCourseLevel(course.title)?.key === profile.level)
      .filter((course) => course.modules.some((courseModule) => courseModule.lessons.length > 0))
      .sort((a, b) => a.orderIndex - b.orderIndex);
    const picked = options.find((course) => course.slug === profile.picks[subject.key]) ?? options[0];
    if (picked) mine.add(picked.slug);
  }
  return mine;
}
