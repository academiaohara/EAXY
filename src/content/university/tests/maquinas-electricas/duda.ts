import type { Doubt, DoubtSection, DoubtStep } from "@/lib/tutor/doubts";

/** «¿por qué?» de cada pregunta del test, por su id. */
export type TestDoubts = Record<string, DoubtSection[]>;

/**
 * Una duda de alumno sobre un paso de la explicación: la pregunta tal y como la haría, su explicación en primera
 * persona del plural y la conclusión en una frase (en verde). Cómo se escriben: `docs/tutor-dudas.md`.
 */
export function duda(id: string, question: string, steps: DoubtStep[], result: string | { say: string; tex?: string }): Doubt {
  return { id, question, steps, result: typeof result === "string" ? { say: result } : result };
}
