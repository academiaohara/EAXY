import { getCourseBySlug } from "@/content";
import type { CurriculumCourse, CurriculumModule } from "@/content/types";
import { interactiveLessons } from "@/data/lessons";
import { isQuizStep, type InteractiveLesson, type LessonStep } from "@/lib/lesson/types";

/** Tipos de pregunta que tienen sentido fuera de su lección (se excluyen los escenarios de exploración libre). */
function isReviewable(step: LessonStep): boolean {
  return isQuizStep(step) && step.type !== "explore";
}

function lessonSteps(slug: string | undefined): LessonStep[] {
  if (!slug) return [];
  const lesson = interactiveLessons[slug as keyof typeof interactiveLessons] as
    | InteractiveLesson
    | undefined;
  return lesson?.steps ?? [];
}

type TopicQuestions = { module: CurriculumModule; steps: { step: LessonStep; lessonSlug: string }[] };

function topicQuestions(courseModule: CurriculumModule): TopicQuestions {
  const steps: TopicQuestions["steps"] = [];
  for (const lesson of courseModule.lessons) {
    for (const step of lessonSteps(lesson.interactiveSlug)) {
      if (isReviewable(step)) {
        steps.push({ step, lessonSlug: lesson.interactiveSlug! });
      }
    }
  }
  return { module: courseModule, steps };
}

export type ReviewTopicSummary = {
  slug: string;
  title: string;
  number: number;
  questionCount: number;
  lessonCount: number;
};

/** Temas del curso con cuántas preguntas de repaso tiene cada uno. */
export function getReviewTopics(course: CurriculumCourse): ReviewTopicSummary[] {
  return [...course.modules]
    .sort((a, b) => a.orderIndex - b.orderIndex)
    .map((courseModule) => ({
      slug: courseModule.slug,
      title: courseModule.title,
      number: courseModule.orderIndex,
      lessonCount: courseModule.lessons.length,
      questionCount: topicQuestions(courseModule).steps.length,
    }))
    .filter((topic) => topic.lessonCount > 0);
}

/** Generador pseudoaleatorio con semilla: la misma URL da la misma sesión. */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0 || 1;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

export type ReviewRequest = {
  courseSlug: string;
  topicSlugs: string[];
  count: number;
  seed: number;
};

export type ReviewSession = {
  lesson: InteractiveLesson;
  course: CurriculumCourse;
  topics: CurriculumModule[];
};

/**
 * Sesión de repaso: preguntas de las lecciones de los temas elegidos, repartidas
 * por igual entre temas y mezcladas. Se devuelve como una lección más para el reproductor.
 */
export function buildReviewSession(request: ReviewRequest): ReviewSession | null {
  const course = getCourseBySlug(request.courseSlug);
  if (!course) return null;

  const topics = course.modules.filter((courseModule) => request.topicSlugs.includes(courseModule.slug));
  if (topics.length === 0) return null;

  const random = seededRandom(request.seed);
  const pools = topics
    .map((courseModule) => shuffle(topicQuestions(courseModule).steps, random))
    .filter((pool) => pool.length > 0);
  if (pools.length === 0) return null;

  // Reparto por turnos: un tema cada vez, hasta llegar al número pedido.
  const picked: TopicQuestions["steps"] = [];
  const count = Math.max(1, Math.min(request.count, 60));
  for (let round = 0; picked.length < count; round += 1) {
    let added = false;
    for (const pool of pools) {
      if (round < pool.length && picked.length < count) {
        picked.push(pool[round]);
        added = true;
      }
    }
    if (!added) break;
  }

  const steps = shuffle(picked, random).map(({ step, lessonSlug }) => ({
    ...step,
    // Los ids deben ser únicos en la sesión aunque vengan de lecciones distintas.
    id: `${lessonSlug}::${step.id}`,
  })) as LessonStep[];

  const topicLabel =
    topics.length === 1 ? topics[0].title : `${topics.length} temas`;

  return {
    course,
    topics,
    lesson: {
      slug: `repaso-${course.slug}-${request.seed}`,
      title: `Repaso: ${topicLabel}`,
      subtitle: `${steps.length} preguntas de ${course.title}`,
      steps,
    },
  };
}
