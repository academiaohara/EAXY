import type { TestDoubts } from "./maquinas-electricas/duda";
import { TEMA_1 } from "./planificacion-produccion/tema-1";
import { DUDAS_TEMA_1 } from "./planificacion-produccion/tema-1-dudas";
import { OPCIONES_TEMA_1 } from "./planificacion-produccion/tema-1-opciones";
import { TEMA_2 } from "./planificacion-produccion/tema-2";
import { DUDAS_TEMA_2 } from "./planificacion-produccion/tema-2-dudas";
import { OPCIONES_TEMA_2 } from "./planificacion-produccion/tema-2-opciones";
import { TEMA_3 } from "./planificacion-produccion/tema-3";
import { DUDAS_TEMA_3 } from "./planificacion-produccion/tema-3-dudas";
import { OPCIONES_TEMA_3 } from "./planificacion-produccion/tema-3-opciones";
import { TEMA_4 } from "./planificacion-produccion/tema-4";
import { DUDAS_TEMA_4 } from "./planificacion-produccion/tema-4-dudas";
import { OPCIONES_TEMA_4 } from "./planificacion-produccion/tema-4-opciones";
import { TEMA_5 } from "./planificacion-produccion/tema-5";
import { DUDAS_TEMA_5 } from "./planificacion-produccion/tema-5-dudas";
import { OPCIONES_TEMA_5 } from "./planificacion-produccion/tema-5-opciones";
import { TEMA_6 } from "./planificacion-produccion/tema-6";
import { DUDAS_TEMA_6 } from "./planificacion-produccion/tema-6-dudas";
import { OPCIONES_TEMA_6 } from "./planificacion-produccion/tema-6-opciones";
import { TEMA_7 } from "./planificacion-produccion/tema-7";
import { DUDAS_TEMA_7 } from "./planificacion-produccion/tema-7-dudas";
import { OPCIONES_TEMA_7 } from "./planificacion-produccion/tema-7-opciones";
import { TEMA_8 } from "./planificacion-produccion/tema-8";
import { DUDAS_TEMA_8 } from "./planificacion-produccion/tema-8-dudas";
import { OPCIONES_TEMA_8 } from "./planificacion-produccion/tema-8-opciones";
import type { OptionWhy, TestQuestion } from "./types";

const withDoubts = (questions: TestQuestion[], doubts: TestDoubts, why: Record<string, OptionWhy>): TestQuestion[] =>
  questions.map((question) => ({
    ...question,
    ...(doubts[question.id] ? { doubts: doubts[question.id] } : {}),
    ...(why[question.id] ? { optionWhy: why[question.id] } : {}),
  }));

/** Dudas sueltas, por id de pregunta: el test comprueba que cada una tiene las suyas y que no sobra ninguna. */
export const PLANIFICACION_PRODUCCION_DUDAS: Record<string, TestDoubts> = {
  "tema-2": DUDAS_TEMA_2,
  "tema-3": DUDAS_TEMA_3,
  "tema-4": DUDAS_TEMA_4,
  "tema-6": DUDAS_TEMA_6,
  "tema-5": DUDAS_TEMA_5,
  "tema-7": DUDAS_TEMA_7,
  "tema-1": DUDAS_TEMA_1,
  "tema-8": DUDAS_TEMA_8,
};

/** «¿por qué no?» sueltos, por id de pregunta. */
export const PLANIFICACION_PRODUCCION_OPCIONES: Record<string, Record<string, OptionWhy>> = {
  "tema-2": OPCIONES_TEMA_2,
  "tema-3": OPCIONES_TEMA_3,
  "tema-4": OPCIONES_TEMA_4,
  "tema-6": OPCIONES_TEMA_6,
  "tema-5": OPCIONES_TEMA_5,
  "tema-7": OPCIONES_TEMA_7,
  "tema-1": OPCIONES_TEMA_1,
  "tema-8": OPCIONES_TEMA_8,
};

/** Test de Planificación y Control de la Producción: preguntas propias de cada tema, con explicación y dudas. */
export const PLANIFICACION_PRODUCCION_TEST: Record<string, TestQuestion[]> = {
  "tema-2": withDoubts(TEMA_2, DUDAS_TEMA_2, OPCIONES_TEMA_2),
  "tema-3": withDoubts(TEMA_3, DUDAS_TEMA_3, OPCIONES_TEMA_3),
  "tema-4": withDoubts(TEMA_4, DUDAS_TEMA_4, OPCIONES_TEMA_4),
  "tema-6": withDoubts(TEMA_6, DUDAS_TEMA_6, OPCIONES_TEMA_6),
  "tema-5": withDoubts(TEMA_5, DUDAS_TEMA_5, OPCIONES_TEMA_5),
  "tema-7": withDoubts(TEMA_7, DUDAS_TEMA_7, OPCIONES_TEMA_7),
  "tema-1": withDoubts(TEMA_1, DUDAS_TEMA_1, OPCIONES_TEMA_1),
  "tema-8": withDoubts(TEMA_8, DUDAS_TEMA_8, OPCIONES_TEMA_8),
};
