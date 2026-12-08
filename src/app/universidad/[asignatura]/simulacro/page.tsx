import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { ExamQuiz, type QuizItem } from "@/components/university/test-quiz";
import { UNIVERSITY_SUBJECTS, universityHref, universitySubject } from "@/content/university/catalog";
import { universitySubjectTest } from "@/content/university/tests";

type Props = { params: Promise<{ asignatura: string }> };

export function generateStaticParams() {
  return UNIVERSITY_SUBJECTS.filter((s) => universitySubjectTest(s.slug).length).map((s) => ({ asignatura: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura } = await params;
  const subject = universitySubject(asignatura);
  return { title: { absolute: subject ? `Simulacro de test — ${subject.title} — illi university` : "illi university" } };
}

export default async function UniversityExamPage({ params }: Props) {
  const { asignatura } = await params;
  const subject = universitySubject(asignatura);
  const all = universitySubjectTest(asignatura);
  if (!subject || all.length === 0) notFound();

  const items: QuizItem[] = all.map(({ topic, question }) => {
    return {
      id: question.id,
      q: question.q,
      options: [...question.options],
      answer: question.answer,
      steps: question.steps,
      doubts: question.doubts,
      optionWhy: question.optionWhy,
      topicLabel: `Tema ${topic.number}. ${topic.title}`,
    };
  });

  return (
    <NotebookCourseProvider
      value={{
        backHref: universityHref(subject.slug),
        backLabel: subject.title,
        kicker: `${subject.title} · Simulacro de test`,
      }}
    >
      <ExamQuiz id={`uni-exam:${subject.slug}`} title="Simulacro de test" items={items} />
    </NotebookCourseProvider>
  );
}
