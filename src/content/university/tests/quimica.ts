import { TEMA_1 } from "./quimica/tema-1";
import { DUDAS_TEMA_1 } from "./quimica/tema-1-dudas";
import { OPCIONES_TEMA_1 } from "./quimica/tema-1-opciones";
import { TEMA_2 } from "./quimica/tema-2";
import { DUDAS_TEMA_2 } from "./quimica/tema-2-dudas";
import { OPCIONES_TEMA_2 } from "./quimica/tema-2-opciones";
import { TEMA_3 } from "./quimica/tema-3";
import { DUDAS_TEMA_3 } from "./quimica/tema-3-dudas";
import { OPCIONES_TEMA_3 } from "./quimica/tema-3-opciones";
import { TEMA_4 } from "./quimica/tema-4";
import { DUDAS_TEMA_4 } from "./quimica/tema-4-dudas";
import { OPCIONES_TEMA_4 } from "./quimica/tema-4-opciones";
import { TEMA_5 } from "./quimica/tema-5";
import { DUDAS_TEMA_5 } from "./quimica/tema-5-dudas";
import { OPCIONES_TEMA_5 } from "./quimica/tema-5-opciones";
import { TEMA_6 } from "./quimica/tema-6";
import { DUDAS_TEMA_6 } from "./quimica/tema-6-dudas";
import { OPCIONES_TEMA_6 } from "./quimica/tema-6-opciones";
import { TEMA_7 } from "./quimica/tema-7";
import { DUDAS_TEMA_7 } from "./quimica/tema-7-dudas";
import { OPCIONES_TEMA_7 } from "./quimica/tema-7-opciones";
import { TEMA_8 } from "./quimica/tema-8";
import { DUDAS_TEMA_8 } from "./quimica/tema-8-dudas";
import { OPCIONES_TEMA_8 } from "./quimica/tema-8-opciones";
import { TEMA_9 } from "./quimica/tema-9";
import { DUDAS_TEMA_9 } from "./quimica/tema-9-dudas";
import { OPCIONES_TEMA_9 } from "./quimica/tema-9-opciones";
import type { TestDoubts } from "./maquinas-electricas/duda";
import type { OptionWhy, TestQuestion } from "./types";

const withDoubts = (questions: TestQuestion[], doubts: TestDoubts, options: Record<string, OptionWhy>): TestQuestion[] =>
  questions.map((q) => ({ ...q, doubts: doubts[q.id] ?? [], optionWhy: options[q.id] }));

/** Dudas sueltas, por id de pregunta. */
export const QUIMICA_DUDAS: Record<string, TestDoubts> = { "tema-1": DUDAS_TEMA_1, "tema-2": DUDAS_TEMA_2, "tema-3": DUDAS_TEMA_3, "tema-4": DUDAS_TEMA_4, "tema-5": DUDAS_TEMA_5, "tema-6": DUDAS_TEMA_6, "tema-7": DUDAS_TEMA_7, "tema-8": DUDAS_TEMA_8, "tema-9": DUDAS_TEMA_9 };

/** «¿por qué no?» sueltos, por id de pregunta. */
export const QUIMICA_OPCIONES: Record<string, Record<string, OptionWhy>> = { "tema-1": OPCIONES_TEMA_1, "tema-2": OPCIONES_TEMA_2, "tema-3": OPCIONES_TEMA_3, "tema-4": OPCIONES_TEMA_4, "tema-5": OPCIONES_TEMA_5, "tema-6": OPCIONES_TEMA_6, "tema-7": OPCIONES_TEMA_7, "tema-8": OPCIONES_TEMA_8, "tema-9": OPCIONES_TEMA_9 };

/** Test de Química: cuatro opciones, una correcta. */
export const QUIMICA_TEST: Record<string, TestQuestion[]> = {
  "tema-1": withDoubts(TEMA_1, DUDAS_TEMA_1, OPCIONES_TEMA_1),
  "tema-2": withDoubts(TEMA_2, DUDAS_TEMA_2, OPCIONES_TEMA_2),
  "tema-3": withDoubts(TEMA_3, DUDAS_TEMA_3, OPCIONES_TEMA_3),
  "tema-4": withDoubts(TEMA_4, DUDAS_TEMA_4, OPCIONES_TEMA_4),
  "tema-5": withDoubts(TEMA_5, DUDAS_TEMA_5, OPCIONES_TEMA_5),
  "tema-6": withDoubts(TEMA_6, DUDAS_TEMA_6, OPCIONES_TEMA_6),
  "tema-7": withDoubts(TEMA_7, DUDAS_TEMA_7, OPCIONES_TEMA_7),
  "tema-8": withDoubts(TEMA_8, DUDAS_TEMA_8, OPCIONES_TEMA_8),
  "tema-9": withDoubts(TEMA_9, DUDAS_TEMA_9, OPCIONES_TEMA_9),
};
