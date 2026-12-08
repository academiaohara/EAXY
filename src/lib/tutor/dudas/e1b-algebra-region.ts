import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Álgebra · ejercicio 6, «Inecuaciones con dos incógnitas»:
 * x + y ≤ 4, x ≥ 0, y ≥ 0 → triángulo de vértices (0, 0), (4, 0) y (0, 4).
 */
export const DUDAS_E1B_ALGEBRA_REGION: ExerciseDoubts = {
  id: "e1b-algebra-region",
  setId: "e1b-algebra",
  index: 5,
  course: "1.º de Bachillerato",
  sections: [
    {
      at: "enunciado",
      doubts: [
        {
          id: "region-por-que-zona",
          question: "¿Por qué la solución es una zona y no un punto?",
          steps: [
            { say: "Vemos que hay dos incógnitas: cada solución es un par (x, y), un punto del plano." },
            {
              say: "Probamos varios: (1, 1) cumple las tres, y (0, 2) también.",
              tex: String.raw`1 + 1 = 2 \le 4 \qquad 0 + 2 = 2 \le 4`,
            },
            {
              say: "Vemos que hay infinitos puntos que cumplen, así que los pintamos todos juntos como una región.",
            },
          ],
          result: { say: "Con dos incógnitas y desigualdades, la solución es una zona del plano." },
        },
      ],
    },
    {
      at: 1,
      doubts: [
        {
          id: "region-dibujar-recta",
          question: "¿Cómo dibujo la recta x + y = 4?",
          steps: [
            { say: "Buscamos dónde corta al eje y: hacemos x = 0.", tex: String.raw`0 + y = 4 \to (0,\ 4)` },
            { say: "Buscamos dónde corta al eje x: hacemos y = 0.", tex: String.raw`x + 0 = 4 \to (4,\ 0)` },
            { say: "Unimos los dos puntos con una recta." },
          ],
          result: { say: "Con los dos cortes con los ejes basta para trazar la recta.", tex: String.raw`(0,\ 4) \quad (4,\ 0)` },
        },
        {
          id: "region-por-que-origen",
          question: "¿Por qué probamos con el origen?",
          steps: [
            {
              say: "Recordamos que la recta parte el plano en dos lados: en uno se cumple la desigualdad y en el otro no.",
            },
            {
              say: "Nos basta un punto para saber qué lado es: elegimos el (0, 0) porque las cuentas son facilísimas.",
              tex: String.raw`0 + 0 = 0 \le 4`,
            },
            {
              say: "Como cumple, nos quedamos con el lado del origen.",
              note: "Si no cumpliera, la solución sería el otro lado de la recta.",
            },
          ],
          result: { say: "Un punto de prueba decide el lado entero; el origen es el más cómodo." },
        },
        {
          id: "region-recta-por-origen",
          question: "¿Y si la recta pasara por el origen?",
          steps: [
            { say: "Vemos que el (0, 0) estaría sobre la recta y no nos diría de qué lado estamos." },
            {
              say: "Elegimos otro punto que no esté en la recta, por ejemplo (1, 0).",
              note: "Cualquier punto fuera de la recta sirve; conviene uno con ceros para hacer menos cuentas.",
            },
          ],
          result: { say: "Probamos con un punto que no esté en la recta: (1, 0) o (0, 1)." },
        },
      ],
    },
    {
      at: 2,
      doubts: [
        {
          id: "region-primer-cuadrante",
          question: "¿Por qué x ≥ 0 e y ≥ 0 dejan solo el primer cuadrante?",
          steps: [
            { say: "Pensamos en x ≥ 0: son los puntos a la derecha del eje y, o sobre él." },
            { say: "Pensamos en y ≥ 0: son los puntos por encima del eje x, o sobre él." },
            { say: "Nos quedamos con lo que cumple las dos a la vez: el cuadrante de arriba a la derecha." },
          ],
          result: { say: "Las dos condiciones juntas dejan el primer cuadrante, con los ejes incluidos." },
        },
      ],
    },
    {
      at: 3,
      doubts: [
        {
          id: "region-vertices",
          question: "¿De dónde salen los vértices?",
          steps: [
            { say: "Cortamos los bordes de dos en dos. Los dos ejes se cortan en el origen.", tex: String.raw`x = 0,\ y = 0 \to (0,\ 0)` },
            { say: "Cortamos la recta con el eje x, donde y = 0.", tex: String.raw`x + 0 = 4 \to (4,\ 0)` },
            { say: "Cortamos la recta con el eje y, donde x = 0.", tex: String.raw`0 + y = 4 \to (0,\ 4)` },
          ],
          result: { say: "Los vértices son los cortes de los bordes.", tex: String.raw`(0,\ 0) \quad (4,\ 0) \quad (0,\ 4)` },
        },
        {
          id: "region-bordes",
          question: "¿Por qué los bordes entran en la región?",
          steps: [
            {
              say: "Miramos los signos: todos son «menor o igual» o «mayor o igual».",
              tex: String.raw`x + y \le 4 \qquad x \ge 0 \qquad y \ge 0`,
            },
            {
              say: "Comprobamos un punto del borde, (2, 2): da justo 4, y «menor o igual» lo admite.",
              tex: String.raw`2 + 2 = 4 \le 4`,
              note: "Con «menor que» estricto, los bordes se dibujarían con línea discontinua.",
            },
          ],
          result: { say: "Desigualdades no estrictas: los bordes también son solución." },
        },
      ],
    },
    {
      at: "resultado",
      doubts: [
        {
          id: "region-comprobar-punto",
          question: "¿Cómo compruebo si un punto está dentro?",
          steps: [
            { say: "Sustituimos el punto en las tres desigualdades. Probamos (1, 2).", tex: String.raw`1 + 2 = 3 \le 4 \quad 1 \ge 0 \quad 2 \ge 0` },
            { say: "Vemos que cumple las tres: está dentro." },
            { say: "Probamos (3, 3).", tex: String.raw`3 + 3 = 6` },
            { say: "Comprobamos que 6 pasa de 4: falla la primera y está fuera." },
          ],
          result: { say: "Un punto está en la región si cumple todas las desigualdades a la vez." },
        },
      ],
    },
  ],
};
