import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-decimales`
 * (`src/components/lesson/notebook/ejercicios/eso1/DecimalesEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_DECIMALES: ExerciseDoubts[] = [
  // 1 · 3,407: 3 U, 4 d, 0 c, 7 m.
  {
    id: "e1e-decimales-ordenes",
    setId: "e1e-decimales",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-ord-coma",
            question: "¿Para qué sirve la coma?",
            steps: [
              { say: "Separamos con ella la parte entera de los trozos más pequeños que la unidad." },
            ],
            result: { say: "A la izquierda, unidades enteras; a la derecha, partes de unidad." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-ord-nombres",
            question: "¿Qué son décimas, centésimas y milésimas?",
            steps: [
              { say: "Partimos la unidad en 10 trozos: cada uno es una décima." },
              { say: "Partimos en 100: centésimas. En 1 000: milésimas." },
            ],
            result: { say: "Primera cifra tras la coma, décimas; segunda, centésimas; tercera, milésimas." },
          },
          {
            id: "dec1-ord-cero",
            question: "¿Para qué está el 0 si no vale nada?",
            steps: [
              { say: "Lo usamos para guardar el sitio de las centésimas." },
              { say: "Lo quitamos y vemos que el número cambia: 3,47 no es 3,407." },
            ],
            result: { say: "El 0 del medio no se puede quitar." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-ord-descomponer",
            question: "¿Por qué 7 milésimas es 0,007?",
            steps: [
              { say: "Colocamos el 7 en la tercera posición tras la coma y rellenamos con ceros." },
            ],
            result: { say: "0,007 son 7 milésimas." },
          },
        ],
      },
    ],
  },

  // 2 · 2,48 < 2,5 < 2,503.
  {
    id: "e1e-decimales-ordenar",
    setId: "e1e-decimales",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-ordn-ceros",
            question: "¿Por qué se pueden añadir ceros al final?",
            steps: [
              { say: "Vemos que 2,5 y 2,500 son lo mismo: 5 décimas son 500 milésimas." },
            ],
            result: { say: "Los ceros al final de los decimales no cambian el número." },
          },
          {
            id: "dec1-ordn-trampa",
            question: "¿No es 2,48 mayor que 2,5 porque 48 es más que 5?",
            steps: [
              { say: "Comparamos las décimas: 2,48 tiene 4 y 2,5 tiene 5." },
              { say: "Vemos que gana el de más décimas, aunque tenga menos cifras." },
            ],
            result: { say: "No: 2,48 es menor que 2,5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-ordn-enteros",
            question: "¿Por qué ahora se pueden comparar como enteros?",
            steps: [
              { say: "Con tres decimales todos, contamos milésimas: 480, 500 y 503." },
            ],
            result: { say: "Con las mismas cifras decimales, comparar es fácil." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-ordn-quitar",
            question: "¿Por qué quitamos los ceros al final?",
            steps: [
              { say: "Escribimos los números como venían en el enunciado." },
            ],
            result: { say: "Los ceros solo ayudaban a comparar." },
          },
        ],
      },
    ],
  },

  // 3 · 12,5 − 3,78 = 8,72.
  {
    id: "e1e-decimales-restar",
    setId: "e1e-decimales",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-res-coma",
            question: "¿Por qué coma debajo de coma?",
            steps: [
              { say: "Restamos décimas con décimas y centésimas con centésimas, como unidades con unidades." },
            ],
            result: { say: "Así cada cifra queda en su columna." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-res-llevar",
            question: "¿Cómo se hace la resta?",
            steps: [
              { say: "Empezamos por las centésimas: a 0 no le podemos quitar 8; pedimos una décima.", tex: String.raw`10 - 8 = 2` },
              { say: "En las décimas nos queda 4: tampoco le podemos quitar 7; pedimos una unidad.", tex: String.raw`14 - 7 = 7` },
              { say: "En las unidades nos queda 11.", tex: String.raw`11 - 3 = 8` },
            ],
            result: { say: "Nos queda 8,72." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-res-comprobar",
            question: "¿Por qué se comprueba sumando?",
            steps: [
              { say: "Usamos que sumar deshace la resta: si sale el número de partida, está bien." },
            ],
            result: { say: "8,72 + 3,78 = 12,50." },
          },
        ],
      },
    ],
  },

  // 4 · 2,4 · 1,5 = 3,6.
  {
    id: "e1e-decimales-multiplicar",
    setId: "e1e-decimales",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-mul-sin-coma",
            question: "¿Por qué podemos olvidarnos de las comas?",
            steps: [
              { say: "Multiplicamos 24 · 15, que es 10 · 10 = 100 veces más grande." },
              { say: "Lo arreglamos al final, colocando la coma." },
            ],
            result: { say: "Primero multiplicamos y luego colocamos la coma." },
          },
          {
            id: "dec1-mul-360",
            question: "¿Cómo sale 360?",
            steps: [
              { say: "Partimos 15 en 10 y 5.", tex: String.raw`24 \cdot 10 = 240 \qquad 24 \cdot 5 = 120` },
              { say: "Sumamos.", tex: String.raw`240 + 120 = 360` },
            ],
            result: { say: "24 · 15 = 360." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-mul-cifras",
            question: "¿Por qué dos cifras decimales?",
            steps: [
              { say: "Contamos los decimales de cada factor: 1 en 2,4 y 1 en 1,5." },
              { say: "Sumamos: 2 cifras decimales en el resultado." },
            ],
            result: { say: "Se ponen tantos decimales como tengan los dos factores juntos." },
          },
          {
            id: "dec1-mul-estimar",
            question: "¿Cómo sé que 3,6 tiene sentido?",
            steps: [
              { say: "Redondeamos: 2 · 2 = 4, más o menos." },
            ],
            result: { say: "3,6 está cerca de 4: tiene sentido." },
          },
        ],
      },
    ],
  },

  // 5 · 7,2 : 0,03 = 240.
  {
    id: "e1e-decimales-dividir",
    setId: "e1e-decimales",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-div-100",
            question: "¿Por qué por 100?",
            steps: [
              { say: "Miramos el divisor: 0,03 tiene dos decimales." },
              { say: "Multiplicamos por 100 para que se convierta en 3, sin coma." },
              { say: "Multiplicamos también el 7,2: nos queda 720." },
            ],
            result: { say: "Tantos ceros como decimales tiene el divisor." },
          },
          {
            id: "dec1-div-igual",
            question: "¿Por qué no cambia el resultado?",
            steps: [
              { say: "Lo vemos con un ejemplo: 6 : 2 = 3 y 60 : 20 = 3." },
            ],
            result: { say: "Multiplicar los dos por lo mismo no cambia el cociente." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-div-cuenta",
            question: "¿Cómo sale 240?",
            steps: [
              { say: "Dividimos 72 entre 3: nos da 24." },
              { say: "Añadimos el cero que nos quedaba." },
            ],
            result: { say: "720 : 3 = 240." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-div-grande",
            question: "¿Cómo puede dar más que 7,2?",
            steps: [
              { say: "Nos preguntamos cuántas veces cabe 0,03 en 7,2: como es muy pequeño, cabe muchas veces." },
            ],
            result: { say: "Dividir entre un número menor que 1 da un resultado mayor." },
          },
        ],
      },
    ],
  },

  // 6 · (13,50 + 2 · 1,95) : 3 = 5,80.
  {
    id: "e1e-decimales-medias",
    setId: "e1e-decimales",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dec1-med-refrescos",
            question: "¿Cómo se hace 2 · 1,95?",
            steps: [
              { say: "Sumamos 1,95 dos veces: 1,95 + 1,95." },
              { say: "O redondeamos: 2 · 2 = 4 y quitamos 2 · 0,05 = 0,10." },
            ],
            result: { say: "Los refrescos cuestan 3,90 €." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dec1-med-sumar",
            question: "¿Cómo sale 17,40?",
            steps: [
              { say: "Sumamos con la coma alineada: 13,50 + 3,90." },
              { say: "Las décimas suman 14: escribimos 4 y nos llevamos 1." },
            ],
            result: { say: "Todo junto cuesta 17,40 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dec1-med-dividir",
            question: "¿Cómo se divide 17,40 entre 3?",
            steps: [
              { say: "Dividimos la parte entera: 17 : 3 = 5 y sobran 2." },
              { say: "Ponemos la coma y bajamos el 4: 24 : 3 = 8." },
              { say: "Bajamos el 0: 0 : 3 = 0." },
            ],
            result: { say: "Cada uno paga 5,80 €." },
          },
          {
            id: "dec1-med-comprobar",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Multiplicamos lo que paga cada uno por 3.", tex: String.raw`5{,}80 \cdot 3 = 17{,}40` },
            ],
            result: { say: "Sale el total: está bien." },
          },
        ],
      },
    ],
  },
];
