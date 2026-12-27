import type { OptionWhy } from "../types";
import { reorder } from "./tema-7";
import { TEMA_3_RAW, TEMA_3_TARGET } from "./tema-3";

/**
 * «¿por qué no?» de las opciones que no valen del test del tema 3 (Planificación agregada), escritos en el orden
 * original de `options` (la correcta, con null) y recolocados igual que las opciones.
 */
const WHY: Record<string, OptionWhy> = {
  "p2-que-es": [
    null,
    "Eso es el programa maestro, con productos y semanas.",
    "Eso lo calcula el MRP.",
    "Eso es la secuenciación de cada máquina.",
  ],
  "p2-palancas": [
    null,
    "Las horas extra dan más horas en el mismo mes.",
    "Subcontratar suma la capacidad de otro taller.",
    "Contratar suma obreros: más capacidad.",
  ],
  "p2-unidad": [
    null,
    "Así se cuentan 800 h, como si todo llevara 1 h.",
    "Falta la segunda familia: sus 300 h también cuentan.",
    "Las 300 h de la primera familia se cuentan dos veces.",
  ],
  "p2-nivelar": [
    null,
    "Con 6 el mes 2 se queda corto: harían falta 6,5.",
    "8 cubre el mes más fuerte solo, pero sobra: el stock del mes 1 ayuda.",
    "5 solo llega al primer mes.",
  ],
  "p2-perseguir": [
    null,
    "Eso pasa al nivelar, no al perseguir.",
    "La cartera es del trabajo contra pedido.",
    "Eso es actuar sobre la demanda, no perseguirla.",
  ],
  "p2-perseguir-obreros": [
    null,
    "Con 10 se hacen 2200 y faltan 100.",
    "Con 11 ya se llega; 12 sobra.",
    "Se dividió solo entre 100, sin los días.",
  ],
  "p2-balance": [
    null,
    "Los contratados suman y los despedidos restan.",
    "Falta la plantilla del mes anterior.",
    "Los despedidos salen de la plantilla: restan.",
  ],
  "p2-coste-cambios": [
    null,
    "Se cambiaron los costes: contratar es 1500 y despedir 2500.",
    "Se cobraron 8 despidos, pero los 3 primeros cambios son contrataciones.",
    "Eso son solo los 5 despidos: faltan las 3 contrataciones.",
  ],
  "p2-cual-gana": [
    null,
    "Perseguir es justo lo que paga contrataciones y despidos.",
    "Subcontratar no aprovecha que el stock es barato.",
    "Despedir es lo caro en este caso.",
  ],
  "p2-mixto": [
    null,
    "Los turnos son solo una de las palancas.",
    "Eso pasa en casi cualquier plan con varias familias.",
    "Eso es la demanda del MPS con pedidos en firme.",
  ],
  "p2-tabular-real": [
    null,
    "Falta restar lo que ya se fabricó para stock.",
    "El stock se resta, no se suma.",
    "Las 440 se han restado dos veces.",
  ],
  "p2-tabular-falta": [
    null,
    "Eso es lo que hace un obrero en el mes, no los 1,14 que faltan.",
    "Eso es lo que harían 6,14 obreros, no lo que falta.",
    "Eso es lo que hacen los 5 obreros que hay.",
  ],
  "p2-rrp-media": [
    null,
    "Eso es la media sin el mix, como si fueran mitad y mitad.",
    "Las horas no se suman sin el mix.",
    "Falta la parte de la segunda familia.",
  ],
  "p2-rrp-viable": [
    null,
    "Las horas extra cubren un exceso pequeño, no más del triple.",
    "Con más del triple de carga, el plan no se puede cumplir.",
    "La capacidad del plan agregado se comprueba antes del MRP.",
  ],
  "p2-intermedia": [
    null,
    "Contratar es una decisión que se elige cada mes.",
    "Las horas extra se eligen, con su tope.",
    "Lo que se subcontrata se elige cada mes.",
  ],
  "p2-estrategia": [
    null,
    "Contra stock el producto final ya está hecho antes del pedido.",
    "Fabricando a pedido solo se guardan materias primas, no componentes.",
    "Diseñar a pedido empieza por el diseño; aquí los componentes ya están definidos.",
  ],
  "p2-niveles": [
    null,
    "El plan agregado se comprueba con recursos globales (RRP).",
    "El plan estratégico se mira en dinero y capacidad a largo plazo, no por centros.",
    "Las órdenes del MRP se comprueban con todos los centros (CRP).",
  ],
  "p2-desagregar": [
    null,
    "Es su previsión completa: con 480 para todos no llega.",
    "Es el reparto a partes iguales, no en proporción.",
    "Es la previsión de otro artículo, no su parte del plan.",
  ],
};

export const OPCIONES_TEMA_3: Record<string, OptionWhy> = Object.fromEntries(
  TEMA_3_RAW.map((q, i) => [q.id, reorder(WHY[q.id]!, q.answer, TEMA_3_TARGET[i]!)]),
);
