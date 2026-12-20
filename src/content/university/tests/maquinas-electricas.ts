import { TEMA_1 } from "./maquinas-electricas/tema-1";
import { DUDAS_TEMA_1 } from "./maquinas-electricas/tema-1-dudas";
import { OPCIONES_TEMA_1 } from "./maquinas-electricas/tema-1-opciones";
import { TEMA_2 } from "./maquinas-electricas/tema-2";
import { DUDAS_TEMA_2 } from "./maquinas-electricas/tema-2-dudas";
import { OPCIONES_TEMA_2 } from "./maquinas-electricas/tema-2-opciones";
import { TEMA_3 } from "./maquinas-electricas/tema-3";
import { DUDAS_TEMA_3 } from "./maquinas-electricas/tema-3-dudas";
import { OPCIONES_TEMA_3 } from "./maquinas-electricas/tema-3-opciones";
import { TEMA_4 } from "./maquinas-electricas/tema-4";
import { DUDAS_TEMA_4 } from "./maquinas-electricas/tema-4-dudas";
import { OPCIONES_TEMA_4 } from "./maquinas-electricas/tema-4-opciones";
import { TEMA_5 } from "./maquinas-electricas/tema-5";
import { DUDAS_TEMA_5 } from "./maquinas-electricas/tema-5-dudas";
import { OPCIONES_TEMA_5 } from "./maquinas-electricas/tema-5-opciones";
import { DUDAS_TEMA_1_REPASO, OPCIONES_TEMA_1_REPASO, TEMA_1_REPASO } from "./maquinas-electricas/tema-1-repaso";
import { DUDAS_TEMA_2_REPASO, OPCIONES_TEMA_2_REPASO, TEMA_2_REPASO } from "./maquinas-electricas/tema-2-repaso";
import { DUDAS_TEMA_3_REPASO, OPCIONES_TEMA_3_REPASO, TEMA_3_REPASO } from "./maquinas-electricas/tema-3-repaso";
import { DUDAS_TEMA_4_REPASO, OPCIONES_TEMA_4_REPASO, TEMA_4_REPASO } from "./maquinas-electricas/tema-4-repaso";
import { DUDAS_TEMA_5_REPASO, OPCIONES_TEMA_5_REPASO, TEMA_5_REPASO } from "./maquinas-electricas/tema-5-repaso";
import type { TestDoubts } from "./maquinas-electricas/duda";
import type { OptionWhy, TestQuestion } from "./types";

/**
 * Cada pregunta con sus «¿por qué?» y los «¿por qué no?» de sus opciones (se escriben aparte, un archivo de dudas y
 * otro de opciones por tema).
 */
const withDoubts = (questions: TestQuestion[], doubts: TestDoubts, why: Record<string, OptionWhy>): TestQuestion[] =>
  questions.map((question) => ({
    ...question,
    ...(doubts[question.id] ? { doubts: doubts[question.id] } : {}),
    ...(why[question.id] ? { optionWhy: why[question.id] } : {}),
  }));

/** Dudas sueltas, por id de pregunta: el test comprueba que cada una tiene las suyas y que no sobra ninguna. */
export const MAQUINAS_ELECTRICAS_DUDAS: Record<string, TestDoubts> = {
  "tema-1": { ...DUDAS_TEMA_1, ...DUDAS_TEMA_1_REPASO },
  "tema-2": { ...DUDAS_TEMA_2, ...DUDAS_TEMA_2_REPASO },
  "tema-3": { ...DUDAS_TEMA_3, ...DUDAS_TEMA_3_REPASO },
  "tema-4": { ...DUDAS_TEMA_4, ...DUDAS_TEMA_4_REPASO },
  "tema-5": { ...DUDAS_TEMA_5, ...DUDAS_TEMA_5_REPASO },
};

/** «¿por qué no?» sueltos, por id de pregunta: el test comprueba que cada opción que no vale tiene el suyo. */
export const MAQUINAS_ELECTRICAS_OPCIONES: Record<string, Record<string, OptionWhy>> = {
  "tema-1": { ...OPCIONES_TEMA_1, ...OPCIONES_TEMA_1_REPASO },
  "tema-2": { ...OPCIONES_TEMA_2, ...OPCIONES_TEMA_2_REPASO },
  "tema-3": { ...OPCIONES_TEMA_3, ...OPCIONES_TEMA_3_REPASO },
  "tema-4": { ...OPCIONES_TEMA_4, ...OPCIONES_TEMA_4_REPASO },
  "tema-5": { ...OPCIONES_TEMA_5, ...OPCIONES_TEMA_5_REPASO },
};

/**
 * Test de Máquinas Eléctricas: preguntas propias sobre la teoría de cada tema y, detrás, las de los PDF de test de la
 * asignatura (`*-repaso.ts`), con la lección donde se explica, la
 * explicación razonada por pasos y los «¿por qué?» de cada paso (un archivo por tema). Varía la posición de la
 * respuesta correcta; el simulacro, además, baraja las opciones.
 */
export const MAQUINAS_ELECTRICAS_TEST: Record<string, TestQuestion[]> = {
  "tema-1": [
    ...withDoubts(TEMA_1, DUDAS_TEMA_1, OPCIONES_TEMA_1),
    ...withDoubts(TEMA_1_REPASO, DUDAS_TEMA_1_REPASO, OPCIONES_TEMA_1_REPASO),
  ],
  "tema-2": [
    ...withDoubts(TEMA_2, DUDAS_TEMA_2, OPCIONES_TEMA_2),
    ...withDoubts(TEMA_2_REPASO, DUDAS_TEMA_2_REPASO, OPCIONES_TEMA_2_REPASO),
  ],
  "tema-3": [
    ...withDoubts(TEMA_3, DUDAS_TEMA_3, OPCIONES_TEMA_3),
    ...withDoubts(TEMA_3_REPASO, DUDAS_TEMA_3_REPASO, OPCIONES_TEMA_3_REPASO),
  ],
  "tema-4": [
    ...withDoubts(TEMA_4, DUDAS_TEMA_4, OPCIONES_TEMA_4),
    ...withDoubts(TEMA_4_REPASO, DUDAS_TEMA_4_REPASO, OPCIONES_TEMA_4_REPASO),
  ],
  "tema-5": [
    ...withDoubts(TEMA_5, DUDAS_TEMA_5, OPCIONES_TEMA_5),
    ...withDoubts(TEMA_5_REPASO, DUDAS_TEMA_5_REPASO, OPCIONES_TEMA_5_REPASO),
  ],
};
