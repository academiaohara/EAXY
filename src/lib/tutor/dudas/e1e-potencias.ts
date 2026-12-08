import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-potencias`
 * (`src/components/lesson/notebook/ejercicios/eso1/PotenciasEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_POTENCIAS: ExerciseDoubts[] = [
  // 1 · 3 · 3 · 3 · 3 = 3⁴ = 81.
  {
    id: "e1e-potencias-producto",
    setId: "e1e-potencias",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot1-prod-que-es",
            question: "¿Qué significan el 3 grande y el 4 pequeño?",
            steps: [
              { say: "Llamamos base al número grande: el que se multiplica." },
              { say: "Llamamos exponente al pequeño de arriba: cuántas veces se multiplica." },
            ],
            result: { say: "3⁴ es multiplicar el 3 cuatro veces." },
          },
          {
            id: "pot1-prod-no-12",
            question: "¿3⁴ no es 3 · 4 = 12?",
            steps: [
              { say: "Escribimos lo que dice la potencia: cuatro treses multiplicados, no sumados." },
              { say: "Vemos que 3 · 4 sería 3 + 3 + 3 + 3." },
            ],
            result: { say: "No: la potencia multiplica la base por sí misma." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot1-prod-agrupar",
            question: "¿Por qué agrupamos de dos en dos?",
            steps: [
              { say: "Hacemos cuentas pequeñas: 3 · 3 = 9." },
              { say: "Multiplicamos los dos resultados.", tex: String.raw`9 \cdot 9 = 81` },
            ],
            result: { say: "Es más cómodo; también vale ir de uno en uno: 3, 9, 27, 81." },
          },
        ],
      },
    ],
  },

  // 2 · 2⁵ = 32 y 5² = 25.
  {
    id: "e1e-potencias-base-exponente",
    setId: "e1e-potencias",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot1-be-cuenta",
            question: "¿Cómo sale 32?",
            steps: [
              { say: "Multiplicamos los doses uno a uno.", tex: String.raw`2,\ 4,\ 8,\ 16,\ 32` },
            ],
            result: { say: "2⁵ = 32." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot1-be-cuadrado",
            question: "¿Por qué se dice «al cuadrado»?",
            steps: [
              { say: "Dibujamos un cuadrado de lado 5: tiene 5 · 5 cuadraditos." },
            ],
            result: { say: "Elevar a 2 da el área de un cuadrado: de ahí el nombre." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pot1-be-por-que-distinto",
            question: "¿Por qué no da lo mismo si en la multiplicación sí se puede cambiar el orden?",
            steps: [
              { say: "Vemos que en una potencia base y exponente hacen cosas distintas." },
              { say: "En 2⁵ multiplicamos cinco números; en 5² solo dos." },
            ],
            result: { say: "La base y el exponente no se pueden intercambiar." },
          },
        ],
      },
    ],
  },

  // 3 · 4 000 000 = 4 · 10⁶.
  {
    id: "e1e-potencias-diez",
    setId: "e1e-potencias",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot1-diez-separar",
            question: "¿Por qué 4 000 000 es 4 · 1 000 000?",
            steps: [
              { say: "Leemos el número: cuatro millones, es decir, 4 veces un millón." },
            ],
            result: { say: "La cifra por la unidad que indica su posición." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot1-diez-ceros",
            question: "¿Por qué el exponente es el número de ceros?",
            steps: [
              { say: "Multiplicamos 10 por sí mismo y vemos que cada vez añadimos un cero.", tex: String.raw`10^1 = 10 \qquad 10^2 = 100 \qquad 10^3 = 1\,000` },
            ],
            result: { say: "10 elevado a 6 es un 1 con 6 ceros." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pot1-diez-para-que",
            question: "¿Para qué sirve escribirlo así?",
            steps: [
              { say: "Lo usamos con números muy grandes: escribimos menos ceros y nos equivocamos menos." },
            ],
            result: { say: "Es una forma corta de escribir números grandes." },
          },
        ],
      },
    ],
  },

  // 4 · √144 = 12.
  {
    id: "e1e-potencias-raiz",
    setId: "e1e-potencias",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot1-raiz-que-es",
            question: "¿Qué es una raíz cuadrada?",
            steps: [
              { say: "Buscamos el número que, multiplicado por sí mismo, da el que tenemos." },
              { say: "Lo vemos como deshacer un cuadrado." },
            ],
            result: { say: "La raíz cuadrada es lo contrario de elevar al cuadrado." },
          },
          {
            id: "pot1-raiz-probar",
            question: "¿Por qué empezamos probando con 10?",
            steps: [
              { say: "Sabemos que 10 · 10 = 100, que se queda corto." },
              { say: "Probamos un poco más arriba: 11 · 11 = 121, 12 · 12 = 144." },
            ],
            result: { say: "Empezamos por un número fácil y subimos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot1-raiz-cuadrado",
            question: "¿Qué tiene que ver con un cuadrado de cuadraditos?",
            steps: [
              { say: "Colocamos 144 cuadraditos formando un cuadrado." },
              { say: "Contamos el lado: 12, porque 12 filas de 12 dan 144." },
            ],
            result: { say: "La raíz cuadrada es el lado del cuadrado." },
          },
        ],
      },
    ],
  },

  // 5 · Raíz entera de 50: 7, resto 1.
  {
    id: "e1e-potencias-raiz-entera",
    setId: "e1e-potencias",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot1-ent-no-exacta",
            question: "¿Por qué 50 no tiene raíz exacta?",
            steps: [
              { say: "Buscamos un número que por sí mismo dé 50: 7 · 7 = 49 se queda corto y 8 · 8 = 64 se pasa." },
            ],
            result: { say: "No hay ningún número entero que funcione." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot1-ent-menor",
            question: "¿Por qué se elige el 7 y no el 8?",
            steps: [
              { say: "Tomamos el que no se pasa, como en la división." },
            ],
            result: { say: "La raíz entera es la mayor que no se pasa." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pot1-ent-resto",
            question: "¿Qué significa el resto 1?",
            steps: [
              { say: "Formamos un cuadrado de 7 por 7 con 49 cuadraditos." },
              { say: "Nos sobra 1 cuadradito que no cabe." },
            ],
            result: { say: "El resto es lo que sobra al hacer el cuadrado más grande posible." },
          },
        ],
      },
    ],
  },

  // 6 · Jardín de 225 m² → lado 15 m, perímetro 60 m.
  {
    id: "e1e-potencias-jardin",
    setId: "e1e-potencias",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "pot1-jar-superficie",
            question: "¿Por qué la superficie es lado por lado?",
            steps: [
              { say: "Calculamos el área de un cuadrado multiplicando sus dos lados, que son iguales." },
            ],
            result: { say: "Área del cuadrado: lado al cuadrado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "pot1-jar-15",
            question: "¿Cómo sé que la raíz de 225 es 15?",
            steps: [
              { say: "Vemos que 225 acaba en 5, así que su raíz también acaba en 5." },
              { say: "Probamos 15.", tex: String.raw`15 \cdot 15 = 225` },
            ],
            result: { say: "15 · 15 = 225." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "pot1-jar-perimetro",
            question: "¿Qué diferencia hay entre superficie y perímetro?",
            steps: [
              { say: "Llamamos superficie a lo que ocupa por dentro: se mide en m²." },
              { say: "Llamamos perímetro a lo que mide el borde: sumamos los 4 lados, en m." },
            ],
            result: { say: "El perímetro es la valla; la superficie, el césped." },
          },
        ],
      },
    ],
  },
];
