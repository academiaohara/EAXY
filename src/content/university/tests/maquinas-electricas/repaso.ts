import type { DoubtSection } from "@/lib/tutor/doubts";
import type { OptionWhy, TestQuestion, TestStep } from "../types";
import { duda, type TestDoubts } from "./duda";

/**
 * Preguntas de test sacadas de los PDF de la carpeta `Apuntes/Máquinas eléctricas/Tests` (colecciones de preguntas y
 * exámenes de otros años), que se suman a las propias de cada tema. Cada una lleva su explicación por pasos, sus
 * «¿por qué?» y el «¿por qué no?» de las opciones que no valen, como las propias.
 */
export type RepasoEntry = { question: TestQuestion; why: OptionWhy; doubts: DoubtSection[] };

export const r = String.raw;

/** Un paso de la explicación: la frase y, si hace falta, la cuenta. */
export const paso = (say: string, tex?: string): TestStep => (tex ? { say, tex } : { say });

/** Un «¿por qué?» sobre el paso `at`, con sus pasos (frase y cuenta opcional) y la conclusión. */
export function porque(at: number | "enunciado", id: string, question: string, steps: [string, string?][], result: string): DoubtSection {
  return { at, doubts: [duda(id, question, steps.map(([say, tex]) => (tex ? { say, tex } : { say })), result)] };
}

/** Una pregunta con su explicación por pasos, sus «¿por qué no?» y sus «¿por qué?». */
export function pregunta(
  id: string,
  lesson: string,
  q: string,
  options: [string, string, string, string],
  answer: 0 | 1 | 2 | 3,
  steps: TestStep[],
  why: OptionWhy,
  doubts: DoubtSection[],
): RepasoEntry {
  return { question: { id, lesson, q, options, answer, steps }, why, doubts };
}

/** Separa las preguntas, sus «¿por qué?» y sus «¿por qué no?», como los archivos de cada tema. */
export function repartir(entries: RepasoEntry[]) {
  return {
    questions: entries.map((e) => e.question),
    doubts: Object.fromEntries(entries.map((e) => [e.question.id, e.doubts])) as TestDoubts,
    why: Object.fromEntries(entries.map((e) => [e.question.id, e.why])) as Record<string, OptionWhy>,
  };
}
