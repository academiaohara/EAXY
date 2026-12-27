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
    index: 4,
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
    index: 5,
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
    index: 8,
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
    index: 9,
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
  {
    id: "e3e-sistemas-suma-diferencia",
    setId: "e3e-sistemas",
    index: 2,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-sd-mayor",
            question: "¿Por qué x es el mayor?",
            steps: [
              { say: "Restamos el mayor menos el menor para que la diferencia salga positiva, 38." },
            ],
            result: { say: "x − y = 38 con x el mayor." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-sd-reduccion",
            question: "¿Por qué se suman las ecuaciones?",
            steps: [
              { say: "Vemos que y lleva signos opuestos en las dos: al sumarlas se anula." },
            ],
            result: { say: "Es el método de reducción." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-sd-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos 94 + 56 = 150 y restamos 94 − 56 = 38." },
            ],
            result: { say: "Cumplen las dos condiciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-sistemas-librero",
    setId: "e3e-sistemas",
    index: 3,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-lib-dos",
            question: "¿Por qué dos ecuaciones?",
            steps: [
              { say: "Tenemos dos incógnitas, así que necesitamos dos datos: el número de libros y el dinero." },
            ],
            result: { say: "Una ecuación por cada dato." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-lib-sustitucion",
            question: "¿Por qué despejamos y en la primera?",
            steps: [
              { say: "Elegimos la ecuación más sencilla: en x + y = 40 despejamos sin fracciones." },
            ],
            result: { say: "Es el método de sustitución." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-lib-signo",
            question: "¿Por qué −25x?",
            steps: [
              { say: "Multiplicamos 25 por cada término del paréntesis: 25 · 40 = 1 000 y 25 · (−x) = −25x." },
            ],
            result: { say: "30x − 25x = 5x." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis3-lib-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos 18 · 30 + 22 · 25 = 540 + 550 = 1 090." },
            ],
            result: { say: "Coincide con lo que saca." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-sistemas-botellas",
    setId: "e3e-sistemas",
    index: 6,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-bot-litros",
            question: "¿Por qué 1,5x?",
            steps: [
              { say: "Multiplicamos las botellas por los litros de cada una: x botellas de 1,5 L llevan 1,5x litros." },
            ],
            result: { say: "La segunda ecuación cuenta litros." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-bot-y",
            question: "¿De dónde sale 1 000 − x?",
            steps: [
              { say: "Despejamos y en la primera ecuación: y = 1 000 − x." },
            ],
            result: { say: "Lo sustituimos en la segunda." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-bot-reducir",
            question: "¿Por qué −0,5x?",
            steps: [
              { say: "Juntamos 1,5x − 2x = −0,5x." },
              { say: "Pasamos el 1 700 y el 2 000: 0,5x = 300." },
            ],
            result: { say: "x = 300 : 0,5 = 600." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis3-bot-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos los litros: 600 · 1,5 + 400 · 2 = 900 + 800 = 1 700." },
            ],
            result: { say: "Coincide." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-sistemas-instituto",
    setId: "e3e-sistemas",
    index: 7,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-ins-porcentaje",
            question: "¿Por qué 0,45x?",
            steps: [
              { say: "Calculamos el 45 % de los x estudiantes de ESO: multiplicamos por 0,45." },
            ],
            result: { say: "0,45x son las chicas de ESO." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-ins-sustituir",
            question: "¿Por qué sustituimos y?",
            steps: [
              { say: "Despejamos y en la ecuación sencilla y la llevamos a la otra: así nos queda solo x." },
            ],
            result: { say: "Una ecuación con una incógnita." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-ins-220",
            question: "¿De dónde sale 220?",
            steps: [
              { say: "Multiplicamos 0,55 · 400 = 220." },
              { say: "Juntamos 0,45x − 0,55x = −0,10x." },
            ],
            result: { say: "220 − 0,10x = 190." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis3-ins-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos las chicas: 0,45 · 300 + 0,55 · 100 = 135 + 55 = 190." },
            ],
            result: { say: "Coincide." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-sistemas-madre-hijo",
    setId: "e3e-sistemas",
    index: 10,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-mad-menos10",
            question: "¿Por qué los dos con −10?",
            steps: [
              { say: "Retrocedemos 10 años para los dos: cada uno tenía 10 años menos." },
              { say: "Ponemos y − 10 entre paréntesis porque lo multiplicamos entero por 5." },
            ],
            result: { say: "x − 10 = 5(y − 10)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-mad-40",
            question: "¿Por qué −40?",
            steps: [
              { say: "Pasamos el −10 al otro lado sumando: −50 + 10 = −40." },
            ],
            result: { say: "x = 5y − 40." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-mad-sustituir",
            question: "¿Dónde sustituimos?",
            steps: [
              { say: "Llevamos x = 5y − 40 a la otra ecuación, x + y = 62." },
            ],
            result: { say: "6y − 40 = 62, y = 17." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis3-mad-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos las edades de hace 10 años: 35 y 7." },
              { say: "Comprobamos 5 · 7 = 35." },
            ],
            result: { say: "Cumple la condición." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-sistemas-division",
    setId: "e3e-sistemas",
    index: 11,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-div-prueba",
            question: "¿Por qué sirve esa igualdad?",
            steps: [
              { say: "Comprobamos una división así: el divisor por el cociente, más el resto, da el dividendo." },
              { say: "Lo vemos con un ejemplo: 17 : 5 da 3 y resto 2, y 5 · 3 + 2 = 17." },
            ],
            result: { say: "La usamos como ecuación." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-div-cual",
            question: "¿Cuál es el dividendo?",
            steps: [
              { say: "Leemos que dividimos el mayor entre el menor: el mayor es el dividendo." },
            ],
            result: { say: "x = 3y + 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-div-4y",
            question: "¿Por qué 4y?",
            steps: [
              { say: "Sumamos 3y + y = 4y y pasamos el 2 restando: 4y = 48." },
            ],
            result: { say: "y = 12." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis3-div-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Dividimos 38 : 12: cabe 3 veces (36) y sobran 2." },
              { say: "Sumamos 38 + 12 = 50." },
            ],
            result: { say: "Cumple las dos condiciones." },
          },
        ],
      },
    ],
  },
  {
    id: "e3e-sistemas-cazadora",
    setId: "e3e-sistemas",
    index: 12,
    course: "3.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sis3-caz-130",
            question: "¿Por qué sumamos 108 y 22?",
            steps: [
              { say: "Separamos el precio original en dos partes: lo que pagamos y lo que nos ahorramos." },
            ],
            result: { say: "Sin rebaja, todo costaba 130 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sis3-caz-ahorro",
            question: "¿Por qué el ahorro es 0,20x + 0,10y?",
            steps: [
              { say: "Calculamos lo que nos rebajan de cada prenda: un 20 % de x y un 10 % de y." },
            ],
            result: { say: "Su suma es el ahorro, 22 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sis3-caz-reducir",
            question: "¿Cómo sale 0,10x = 9?",
            steps: [
              { say: "Multiplicamos 0,10 · 130 = 13 y juntamos 0,20x − 0,10x = 0,10x." },
              { say: "Restamos 22 − 13 = 9." },
            ],
            result: { say: "x = 90." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sis3-caz-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos lo que pagamos: 90 · 0,8 + 40 · 0,9 = 72 + 36 = 108." },
            ],
            result: { say: "Coincide con lo pagado." },
          },
        ],
      },
    ],
  },
];
