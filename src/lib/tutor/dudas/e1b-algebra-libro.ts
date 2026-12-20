import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Álgebra: dudas de los problemas del libro añadidos al cuaderno `e1b-algebra`
 * (los seis primeros tienen un archivo cada uno, `e1b-algebra-*.ts`). Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1B_ALGEBRA_LIBRO: ExerciseDoubts[] = [
  {
    id: "e1b-algebra-valor-m",
    setId: "e1b-algebra",
    index: 2,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alb1-valor-m-1a",
            question: "¿Por qué P(1)?",
            steps: [
              { say: "Recordamos el teorema del resto: dividir entre x − a deja de resto P(a)." },
            ],
            result: { say: "Sustituimos x = 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alb1-valor-m-2a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Hacemos Ruffini de 1, −2, −5, 6 con el 1 y nos sale resto 0." },
            ],
            result: { say: "Cociente x² − x − 6." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-algebra-catetos",
    setId: "e1b-algebra",
    index: 5,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alb1-catetos-1a",
            question: "¿Por qué x + 2 es la hipotenusa?",
            steps: [
              { say: "Recordamos que la hipotenusa es el lado más largo." },
            ],
            result: { say: "Catetos x y x + 1." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alb1-catetos-2a",
            question: "¿Cómo salen esos términos?",
            steps: [
              { say: "Desarrollamos: 2x² + 2x + 1 = x² + 4x + 4, y pasamos todo a la izquierda." },
            ],
            result: { say: "x² − 2x − 3 = 0." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alb1-catetos-3a",
            question: "¿Por qué descarto −1?",
            steps: [
              { say: "Comprobamos que daría lados −1, 0 y 1: no es un triángulo." },
            ],
            result: { say: "Lados 3, 4 y 5." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-algebra-liga",
    setId: "e1b-algebra",
    index: 6,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alb1-liga-1a",
            question: "¿Por qué 18?",
            steps: [
              { say: "Contamos los rivales, 9, y los multiplicamos por dos vueltas." },
            ],
            result: { say: "18 partidos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alb1-liga-2a",
            question: "¿Qué son g y p?",
            steps: [
              { say: "Llamamos g a los ganados y p a los perdidos." },
            ],
            result: { say: "Dos ecuaciones." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alb1-liga-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos los puntos: 12 · 2 + 6 · 1 = 30." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-algebra-edades",
    setId: "e1b-algebra",
    index: 9,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alb1-edades-1a",
            question: "¿Por qué tres veces?",
            steps: [
              { say: "Pensamos en una persona: solo falta en la suma que la deja fuera, así que está en las otras tres." },
            ],
            result: { say: "3S." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alb1-edades-2a",
            question: "¿Por qué entre 3?",
            steps: [
              { say: "Dividimos el total entre 3 porque cada edad está contada tres veces." },
            ],
            result: { say: "S = 113." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alb1-edades-3a",
            question: "¿Por qué restamos?",
            steps: [
              { say: "Vemos que 69 es la suma de todos menos uno: el que falta es 113 − 69." },
            ],
            result: { say: "Ese tiene 44." },
          },
        ],
      },
    ],
  },
  {
    id: "e1b-algebra-cifras",
    setId: "e1b-algebra",
    index: 10,
    course: "1.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alb1-cifras-1a",
            question: "¿Por qué 99?",
            steps: [
              { say: "Restamos 100a + 10b + c menos 100c + 10b + a: las decenas se anulan." },
            ],
            result: { say: "99a − 99c." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alb1-cifras-2a",
            question: "¿Cómo sale b?",
            steps: [
              { say: "Cambiamos a + c por 2b en la primera: 3b = 15." },
            ],
            result: { say: "b = 5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alb1-cifras-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Restamos 753 − 357 = 396, y las cifras suman 15." },
            ],
            result: { say: "Es 753." },
          },
        ],
      },
    ],
  },
];
