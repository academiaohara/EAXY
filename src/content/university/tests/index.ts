import { universitySubject } from "../catalog";
import { ALGEBRA_LINEAL_TEST } from "./algebra-lineal";
import { EMPRESA_TEST } from "./empresa";
import { FUNDAMENTOS_INFORMATICA_TEST } from "./fundamentos-informatica";
import { CALCULO_TEST } from "./calculo";
import { MAQUINAS_ELECTRICAS_TEST } from "./maquinas-electricas";
import { ESTADISTICA_TEST } from "./estadistica";
import { QUIMICA_TEST } from "./quimica";
import type { TestQuestion } from "./types";

export type { TestQuestion } from "./types";
export { EXAM_SIZE } from "./types";

/**
 * Preguntas de test por asignatura y tema (`tema-1`, `tema-2`…). Son propias, no copiadas de exámenes.
 * Solo cuentan en las asignaturas con `theoryExam: "test"` en el catálogo.
 */
const TESTS: Record<string, Record<string, TestQuestion[]>> = {
  "algebra-lineal": ALGEBRA_LINEAL_TEST,
  "fundamentos-informatica": FUNDAMENTOS_INFORMATICA_TEST,
  empresa: EMPRESA_TEST,
  calculo: CALCULO_TEST,
  "maquinas-electricas": MAQUINAS_ELECTRICAS_TEST,
  estadistica: ESTADISTICA_TEST,
  quimica: QUIMICA_TEST,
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
