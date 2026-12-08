import { curriculum } from "@/content";
import { resolveLessonHref } from "@/lib/curriculum/lesson-meta";
import { formatCourseContext, getCourseLevel } from "@/lib/navigation/course-levels";
import { courseHref, stripLessonNumber, topicHref } from "@/lib/navigation/learning-trail";
import { getSubject, subjectOfCourse } from "@/lib/navigation/subjects";
import type { SearchEntry } from "@/lib/search/search";

/** Índice de búsqueda: cursos, temas y lecciones del temario publicado. */
export function buildSearchIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const course of curriculum.courses) {
    const subjectKey = subjectOfCourse(course);
    const subjectLabel = getSubject(subjectKey)?.label ?? "Curso";
    const level = getCourseLevel(course.title)?.key ?? null;
    const context = formatCourseContext(course.title, subjectLabel);
    const lessonCount = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
    if (lessonCount === 0) {
      continue;
    }

    entries.push({
      id: `c:${course.id}`,
      kind: "course",
      title: context,
      context: `${course.modules.length} temas · ${lessonCount} lecciones`,
      href: courseHref(course.slug),
      subject: subjectKey,
      level,
      extra: course.description,
    });

    for (const courseModule of course.modules) {
      if (courseModule.lessons.length === 0 && !(courseModule.topicExercises?.length ?? 0)) {
        continue;
      }
      entries.push({
        id: `t:${courseModule.id}`,
        kind: "topic",
        title: courseModule.title,
        context: `${context} · Tema ${courseModule.orderIndex}`,
        href: topicHref(course.slug, courseModule.slug),
        subject: subjectKey,
        level,
        extra: courseModule.lessons.map((lesson) => stripLessonNumber(lesson.title)).join(" "),
      });

      for (const lesson of courseModule.lessons) {
        entries.push({
          id: `l:${lesson.id}`,
          kind: "lesson",
          title: stripLessonNumber(lesson.title),
          context: `${context} · Tema ${courseModule.orderIndex}: ${courseModule.title}`,
          href: resolveLessonHref(lesson.id),
          subject: subjectKey,
          level,
          extra: lesson.summary,
        });
      }
    }
  }

  return entries;
}
