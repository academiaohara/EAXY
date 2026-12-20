import { universitySubject } from "../catalog";
import { CALCULO_TEST } from "./calculo";
import { MAQUINAS_ELECTRICAS_TEST } from "./maquinas-electricas";
import type { TestQuestion } from "./types";

export type { TestQuestion } from "./types";
export { TEST_SCORING, testScore } from "./types";

/**
 * Preguntas de test por asignatura y tema (`tema-1`, `tema-2`…). Son propias, no copiadas de exámenes.
 * Solo cuentan en las asignaturas con `theoryExam: "test"` en el catálogo.
 */
const TESTS: Record<string, Record<string, TestQuestion[]>> = {
  calculo: CALCULO_TEST,
  "maquinas-electricas": MAQUINAS_ELECTRICAS_TEST,
};

export function universityTopicTest(subject: string, topic: string): TestQuestion[] {
  if (universitySubject(subject)?.theoryExam !== "test") return [];
  return TESTS[subject]?.[topic] ?? [];
}

/** Todas las preguntas de la asignatura con el tema al que pertenecen, para el simulacro. */
export function universitySubjectTest(subject: string) {
  const s = universitySubject(subject);
  if (!s) return [];
  return s.topics.flatMap((topic) => universityTopicTest(subject, topic.slug).map((question) => ({ topic, question })));
}
