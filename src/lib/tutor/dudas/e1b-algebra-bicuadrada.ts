import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Álgebra · ejercicio 2, «Ecuación bicuadrada»:
 * x⁴ − 5x² + 4 = 0, con t = x²: t = 4 y t = 1, luego x = ±2 y x = ±1.
 */
export const DUDAS_E1B_ALGEBRA_BICUADRADA: ExerciseDoubts = {
  id: "e1b-algebra-bicuadrada",
  setId: "e1b-algebra",
  index: 1,
  course: "1.º de Bachillerato",
  sections: [
    {
      at: "enunciado",
      doubts: [
        {
          id: "bicuadrada-que-es",
          question: "¿Qué tiene de especial una ecuación bicuadrada?",
          steps: [
            {
              say: "Miramos los exponentes de x: solo aparecen el 4, el 2 y el término sin x.",
              tex: String.raw`x^4 - 5x^2 + 4 = 0`,
            },
            {
              say: "Vemos que x⁴ es el cuadrado de x², así que todo se escribe con x².",
              tex: String.raw`x^4 = (x^2)^2`,
              note: "Por eso se llama «bi-cuadrada»: es una ecuación de segundo grado en x².",
            },
            {
              say: "Comparamos con una de segundo grado: tiene la misma forma, pero con x² donde iría x.",
              tex: String.raw`(x^2)^2 - 5\,(x^2) + 4 = 0`,
            },
          ],
          result: {
            say: "Es de grado 4, pero solo con potencias pares: la resolvemos como una de segundo grado.",
          },
        },
      ],
    },
    {
      at: 1,
      doubts: [
        {
          id: "bicuadrada-por-que-t",
          question: "¿Por qué podemos cambiar x² por t?",
          steps: [
            { say: "Llamamos t a x²: es solo un nombre nuevo para la misma cantidad.", tex: String.raw`t = x^2` },
            { say: "Sustituimos: x⁴ pasa a ser t², porque x⁴ = (x²)².", tex: String.raw`x^4 = (x^2)^2 = t^2` },
            {
              say: "Nos queda una ecuación de segundo grado en t, que ya sabemos resolver.",
              tex: String.raw`t^2 - 5t + 4 = 0`,
              note: {
                q: "¿Y ya está?",
                a: "No: al final hay que volver a x. Lo que buscamos son valores de x, no de t.",
              },
            },
          ],
          result: { say: "El cambio t = x² convierte la ecuación de grado 4 en una de grado 2.", tex: String.raw`t^2 - 5t + 4 = 0` },
        },
        {
          id: "bicuadrada-sin-cambio",
          question: "¿Hace falta el cambio de variable o podemos hacerlo sin él?",
          steps: [
            {
              say: "Probamos a resolverla directamente: no hay fórmula sencilla para grado 4.",
              note: "Existe una fórmula general para grado 4, pero es larguísima y no se usa en clase.",
            },
            {
              say: "También podemos buscar raíces por Ruffini, probando divisores de 4.",
              tex: String.raw`\pm 1,\ \pm 2,\ \pm 4`,
            },
            {
              say: "Con el cambio de variable nos ahorramos ese tanteo y vamos directos.",
              tex: String.raw`t^2 - 5t + 4 = 0`,
            },
          ],
          result: { say: "No es obligatorio, pero el cambio t = x² es el camino más corto en las bicuadradas." },
        },
      ],
    },
    {
      at: 2,
      doubts: [
        {
          id: "bicuadrada-de-donde-4-y-1",
          question: "¿De dónde salen t = 4 y t = 1?",
          steps: [
            {
              say: "Aplicamos la fórmula de la ecuación de segundo grado con a = 1, b = −5 y c = 4.",
              tex: String.raw`t = \frac{5 \pm \sqrt{25 - 16}}{2}`,
            },
            { say: "Calculamos la raíz: 25 − 16 = 9, y la raíz de 9 es 3.", tex: String.raw`t = \frac{5 \pm 3}{2}` },
            {
              say: "Separamos el más y el menos.",
              tex: String.raw`t = \frac{8}{2} = 4 \qquad t = \frac{2}{2} = 1`,
            },
          ],
          result: { say: "Las dos soluciones en t son 4 y 1.", tex: String.raw`t = 4,\ t = 1` },
        },
        {
          id: "bicuadrada-factorizar-t",
          question: "¿Se puede sacar sin la fórmula?",
          steps: [
            {
              say: "Buscamos dos números que sumen 5 y multipliquen 4.",
              tex: String.raw`4 + 1 = 5 \qquad 4 \cdot 1 = 4`,
            },
            { say: "Escribimos la ecuación como producto.", tex: String.raw`(t - 4)(t - 1) = 0` },
            {
              say: "Igualamos cada factor a 0, porque un producto es 0 si algún factor lo es.",
              tex: String.raw`t - 4 = 0 \to t = 4 \qquad t - 1 = 0 \to t = 1`,
            },
          ],
          result: { say: "Sale lo mismo: t = 4 y t = 1.", tex: String.raw`t = 4,\ t = 1` },
        },
      ],
    },
    {
      at: 3,
      doubts: [
        {
          id: "bicuadrada-dos-valores",
          question: "¿Por qué cada t da dos valores de x?",
          steps: [
            { say: "Deshacemos el cambio con t = 4: buscamos los x cuyo cuadrado es 4.", tex: String.raw`x^2 = 4` },
            {
              say: "Comprobamos que el 2 sirve, y el −2 también, porque menos por menos es más.",
              tex: String.raw`2^2 = 4 \qquad (-2)^2 = 4`,
            },
            { say: "Hacemos lo mismo con t = 1.", tex: String.raw`x^2 = 1 \to x = \pm 1` },
          ],
          result: { say: "Al hacer la raíz cuadrada salen siempre dos signos: ±2 y ±1.", tex: String.raw`x = \pm 2 \qquad x = \pm 1` },
        },
        {
          id: "bicuadrada-t-negativa",
          question: "¿Y si t hubiera salido negativa?",
          steps: [
            { say: "Suponemos que hubiera salido t = −1.", tex: String.raw`x^2 = -1` },
            {
              say: "Recordamos que un cuadrado nunca es negativo: x² vale 0 o más.",
              tex: String.raw`x^2 \ge 0`,
            },
            {
              say: "Concluimos que ese valor de t no nos da ninguna x real, y lo descartamos.",
              note: "Por eso en el paso dice «cada t positiva»: solo esas dan dos valores de x.",
            },
          ],
          result: { say: "Una t negativa no da soluciones; una t positiva da dos; t = 0 da solo x = 0." },
        },
      ],
    },
    {
      at: "resultado",
      doubts: [
        {
          id: "bicuadrada-comprobar",
          question: "¿Cómo compruebo que las cuatro soluciones están bien?",
          steps: [
            { say: "Sustituimos x = 2 en la ecuación.", tex: String.raw`16 - 5 \cdot 4 + 4 = 16 - 20 + 4 = 0` },
            { say: "Sustituimos x = 1.", tex: String.raw`1 - 5 \cdot 1 + 4 = 0` },
            {
              say: "Vemos que con −2 y −1 sale lo mismo, porque solo hay potencias pares.",
              tex: String.raw`(-2)^4 = 2^4 \qquad (-2)^2 = 2^2`,
            },
          ],
          result: { say: "Las cuatro hacen 0 la ecuación: están bien.", tex: String.raw`x \in \{-2,\ -1,\ 1,\ 2\}` },
        },
        {
          id: "bicuadrada-cuantas",
          question: "¿Puede tener más de cuatro soluciones?",
          steps: [
            { say: "Recordamos que una ecuación de grado n tiene como mucho n soluciones.", tex: String.raw`\text{grado } 4` },
            { say: "Contamos las nuestras: 2, −2, 1 y −1. Ya tenemos el máximo." },
          ],
          result: { say: "No: es de grado 4, así que cuatro es el máximo, y aquí las tiene todas." },
        },
      ],
    },
  ],
};
