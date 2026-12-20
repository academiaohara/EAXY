import type { DoubtSection } from "@/lib/tutor/doubts";

/**
 * Un paso de la explicación, escrito a mano en la pizarra como en los ejercicios: la frase (`say`) y la cuenta o la
 * fórmula en TeX (`tex`, con `\paso{…}` entre dos expresiones para la flecha que dice qué se ha hecho).
 */
/** Dibujos que puede llevar un paso (`src/components/university/test-figures.tsx`). */
export type TestFigureId =
  | "curva-saturacion"
  | "flujo-conexion"
  | "fasorial-sincrona"
  | "potencia-angulo"
  | "par-deslizamiento"
  | "diagrama-capacidad"
  | "curvas-v"
  | "rectas-paralelas"
  | "circuito-vacio"
  | "fasorial-vacio"
  | "circuito-cortocircuito" | "circuito-carga" | "fasorial-ferranti" | "estrella-triangulo" | "nudo-triangulo"
  | "dyn-neutro" | "triangulo-armonicos" | "dyn-desequilibrio" | "zigzag" | "zigzag-carga";

export type TestStep = {
  say: string;
  tex?: string;
  /** Dibujo a mano bajo la frase, cuando ayuda a verlo. */
  figure?: TestFigureId;
};

/**
 * Pregunta de test de illi university: cuatro opciones, una correcta y la explicación razonada que se ve al responder.
 * En `q` y `options` las fórmulas van entre `$…$` para que se escriban como tales.
 */
export type TestQuestion = {
  id: string;
  /** Slug de la lección del tema donde se explica. */
  lesson: string;
  q: string;
  options: [string, string, string, string];
  /** Índice de la opción correcta (0–3). */
  answer: 0 | 1 | 2 | 3;
  /** Explicación por pasos, como la resolución de un problema. */
  steps: TestStep[];
  /**
   * «¿por qué?» de cada paso (`at` desde 1, o "enunciado"): dudas de alumno que se explican en una pizarra por encima,
   * como en los ejercicios de la libreta (`src/lib/tutor/doubts.ts`).
   */
  doubts?: DoubtSection[];
  /**
   * «¿por qué no?» de cada opción, en el orden de `options`: una o dos frases que se leen al pulsar la opción que no
   * vale, después de corregir. `null` en la correcta. Se escriben aparte, un archivo por tema.
   */
  optionWhy?: OptionWhy;
};

/** Por qué no vale cada opción de una pregunta (`null` en la correcta). */
export type OptionWhy = [string | null, string | null, string | null, string | null];

/** Puntuación del examen: +0,5 por acierto, −0,17 por fallo y 0 en blanco (20 preguntas = 10 puntos). */
export const TEST_SCORING = { right: 0.5, wrong: -0.17, size: 20 } as const;

export const testScore = (right: number, wrong: number) =>
  Math.round((right * TEST_SCORING.right + wrong * TEST_SCORING.wrong) * 100) / 100;

/** Clave del test de un tema en el navegador (compartida entre el test y la lista de preguntas). */
export const topicQuizId = (subjectSlug: string, topicSlug: string) =>
  `uni-test:${subjectSlug}:${topicSlug}`;
