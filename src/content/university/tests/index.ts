import { universitySubject } from "../catalog";
import { MAQUINAS_ELECTRICAS_TEST } from "./maquinas-electricas";
import type { TestQuestion } from "./types";

export type { TestQuestion } from "./types";
export { TEST_SCORING, testScore } from "./types";

/** Preguntas de test por asignatura y tema (`tema-1`, `tema-2`…). Son propias, no copiadas de exámenes. */
const TESTS: Record<string, Record<string, TestQuestion[]>> = {
  "maquinas-electricas": MAQUINAS_ELECTRICAS_TEST,
};

export const universityTopicTest = (subject: string, topic: string): TestQuestion[] => TESTS[subject]?.[topic] ?? [];

/** Todas las preguntas de la asignatura con el tema al que pertenecen, para el simulacro. */
export function universitySubjectTest(subject: string) {
  const s = universitySubject(subject);
  if (!s) return [];
  return s.topics.flatMap((topic) => universityTopicTest(subject, topic.slug).map((question) => ({ topic, question })));
}
