import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-divisibilidad`
 * (`src/components/lesson/notebook/ejercicios/eso1/DivisibilidadEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_DIVISIBILIDAD: ExerciseDoubts[] = [
  // 1 · 84 múltiplo de 7, no de 5.
  {
    id: "e1e-divisibilidad-multiplo",
    setId: "e1e-divisibilidad",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "div1-mul-que-es",
            question: "¿Qué es un múltiplo?",
            steps: [
              { say: "Multiplicamos 7 por 1, 2, 3… y obtenemos sus múltiplos.", tex: String.raw`7,\ 14,\ 21,\ 28,\ \ldots` },
              { say: "Nos preguntamos si 84 aparece en esa lista." },
            ],
            result: { say: "Un múltiplo de 7 es 7 por algún número." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "div1-mul-exacta",
            question: "¿Qué es una división exacta?",
            steps: [
              { say: "Dividimos y vemos que no sobra nada: el resto es 0." },
              { say: "Comprobamos al revés.", tex: String.raw`7 \cdot 12 = 84` },
            ],
            result: { say: "Exacta significa resto 0: 84 es 7 · 12." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "div1-mul-5",
            question: "¿Hay una forma rápida para el 5?",
            steps: [
              { say: "Miramos la última cifra: los múltiplos de 5 acaban en 0 o en 5." },
              { say: "Vemos que 84 acaba en 4." },
            ],
            result: { say: "No acaba en 0 ni en 5: no es múltiplo de 5." },
          },
        ],
      },
    ],
  },

  // 2 · 2 136: divisible entre 2 y 3, no entre 5.
  {
    id: "e1e-divisibilidad-criterios",
    setId: "e1e-divisibilidad",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "div1-cri-par",
            question: "¿Por qué basta con mirar la última cifra?",
            steps: [
              { say: "Separamos el número: 2 130 + 6." },
              { say: "Vemos que 2 130 acaba en 0 y siempre se puede dividir entre 2; solo nos queda mirar el 6." },
            ],
            result: { say: "Lo de delante siempre es par; decide la última cifra." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "div1-cri-3",
            question: "¿Por qué se suman las cifras para el 3?",
            steps: [
              { say: "Usamos la regla: si la suma de las cifras es múltiplo de 3, el número también." },
              { say: "Lo comprobamos dividiendo.", tex: String.raw`2\,136 : 3 = 712` },
            ],
            result: { say: "Es un truco que funciona siempre con el 3 (y con el 9)." },
          },
          {
            id: "div1-cri-12",
            question: "¿Cómo sé que 12 es múltiplo de 3?",
            steps: [
              { say: "Recordamos la tabla del 3: 3, 6, 9, 12…" },
            ],
            result: { say: "3 · 4 = 12." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "div1-cri-5",
            question: "¿Y si acabara en 0?",
            steps: [
              { say: "Lo podríamos dividir entre 5, y además entre 2 y entre 10." },
            ],
            result: { say: "Los números que acaban en 0 son múltiplos de 2, de 5 y de 10." },
          },
        ],
      },
    ],
  },

  // 3 · 360 = 2³ · 3² · 5.
  {
    id: "e1e-divisibilidad-primos",
    setId: "e1e-divisibilidad",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "div1-pri-que-es",
            question: "¿Qué es un número primo?",
            steps: [
              { say: "Llamamos primo a un número que solo se puede dividir entre 1 y entre sí mismo." },
              { say: "Vemos ejemplos.", tex: String.raw`2,\ 3,\ 5,\ 7,\ 11,\ 13,\ \ldots` },
            ],
            result: { say: "Los primos son las «piezas» con las que se construyen los demás números." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "div1-pri-empezar-2",
            question: "¿Por qué empezamos por el 2?",
            steps: [
              { say: "Probamos los primos de menor a mayor, y el más pequeño es el 2." },
              { say: "Dividimos entre 2 mientras el número sea par." },
            ],
            result: { say: "Ir en orden nos asegura no saltarnos ninguno." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "div1-pri-45",
            question: "¿Por qué 45 ya no se divide entre 2?",
            steps: [
              { say: "Vemos que 45 acaba en 5: es impar." },
              { say: "Pasamos al siguiente primo, el 3: 4 + 5 = 9, múltiplo de 3." },
            ],
            result: { say: "Cuando ya no es par, probamos con el 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "div1-pri-uno",
            question: "¿Por qué paramos al llegar a 1?",
            steps: [
              { say: "Vemos que el 1 ya no se puede descomponer más." },
            ],
            result: { say: "El 1 indica que hemos terminado." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "div1-pri-potencias",
            question: "¿De dónde salen los exponentes?",
            steps: [
              { say: "Contamos cuántas veces hemos dividido entre cada primo: tres veces entre 2, dos entre 3, una entre 5." },
              { say: "Comprobamos.", tex: String.raw`8 \cdot 9 \cdot 5 = 360` },
            ],
            result: { say: "El exponente cuenta las veces que aparece cada primo." },
          },
        ],
      },
    ],
  },

  // 4 · m.c.m.(12, 18) = 36.
  {
    id: "e1e-divisibilidad-autobuses",
    setId: "e1e-divisibilidad",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "div1-bus-por-que-mcm",
            question: "¿Por qué el m.c.m.?",
            steps: [
              { say: "Escribimos cuándo pasa cada uno.", tex: String.raw`12,\ 24,\ 36,\ 48 \qquad 18,\ 36,\ 54` },
              { say: "Buscamos el primer número que esté en las dos listas: el 36." },
            ],
            result: { say: "Coinciden en los múltiplos comunes; el primero es el m.c.m." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "div1-bus-descomponer",
            question: "¿Cómo se descompone 12?",
            steps: [
              { say: "Dividimos entre 2 dos veces y entre 3 una vez.", tex: String.raw`12 \to 6 \to 3 \to 1` },
            ],
            result: { say: "12 = 2² · 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "div1-bus-mayor",
            question: "¿Por qué el mayor exponente?",
            steps: [
              { say: "Necesitamos un número que contenga a 12 y a 18." },
              { say: "Tomamos 2² porque lo necesita el 12, y 3² porque lo necesita el 18." },
            ],
            result: { say: "Con los mayores exponentes caben los dos números." },
          },
        ],
      },
    ],
  },

  // 5 · m.c.d.(48, 60) = 12.
  {
    id: "e1e-divisibilidad-cintas",
    setId: "e1e-divisibilidad",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "div1-cin-mcd-mcm",
            question: "¿Cómo sé si es m.c.d. o m.c.m.?",
            steps: [
              { say: "Nos fijamos en si partimos algo en trozos (divisor) o esperamos a que algo se repita (múltiplo)." },
              { say: "Aquí cortamos cintas en trozos: buscamos un divisor." },
            ],
            result: { say: "Repartir o cortar: m.c.d. Coincidir o repetir: m.c.m." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "div1-cin-48",
            question: "¿Cómo sale 48 = 2⁴ · 3?",
            steps: [
              { say: "Dividimos entre 2 cuatro veces.", tex: String.raw`48 \to 24 \to 12 \to 6 \to 3` },
              { say: "Nos queda un 3, que es primo." },
            ],
            result: { say: "48 = 2⁴ · 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "div1-cin-menor",
            question: "¿Por qué solo los comunes y con el menor exponente?",
            steps: [
              { say: "Buscamos un número que quepa en los dos, así que solo puede tener primos que tengan ambos." },
              { say: "Usamos el menor exponente para no pasarnos: 60 solo tiene 2²." },
            ],
            result: { say: "Comunes con el menor exponente." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "div1-cin-comprobar",
            question: "¿Cómo compruebo que no sobra nada?",
            steps: [
              { say: "Multiplicamos los trozos por lo que mide cada uno.", tex: String.raw`4 \cdot 12 = 48 \qquad 5 \cdot 12 = 60` },
            ],
            result: { say: "Sale exacto en las dos cintas." },
          },
        ],
      },
    ],
  },

  // 6 · Divisores de 36: 9.
  {
    id: "e1e-divisibilidad-divisores",
    setId: "e1e-divisibilidad",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "div1-dvs-parejas",
            question: "¿Por qué buscamos parejas?",
            steps: [
              { say: "Encontramos un divisor y su pareja a la vez: si 2 divide a 36, también lo hace 36 : 2 = 18." },
            ],
            result: { say: "Cada divisor trae a su compañero." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "div1-dvs-parar",
            question: "¿Por qué paramos en 6 · 6?",
            steps: [
              { say: "Probamos el siguiente, 9 · 4: es la pareja 4 · 9 que ya teníamos." },
            ],
            result: { say: "Pasado el centro, las parejas se repiten al revés." },
          },
          {
            id: "div1-dvs-5",
            question: "¿Por qué no está el 5?",
            steps: [
              { say: "Dividimos 36 entre 5 y vemos que sobra 1." },
            ],
            result: { say: "La división no es exacta: 5 no es divisor." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "div1-dvs-impar",
            question: "¿Por qué salen 9 y no un número par?",
            steps: [
              { say: "Contamos 5 parejas, pero el 6 va con el 6: lo contamos una sola vez." },
            ],
            result: { say: "4 parejas de distintos más el 6: 9 divisores." },
          },
        ],
      },
    ],
  },
];
