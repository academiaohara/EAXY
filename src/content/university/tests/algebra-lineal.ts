import { TEMA_1 } from "./algebra-lineal/tema-1";
import { DUDAS_TEMA_1 } from "./algebra-lineal/tema-1-dudas";
import { OPCIONES_TEMA_1 } from "./algebra-lineal/tema-1-opciones";
import { TEMA_2 } from "./algebra-lineal/tema-2";
import { DUDAS_TEMA_2 } from "./algebra-lineal/tema-2-dudas";
import { OPCIONES_TEMA_2 } from "./algebra-lineal/tema-2-opciones";
import { TEMA_3 } from "./algebra-lineal/tema-3";
import { DUDAS_TEMA_3 } from "./algebra-lineal/tema-3-dudas";
import { OPCIONES_TEMA_3 } from "./algebra-lineal/tema-3-opciones";
import { TEMA_4 } from "./algebra-lineal/tema-4";
import { DUDAS_TEMA_4 } from "./algebra-lineal/tema-4-dudas";
import { OPCIONES_TEMA_4 } from "./algebra-lineal/tema-4-opciones";
import { TEMA_5 } from "./algebra-lineal/tema-5";
import { DUDAS_TEMA_5 } from "./algebra-lineal/tema-5-dudas";
import { OPCIONES_TEMA_5 } from "./algebra-lineal/tema-5-opciones";
import { TEMA_6 } from "./algebra-lineal/tema-6";
import { DUDAS_TEMA_6 } from "./algebra-lineal/tema-6-dudas";
import { OPCIONES_TEMA_6 } from "./algebra-lineal/tema-6-opciones";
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
export const ALGEBRA_LINEAL_DUDAS: Record<string, TestDoubts> = {
  "tema-1": DUDAS_TEMA_1,
  "tema-2": DUDAS_TEMA_2,
  "tema-3": DUDAS_TEMA_3,
  "tema-4": DUDAS_TEMA_4,
  "tema-5": DUDAS_TEMA_5,
  "tema-6": DUDAS_TEMA_6,
};

/** «¿por qué no?» sueltos, por id de pregunta. */
export const ALGEBRA_LINEAL_OPCIONES: Record<string, Record<string, OptionWhy>> = {
  "tema-1": OPCIONES_TEMA_1,
  "tema-2": OPCIONES_TEMA_2,
  "tema-3": OPCIONES_TEMA_3,
  "tema-4": OPCIONES_TEMA_4,
  "tema-5": OPCIONES_TEMA_5,
  "tema-6": OPCIONES_TEMA_6,
};

/**
 * Test de Álgebra Lineal: cuatro opciones por pregunta; las de verdadero o falso de examen se plantean como «¿Cuál de
 * estas afirmaciones es cierta?» y la justificación va en la explicación por pasos y en los «¿por qué no?».
 */
export const ALGEBRA_LINEAL_TEST: Record<string, TestQuestion[]> = {
  "tema-1": withDoubts(TEMA_1, DUDAS_TEMA_1, OPCIONES_TEMA_1),
  "tema-2": withDoubts(TEMA_2, DUDAS_TEMA_2, OPCIONES_TEMA_2),
  "tema-3": withDoubts(TEMA_3, DUDAS_TEMA_3, OPCIONES_TEMA_3),
  "tema-4": withDoubts(TEMA_4, DUDAS_TEMA_4, OPCIONES_TEMA_4),
  "tema-5": withDoubts(TEMA_5, DUDAS_TEMA_5, OPCIONES_TEMA_5),
  "tema-6": withDoubts(TEMA_6, DUDAS_TEMA_6, OPCIONES_TEMA_6),
};
