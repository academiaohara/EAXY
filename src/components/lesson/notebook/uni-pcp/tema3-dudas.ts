import type { NotebookDoubt } from "../tutor";

/** Dudas frecuentes del tutor para las lecciones del Tema 4 (MPS y ATP), una lista por hoja. */

type Pages = readonly (readonly NotebookDoubt[])[];

const CALC: NotebookDoubt = {
  id: "donde-numeros",
  label: "¿Dónde están los problemas con números?",
  message: "En los ejercicios del tema: allí se resuelven paso a paso problemas de repaso de este tipo.",
};

export const A01_DOUBTS: Pages = [
  [
    {
      id: "mps-o-plan-agregado",
      label: "¿En qué se diferencia del plan agregado?",
      message: "El plan agregado habla de familias y meses; el MPS, de productos concretos y semanas.",
    },
    {
      id: "que-se-programa",
      label: "¿Por qué no se programa siempre el producto final?",
      message: "Si hay demasiadas combinaciones (montaje a pedido) o cada pedido es distinto (contra pedido), se programa lo que se repite: módulos o la cartera.",
    },
  ],
  [
    {
      id: "por-que-tan-tarde",
      label: "¿Por qué se fabrica lo más tarde posible?",
      message: "Fabricar antes solo añade inventario: el MPS espera a la semana en que el stock ya no llega.",
    },
    {
      id: "stock-seguridad",
      label: "¿Y si hay stock de seguridad?",
      message: "Entonces se fabrica cuando el inventario bajaría de ese nivel, en lugar de bajar de 0.",
    },
  ],
  [
    {
      id: "inventario-igual",
      label: "¿Por qué no cambia el inventario?",
      message: "El inventario cuenta lo terminado. Empezar antes no cambia cuándo se termina.",
    },
  ],
  [CALC],
];

export const A02_DOUBTS: Pages = [
  [
    {
      id: "por-que-maximo",
      label: "¿Por qué el máximo y no la suma?",
      message: "Los pedidos en firme son parte de la previsión: lo vendido ya estaba previsto. Sumarlos lo contaría dos veces.",
    },
  ],
  [
    {
      id: "para-que-dtf",
      label: "¿Para qué sirve congelar el plan?",
      message: "Cambiar lo que ya se está fabricando sale caro y desordena el taller; la barrera da estabilidad.",
    },
    {
      id: "ptf",
      label: "¿Hay más barreras?",
      message: "Sí: la barrera de planificación (PTF) marca hasta dónde el MPS solo lo cambia el planificador. Más allá, el sistema puede replanificar solo.",
    },
  ],
  [CALC],
  [
    {
      id: "pista-reto",
      label: "¿Por dónde empiezo?",
      message: "Ve semana a semana: pon un lote solo cuando el inventario que queda no llegue a la demanda.",
      detail: ["En la semana 1 hay 30 y se piden 35."],
    },
  ],
];

export const A03_DOUBTS: Pages = [
  [
    {
      id: "por-que-sin-prevision",
      label: "¿Por qué el ATP no usa la previsión?",
      message: "La previsión es lo que se espera vender, no lo vendido. Lo que se puede prometer es lo que aún no tiene dueño.",
    },
    {
      id: "acumulado",
      label: "¿El ATP se acumula?",
      message: "En este método no: cada ATP es de su lote. Hay una variante acumulada que va sumando los ATP.",
    },
  ],
  [
    {
      id: "por-que-atras",
      label: "¿Por qué se corrige con el ATP anterior y no con el siguiente?",
      message: "Lo fabricado antes puede guardarse para servir después; lo que se fabrica más tarde no llega a tiempo.",
    },
  ],
  [CALC],
];

export const A04_DOUBTS: Pages = [
  [
    {
      id: "suman-cien",
      label: "¿Los porcentajes tienen que sumar 100?",
      message: "En las opciones excluyentes, sí. Una opción que se puede llevar o no (el motor) tiene su propio porcentaje.",
    },
  ],
  [
    {
      id: "comunes-atp",
      label: "¿Para qué sirve el ATP de las partes comunes?",
      message: "Dice cuántas camas se pueden prometer, sea cual sea la combinación de opciones.",
    },
  ],
  [
    {
      id: "por-que-no-vendido",
      label: "¿Por qué el porcentaje de lo no vendido?",
      message: "Lo ya vendido viene con sus opciones elegidas: son los pedidos en firme de la opción. Solo lo que falta por vender se reparte con el porcentaje.",
    },
    {
      id: "redondeo",
      label: "¿Por qué hacia arriba?",
      message: "Para no quedarse corto de opciones: una unidad de más es más barata que una cama sin montar.",
    },
  ],
  [CALC],
];

export const A05_DOUBTS: Pages = [
  [
    {
      id: "horas",
      label: "¿Por qué en horas y no en unidades?",
      message: "Contra pedido, cada trabajo es distinto: lo que se puede comparar es el tiempo que pide al taller.",
    },
  ],
  [
    {
      id: "por-que-dias",
      label: "¿Por qué por días y no un tanto por mes?",
      message: "Los meses tienen días laborables distintos; el ritmo diario es lo que se mantiene igual.",
    },
  ],
  [
    {
      id: "cual-elegir",
      label: "¿Cuál es mejor?",
      message: "Depende de los costes: si cambiar el ritmo es caro, nivelar; si una cartera variable lo es, perseguir.",
    },
  ],
  [CALC],
];
