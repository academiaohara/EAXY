import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRightIcon, ClipboardCheckIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { UniversitySubjectIcon } from "@/components/layout/subject-icons";
import {
  UniversitySubjectWorkspace,
  type WorkspaceTopic,
} from "@/components/university/subject-workspace";
import { UniversitySubjectPinButton } from "@/components/university/university-my-subjects";
import { UNIVERSITY_SUBJECTS, universityCourseLabel, universityHref, universityProgressId, universitySubject } from "@/content/university/catalog";
import { UNIVERSITY_EXERCISE_INDEX } from "@/content/university/exercise-index";
import { UNIVERSITY_THEORY_CARDS } from "@/content/university/theory-cards";
import { universitySubjectTest, universityTopicTest } from "@/content/university/tests";
import { topicQuizId } from "@/content/university/tests/types";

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
        progressId: universityProgressId(lesson.notebook),
      })),
      exercises: topic.exercises ?? 0,
      exercisesHref,
      exerciseList: exercisesHref
        ? (UNIVERSITY_EXERCISE_INDEX[`${subject.slug}/${topic.slug}`] ?? []).map((entry, k) => ({
            title: entry.title,
            level: entry.level,
            lessonTitle: entry.lesson ? (topic.lessons[entry.lesson - 1]?.title ?? null) : null,
            lesson: entry.lesson ?? null,
            source: entry.source ?? null,
            kind: entry.kind ?? null,
            href: `${exercisesHref}/${k + 1}`,
          }))
        : [],
      theory: UNIVERSITY_THEORY_CARDS[`${subject.slug}/${topic.slug}`],
      testCount,
      testHref,
      testId: testCount > 0 ? topicQuizId(subject.slug, topic.slug) : null,
      questions: questions.map((question, k) => ({
        id: question.id,
        answer: question.answer,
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
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-7 px-6 py-8 lg:px-10">
      <header className="space-y-4" data-testid="university-subject-hero">
        <Breadcrumbs items={[{ label: "Catálogo", href: "/universidad/catalogo" }, { label: subject.title }]} />
        <div className="flex items-center gap-5 border-b border-ink/[0.08] pb-6">
          <span
            className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-university-gradient text-white"
            aria-hidden
          >
            <UniversitySubjectIcon slug={subject.slug} className="size-7" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-university">
              {`Asignatura; ${universityCourseLabel(subject)}`}
            </p>
            <h1 className="mt-1 font-brand text-[2.3rem] font-medium leading-[1.04] tracking-[-0.025em] text-ink">
              {subject.title}
            </h1>
            <p className="mt-1 line-clamp-1 max-w-2xl text-sm text-ink-muted" title={subject.description}>
              {subject.description}
            </p>
          </div>

          <dl className="flex shrink-0 gap-6 pr-2" data-testid="university-subject-counts">
            {[
              { value: topics.length, label: "temas" },
              { value: lessonCount, label: "lecciones" },
              { value: exerciseCount, label: "ejercicios" },
            ].map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse text-right">
                <dt className="text-[11px] font-medium text-ink-muted">{fact.label}</dt>
                <dd className="font-brand text-[1.5rem] font-medium leading-none tabular-nums text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex shrink-0 items-center gap-2.5">
            <UniversitySubjectPinButton slug={subject.slug} />
            {hasExam ? (
              <Link
                href={universityHref(subject.slug, "simulacro")}
                data-testid="university-exam-link"
                className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-university focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-university/40"
              >
                <ClipboardCheckIcon className="size-4" aria-hidden />
                Simulacro
                <ArrowRightIcon className="size-4" aria-hidden />
              </Link>
            ) : null}
          </div>
        </div>
      </header>
      <UniversitySubjectWorkspace
        topics={topics}
        initialTopic={first(query.tema)}
        initialMode={first(query.modo) === "practica" ? "practica" : "temario"}
      />
    </div>
  );
}
