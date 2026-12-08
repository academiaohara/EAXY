import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-enteros`
 * (`src/components/lesson/notebook/ejercicios/eso1/EnterosEjercicios.tsx`). Una entrada por ejercicio, con `index`
 * desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_ENTEROS: ExerciseDoubts[] = [
  // 1 · Ordenar −5, 3, 0, −8, 2.
  {
    id: "e1e-enteros-ordenar",
    setId: "e1e-enteros",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent1-ord-recta",
            question: "¿Por qué más a la izquierda es más pequeño?",
            steps: [
              { say: "Dibujamos la recta con el 0 en el centro: los positivos a la derecha, los negativos a la izquierda." },
              { say: "Avanzamos hacia la derecha y los números crecen; hacia la izquierda, bajan." },
            ],
            result: { say: "En la recta, el orden va de izquierda (menor) a derecha (mayor)." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent1-ord-negativos",
            question: "¿Por qué −8 es menor que −5, si 8 es más que 5?",
            steps: [
              { say: "Pensamos en deudas: deber 8 € es peor que deber 5 €." },
              { say: "O lo pensamos con temperaturas: −8 °C es más frío que −5 °C." },
            ],
            result: { say: "Con negativos, cuanto más lejos del 0, más pequeño." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent1-ord-simbolo",
            question: "¿Cómo se lee el símbolo <?",
            steps: [
              { say: "Lo leemos como «es menor que»: la parte abierta mira al número mayor." },
            ],
            result: { say: "−8 < −5 se lee «−8 es menor que −5»." },
          },
        ],
      },
    ],
  },

  // 2 · Termómetro: 9 − (−4) = 13.
  {
    id: "e1e-enteros-termometro",
    setId: "e1e-enteros",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent1-ter-restar",
            question: "¿Por qué se resta final menos inicial?",
            steps: [
              { say: "Queremos saber cuánto ha cambiado: restamos donde acaba menos donde empieza." },
              { say: "Lo vemos con números positivos: de 3 °C a 10 °C sube 10 − 3 = 7." },
            ],
            result: { say: "La variación es final menos inicial." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent1-ter-contar",
            question: "¿Puedo contarlo en el termómetro?",
            steps: [
              { say: "Subimos del −4 al 0: son 4 grados." },
              { say: "Subimos del 0 al 9: son 9 grados más." },
              { say: "Sumamos.", tex: String.raw`4 + 9 = 13` },
            ],
            result: { say: "Sí: sale lo mismo, 13 grados." },
          },
        ],
      },
    ],
  },

  // 3 · −7 + 12 − 9 + 3 = −1.
  {
    id: "e1e-enteros-sumas",
    setId: "e1e-enteros",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent1-sum-agrupar",
            question: "¿Por qué podemos juntar los negativos aparte?",
            steps: [
              { say: "Pensamos en ganar y perder dinero: el orden en que pasa no cambia el total." },
              { say: "Juntamos lo que perdemos y lo que ganamos.", tex: String.raw`-7 - 9 = -16 \qquad 12 + 3 = 15` },
            ],
            result: { say: "En una suma, el orden no importa." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent1-sum-signo",
            question: "¿Por qué el resultado es negativo?",
            steps: [
              { say: "Comparamos: perdemos 16 y ganamos 15." },
              { say: "Nos queda una pérdida de 1." },
            ],
            result: { say: "Gana el signo del que es más grande sin signo." },
          },
        ],
      },
    ],
  },

  // 4 · 8 − (3 − 10) + (−4 + 1) = 12.
  {
    id: "e1e-enteros-parentesis",
    setId: "e1e-enteros",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent1-par-3-10",
            question: "¿Por qué 3 − 10 da −7?",
            steps: [
              { say: "Empezamos en 3 y bajamos 10: pasamos el 0 y seguimos 7 más." },
            ],
            result: { say: "3 − 10 = −7." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent1-par-menos-menos",
            question: "¿Por qué menos por menos se hace más?",
            steps: [
              { say: "Pensamos en quitar una deuda de 7 €: es como si nos dieran 7 €." },
              { say: "Escribimos.", tex: String.raw`8 - (-7) = 8 + 7` },
            ],
            result: { say: "Restar un negativo es sumar." },
          },
          {
            id: "ent1-par-mas-menos",
            question: "¿Y por qué + (−3) es − 3?",
            steps: [
              { say: "Sumamos una deuda de 3: es perder 3." },
            ],
            result: { say: "Sumar un negativo es restar." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent1-par-final",
            question: "¿Cómo sale 12?",
            steps: [
              { say: "Sumamos 8 + 7 = 15 y restamos 3." },
            ],
            result: { say: "15 − 3 = 12." },
          },
        ],
      },
    ],
  },

  // 5 · (−6) · 4 : (−3) − (−2) · 5 = 18.
  {
    id: "e1e-enteros-signos",
    setId: "e1e-enteros",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "ent1-sig-orden",
            question: "¿Qué hago primero?",
            steps: [
              { say: "Hacemos multiplicaciones y divisiones antes que la resta." },
              { say: "Entre la multiplicación y la división del principio, vamos de izquierda a derecha." },
            ],
            result: { say: "Primero (−6) · 4 : (−3), luego (−2) · 5, y al final la resta." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "ent1-sig-distintos",
            question: "¿Por qué signos distintos dan negativo?",
            steps: [
              { say: "Vemos que (−6) · 4 es sumar −6 cuatro veces.", tex: String.raw`-6 - 6 - 6 - 6 = -24` },
            ],
            result: { say: "Más por menos, o menos por más, da menos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent1-sig-iguales",
            question: "¿Por qué menos entre menos da más?",
            steps: [
              { say: "Comprobamos al revés: 8 · (−3) = −24, justo el número que dividíamos." },
            ],
            result: { say: "Signos iguales dan más, también al dividir." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent1-sig-separado",
            question: "¿Por qué (−2) · 5 se hace aparte?",
            steps: [
              { say: "Vemos que va detrás de la resta: es otro bloque." },
              { say: "Lo calculamos antes de restar.", tex: String.raw`(-2) \cdot 5 = -10` },
            ],
            result: { say: "La resta separa la expresión en dos bloques." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "ent1-sig-final",
            question: "¿Por qué 8 − (−10) es 18?",
            steps: [
              { say: "Restamos un negativo, que es sumar.", tex: String.raw`8 + 10 = 18` },
            ],
            result: { say: "El resultado es 18." },
          },
        ],
      },
    ],
  },

  // 6 · Submarino: −120 + 45 − 70 + 30 = −115.
  {
    id: "e1e-enteros-submarino",
    setId: "e1e-enteros",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "ent1-sub-subir",
            question: "¿Por qué subir es sumar si sigue siendo negativo?",
            steps: [
              { say: "Medimos desde la superficie, que es el 0: bajo el agua es negativo." },
              { say: "Subimos, nos acercamos al 0: el número crece." },
              { say: "Calculamos.", tex: String.raw`-120 + 45 = -75` },
            ],
            result: { say: "Sigue bajo el agua, pero menos hondo: −75 m." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "ent1-sub-bajar",
            question: "¿Cómo se hace −75 − 70?",
            steps: [
              { say: "Bajamos aún más: sumamos las dos profundidades y dejamos el signo menos.", tex: String.raw`75 + 70 = 145` },
            ],
            result: { say: "−75 − 70 = −145." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "ent1-sub-final",
            question: "¿Cómo sale −115?",
            steps: [
              { say: "Subimos 30 desde −145: nos quedan 145 − 30 = 115 por debajo." },
            ],
            result: { say: "Queda a −115 m." },
          },
          {
            id: "ent1-sub-de-una",
            question: "¿Se puede hacer todo de una vez?",
            steps: [
              { say: "Juntamos lo que sube y lo que baja.", tex: String.raw`45 + 30 = 75 \qquad 75 - 70 = 5` },
              { say: "Nos queda que en total sube 5 m.", tex: String.raw`-120 + 5 = -115` },
            ],
            result: { say: "Sí: sube 5 m en total." },
          },
        ],
      },
    ],
  },
];
