import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { NotebookCourseProvider } from "@/components/lesson/notebook/course";
import { TopicQuiz, type QuizItem } from "@/components/university/test-quiz";
import { universityHref, universitySubject } from "@/content/university/catalog";
import { universityTopicTest } from "@/content/university/tests";
import { topicQuizId } from "@/content/university/tests/types";

type Props = {
  params: Promise<{ asignatura: string; tema: string }>;
  searchParams: Promise<{ pregunta?: string | string[]; resumen?: string | string[] }>;
};

const find = (asignatura: string, tema: string) => {
  const subject = universitySubject(asignatura);
  const topic = subject?.topics.find((t) => t.slug === tema);
  const questions = universityTopicTest(asignatura, tema);
  return subject && topic && questions.length ? { subject, topic, questions } : null;
};

async function metadatos({ params }: Props): Promise<Metadata> {
  const { asignatura, tema } = await params;
  const found = find(asignatura, tema);
  return {
    title: { absolute: found ? `Test del tema ${found.topic.number}. ${found.topic.title} — ${found.subject.title} — illi university` : "illi university" },
  };
}

async function UniversityTopicTestPage({ params, searchParams }: Props) {
  const { asignatura, tema } = await params;
  const found = find(asignatura, tema);
  if (!found) notFound();
  const { subject, topic, questions } = found;
  const query = await searchParams;
  const resumen = Array.isArray(query.resumen) ? query.resumen[0] : query.resumen;
  const pregunta = Array.isArray(query.pregunta) ? query.pregunta[0] : query.pregunta;
  const start =
    resumen === "1" || resumen === "true"
      ? questions.length
      : pregunta !== undefined
        ? Math.max(0, Number(pregunta) - 1 || 0)
        : undefined;

  const items: QuizItem[] = questions.map((question) => {
    return {
      id: question.id,
      q: question.q,
      options: [...question.options],
      answer: question.answer,
      steps: question.steps,
      doubts: question.doubts,
      optionWhy: question.optionWhy,
    };
  });

  return (
    <NotebookCourseProvider
      value={{
        backHref: `${universityHref(subject.slug)}?tema=${topic.slug}&modo=practica`,
        backLabel: subject.title,
        kicker: `${subject.title}; Tema ${topic.number}. ${topic.title}`,
      }}
    >
      <TopicQuiz id={topicQuizId(subject.slug, topic.slug)} title={`Test; ${topic.title}`} items={items} start={start} />
    </NotebookCourseProvider>
  );
}

/** La carpeta fija de la asignatura gana a `[asignatura]`, así que cada una declara su ruta. */
// Sin `generateStaticParams`: con la lista vacía (asignatura sin test) Next la daría por estática y fallaría al leer cookies.
export function rutaTest(asignatura: string) {
  type Ruta = { params: Promise<{ tema: string }>; searchParams: Props["searchParams"] };
  const con = (params: Ruta["params"]) => params.then((p) => ({ ...p, asignatura }));
  return {
    generateMetadata: (props: Ruta) => metadatos({ ...props, params: con(props.params) }),
    Page: (props: Ruta) => <UniversityTopicTestPage {...props} params={con(props.params)} />,
  };
}
