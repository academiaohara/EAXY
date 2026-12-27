import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { UNIVERSITY_SUBJECTS, universityHref } from "@/content/university/catalog";
import { EXERCISE_BOOKS, findExerciseBook as find } from "@/components/university/exercise-books";

type Props = { params: Promise<{ asignatura: string; tema: string }> };

function todosLosParams() {
  return UNIVERSITY_SUBJECTS.flatMap((s) =>
    s.topics.filter((t) => EXERCISE_BOOKS[`${s.slug}/${t.slug}`]).map((t) => ({ asignatura: s.slug, tema: t.slug })),
  );
}

async function metadatos({ params }: Props): Promise<Metadata> {
  const { asignatura, tema } = await params;
  const found = find(asignatura, tema);
  return {
    title: {
      absolute: found ? `Ejercicios del tema ${found.topic.number}. ${found.topic.title} — ${found.subject.title} — illi university` : "illi university",
    },
  };
}

async function UniversityExercisesPage({ params }: Props) {
  const { asignatura, tema } = await params;
  const found = find(asignatura, tema);
  if (!found) notFound();
  const { subject, topic, Book } = found;

  return (
    <NotebookCourseProvider
      value={{
        backHref: `${universityHref(subject.slug)}?tema=${topic.slug}&modo=practica`,
        backLabel: subject.title,
        kicker: `${subject.title}; Tema ${topic.number}. ${topic.title}`,
      }}
    >
      <Book />
    </NotebookCourseProvider>
  );
}

/** La carpeta fija de la asignatura gana a `[asignatura]`, así que cada una declara su ruta. */
export function rutaEjercicios(asignatura: string) {
  type Ruta = { params: Promise<{ tema: string }> };
  const con = (params: Ruta["params"]) => params.then((p) => ({ ...p, asignatura }));
  return {
    generateStaticParams: () => todosLosParams().filter((p) => p.asignatura === asignatura).map(({ tema }) => ({ tema })),
    generateMetadata: (props: Ruta) => metadatos({ params: con(props.params) }),
    Page: (props: Ruta) => <UniversityExercisesPage {...props} params={con(props.params)} />,
  };
}
