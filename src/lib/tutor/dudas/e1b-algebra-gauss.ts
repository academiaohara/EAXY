import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Álgebra · ejercicio 4, «Método de Gauss»:
 * x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2 → (1, 2, 3).
 */
export const DUDAS_E1B_ALGEBRA_GAUSS: ExerciseDoubts = {
  id: "e1b-algebra-gauss",
  setId: "e1b-algebra",
  index: 3,
  course: "1.º de Bachillerato",
  sections: [
    {
      at: "enunciado",
      doubts: [
        {
          id: "gauss-que-es",
          question: "¿En qué consiste el método de Gauss?",
          steps: [
            {
              say: "Buscamos dejar el sistema «en escalera»: cada ecuación con una incógnita menos que la anterior.",
              tex: String.raw`\begin{aligned} x + y + z &= 6 \\ -3y - z &= -9 \\ z &= 3 \end{aligned}`,
            },
            {
              say: "Lo conseguimos sumando y restando ecuaciones, para que vayan desapareciendo incógnitas.",
            },
            {
              say: "Resolvemos desde abajo: la última da z, con z sacamos y, y con las dos sacamos x.",
              note: "Es la misma idea que reducción en sistemas de dos ecuaciones, pero ordenada para tres o más.",
            },
          ],
          result: { say: "Gauss es reducción ordenada: escalonamos el sistema y lo resolvemos de abajo arriba." },
        },
      ],
    },
    {
      at: 1,
      doubts: [
        {
          id: "gauss-por-que-2e1",
          question: "¿Por qué restamos dos veces la primera a la segunda?",
          steps: [
            { say: "Miramos la x de la segunda ecuación: lleva un 2 delante.", tex: String.raw`2x - y + z = 3` },
            { say: "Multiplicamos la primera por 2 para que su x también lleve un 2.", tex: String.raw`2x + 2y + 2z = 12` },
            {
              say: "Restamos: las x se van, y nos queda una ecuación solo con y y z.",
              tex: String.raw`(2x - y + z) - (2x + 2y + 2z) = 3 - 12`,
            },
            { say: "Simplificamos.", tex: String.raw`-3y - z = -9` },
          ],
          result: { say: "Elegimos el 2 para que las x se anulen al restar.", tex: String.raw`E_2 - 2E_1: \ -3y - z = -9` },
        },
        {
          id: "gauss-se-puede-restar",
          question: "¿Por qué podemos restar ecuaciones sin cambiar las soluciones?",
          steps: [
            {
              say: "Suponemos que (x, y, z) cumple las dos ecuaciones: los dos lados de cada una valen lo mismo.",
            },
            {
              say: "Restamos cantidades iguales a cantidades iguales, así que el resultado sigue siendo una igualdad cierta.",
              note: "Es como en una balanza: si quitamos lo mismo de los dos platos, sigue equilibrada.",
            },
            {
              say: "Cambiamos una ecuación por la nueva, pero nos quedamos con la primera, que sigue ahí.",
              note: "Por eso no se pierde información: con E₁ y la nueva podemos volver a obtener E₂.",
            },
          ],
          result: { say: "Sumar o restar múltiplos de otra ecuación da un sistema con las mismas soluciones." },
        },
        {
          id: "gauss-tercera",
          question: "¿Cómo sale y − 2z = −4 de la tercera?",
          steps: [
            { say: "Escribimos la tercera y la primera una encima de otra.", tex: String.raw`x + 2y - z = 2 \qquad x + y + z = 6` },
            { say: "Restamos término a término: las x se van porque las dos llevan un 1.", tex: String.raw`(2y - y) + (-z - z) = 2 - 6` },
            { say: "Simplificamos.", tex: String.raw`y - 2z = -4` },
          ],
          result: { say: "Restamos la primera a la tercera y desaparece la x.", tex: String.raw`E_3 - E_1: \ y - 2z = -4` },
        },
      ],
    },
    {
      at: 2,
      doubts: [
        {
          id: "gauss-por-que-despejar-y",
          question: "¿Por qué despejamos la y de esa ecuación y no de la otra?",
          steps: [
            { say: "Miramos las dos ecuaciones en y, z.", tex: String.raw`-3y - z = -9 \qquad y - 2z = -4` },
            {
              say: "Elegimos y − 2z = −4 porque la y no lleva número delante: despejamos sin fracciones.",
              tex: String.raw`y = 2z - 4`,
              note: "Despejar y en la otra daría y = (9 − z)/3: correcto, pero con fracciones.",
            },
          ],
          result: { say: "Despejamos la incógnita que va con un 1 delante, para no arrastrar fracciones." },
        },
        {
          id: "gauss-como-z-3",
          question: "¿Cómo sale z = 3?",
          steps: [
            { say: "Sustituimos y = 2z − 4 en la otra ecuación.", tex: String.raw`-3\,(2z - 4) - z = -9` },
            { say: "Quitamos el paréntesis: −3 por 2z y −3 por −4.", tex: String.raw`-6z + 12 - z = -9` },
            { say: "Agrupamos las z y pasamos el 12 al otro lado.", tex: String.raw`-7z = -21` },
            { say: "Dividimos entre −7.", tex: String.raw`z = \frac{-21}{-7} = 3` },
          ],
          result: { say: "Nos sale z = 3.", tex: String.raw`z = 3` },
        },
      ],
    },
    {
      at: 3,
      doubts: [
        {
          id: "gauss-y-2",
          question: "¿De dónde sale y = 2?",
          steps: [
            { say: "Usamos la y que habíamos despejado antes.", tex: String.raw`y = 2z - 4` },
            { say: "Sustituimos z = 3.", tex: String.raw`y = 2 \cdot 3 - 4 = 2` },
          ],
          result: { say: "Con z ya conocida, y sale directamente.", tex: String.raw`y = 2` },
        },
        {
          id: "gauss-x-1",
          question: "¿Por qué x = 6 − 2 − 3?",
          steps: [
            { say: "Volvemos a la primera ecuación, la única que tiene x.", tex: String.raw`x + y + z = 6` },
            { say: "Despejamos x.", tex: String.raw`x = 6 - y - z` },
            { say: "Sustituimos y = 2 y z = 3.", tex: String.raw`x = 6 - 2 - 3 = 1` },
          ],
          result: { say: "La primera ecuación nos da la x en cuanto conocemos y y z.", tex: String.raw`x = 1` },
        },
      ],
    },
    {
      at: "resultado",
      doubts: [
        {
          id: "gauss-comprobar",
          question: "¿Cómo compruebo la solución?",
          steps: [
            { say: "Sustituimos (1, 2, 3) en la primera ecuación.", tex: String.raw`1 + 2 + 3 = 6` },
            { say: "Sustituimos en la segunda.", tex: String.raw`2 - 2 + 3 = 3` },
            { say: "Sustituimos en la tercera.", tex: String.raw`1 + 4 - 3 = 2` },
          ],
          result: { say: "Cumple las tres ecuaciones: la solución es correcta.", tex: String.raw`(x,\ y,\ z) = (1,\ 2,\ 3)` },
        },
      ],
    },
  ],
};
