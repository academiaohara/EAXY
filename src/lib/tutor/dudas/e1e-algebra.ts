import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-algebra`
 * (`src/components/lesson/notebook/ejercicios/eso1/AlgebraEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_ALGEBRA: ExerciseDoubts[] = [
  /* 0 · «El doble de un número, más 5» → 2x + 5. */
  {
    id: "e1e-algebra-lenguaje",
    setId: "e1e-algebra",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg1-len-por-que-x",
            question: "¿Por qué se usa una letra?",
            steps: [
              { say: "No sabemos qué número es, así que le damos un nombre." },
              { say: "Usamos una letra, normalmente la x, como si fuera una caja con un número dentro." },
            ],
            result: { say: "La letra ocupa el lugar del número que no conocemos." },
          },
          {
            id: "alg1-len-otra-letra",
            question: "¿Tiene que ser la x?",
            steps: [{ say: "Podemos usar cualquier letra: n, a, y… Lo importante es usar siempre la misma." }],
            result: { say: "No: la x es la costumbre, pero vale cualquier letra." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg1-len-2x",
            question: "¿Por qué el doble es 2x y no x2?",
            steps: [
              { say: "Escribimos el número delante de la letra: 2x quiere decir 2 por x.", tex: String.raw`2x = 2 \cdot x = x + x` },
              { say: "Ponemos el número primero por costumbre, y no escribimos el punto de multiplicar." },
            ],
            result: { say: "2x es «dos veces x»: el doble." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg1-len-orden",
            question: "¿Daría igual escribir 5 + 2x?",
            steps: [
              { say: "Probamos con x = 3 las dos formas.", tex: String.raw`2 \cdot 3 + 5 = 11 \qquad 5 + 2 \cdot 3 = 11` },
              { say: "Nos sale lo mismo: en una suma el orden no importa." },
            ],
            result: { say: "Sí, es lo mismo; 2x + 5 sigue el orden de la frase." },
          },
          {
            id: "alg1-len-doble-de-suma",
            question: "¿Y si dijera «el doble de un número más 5», todo junto?",
            steps: [
              { say: "Leemos que ahora el doble se aplica a la suma entera." },
              { say: "Lo escribimos con paréntesis.", tex: String.raw`2\,(x + 5)` },
            ],
            result: { say: "Sería 2(x + 5), que es otra cosa: la coma de la frase importa." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg1-len-ejemplo",
            question: "¿Cómo sé que está bien?",
            steps: [
              { say: "Elegimos un número, por ejemplo 4: su doble es 8 y más 5 son 13." },
              { say: "Sustituimos en la expresión.", tex: String.raw`2 \cdot 4 + 5 = 13` },
            ],
            result: { say: "Da lo mismo que la frase: la expresión es correcta." },
          },
        ],
      },
    ],
  },

  /* 1 · 3x − 2 con x = 4 → 10. */
  {
    id: "e1e-algebra-valor",
    setId: "e1e-algebra",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg1-val-3x",
            question: "¿Por qué 3x con x = 4 no es 34?",
            steps: [
              { say: "Recordamos que 3x significa 3 por x." },
              { say: "Cambiamos la x por 4 y ponemos el signo de multiplicar.", tex: String.raw`3x = 3 \cdot 4` },
            ],
            result: { say: "3x es una multiplicación: 3 · 4 = 12, no 34." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg1-val-orden",
            question: "¿Por qué se multiplica antes de restar?",
            steps: [
              { say: "Seguimos el orden de las operaciones: primero multiplicaciones, después sumas y restas." },
              { say: "Si restamos primero, nos sale otra cosa.", tex: String.raw`3 \cdot (4 - 2) = 6` },
            ],
            result: { say: "Primero 3 · 4 = 12 y luego 12 − 2 = 10." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "alg1-val-otro",
            question: "¿Y si x valiera otro número?",
            steps: [{ say: "Repetimos lo mismo con x = 5.", tex: String.raw`3 \cdot 5 - 2 = 13` }],
            result: { say: "Cada valor de x da un resultado distinto: por eso se llama valor numérico." },
          },
        ],
      },
    ],
  },

  /* 2 · x + 7 = 15 → 8. */
  {
    id: "e1e-algebra-suma",
    setId: "e1e-algebra",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "alg1-sum-que-es",
            question: "¿Qué es resolver una ecuación?",
            steps: [
              { say: "Buscamos el número que, puesto en lugar de x, hace que los dos lados valgan lo mismo." },
              { say: "Lo pensamos como una balanza: una caja y 7 bolitas pesan lo mismo que 15 bolitas." },
            ],
            result: { say: "Resolver es averiguar cuánto vale x." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "alg1-sum-dos-lados",
            question: "¿Por qué hay que quitar 7 de los dos lados?",
            steps: [
              { say: "Si quitamos 7 bolitas solo de un plato, la balanza se desequilibra." },
              { say: "Quitamos lo mismo de los dos platos y sigue equilibrada.", tex: String.raw`x + 7 - 7 = 15 - 7` },
            ],
            result: { say: "Lo que hacemos a un lado lo hacemos también al otro." },
          },
          {
            id: "alg1-sum-por-que-7",
            question: "¿Por qué quitamos justo 7?",
            steps: [{ say: "Queremos dejar la caja sola, y junto a ella hay 7 bolitas." }],
            result: { say: "Quitamos las 7 que acompañan a la x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg1-sum-8",
            question: "¿De dónde sale el 8?",
            steps: [
              { say: "A la izquierda nos queda solo la x, porque 7 − 7 = 0." },
              { say: "A la derecha calculamos 15 − 7.", tex: String.raw`15 - 7 = 8` },
            ],
            result: { say: "La caja pesa 8.", tex: String.raw`x = 8` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg1-sum-comprobar",
            question: "¿Para qué sirve comprobar?",
            steps: [
              { say: "Ponemos el 8 en lugar de la x en la ecuación del principio.", tex: String.raw`8 + 7 = 15` },
              { say: "Si sale lo mismo en los dos lados, sabemos que no nos hemos equivocado." },
            ],
            result: { say: "Comprobar nos asegura que la solución es buena." },
          },
        ],
      },
    ],
  },

  /* 3 · 3x = 21 → 7. */
  {
    id: "e1e-algebra-producto",
    setId: "e1e-algebra",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg1-pro-dividir",
            question: "¿Por qué dividimos entre 3 y no restamos 3?",
            steps: [
              { say: "Leemos 3x: son tres cajas iguales, x + x + x, no una caja y 3 bolitas." },
              { say: "Para quedarnos con una caja, repartimos en 3 partes los dos platos.", tex: String.raw`\frac{3x}{3} = \frac{21}{3}` },
            ],
            result: { say: "El 3 multiplica, así que lo deshacemos dividiendo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg1-pro-7",
            question: "¿De dónde sale el 7?",
            steps: [{ say: "Dividimos 21 entre 3.", tex: String.raw`21 : 3 = 7` }],
            result: { say: "Cada caja pesa 7.", tex: String.raw`x = 7` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg1-pro-comprobar",
            question: "¿Cómo compruebo?",
            steps: [{ say: "Ponemos 7 en lugar de x y multiplicamos.", tex: String.raw`3 \cdot 7 = 21` }],
            result: { say: "Da 21: x = 7 es correcta." },
          },
        ],
      },
    ],
  },

  /* 4 · 2x + 5 = 17 → 6. */
  {
    id: "e1e-algebra-dos-pasos",
    setId: "e1e-algebra",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg1-dos-primero",
            question: "¿Por qué quitamos primero el 5 y no dividimos primero?",
            steps: [
              { say: "Quitamos antes lo que está sumando: las bolitas sueltas." },
              { say: "Si dividimos primero, tenemos que dividir también el 5, y salen cuentas más difíciles.", tex: String.raw`x + \frac{5}{2} = \frac{17}{2}` },
            ],
            result: { say: "Primero restamos lo suelto y después repartimos: es más fácil." },
          },
          {
            id: "alg1-dos-12",
            question: "¿De dónde sale 2x = 12?",
            steps: [{ say: "Restamos 5 a los dos lados.", tex: String.raw`17 - 5 = 12` }],
            result: { say: "Quedan dos cajas contra 12 bolitas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg1-dos-repartir",
            question: "¿Por qué dividimos entre 2?",
            steps: [{ say: "Tenemos 2 cajas iguales que pesan 12: repartimos.", tex: String.raw`12 : 2 = 6` }],
            result: { say: "Cada caja pesa 6." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg1-dos-principio",
            question: "¿Por qué se comprueba en la ecuación del principio?",
            steps: [
              { say: "Usamos la original porque en los pasos de en medio podríamos habernos equivocado." },
              { say: "Sustituimos.", tex: String.raw`2 \cdot 6 + 5 = 12 + 5 = 17` },
            ],
            result: { say: "Da 17: la solución es correcta." },
          },
        ],
      },
    ],
  },

  /* 5 · x + 3x = 48 → 12. */
  {
    id: "e1e-algebra-triple",
    setId: "e1e-algebra",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "alg1-tri-3x",
            question: "¿Por qué su triple es 3x?",
            steps: [{ say: "Calculamos el triple: tres veces el número.", tex: String.raw`x + x + x = 3x` }],
            result: { say: "Triple es por 3: 3x." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "alg1-tri-4x",
            question: "¿Por qué x + 3x da 4x?",
            steps: [
              { say: "Contamos cajas: una x sola y tres x más." },
              { say: "Sumamos 1 + 3.", tex: String.raw`1x + 3x = 4x` },
            ],
            result: { say: "Una x sola es 1x, así que 1 + 3 = 4." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "alg1-tri-12",
            question: "¿De dónde sale el 12?",
            steps: [{ say: "Repartimos 48 entre 4 cajas.", tex: String.raw`48 : 4 = 12` }],
            result: { say: "El número es 12." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "alg1-tri-36",
            question: "¿De dónde sale el 36?",
            steps: [{ say: "Calculamos el triple de 12.", tex: String.raw`3 \cdot 12 = 36` }],
            result: { say: "Número más triple: 12 + 36 = 48." },
          },
        ],
      },
    ],
  },
];
