import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { FocusedExercise } from "@/components/university/exercise-focus";
import { findExerciseBook } from "@/components/university/exercise-books";
import { UNIVERSITY_SUBJECTS, universityHref } from "@/content/university/catalog";
import { UNIVERSITY_EXERCISE_INDEX } from "@/content/university/exercise-index";

type Props = { params: Promise<{ asignatura: string; tema: string; numero: string }> };

const find = (asignatura: string, tema: string, numero: string) => {
  const book = findExerciseBook(asignatura, tema);
  const list = UNIVERSITY_EXERCISE_INDEX[`${asignatura}/${tema}`] ?? [];
  const n = /^\d+$/.test(numero) ? Number(numero) : NaN;
  return book && n >= 1 && n <= list.length ? { ...book, n, entry: list[n - 1]! } : null;
};

export function generateStaticParams() {
  return UNIVERSITY_SUBJECTS.flatMap((s) =>
    s.topics.flatMap((t) =>
      (UNIVERSITY_EXERCISE_INDEX[`${s.slug}/${t.slug}`] ?? []).map((_, k) => ({ asignatura: s.slug, tema: t.slug, numero: String(k + 1) })),
    ),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura, tema, numero } = await params;
  const found = find(asignatura, tema, numero);
  return {
    title: {
      absolute: found ? `${found.entry.title} — Ejercicios del tema ${found.topic.number} — ${found.subject.title} — illi university` : "illi university",
    },
  };
}

export default async function UniversityExercisePage({ params }: Props) {
  const { asignatura, tema, numero } = await params;
  const found = find(asignatura, tema, numero);
  if (!found) notFound();
  const { subject, topic, Book, n } = found;

  return (
    <NotebookCourseProvider
      value={{
        backHref: `${universityHref(subject.slug)}?tema=${topic.slug}&modo=practica`,
        backLabel: subject.title,
        kicker: `${subject.title} · Tema ${topic.number}. ${topic.title}`,
      }}
    >
      <FocusedExercise only={n - 1}>
        <Book />
      </FocusedExercise>
    </NotebookCourseProvider>
  );
}
