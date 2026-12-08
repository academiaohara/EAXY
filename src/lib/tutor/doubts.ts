/**
 * Dudas de alumno sobre un ejercicio resuelto concreto, ordenadas por el paso
 * de la resolución al que se refieren. Cada duda trae su explicación para la
 * pizarra del tutor, con el estilo de los ejercicios resueltos:
 * - `say`: qué hacemos, en primera persona del plural (negro).
 * - `tex`: la operación, a mano (azul, con `HandMath`).
 * - `note`: aclaración tras un símbolo ⓘ o ? (morado).
 * - `result`: la conclusión (verde).
 *
 * Todo símbolo de `tex` que no exista en la letra Caveat necesita su versión
 * manuscrita en `hand-math.tsx`; lo comprueba `tutor-doubts.test.tsx`.
 */

/** Aclaración: texto suelto (ⓘ) o pregunta con respuesta (?). */
export type DoubtNote = string | { q: string; a: string };

export type DoubtStep = {
  say: string;
  tex?: string;
  note?: DoubtNote;
};

export type Doubt = {
  id: string;
  /** La duda tal y como la plantearía el alumno. */
  question: string;
  steps: DoubtStep[];
  result: { say: string; tex?: string };
};

/** A qué parte de la resolución se refieren las dudas: el enunciado, un paso (desde 1) o el resultado. */
export type DoubtAnchor = "enunciado" | number | "resultado";

export type DoubtSection = {
  at: DoubtAnchor;
  doubts: Doubt[];
};

/** Dudas de un ejercicio: `setId` y `index` (desde 0) señalan el ejercicio en su cuaderno. */
export type ExerciseDoubts = {
  id: string;
  setId: string;
  index: number;
  /** Curso del alumno que se imagina al escribir las dudas. */
  course: string;
  sections: DoubtSection[];
};
