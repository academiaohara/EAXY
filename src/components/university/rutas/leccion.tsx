import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ComponentType } from "react";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { UNIVERSITY_SUBJECTS, universityHref, universityLesson, universityProgressId } from "@/content/university/catalog";

/*
 * Cada asignatura tiene su carpeta en `app/universidad/<slug>/` para que Next solo compile
 * sus lecciones. Lecciones, ejercicios y test van en módulos separados: este no debe
 * importar ni los cuadernos de ejercicios ni los test.
 */

export function rutaLeccion(asignatura: string, Vista: ComponentType<{ topic: string }>) {
  type Props = { params: Promise<{ tema: string; leccion: string }> };
  return {
    generateStaticParams: () =>
      (UNIVERSITY_SUBJECTS.find((s) => s.slug === asignatura)?.topics ?? []).flatMap((t) =>
        t.lessons.map((l) => ({ tema: t.slug, leccion: l.slug })),
      ),
    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const { tema, leccion } = await params;
      const found = universityLesson(asignatura, tema, leccion);
      return { title: { absolute: found ? `${found.lesson.title} — ${found.subject.title} — illi university` : "illi university" } };
    },
    Page: async function UniversityLessonPage({ params }: Props) {
      const { tema, leccion } = await params;
      const found = universityLesson(asignatura, tema, leccion);
      if (!found) notFound();
      const { subject, topic, lesson } = found;
      return (
        <NotebookCourseProvider
          value={{
            backHref: `${universityHref(subject.slug)}?tema=${topic.slug}`,
            backLabel: subject.title,
            kicker: `${subject.title}; Tema ${topic.number}. ${topic.title}`,
            handFormulas: true,
            curriculumLessonId: universityProgressId(lesson.notebook),
          }}
        >
          <Vista topic={lesson.notebook} />
        </NotebookCourseProvider>
      );
    },
  };
}
