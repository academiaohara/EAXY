import { getCourseBySlug, getModuleBySlug } from "@/content";
import { interactiveLessons } from "@/data/lessons";
import { DT1_SUBTITLES } from "@/data/lessons/shared";
import { diedricoPracticas } from "@/data/lessons/dibujo-tecnico-1-bachillerato/12-sistema-diedrico/ejercicios";
import type { TopicPracticeGroupSummary } from "@/lib/curriculum/types";
import type { InteractiveLesson, LessonStep } from "@/lib/lesson/types";
import { stripLessonNumber } from "@/lib/navigation/learning-trail";

/**
 * Ejercicios sueltos de un tema: no dependen unos de otros y se abren directamente desde el modo «Ejercicios» del
 * tema, para practicar sin pasar por la lección. Siguen además dentro de su lección. Cada ejercicio es un paso de
 * práctica (p. ej. `bench_task`) que se juega como una lección de un solo paso en
 * `/aprender/curso/<curso>/tema/<tema>/practica/<id>`.
 *
 * En Dibujo Técnico se sacan solos de las lecciones del tema: solo las prácticas de la mesa de dibujo (`bench_task`),
 * agrupadas por su lección. Las preguntas de test o de cálculo no, porque a menudo dependen de la anterior. Un tema
 * puede tener además su lista hecha a mano (`PRACTICAS_A_MANO`), que manda sobre la automática.
 *
 * Solo para el servidor: importa todas las lecciones. Al cliente le llega el resumen (`topicPracticeSummary`).
 */
export type TopicPracticeGroup = {
  title: string;
  /** Lección donde se explica la teoría del grupo (para el enlace «Repasar la teoría»). */
  lessonSlug?: string;
  steps: LessonStep[];
};

export type TopicPractice = {
  id: string;
  title: string;
  group: string;
  step: LessonStep;
  subtitle: string;
};

type TopicPracticeSet = { subtitle: string; groups: TopicPracticeGroup[] };

const PRACTICAS_A_MANO: Record<string, TopicPracticeSet> = {
  "dibujo-tecnico-1-bachillerato/sistema-diedrico": { subtitle: DT1_SUBTITLES[12], groups: diedricoPracticas },
};

/** Cursos cuyos temas sacan sus ejercicios sueltos de las propias lecciones. */
const CURSOS_CON_EXTRACCION = new Set(["dibujo-tecnico-1-bachillerato", "dibujo-tecnico-2-bachillerato"]);

const key = (courseSlug: string, moduleSlug: string) => `${courseSlug}/${moduleSlug}`;

/** Grupos sacados de las lecciones del tema, con el subtítulo de cada lección para su ejercicio suelto. */
function extraerDeLecciones(courseSlug: string, moduleSlug: string): (TopicPracticeSet & { subtitles: Map<string, string> }) | null {
  const found = getModuleBySlug(courseSlug, moduleSlug);
  if (!found) {
    return null;
  }
  const subtitles = new Map<string, string>();
  const usados = new Set<string>();
  const groups: TopicPracticeGroup[] = [];

  for (const lesson of [...found.module.lessons].sort((a, b) => a.orderIndex - b.orderIndex)) {
    const slug = lesson.interactiveSlug;
    const data: InteractiveLesson | undefined = slug ? interactiveLessons[slug as keyof typeof interactiveLessons] : undefined;
    if (!slug || !data) {
      continue;
    }
    const steps = data.steps.filter((step) => step.type === "bench_task").map((step): LessonStep => {
      // El id es la dirección del ejercicio: si otra lección del tema ya lo usa, se le antepone el de su lección.
      const id = usados.has(step.id) ? `${slug}--${step.id}` : step.id;
      usados.add(id);
      subtitles.set(id, data.subtitle);
      return id === step.id ? step : { ...step, id };
    });
    if (steps.length > 0) {
      groups.push({ title: stripLessonNumber(lesson.title), lessonSlug: slug, steps });
    }
  }

  return { subtitle: found.course.title, groups, subtitles };
}

const cache = new Map<string, (TopicPracticeSet & { subtitles?: Map<string, string> }) | null>();

function practiceSet(courseSlug: string, moduleSlug: string) {
  const k = key(courseSlug, moduleSlug);
  if (!cache.has(k)) {
    const aMano = PRACTICAS_A_MANO[k];
    cache.set(k, aMano ?? (CURSOS_CON_EXTRACCION.has(courseSlug) ? extraerDeLecciones(courseSlug, moduleSlug) : null));
  }
  return cache.get(k) ?? null;
}

export function topicPracticeGroups(courseSlug: string, moduleSlug: string): TopicPracticeGroup[] {
  return practiceSet(courseSlug, moduleSlug)?.groups ?? [];
}

export function topicPracticeCount(courseSlug: string, moduleSlug: string): number {
  return topicPracticeGroups(courseSlug, moduleSlug).reduce((sum, group) => sum + group.steps.length, 0);
}

/** Lo que el cliente necesita para listar los ejercicios: títulos e ids, sin los pasos. */
export function topicPracticeSummary(courseSlug: string, moduleSlug: string): TopicPracticeGroupSummary[] {
  return topicPracticeGroups(courseSlug, moduleSlug).map((group) => ({
    title: group.title,
    ...(group.lessonSlug ? { lessonSlug: group.lessonSlug } : {}),
    items: group.steps.map((step) => ({ id: step.id, title: step.title })),
  }));
}

export function topicPractice(courseSlug: string, moduleSlug: string, id: string): TopicPractice | undefined {
  const set = practiceSet(courseSlug, moduleSlug);
  for (const group of set?.groups ?? []) {
    const step = group.steps.find((candidate) => candidate.id === id);
    if (step) {
      return { id, title: step.title, group: group.title, step, subtitle: set?.subtitles?.get(id) ?? set!.subtitle };
    }
  }
  return undefined;
}

/** Clave del progreso guardado en el navegador (no choca con los slugs de lección). */
export function practiceLessonSlug(courseSlug: string, moduleSlug: string, id: string): string {
  return `practica:${key(courseSlug, moduleSlug)}/${id}`;
}

/** El ejercicio como lección de un solo paso, para jugarlo con el reproductor de lecciones. */
export function topicPracticeLesson(courseSlug: string, moduleSlug: string, id: string): InteractiveLesson | undefined {
  const practice = topicPractice(courseSlug, moduleSlug, id);
  if (!practice) {
    return undefined;
  }
  return {
    slug: practiceLessonSlug(courseSlug, moduleSlug, id),
    title: practice.title,
    subtitle: practice.subtitle,
    stage: { theme: "board" },
    steps: [practice.step],
  };
}

/** Todos los temas con ejercicios sueltos (para los tests). */
export function allTopicPractices(): { courseSlug: string; moduleSlug: string; groups: TopicPracticeGroup[] }[] {
  const out: { courseSlug: string; moduleSlug: string; groups: TopicPracticeGroup[] }[] = [];
  const vistos = new Set<string>();
  const añadir = (courseSlug: string, moduleSlug: string) => {
    const k = key(courseSlug, moduleSlug);
    const groups = topicPracticeGroups(courseSlug, moduleSlug);
    if (!vistos.has(k) && groups.length > 0) {
      vistos.add(k);
      out.push({ courseSlug, moduleSlug, groups });
    }
  };
  for (const k of Object.keys(PRACTICAS_A_MANO)) {
    const [courseSlug, moduleSlug] = k.split("/");
    añadir(courseSlug!, moduleSlug!);
  }
  for (const courseSlug of CURSOS_CON_EXTRACCION) {
    for (const courseModule of getCourseBySlug(courseSlug)?.modules ?? []) {
      añadir(courseSlug, courseModule.slug);
    }
  }
  return out;
}
