import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º ESO: dudas de alumno de cada ejercicio del cuaderno `e2e-fracciones`
 * (`src/components/lesson/notebook/ejercicios/eso2/FraccionesEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2E_FRACCIONES: ExerciseDoubts[] = [
  /* 0 · 6/15 y 14/35 equivalentes → 2/5. */
  {
    id: "e2e-fracciones-equivalentes",
    setId: "e2e-fracciones",
    index: 0,
    course: "2.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "fr2-eq-que-es",
            question: "¿Qué son fracciones equivalentes?",
            steps: [{ say: "Decimos equivalentes a las fracciones que valen lo mismo aunque tengan números distintos.", tex: String.raw`\frac{1}{2} = \frac{2}{4}` }],
            result: { say: "Representan la misma cantidad." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "fr2-eq-cruz",
            question: "¿Qué es multiplicar en cruz?",
            steps: [
              { say: "Multiplicamos el numerador de una por el denominador de la otra.", tex: String.raw`6 \cdot 35 \qquad 15 \cdot 14` },
              { say: "Calculamos los dos productos.", tex: String.raw`210 \qquad 210` },
            ],
            result: { say: "Si salen iguales, las fracciones son equivalentes." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-eq-simplificar",
            question: "¿Cómo se simplifica 14/35?",
            steps: [
              { say: "Buscamos un número que divida a 14 y a 35: el 7." },
              { say: "Dividimos los dos.", tex: String.raw`\frac{14 : 7}{35 : 7} = \frac{2}{5}` },
            ],
            result: { say: "6/15 entre 3 también da 2/5." },
          },
          {
            id: "fr2-eq-irreducible",
            question: "¿Qué es la irreducible?",
            steps: [{ say: "Llamamos irreducible a la fracción que ya no podemos simplificar más." }],
            result: { say: "2/5 no se puede dividir más: es irreducible." },
          },
        ],
      },
    ],
  },

  /* 1 · 3/4 + 5/6 − 1/3 = 5/4. */
  {
    id: "e2e-fracciones-suma-resta",
    setId: "e2e-fracciones",
    index: 1,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-sr-mcm",
            question: "¿Cómo sale el m.c.m. 12?",
            steps: [
              { say: "Buscamos el número más pequeño que sea múltiplo de 4, 6 y 3." },
              { say: "Probamos 12.", tex: String.raw`12 = 4 \cdot 3 = 6 \cdot 2 = 3 \cdot 4` },
            ],
            result: { say: "El m.c.m. es 12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-sr-pasar",
            question: "¿Cómo se pasa a doceavos?",
            steps: [
              { say: "Dividimos 12 entre cada denominador y multiplicamos el numerador por lo que sale.", tex: String.raw`12 : 4 = 3 \to 3 \cdot 3 = 9` },
              { say: "Hacemos lo mismo con las otras.", tex: String.raw`12 : 6 = 2 \to 5 \cdot 2 = 10 \qquad 12 : 3 = 4 \to 1 \cdot 4 = 4` },
            ],
            result: { say: "9/12, 10/12 y 4/12." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-sr-15",
            question: "¿De dónde sale 15?",
            steps: [{ say: "Operamos los numeradores.", tex: String.raw`9 + 10 - 4 = 15` }],
            result: { say: "15/12." },
          },
          {
            id: "fr2-sr-simplificar",
            question: "¿Por qué entre 3?",
            steps: [{ say: "Buscamos el mayor número que divide a 15 y a 12: el 3.", tex: String.raw`\frac{15 : 3}{12 : 3} = \frac{5}{4}` }],
            result: { say: "Queda 5/4." },
          },
          {
            id: "fr2-sr-mayor-1",
            question: "¿Puede salir mayor que 1?",
            steps: [{ say: "Vemos que 5/4 es una unidad entera y un cuarto: 4/4 + 1/4." }],
            result: { say: "Sí: la suma pasa de una unidad." },
          },
        ],
      },
    ],
  },

  /* 2 · (2/3 · 9/4) : 3/5 = 5/2. */
  {
    id: "e2e-fracciones-mult-div",
    setId: "e2e-fracciones",
    index: 2,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-md-18-12",
            question: "¿Cómo sale 18/12 y luego 3/2?",
            steps: [
              { say: "Multiplicamos arriba y abajo.", tex: String.raw`\frac{2 \cdot 9}{3 \cdot 4} = \frac{18}{12}` },
              { say: "Simplificamos entre 6.", tex: String.raw`\frac{18 : 6}{12 : 6} = \frac{3}{2}` },
            ],
            result: { say: "El paréntesis vale 3/2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-md-cruz",
            question: "¿Qué es dividir en cruz?",
            steps: [
              { say: "Multiplicamos el numerador de la primera por el denominador de la segunda: va arriba.", tex: String.raw`3 \cdot 5 = 15` },
              { say: "Multiplicamos el denominador de la primera por el numerador de la segunda: va abajo.", tex: String.raw`2 \cdot 3 = 6` },
            ],
            result: { say: "Es lo mismo que multiplicar por la inversa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-md-5-2",
            question: "¿Cómo sale 5/2?",
            steps: [{ say: "Dividimos 15 y 6 entre 3.", tex: String.raw`\frac{15 : 3}{6 : 3} = \frac{5}{2}` }],
            result: { say: "5/2, que es 2,5." },
          },
        ],
      },
    ],
  },

  /* 3 · 1/2 + 2/3 · (1 − 1/4) = 1. */
  {
    id: "e2e-fracciones-combinadas",
    setId: "e2e-fracciones",
    index: 3,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-com-orden",
            question: "¿Por qué el paréntesis primero?",
            steps: [{ say: "Seguimos el orden: paréntesis, luego multiplicaciones y divisiones, y al final sumas y restas." }],
            result: { say: "Siempre se empieza por los paréntesis." },
          },
          {
            id: "fr2-com-uno",
            question: "¿Por qué 1 es 4/4?",
            steps: [{ say: "Escribimos la unidad entera en cuartos para restar.", tex: String.raw`1 = \frac{4}{4}` }],
            result: { say: "4/4 − 1/4 = 3/4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-com-espera",
            question: "¿Por qué la suma espera?",
            steps: [
              { say: "Multiplicamos antes que sumamos." },
              { say: "Si sumáramos primero, nos saldría otra cosa.", tex: String.raw`\left(\frac{1}{2} + \frac{2}{3}\right) \cdot \frac{3}{4} = \frac{7}{8}` },
            ],
            result: { say: "La multiplicación va antes que la suma." },
          },
          {
            id: "fr2-com-6-12",
            question: "¿Cómo sale 1/2?",
            steps: [{ say: "Multiplicamos y simplificamos entre 6.", tex: String.raw`\frac{2 \cdot 3}{3 \cdot 4} = \frac{6}{12} = \frac{1}{2}` }],
            result: { say: "2/3 de 3/4 es 1/2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-com-suma",
            question: "¿Por qué 1/2 + 1/2 es 1?",
            steps: [{ say: "Sumamos dos mitades: tenemos la unidad entera.", tex: String.raw`\frac{1 + 1}{2} = \frac{2}{2} = 1` }],
            result: { say: "Dos mitades hacen un entero." },
          },
        ],
      },
    ],
  },

  /* 4 · Depósito: 2/5, luego 1/3 de lo que queda; quedan 120 L → 300 L. */
  {
    id: "e2e-fracciones-deposito",
    setId: "e2e-fracciones",
    index: 4,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-dep-3-5",
            question: "¿Por qué 1 − 2/5?",
            steps: [{ say: "Pensamos el depósito entero como 5/5 y le quitamos 2/5.", tex: String.raw`\frac{5}{5} - \frac{2}{5} = \frac{3}{5}` }],
            result: { say: "Tras el lunes quedan 3/5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-dep-de-lo-que-quedaba",
            question: "¿Por qué no se resta 1/3 directamente?",
            steps: [
              { say: "Leemos bien: el martes gasta 1/3 de lo que quedaba, no del depósito entero." },
              { say: "Calculamos la fracción de una fracción multiplicando.", tex: String.raw`\frac{1}{3} \cdot \frac{3}{5} = \frac{3}{15} = \frac{1}{5}` },
            ],
            result: { say: "Un tercio de lo que quedaba es un quinto del total." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-dep-2-5",
            question: "¿Por qué se resta de 3/5?",
            steps: [{ say: "Restamos lo del martes a lo que quedaba tras el lunes.", tex: String.raw`\frac{3}{5} - \frac{1}{5} = \frac{2}{5}` }],
            result: { say: "Quedan 2/5 del depósito." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "fr2-dep-litros",
            question: "¿Cómo se pasa a litros?",
            steps: [
              { say: "Sabemos que 2/5 son 120 L: dividimos entre 2 para un quinto.", tex: String.raw`120 : 2 = 60` },
              { say: "Multiplicamos por 5 para el depósito entero.", tex: String.raw`60 \cdot 5 = 300` },
            ],
            result: { say: "El depósito tiene 300 L." },
          },
          {
            id: "fr2-dep-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos el lunes: 2/5 de 300 son 120 L, y quedan 180 L." },
              { say: "Calculamos el martes: 1/3 de 180 son 60 L.", tex: String.raw`180 - 60 = 120` },
            ],
            result: { say: "Quedan 120 L: es correcto." },
          },
        ],
      },
    ],
  },

  /* 5 · (2/3)² · (3/2)³ = 3/2. */
  {
    id: "e2e-fracciones-potencias",
    setId: "e2e-fracciones",
    index: 5,
    course: "2.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "fr2-pot-arriba-abajo",
            question: "¿Por qué la potencia va arriba y abajo?",
            steps: [
              { say: "Escribimos la potencia como multiplicación.", tex: String.raw`\left(\frac{2}{3}\right)^2 = \frac{2}{3} \cdot \frac{2}{3} = \frac{2 \cdot 2}{3 \cdot 3}` },
              { say: "Vemos que arriba se multiplica el 2 dos veces, y abajo el 3." },
            ],
            result: { say: "Elevamos el numerador y el denominador." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "fr2-pot-sin-cuentas",
            question: "¿Por qué no hacemos las cuentas?",
            steps: [
              { say: "Si calculamos, nos sale 4 · 27 / (9 · 8) = 108/72, que luego hay que simplificar." },
              { say: "Dejándolo en potencias, vemos enseguida qué se tacha." },
            ],
            result: { say: "Con potencias es más fácil simplificar." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "fr2-pot-restar",
            question: "¿Por qué se restan los exponentes?",
            steps: [
              { say: "Escribimos los 3: tres arriba y dos abajo.", tex: String.raw`\frac{3 \cdot 3 \cdot 3}{3 \cdot 3} = 3` },
              { say: "Tachamos dos de arriba con dos de abajo y nos queda uno." },
              { say: "Con los 2 pasa al revés: dos arriba y tres abajo, nos queda un 2 abajo." },
            ],
            result: { say: "Al dividir potencias de la misma base, restamos exponentes." },
          },
          {
            id: "fr2-pot-comprobar",
            question: "¿Cómo compruebo 3/2?",
            steps: [{ say: "Simplificamos 108/72 entre 36.", tex: String.raw`\frac{108 : 36}{72 : 36} = \frac{3}{2}` }],
            result: { say: "Sale lo mismo." },
          },
        ],
      },
    ],
  },
];
