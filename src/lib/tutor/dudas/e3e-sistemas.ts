import type { ExerciseDoubts } from "../doubts";

/**
 * 3.º ESO: dudas de alumno de cada ejercicio del cuaderno `e3e-sistemas`
 * (`src/components/lesson/notebook/ejercicios/eso3/SistemasEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E3E_SISTEMAS: ExerciseDoubts[] = [
  /* 0 · Sustitución: y = 2x − 1, 3x + y = 9 → (2, 3). */
  {
    id: "e3e-sistemas-sustitucion",
    setId: "e3e-sistemas",
    index: 0,
    course: "3.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sis3-sus-que-buscamos",
            question: "¿Qué tengo que encontrar?",
            steps: [
              { say: "Buscamos un valor de x y uno de y que cumplan las dos ecuaciones a la vez." },
              { say: "Lo escribimos como una pareja (x, y)." },
            ],
            result: { say: "La solución es la pareja de números que hace ciertas las dos ecuaciones." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sis3-sus-por-que-y",
            question: "¿Por qué sustituimos la y?",
            steps: [
              { say: "Vemos que la primera ecuación ya nos dice cuánto vale y: 2x − 1." },
              { say: "Cambiamos la y de la segunda por eso y nos queda una ecuación solo con x.", tex: String.raw`3x + (2x - 1) = 9` },
            ],
            result: { say: "Así pasamos de dos incógnitas a una." },
          },
          {
            id: "sis3-sus-parentesis",
            question: "¿Hace falta el paréntesis?",
            steps: [
              { say: "Lo ponemos para no olvidar que sustituimos la y entera." },
              { say: "Aquí delante hay un más, así que al quitarlo no cambiamos ningún signo.", tex: String.raw`3x + 2x - 1 = 9` },
            ],
            result: { say: "Es buena costumbre: con un menos delante sí cambiaría los signos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-sus-5x",
            question: "¿Cómo sale x = 2?",
            steps: [
              { say: "Juntamos las x.", tex: String.raw`3x + 2x = 5x` },
              { say: "Sumamos 1 a los dos lados.", tex: String.raw`5x = 10` },
              { say: "Dividimos entre 5.", tex: String.raw`x = 2` },
            ],
            result: { say: "Resolvemos una ecuación de primer grado normal." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-sus-y",
            question: "¿Por qué volvemos a la primera?",
            steps: [
              { say: "Usamos la primera porque ya tiene la y despejada: solo sustituimos.", tex: String.raw`y = 2 \cdot 2 - 1 = 3` },
            ],
            result: { say: "Es la forma más rápida de sacar la y." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis3-sus-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [
              { say: "Sustituimos (2, 3) en la primera.", tex: String.raw`3 = 2 \cdot 2 - 1` },
              { say: "Sustituimos en la segunda.", tex: String.raw`3 \cdot 2 + 3 = 9` },
            ],
            result: { say: "Cumple las dos: las rectas se cortan en (2, 3)." },
          },
        ],
      },
    ],
  },

  /* 1 · Igualación: y = x + 4, y = −2x + 1 → (−1, 3). */
  {
    id: "e3e-sistemas-igualacion",
    setId: "e3e-sistemas",
    index: 1,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-igu-por-que",
            question: "¿Por qué se pueden igualar?",
            steps: [
              { say: "Vemos que las dos expresiones son iguales a y." },
              { say: "Usamos que si dos cosas valen lo mismo que y, valen lo mismo entre sí.", tex: String.raw`x + 4 = -2x + 1` },
            ],
            result: { say: "Las dos valen y, así que podemos igualarlas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-igu-3x",
            question: "¿Cómo sale 3x = −3?",
            steps: [
              { say: "Pasamos la −2x a la izquierda sumando.", tex: String.raw`x + 2x + 4 = 1` },
              { say: "Pasamos el 4 a la derecha restando.", tex: String.raw`3x = 1 - 4 = -3` },
            ],
            result: { say: "Las x a un lado y los números al otro." },
          },
          {
            id: "sis3-igu-negativa",
            question: "¿Puede salir x negativa?",
            steps: [
              { say: "Dividimos −3 entre 3.", tex: String.raw`x = \frac{-3}{3} = -1` },
              { say: "Aceptamos soluciones negativas, salvo que el problema hable de algo que no puede serlo." },
            ],
            result: { say: "Sí: x = −1 es una solución perfectamente válida." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-igu-cualquiera",
            question: "¿Sale lo mismo con la otra ecuación?",
            steps: [
              { say: "Sustituimos x = −1 en la segunda.", tex: String.raw`y = -2 \cdot (-1) + 1 = 2 + 1 = 3` },
            ],
            result: { say: "Sí: también da y = 3." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis3-igu-grafica",
            question: "¿Qué significa en la gráfica?",
            steps: [
              { say: "Dibujamos cada ecuación como una recta." },
              { say: "Buscamos el punto común a las dos: el corte, en (−1, 3)." },
            ],
            result: { say: "La solución es el punto donde se cortan las dos rectas." },
          },
        ],
      },
    ],
  },

  /* 2 · Reducción: 2x + 3y = 12, 4x − 3y = 6 → (3, 2). */
  {
    id: "e3e-sistemas-reduccion",
    setId: "e3e-sistemas",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-red-opuestos",
            question: "¿Qué quiere decir coeficientes opuestos?",
            steps: [
              { say: "Miramos los números delante de y: 3 y −3." },
              { say: "Vemos el mismo número con signo contrario: al sumarlos dan 0.", tex: String.raw`3y + (-3y) = 0` },
            ],
            result: { say: "Opuestos suman cero, así que la y desaparece." },
          },
          {
            id: "sis3-red-si-no",
            question: "¿Y si no fueran opuestos?",
            steps: [
              { say: "Multiplicamos una o las dos ecuaciones por un número hasta conseguirlo." },
              { say: "Por ejemplo, con 2y y 3y multiplicaríamos por 3 y por −2 para tener 6y y −6y." },
            ],
            result: { say: "Los preparamos multiplicando antes de sumar." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-red-sumar",
            question: "¿Cómo se suman dos ecuaciones?",
            steps: [
              { say: "Sumamos lo de la izquierda con lo de la izquierda y lo de la derecha con lo de la derecha.", tex: String.raw`(2x + 4x) + (3y - 3y) = 12 + 6` },
              { say: "Simplificamos.", tex: String.raw`6x = 18 \to x = 3` },
            ],
            result: { say: "Miembro a miembro: así la igualdad se mantiene." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-red-y",
            question: "¿Cómo sale y = 2?",
            steps: [
              { say: "Sustituimos x = 3 en la primera.", tex: String.raw`6 + 3y = 12` },
              { say: "Restamos 6 y dividimos entre 3.", tex: String.raw`3y = 6 \to y = 2` },
            ],
            result: { say: "Con x conocida, despejamos y." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis3-red-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [{ say: "Sustituimos (3, 2) en la segunda, que no hemos usado.", tex: String.raw`4 \cdot 3 - 3 \cdot 2 = 12 - 6 = 6` }],
            result: { say: "Da 6: es correcta." },
          },
        ],
      },
    ],
  },

  /* 3 · Paralelas: x + 2y = 4, 2x + 4y = 3 → sin solución. */
  {
    id: "e3e-sistemas-paralelas",
    setId: "e3e-sistemas",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-par-por-2",
            question: "¿Por qué multiplicamos por 2?",
            steps: [
              { say: "Vemos que los números de la segunda, 2 y 4, son el doble de los de la primera, 1 y 2." },
              { say: "Multiplicamos la primera por 2 para que se parezcan y poder compararlas.", tex: String.raw`2 \cdot (x + 2y) = 2 \cdot 4` },
            ],
            result: { say: "Para tener la misma parte izquierda en las dos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-par-8-y-3",
            question: "¿Por qué no puede ser 8 y 3 a la vez?",
            steps: [
              { say: "Tenemos la misma expresión, 2x + 4y, igualada a dos números distintos." },
              { say: "Restamos las dos ecuaciones y nos queda algo imposible.", tex: String.raw`0 = 5` },
            ],
            result: { say: "Una misma cuenta no puede dar dos resultados distintos." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-par-rectas",
            question: "¿Por qué son paralelas?",
            steps: [
              { say: "Despejamos y en las dos para ver su inclinación.", tex: String.raw`y = 2 - \frac{x}{2} \qquad y = \frac{3}{4} - \frac{x}{2}` },
              { say: "Vemos la misma inclinación pero distinta altura: nunca se cruzan." },
            ],
            result: { say: "Misma pendiente y distinto corte: paralelas, sin punto común." },
          },
          {
            id: "sis3-par-incompatible",
            question: "¿Qué es un sistema incompatible?",
            steps: [{ say: "Llamamos así a un sistema que no tiene ninguna solución." }],
            result: { say: "Incompatible = sin solución." },
          },
        ],
      },
    ],
  },

  /* 4 · Misma recta: x − y = 2, 3x − 3y = 6 → infinitas. */
  {
    id: "e3e-sistemas-misma-recta",
    setId: "e3e-sistemas",
    index: 4,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-mis-dividir",
            question: "¿Por qué dividimos entre 3?",
            steps: [
              { say: "Vemos que todos los números de la segunda son múltiplos de 3." },
              { say: "Dividimos todo entre 3.", tex: String.raw`\frac{3x}{3} - \frac{3y}{3} = \frac{6}{3} \to x - y = 2` },
            ],
            result: { say: "Al simplificar, sale exactamente la primera ecuación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-mis-coinciden",
            question: "¿Por qué las rectas coinciden?",
            steps: [
              { say: "Tenemos dos veces la misma ecuación: los mismos puntos la cumplen." },
              { say: "Al dibujarlas, vemos una justo encima de la otra." },
            ],
            result: { say: "Son la misma recta escrita de dos formas." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-mis-puntos",
            question: "¿Cómo se sacan esos puntos?",
            steps: [
              { say: "Despejamos y.", tex: String.raw`y = x - 2` },
              { say: "Damos valores a x y calculamos y.", tex: String.raw`x = 2 \to y = 0 \qquad x = 3 \to y = 1 \qquad x = 4 \to y = 2` },
            ],
            result: { say: "Cada valor de x da un punto, y hay infinitos." },
          },
          {
            id: "sis3-mis-indeterminado",
            question: "¿Qué significa compatible indeterminado?",
            steps: [
              { say: "Decimos compatible porque tiene solución." },
              { say: "Añadimos indeterminado porque no es una sola: hay infinitas." },
            ],
            result: { say: "Tiene solución, pero infinitas." },
          },
        ],
      },
    ],
  },

  /* 5 · Mezcla de café: x + y = 20, 8x + 12y = 192 → 12 kg y 8 kg. */
  {
    id: "e3e-sistemas-cafe",
    setId: "e3e-sistemas",
    index: 5,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-caf-dos-letras",
            question: "¿Por qué dos incógnitas?",
            steps: [
              { say: "Nos preguntan dos cantidades: los kilos de cada tipo de café." },
              { say: "Usamos una letra para cada una: x el barato, y el caro." },
            ],
            result: { say: "Dos cosas que buscar, dos letras." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-caf-192",
            question: "¿De dónde sale el 192?",
            steps: [{ say: "Calculamos lo que cuestan los 20 kg de mezcla.", tex: String.raw`20 \cdot 9{,}60 = 192` }],
            result: { say: "Es el precio total de la mezcla: 192 €." },
          },
          {
            id: "sis3-caf-8x",
            question: "¿Por qué 8x + 12y?",
            steps: [
              { say: "Calculamos lo que cuesta cada parte: kilos por precio del kilo." },
              { say: "Sumamos 8x del barato y 12y del caro: nos da el precio de la mezcla.", tex: String.raw`8x + 12y = 192` },
            ],
            result: { say: "El dinero no cambia al mezclar: la suma de las partes es el total." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-caf-4y",
            question: "¿Cómo sale 4y = 32?",
            steps: [
              { say: "Quitamos el paréntesis.", tex: String.raw`160 - 8y + 12y = 192` },
              { say: "Juntamos las y y pasamos el 160.", tex: String.raw`4y = 192 - 160 = 32` },
              { say: "Dividimos entre 4.", tex: String.raw`y = 8` },
            ],
            result: { say: "Del caro se usan 8 kg." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis3-caf-x",
            question: "¿Cómo sale x = 12?",
            steps: [{ say: "Usamos x = 20 − y.", tex: String.raw`x = 20 - 8 = 12` }],
            result: { say: "Del barato, 12 kg." },
          },
          {
            id: "sis3-caf-sentido",
            question: "¿Tiene sentido que haya más del barato?",
            steps: [
              { say: "Miramos el precio de la mezcla, 9,60 €: está más cerca de 8 que de 12." },
              { say: "Deducimos que tiene que llevar más café barato." },
            ],
            result: { say: "Sí: la mezcla sale barata porque lleva más del barato." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sis3-caf-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [
              { say: "Sumamos los kilos.", tex: String.raw`12 + 8 = 20` },
              { say: "Calculamos el dinero.", tex: String.raw`8 \cdot 12 + 12 \cdot 8 = 96 + 96 = 192` },
            ],
            result: { say: "Cumple las dos condiciones." },
          },
        ],
      },
    ],
  },
];
