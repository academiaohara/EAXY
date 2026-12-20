import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { NotebookTopicView } from "@/components/lesson/notebook/NotebookTopicView";
import { UNIVERSITY_SUBJECTS, universityHref, universityLesson, universityProgressId } from "@/content/university/catalog";

type Props = { params: Promise<{ asignatura: string; tema: string; leccion: string }> };

export function generateStaticParams() {
  return UNIVERSITY_SUBJECTS.flatMap((s) =>
    s.topics.flatMap((t) => t.lessons.map((l) => ({ asignatura: s.slug, tema: t.slug, leccion: l.slug }))),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura, tema, leccion } = await params;
  const found = universityLesson(asignatura, tema, leccion);
  return { title: { absolute: found ? `${found.lesson.title} — ${found.subject.title} — illi university` : "illi university" } };
}

export default async function UniversityLessonPage({ params }: Props) {
  const { asignatura, tema, leccion } = await params;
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
      <NotebookTopicView topic={lesson.notebook} />
    </NotebookCourseProvider>
  );
}
