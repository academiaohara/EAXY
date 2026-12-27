import type { ComponentType } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { getInteractiveLessonAtPath } from "@/content";
import { resolveInteractiveLessonSlug } from "@/data/lessons/interactive-lesson-slug-redirects";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { notebookTopicForLesson } from "@/components/lesson/notebook/registry";
import { interactiveLessonHref, topicHref } from "@/lib/navigation/learning-trail";
import Marco from "@/app/aprender/curso/[courseId]/tema/[moduleId]/leccion/[lessonSlug]/layout";

/*
 * Cada curso en libreta tiene su carpeta en `app/aprender/curso/<slug>/` para que Next solo compile
 * sus piezas. No debe importar el reproductor antiguo ni los datos de `data/lessons`, que son de
 * Dibujo Técnico y siguen en `curso/[courseId]`.
 */

type Props = {
  params: Promise<{ moduleId: string; lessonSlug: string }>;
  searchParams: Promise<{ reiniciar?: string }>;
};

export function paginaLeccionCurso(courseSlug: string, Vista: ComponentType<{ topic: string }>) {
  return async function CourseLessonPage({ params, searchParams }: Props) {
    const { moduleId, lessonSlug } = await params;
    const resolvedSlug = resolveInteractiveLessonSlug(lessonSlug);
    if (resolvedSlug !== lessonSlug) {
      const { reiniciar } = await searchParams;
      const query = reiniciar === "1" || reiniciar === "true" ? "?reiniciar=1" : "";
      permanentRedirect(`${interactiveLessonHref(courseSlug, moduleId, resolvedSlug)}${query}`);
    }

    const topic = notebookTopicForLesson(resolvedSlug);
    const context = getInteractiveLessonAtPath(courseSlug, moduleId, resolvedSlug);
    if (!topic || !context) notFound();

    return (
      <NotebookCourseProvider
        value={{
          backHref: topicHref(context.course.slug, context.module.slug),
          backLabel: context.module.title,
          kicker: context.course.title,
          curriculumLessonId: context.lesson.id,
        }}
      >
        <Vista topic={topic} />
      </NotebookCourseProvider>
    );
  };
}

export function marcoLeccionCurso(courseId: string) {
  return function CourseLessonLayout({ children }: { children: React.ReactNode }) {
    return <Marco params={Promise.resolve({ courseId })}>{children}</Marco>;
  };
}
