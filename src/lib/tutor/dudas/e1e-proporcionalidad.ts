import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º ESO: dudas de alumno de cada ejercicio del cuaderno `e1e-proporcionalidad`
 * (`src/components/lesson/notebook/ejercicios/eso1/ProporcionalidadEjercicios.tsx`). Una entrada por ejercicio, con
 * `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E1E_PROPORCIONALIDAD: ExerciseDoubts[] = [
  {
    id: "e1e-proporcionalidad-unidad",
    setId: "e1e-proporcionalidad",
    index: 0,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop1e-uni-proporcion",
            question: "¿Por qué el precio va en proporción al peso?",
            steps: [{ say: "Pensamos que cada kilo cuesta lo mismo: el doble de kilos, el doble de dinero." }],
            result: { say: "Es proporcionalidad directa." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop1e-uni-por-que-1",
            question: "¿Para qué calcular lo que cuesta 1 kg?",
            steps: [{ say: "Conocemos el precio de 1 kg y ya podemos calcular el de cualquier cantidad." }],
            result: { say: "Reducir a la unidad facilita el resto." },
          },
          {
            id: "prop1e-uni-dividir",
            question: "¿Cómo se divide 4,50 entre 3?",
            steps: [{ say: "Pasamos a céntimos: 450 entre 3 son 150 céntimos." }],
            result: { say: "1,50 € el kilo." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop1e-uni-multiplicar",
            question: "¿Cómo sale 7,50?",
            steps: [{ say: "Sumamos 5 veces 1,50: 1,50, 3, 4,50, 6, 7,50." }],
            result: { say: "5 · 1,50 = 7,50 €." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop1e-uni-comprobar",
            question: "¿Cómo compruebo el resultado?",
            steps: [{ say: "Vemos que 5 kg son algo menos del doble de 3 kg, y 7,50 € es algo menos del doble de 4,50 €." }],
            result: { say: "La proporción encaja." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-proporcionalidad-regla-tres",
    setId: "e1e-proporcionalidad",
    index: 1,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop1e-r3-que-es",
            question: "¿Qué es una regla de tres?",
            steps: [{ say: "Usamos tres datos conocidos para calcular el cuarto, cuando las magnitudes son proporcionales." }],
            result: { say: "Es una forma de resolver problemas de proporcionalidad." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop1e-r3-x",
            question: "¿Qué es la x?",
            steps: [{ say: "Llamamos x a lo que no sabemos: los litros para 350 km." }],
            result: { say: "La x es la incógnita." },
          },
          {
            id: "prop1e-r3-colocar",
            question: "¿Cómo se colocan los números?",
            steps: [{ say: "Ponemos los kilómetros arriba y los litros abajo, en el mismo orden en las dos fracciones." }],
            result: { say: "Cada magnitud en su sitio, en las dos fracciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop1e-r3-cruz",
            question: "¿Qué es multiplicar en cruz?",
            steps: [{ say: "Multiplicamos los dos números que están en diagonal y dividimos entre el que queda frente a la x." }],
            result: { say: "6 por 350 entre 100." },
          },
          {
            id: "prop1e-r3-unidad",
            question: "¿Se puede hacer reduciendo a la unidad?",
            steps: [{ say: "Calculamos lo que gasta en 1 km y multiplicamos por 350.", tex: String.raw`6 : 100 = 0{,}06 \qquad 0{,}06 \cdot 350 = 21` }],
            result: { say: "Sí: sale lo mismo." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop1e-r3-atajo",
            question: "¿Hay un atajo?",
            steps: [{ say: "Vemos que 350 km son 3 veces y media 100 km.", tex: String.raw`6 \cdot 3{,}5 = 21` }],
            result: { say: "21 L." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-proporcionalidad-porcentaje",
    setId: "e1e-proporcionalidad",
    index: 2,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop1e-por-que-es",
            question: "¿Qué significa un 15 %?",
            steps: [{ say: "Leemos «15 de cada 100»." }],
            result: { say: "Un porcentaje es una fracción con denominador 100." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop1e-por-fraccion",
            question: "¿Por qué el 100 va abajo?",
            steps: [{ say: "Partimos la cantidad en 100 partes y cogemos 15." }],
            result: { say: "Por eso es 15/100." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop1e-por-cuenta",
            question: "¿Cómo sale 1 200?",
            steps: [{ say: "Multiplicamos 15 por 80." }],
            result: { say: "15 · 80 = 1 200, y entre 100 da 12." },
          },
          {
            id: "prop1e-por-atajo",
            question: "¿Hay una forma de cabeza?",
            steps: [{ say: "Calculamos el 10 %, que es 8, y el 5 %, su mitad, 4.", tex: String.raw`8 + 4 = 12` }],
            result: { say: "10 % + 5 % = 15 %." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop1e-por-menor",
            question: "¿Por qué el resultado es menor que 80?",
            steps: [{ say: "Cogemos solo una parte, 15 de cada 100." }],
            result: { say: "Un porcentaje menor que 100 da menos que la cantidad." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-proporcionalidad-rebajas",
    setId: "e1e-proporcionalidad",
    index: 3,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop1e-reb-descuento",
            question: "¿Qué es un descuento del 25 %?",
            steps: [{ say: "Quitamos del precio 25 € de cada 100." }],
            result: { say: "Nos rebajan una cuarta parte del precio." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop1e-reb-cuarto",
            question: "¿Por qué el 25 % es un cuarto?",
            steps: [{ say: "Simplificamos 25/100.", tex: String.raw`\frac{25}{100} = \frac{1}{4}` }],
            result: { say: "Un cuarto de 24 son 6." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop1e-reb-restar",
            question: "¿Por qué se resta?",
            steps: [{ say: "Quitamos el descuento al precio: pagamos menos." }],
            result: { say: "Precio menos descuento: 18 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prop1e-reb-075",
            question: "¿Por qué 0,75?",
            steps: [{ say: "Restamos 100 − 25 = 75: pagamos el 75 %, que en decimal es 0,75." }],
            result: { say: "Una sola cuenta da el precio final." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop1e-reb-ahorro",
            question: "¿Cuánto me ahorro?",
            steps: [{ say: "Miramos el descuento: 6 €." }],
            result: { say: "6 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-proporcionalidad-subida",
    setId: "e1e-proporcionalidad",
    index: 4,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop1e-sub-sube",
            question: "¿Subir un 10 % es sumar 10 €?",
            steps: [{ say: "Calculamos el 10 % de 40, que es 4 €, no 10 €." }],
            result: { say: "No: el 10 % depende del precio." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop1e-sub-10",
            question: "¿Cómo se calcula el 10 % rápido?",
            steps: [{ say: "Dividimos entre 10: movemos la coma un lugar." }],
            result: { say: "El 10 % de 40 es 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop1e-sub-sumar",
            question: "¿Por qué ahora se suma?",
            steps: [{ say: "Añadimos la subida al precio: es más caro." }],
            result: { say: "40 + 4 = 44 €." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prop1e-sub-110",
            question: "¿Por qué 1,10?",
            steps: [{ say: "Sumamos el precio entero, el 100 %, y la subida, el 10 %: el 110 %, que es 1,10." }],
            result: { say: "Multiplicar por 1,10 hace las dos cosas a la vez." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop1e-sub-vuelta",
            question: "Si luego baja un 10 %, ¿vuelve a 40 €?",
            steps: [{ say: "Calculamos el 10 % de 44, que es 4,40.", tex: String.raw`44 - 4{,}40 = 39{,}60` }],
            result: { say: "No: se queda en 39,60 €." },
          },
        ],
      },
    ],
  },
  {
    id: "e1e-proporcionalidad-que-porcentaje",
    setId: "e1e-proporcionalidad",
    index: 5,
    course: "1.º de ESO",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "prop1e-qp-diferente",
            question: "¿En qué se diferencia de los anteriores?",
            steps: [{ say: "Conocemos la parte y el total, y buscamos el porcentaje." }],
            result: { say: "Ahora el porcentaje es lo que no sabemos." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "prop1e-qp-orden",
            question: "¿Por qué 9 arriba y 25 abajo?",
            steps: [{ say: "Ponemos arriba la parte, los de gafas, y abajo el total de la clase." }],
            result: { say: "Parte entre total." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "prop1e-qp-por-4",
            question: "¿Por qué se multiplica por 4?",
            steps: [{ say: "Buscamos el número que lleva 25 hasta 100: 4." }],
            result: { say: "Arriba y abajo por 4: la fracción no cambia." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "prop1e-qp-decimal",
            question: "¿Y si el total no se puede llevar a 100?",
            steps: [{ say: "Dividimos y multiplicamos por 100.", tex: String.raw`9 : 25 = 0{,}36 \to 36\,\%` }],
            result: { say: "Esa forma sirve siempre." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "prop1e-qp-sin",
            question: "¿Qué porcentaje no lleva gafas?",
            steps: [{ say: "Restamos de 100.", tex: String.raw`100 - 36 = 64` }],
            result: { say: "El 64 %." },
          },
        ],
      },
    ],
  },
];
