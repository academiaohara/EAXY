import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Álgebra · ejercicio 5, «Discutir un sistema»:
 * x + y = 2, 2x + 2y = k. Con k = 4, compatible indeterminado; si no, incompatible.
 */
export const DUDAS_E1B_ALGEBRA_DISCUTIR: ExerciseDoubts = {
  id: "e1b-algebra-discutir",
  setId: "e1b-algebra",
  index: 4,
  course: "1.º de Bachillerato",
  sections: [
    {
      at: "enunciado",
      doubts: [
        {
          id: "discutir-que-es",
          question: "¿Qué significa «discutir» un sistema?",
          steps: [
            {
              say: "Vemos que el sistema lleva una letra, k, que puede valer cualquier número.",
              tex: String.raw`2x + 2y = k`,
            },
            {
              say: "Discutimos el sistema cuando decimos, para cada valor de k, cuántas soluciones tiene.",
            },
            {
              say: "Usamos tres nombres para los tres casos posibles.",
              tex: String.raw`\text{una solución} \quad \text{infinitas} \quad \text{ninguna}`,
              note: "Una solución: compatible determinado. Infinitas: compatible indeterminado. Ninguna: incompatible.",
            },
          ],
          result: { say: "Discutir es clasificar el sistema según el valor de k, no calcular una única solución." },
        },
      ],
    },
    {
      at: 1,
      doubts: [
        {
          id: "discutir-por-que-por-2",
          question: "¿Por qué multiplicamos la primera por 2?",
          steps: [
            { say: "Comparamos los lados izquierdos: la segunda tiene el doble de x y el doble de y.", tex: String.raw`x + y \qquad 2x + 2y` },
            { say: "Multiplicamos la primera por 2 para que los dos lados izquierdos queden iguales.", tex: String.raw`2x + 2y = 4` },
            {
              say: "Ahora vemos el conflicto: la misma expresión 2x + 2y tiene que valer 4 y también k.",
              tex: String.raw`2x + 2y = 4 \qquad 2x + 2y = k`,
            },
          ],
          result: { say: "Igualamos los lados izquierdos para comparar directamente los derechos: 4 frente a k." },
        },
      ],
    },
    {
      at: 2,
      doubts: [
        {
          id: "discutir-infinitas",
          question: "¿Por qué con k = 4 hay infinitas soluciones?",
          steps: [
            { say: "Sustituimos k = 4: la segunda ecuación es la primera multiplicada por 2.", tex: String.raw`2x + 2y = 4` },
            { say: "Nos queda en realidad una sola ecuación con dos incógnitas.", tex: String.raw`x + y = 2` },
            {
              say: "Despejamos y: para cada x que elijamos hay una y.",
              tex: String.raw`y = 2 - x`,
            },
            {
              say: "Probamos algunos valores.",
              tex: String.raw`(0,\ 2) \quad (1,\ 1) \quad (2,\ 0) \quad (5,\ -3)`,
            },
          ],
          result: { say: "Con k = 4 cualquier par con x + y = 2 vale: infinitas soluciones." },
        },
      ],
    },
    {
      at: 3,
      doubts: [
        {
          id: "discutir-ninguna",
          question: "¿Por qué con otro k no hay ninguna solución?",
          steps: [
            { say: "Tomamos un ejemplo, k = 6.", tex: String.raw`2x + 2y = 4 \qquad 2x + 2y = 6` },
            {
              say: "Vemos que la misma cantidad tendría que valer 4 y 6 a la vez.",
              tex: String.raw`4 = 6`,
              note: "Esto es imposible, sean cuales sean x e y. Por eso no hay ningún par que las cumpla.",
            },
          ],
          result: { say: "Con k distinto de 4 las ecuaciones se contradicen: incompatible.", tex: String.raw`k \neq 4` },
        },
        {
          id: "discutir-rectas",
          question: "¿Cómo se ve esto en una gráfica?",
          steps: [
            { say: "Despejamos y en las dos ecuaciones: cada una es una recta.", tex: String.raw`y = 2 - x \qquad y = \frac{k}{2} - x` },
            {
              say: "Vemos que las dos tienen pendiente −1: son paralelas.",
              note: "Las soluciones del sistema son los puntos que están en las dos rectas a la vez.",
            },
            { say: "Si k = 4, nos sale la misma recta: comparten todos sus puntos." },
            { say: "Si k es otro, tenemos dos rectas paralelas distintas: no se cortan nunca." },
          ],
          result: { say: "Rectas coincidentes: infinitas soluciones. Paralelas distintas: ninguna." },
        },
      ],
    },
    {
      at: "resultado",
      doubts: [
        {
          id: "discutir-nunca-determinado",
          question: "¿Por qué no sale nunca una sola solución?",
          steps: [
            {
              say: "Recordamos que una única solución es el punto donde se cortan dos rectas.",
            },
            {
              say: "Comprobamos que aquí las rectas son siempre paralelas: la k solo mueve la segunda arriba o abajo.",
              tex: String.raw`y = \frac{k}{2} - x`,
            },
          ],
          result: { say: "Dos rectas paralelas nunca se cortan en un solo punto: el caso compatible determinado no aparece." },
        },
      ],
    },
  ],
};
