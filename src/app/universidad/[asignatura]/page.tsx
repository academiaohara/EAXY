import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRightIcon } from "lucide-react";
import { HeroChips, HeroPanel, PageHero } from "@/components/layout/page-hero";
import {
  UniversitySubjectWorkspace,
  type WorkspaceTopic,
} from "@/components/university/subject-workspace";
import { UNIVERSITY_SUBJECTS, universityHref, universitySubject } from "@/content/university/catalog";
import { UNIVERSITY_EXERCISE_INDEX } from "@/content/university/exercise-index";
import { TEST_SCORING, universitySubjectTest, universityTopicTest } from "@/content/university/tests";

type Props = {
  params: Promise<{ asignatura: string }>;
  searchParams: Promise<{ tema?: string | string[]; modo?: string | string[] }>;
};

export function generateStaticParams() {
  return UNIVERSITY_SUBJECTS.map((s) => ({ asignatura: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura } = await params;
  const subject = universitySubject(asignatura);
  return { title: { absolute: subject ? `${subject.title} — illi university` : "illi university" } };
}

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? null;

export default async function UniversitySubjectPage({ params, searchParams }: Props) {
  const { asignatura } = await params;
  const subject = universitySubject(asignatura);
  if (!subject) notFound();
  const query = await searchParams;

  const topics: WorkspaceTopic[] = subject.topics.map((topic) => {
    const questions = universityTopicTest(subject.slug, topic.slug);
    const testCount = questions.length;
    const testHref = testCount > 0 ? universityHref(subject.slug, topic.slug, "test") : null;
    const lessonTitle = (slug: string) => topic.lessons.find((l) => l.slug === slug)?.title ?? topic.title;
    const exercisesHref = topic.exercises ? universityHref(subject.slug, topic.slug, "ejercicios") : null;
    return {
      slug: topic.slug,
      number: topic.number,
      title: topic.title,
      term: topic.term,
      summary: topic.summary,
      lessons: topic.lessons.map((lesson) => ({
        slug: lesson.slug,
        title: lesson.title,
        summary: lesson.summary,
        href: universityHref(subject.slug, topic.slug, lesson.slug),
      })),
      exercises: topic.exercises ?? 0,
      exercisesHref,
      exerciseList: exercisesHref
        ? (UNIVERSITY_EXERCISE_INDEX[`${subject.slug}/${topic.slug}`] ?? []).map((entry, k) => ({
            title: entry.title,
            level: entry.level,
            lessonTitle: entry.lesson ? (topic.lessons[entry.lesson - 1]?.title ?? null) : null,
            href: `${exercisesHref}/${k + 1}`,
          }))
        : [],
      testCount,
      testHref,
      questions: questions.map((question, k) => ({
        q: question.q,
        lessonTitle: lessonTitle(question.lesson),
        href: `${testHref}?pregunta=${k + 1}`,
      })),
    };
  });
  const lessonCount = topics.reduce((n, t) => n + t.lessons.length, 0);
  const exerciseCount = topics.reduce((n, t) => n + t.exercises, 0);
  const hasExam = universitySubjectTest(subject.slug).length > 0;

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-6 py-10 lg:px-10 lg:py-12">
      <PageHero
        variant="university"
        testId="university-subject-hero"
        breadcrumbs={[{ label: "Asignaturas", href: "/universidad" }, { label: subject.title }]}
        eyebrow={`Asignatura · ${subject.year}.º curso`}
        title={subject.title}
        description={
          <>
            <p>{subject.description}</p>
            <HeroChips items={[`${topics.length} temas`, `${lessonCount} lecciones`, `${exerciseCount} ejercicios`]} />
          </>
        }
        aside={
          hasExam ? (
            <HeroPanel className="w-72">
              <p className="font-brand text-xl font-medium">Simulacro de test</p>
              <p className="mt-1 text-sm text-white/65">{`${TEST_SCORING.size} preguntas al azar de todos los temas, puntuadas como en el examen.`}</p>
              <Link
                href={universityHref(subject.slug, "simulacro")}
                data-testid="university-exam-link"
                className="mt-4 inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-[#7a0020] transition hover:bg-[#ffe9e6]"
              >
                Empezar
                <ArrowRightIcon className="size-4" aria-hidden />
              </Link>
            </HeroPanel>
          ) : null
        }
      />
      <UniversitySubjectWorkspace
        topics={topics}
        initialTopic={first(query.tema)}
        initialMode={first(query.modo) === "practica" ? "practica" : "temario"}
      />
    </div>
  );
}
