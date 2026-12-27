import { TEMA_1 } from "./calculo/tema-1";
import { DUDAS_TEMA_1 } from "./calculo/tema-1-dudas";
import { OPCIONES_TEMA_1 } from "./calculo/tema-1-opciones";
import { TEMA_1_EXAMEN } from "./calculo/tema-1-examen";
import { DUDAS_TEMA_1_EXAMEN } from "./calculo/tema-1-examen-dudas";
import { OPCIONES_TEMA_1_EXAMEN } from "./calculo/tema-1-examen-opciones";
import { TEMA_2 } from "./calculo/tema-2";
import { DUDAS_TEMA_2 } from "./calculo/tema-2-dudas";
import { OPCIONES_TEMA_2 } from "./calculo/tema-2-opciones";
import { TEMA_2_EXAMEN } from "./calculo/tema-2-examen";
import { DUDAS_TEMA_2_EXAMEN } from "./calculo/tema-2-examen-dudas";
import { OPCIONES_TEMA_2_EXAMEN } from "./calculo/tema-2-examen-opciones";
import { TEMA_3 } from "./calculo/tema-3";
import { DUDAS_TEMA_3 } from "./calculo/tema-3-dudas";
import { OPCIONES_TEMA_3 } from "./calculo/tema-3-opciones";
import { TEMA_4 } from "./calculo/tema-4";
import { DUDAS_TEMA_4 } from "./calculo/tema-4-dudas";
import { OPCIONES_TEMA_4 } from "./calculo/tema-4-opciones";
import type { TestDoubts } from "./maquinas-electricas/duda";
import type { OptionWhy, TestQuestion } from "./types";

/** Cada pregunta con sus «¿por qué?» y los «¿por qué no?» de sus opciones (un archivo de dudas y otro de opciones por tema). */
const withDoubts = (questions: TestQuestion[], doubts: TestDoubts, why: Record<string, OptionWhy>): TestQuestion[] =>
  questions.map((question) => ({
    ...question,
    ...(doubts[question.id] ? { doubts: doubts[question.id] } : {}),
    ...(why[question.id] ? { optionWhy: why[question.id] } : {}),
  }));

/** Dudas sueltas, por id de pregunta: el test comprueba que cada una tiene las suyas y que no sobra ninguna. */
export const CALCULO_DUDAS: Record<string, TestDoubts> = {
  "tema-1": { ...DUDAS_TEMA_1, ...DUDAS_TEMA_1_EXAMEN },
  "tema-2": { ...DUDAS_TEMA_2, ...DUDAS_TEMA_2_EXAMEN },
  "tema-3": DUDAS_TEMA_3,
  "tema-4": DUDAS_TEMA_4,
};

/** «¿por qué no?» sueltos, por id de pregunta. */
export const CALCULO_OPCIONES: Record<string, Record<string, OptionWhy>> = {
  "tema-1": { ...OPCIONES_TEMA_1, ...OPCIONES_TEMA_1_EXAMEN },
  "tema-2": { ...OPCIONES_TEMA_2, ...OPCIONES_TEMA_2_EXAMEN },
  "tema-3": OPCIONES_TEMA_3,
  "tema-4": OPCIONES_TEMA_4,
};

/**
 * Test de Cálculo: preguntas propias y preguntas de exámenes parciales (cuatro opciones), con la lección donde se
 * explica, la explicación por pasos y los «¿por qué?» de cada paso.
 */
export const CALCULO_TEST: Record<string, TestQuestion[]> = {
  "tema-1": [
    ...withDoubts(TEMA_1, DUDAS_TEMA_1, OPCIONES_TEMA_1),
    ...withDoubts(TEMA_1_EXAMEN, DUDAS_TEMA_1_EXAMEN, OPCIONES_TEMA_1_EXAMEN),
  ],
  "tema-2": [
    ...withDoubts(TEMA_2, DUDAS_TEMA_2, OPCIONES_TEMA_2),
    ...withDoubts(TEMA_2_EXAMEN, DUDAS_TEMA_2_EXAMEN, OPCIONES_TEMA_2_EXAMEN),
  ],
  "tema-3": withDoubts(TEMA_3, DUDAS_TEMA_3, OPCIONES_TEMA_3),
  "tema-4": withDoubts(TEMA_4, DUDAS_TEMA_4, OPCIONES_TEMA_4),
};
