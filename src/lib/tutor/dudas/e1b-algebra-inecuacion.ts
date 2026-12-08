import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Álgebra · ejercicio 3, «Inecuación de segundo grado»:
 * x² − 4x + 3 ≥ 0, raíces 1 y 3, solución (−∞, 1] ∪ [3, +∞).
 */
export const DUDAS_E1B_ALGEBRA_INECUACION: ExerciseDoubts = {
  id: "e1b-algebra-inecuacion",
  setId: "e1b-algebra",
  index: 2,
  course: "1.º de Bachillerato",
  sections: [
    {
      at: "enunciado",
      doubts: [
        {
          id: "inecuacion-que-piden",
          question: "¿Qué nos piden exactamente?",
          steps: [
            {
              say: "Leemos el signo: buscamos los x que hacen la expresión mayor o igual que 0.",
              tex: String.raw`x^2 - 4x + 3 \ge 0`,
            },
            {
              say: "Probamos un valor para verlo: con x = 0 sale 3, que sí vale.",
              tex: String.raw`0 - 0 + 3 = 3 \ge 0`,
            },
            {
              say: "Probamos otro: con x = 2 sale −1, que no vale.",
              tex: String.raw`4 - 8 + 3 = -1`,
              note: "En una ecuación buscamos unos pocos números; en una inecuación suelen salir tramos enteros de la recta.",
            },
          ],
          result: { say: "Nos piden todos los x que cumplen la desigualdad: la respuesta es un conjunto de tramos." },
        },
      ],
    },
    {
      at: 1,
      doubts: [
        {
          id: "inecuacion-por-que-raices",
          question: "¿Por qué calculamos las raíces si no es una ecuación?",
          steps: [
            {
              say: "Pensamos en cómo cambia de signo la expresión: para pasar de positivo a negativo tiene que valer 0.",
              note: "Es como la temperatura: para pasar de 5° a −3° tiene que pasar por 0°.",
            },
            {
              say: "Buscamos esos puntos, que son las raíces.",
              tex: String.raw`x^2 - 4x + 3 = 0 \to x = 1,\ x = 3`,
            },
            {
              say: "Entre una raíz y la siguiente el signo no cambia, así que nos basta un valor por tramo.",
              tex: String.raw`(-\infty,\ 1) \quad (1,\ 3) \quad (3,\ +\infty)`,
            },
          ],
          result: { say: "Las raíces son las fronteras donde el signo puede cambiar; parten la recta en tres tramos." },
        },
        {
          id: "inecuacion-como-salen-1-y-3",
          question: "¿Cómo salen 1 y 3?",
          steps: [
            {
              say: "Aplicamos la fórmula con a = 1, b = −4 y c = 3.",
              tex: String.raw`x = \frac{4 \pm \sqrt{16 - 12}}{2} = \frac{4 \pm 2}{2}`,
            },
            { say: "Separamos el más y el menos.", tex: String.raw`x = \frac{6}{2} = 3 \qquad x = \frac{2}{2} = 1` },
            {
              say: "Comprobamos factorizando: dos números que suman 4 y multiplican 3.",
              tex: String.raw`x^2 - 4x + 3 = (x - 1)(x - 3)`,
            },
          ],
          result: { say: "Las raíces son 1 y 3.", tex: String.raw`x = 1,\ x = 3` },
        },
      ],
    },
    {
      at: 2,
      doubts: [
        {
          id: "inecuacion-por-que-arriba",
          question: "¿Cómo sé que la parábola abre hacia arriba?",
          steps: [
            { say: "Miramos el número que acompaña a x²: aquí es 1, positivo.", tex: String.raw`1 \cdot x^2 - 4x + 3` },
            {
              say: "Recordamos la regla: si es positivo, la parábola abre hacia arriba, como una U.",
              note: "Si fuera negativo abriría hacia abajo, como una ∩, y los signos de los tramos se darían la vuelta.",
            },
            {
              say: "Vemos que una U que corta el eje en 1 y en 3 queda por debajo solo entre los dos cortes.",
            },
          ],
          result: { say: "Coeficiente de x² positivo: abre hacia arriba, y es positiva fuera de las raíces." },
        },
        {
          id: "inecuacion-sin-parabola",
          question: "¿Y si no me acuerdo de la parábola?",
          steps: [
            { say: "Elegimos un número de cada tramo y sustituimos. Empezamos con x = 0.", tex: String.raw`0 - 0 + 3 = 3 > 0` },
            { say: "Probamos x = 2, del tramo del medio.", tex: String.raw`4 - 8 + 3 = -1 < 0` },
            { say: "Probamos x = 4, del último tramo.", tex: String.raw`16 - 16 + 3 = 3 > 0` },
          ],
          result: {
            say: "Positiva en el primer y el último tramo, negativa en el del medio: lo mismo que dice la parábola.",
          },
        },
      ],
    },
    {
      at: 3,
      doubts: [
        {
          id: "inecuacion-corchetes",
          question: "¿Por qué corchete en el 1 y el 3 y paréntesis en el infinito?",
          steps: [
            {
              say: "Recordamos que el corchete significa que el extremo entra en la solución.",
              tex: String.raw`1 - 4 + 3 = 0 \ge 0`,
              note: "En el 1 la expresión vale 0, y la desigualdad admite el 0 porque es «mayor o igual».",
            },
            {
              say: "Usamos paréntesis en el infinito porque no es un número: no podemos incluirlo.",
              tex: String.raw`(-\infty,\ 1] \qquad [3,\ +\infty)`,
            },
          ],
          result: {
            say: "Corchete si el extremo cumple la desigualdad; el infinito siempre con paréntesis.",
            tex: String.raw`(-\infty,\ 1] \cup [3,\ +\infty)`,
          },
        },
        {
          id: "inecuacion-union",
          question: "¿Qué significa el símbolo de la U entre los dos tramos?",
          steps: [
            {
              say: "Leemos el símbolo como «unión»: juntamos los dos tramos en un solo conjunto.",
              tex: String.raw`A \cup B`,
            },
            {
              say: "Lo usamos porque la solución son dos trozos separados de la recta.",
              tex: String.raw`(-\infty,\ 1] \cup [3,\ +\infty)`,
            },
          ],
          result: { say: "La solución es cualquier x del primer tramo o del segundo." },
        },
      ],
    },
    {
      at: "resultado",
      doubts: [
        {
          id: "inecuacion-estricta",
          question: "¿Qué cambiaría si fuera solo «mayor que» 0?",
          steps: [
            { say: "Cambiamos el signo por uno estricto.", tex: String.raw`x^2 - 4x + 3 > 0` },
            { say: "Vemos que ahora el 1 y el 3 ya no valen, porque en ellos la expresión es 0 y 0 no es mayor que 0." },
            { say: "Cambiamos los corchetes por paréntesis.", tex: String.raw`(-\infty,\ 1) \cup (3,\ +\infty)` },
          ],
          result: { say: "Los tramos son los mismos; solo se quedan fuera las dos raíces." },
        },
      ],
    },
  ],
};
