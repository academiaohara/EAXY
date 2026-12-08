import type { ExerciseDoubts } from "../doubts";

/**
 * 1.º Bachillerato · Álgebra · ejercicio 1, «Factorizar con Ruffini»:
 * P(x) = x³ − 7x + 6 = (x − 1)(x − 2)(x + 3).
 *
 * Paso 1: P(1) = 0, probando divisores de 6.
 * Paso 2: Ruffini con 1, 0, −7 y 6; cociente x² + x − 6.
 * Paso 3: la cuadrática tiene raíces 2 y −3.
 */
export const DUDAS_E1B_ALGEBRA_RUFFINI: ExerciseDoubts = {
  id: "e1b-algebra-ruffini",
  setId: "e1b-algebra",
  index: 0,
  course: "1.º de Bachillerato",
  sections: [
    {
      at: "enunciado",
      doubts: [
        {
          id: "que-es-factorizar",
          question: "¿Qué significa factorizar un polinomio?",
          steps: [
            {
              say: "Recordamos qué es factorizar un número: escribirlo como producto de números más sencillos.",
              tex: String.raw`30 = 2 \cdot 3 \cdot 5`,
            },
            {
              say: "Con un polinomio hacemos lo mismo: lo escribimos como producto de polinomios de grado más bajo.",
              tex: String.raw`x^2 - 1 = (x - 1)(x + 1)`,
            },
            {
              say: "Buscamos factores de grado 1, del tipo (x − a), porque nos dan directamente las raíces.",
              note: {
                q: "¿Para qué sirve?",
                a: "Un producto vale 0 si algún factor vale 0. En la forma factorizada vemos al momento dónde se anula el polinomio.",
              },
            },
            {
              say: "Como P(x) es de grado 3, esperamos como mucho tres factores de grado 1.",
              tex: String.raw`P(x) = (x - a)(x - b)(x - c)`,
            },
          ],
          result: {
            say: "Factorizar P(x) es escribirlo como producto de factores sencillos; aquí buscamos tres factores de grado 1.",
          },
        },
      ],
    },
    {
      at: 1,
      doubts: [
        {
          id: "por-que-divisores",
          question: "¿Por qué probamos con los divisores de 6?",
          steps: [
            {
              say: "Suponemos que un número entero a es raíz: al sustituirlo, el polinomio vale 0.",
              tex: String.raw`a^3 - 7a + 6 = 0`,
            },
            { say: "Despejamos el término independiente.", tex: String.raw`6 = -a^3 + 7a` },
            {
              say: "Sacamos factor común a en el lado derecho.",
              tex: String.raw`6 = a\,(-a^2 + 7)`,
              note: {
                q: "¿Y eso qué nos dice?",
                a: "Si a es entero, −a² + 7 también lo es. Entonces 6 es a por un número entero: a tiene que dividir a 6.",
              },
            },
            {
              say: "Concluimos que las únicas raíces enteras posibles son los divisores de 6, positivos y negativos.",
              tex: String.raw`a \in \{\pm 1,\ \pm 2,\ \pm 3,\ \pm 6\}`,
              note: "Este razonamiento vale con coeficientes enteros. Aquí, además, el coeficiente de x³ es 1.",
            },
          ],
          result: {
            say: "Probamos con los divisores del término independiente porque una raíz entera siempre lo divide.",
          },
        },
        {
          id: "por-que-p1-cero",
          question: "¿Por qué P(1) = 0 quiere decir que (x − 1) es un factor?",
          steps: [
            {
              say: "Dividimos P(x) entre (x − 1). Como en toda división: dividendo = divisor · cociente + resto.",
              tex: String.raw`P(x) = (x - 1) \cdot C(x) + r`,
            },
            {
              say: "Sustituimos x = 1 en los dos lados.",
              tex: String.raw`P(1) = (1 - 1) \cdot C(1) + r = 0 \cdot C(1) + r = r`,
            },
            {
              say: "Nos queda que el resto de la división es justo P(1).",
              note: "Es el teorema del resto: al dividir entre (x − a), el resto es P(a).",
            },
            {
              say: "Como P(1) = 0, concluimos que el resto es 0 y la división es exacta.",
              tex: String.raw`P(x) = (x - 1) \cdot C(x)`,
            },
          ],
          result: {
            say: "P(1) = 0 significa que (x − 1) divide a P(x) sin resto: es uno de sus factores.",
          },
        },
        {
          id: "por-que-empezar-por-1",
          question: "¿Por qué empezamos probando con el 1?",
          steps: [
            {
              say: "Elegimos primero los divisores más fáciles de sustituir: el 1 y el −1.",
              tex: String.raw`P(1) = 1 - 7 + 6 = 0`,
            },
            {
              say: "Si no hubiera salido 0, seguimos probando: el −1, luego el 2, el −2…",
              tex: String.raw`P(-1) = -1 + 7 + 6 = 12 \neq 0`,
            },
            {
              say: "Paramos en cuanto encontramos una raíz: con una nos basta para bajar el grado con Ruffini.",
              note: {
                q: "¿Y las demás raíces?",
                a: "Salen después del cociente, que es de grado 2 y se resuelve con la fórmula.",
              },
            },
          ],
          result: { say: "Empezamos por el 1 porque es la cuenta más rápida; el orden no cambia el resultado." },
        },
        {
          id: "si-ninguno-da-cero",
          question: "¿Y si ningún divisor de 6 diera 0?",
          steps: [
            {
              say: "Comprobamos los ocho candidatos: si ninguno anula P(x), el polinomio no tiene raíces enteras.",
              tex: String.raw`\pm 1,\ \pm 2,\ \pm 3,\ \pm 6`,
            },
            {
              say: "Vemos que aun así puede tener raíces no enteras, que no aparecen probando divisores.",
              tex: String.raw`x^2 - 2 = 0 \Rightarrow x = \pm\sqrt{2}`,
            },
            {
              say: "En ese caso buscamos las raíces de otra forma: con la fórmula, si el grado es 2.",
              note: "Un polinomio de grado 2 sin raíces reales, como x² + 1, no se puede descomponer en factores de grado 1.",
            },
          ],
          result: {
            say: "Si ningún divisor sirve, no hay raíces enteras: las raíces, si existen, se buscan con otras herramientas.",
          },
        },
      ],
    },
    {
      at: 2,
      doubts: [
        {
          id: "por-que-un-cero",
          question: "¿Por qué ponemos un 0 en Ruffini si en P(x) no aparece?",
          steps: [
            { say: "Escribimos el polinomio completo, con todos los grados de 3 a 0.", tex: String.raw`x^3 + 0x^2 - 7x + 6` },
            { say: "Vemos que falta el término en x²: su coeficiente es 0." },
            {
              say: "En Ruffini cada columna es un grado: si nos saltamos el 0, los números se desplazan y el cociente sale mal.",
              note: {
                q: "¿Qué pasaría sin el 0?",
                a: "Haríamos Ruffini de x² − 7x + 6, que es otro polinomio, y el resultado no tendría nada que ver.",
              },
            },
          ],
          result: {
            say: "Ponemos 0 en los grados que faltan para que cada coeficiente quede en su columna.",
            tex: String.raw`1 \qquad 0 \qquad -7 \qquad 6`,
          },
        },
        {
          id: "como-se-hace-ruffini",
          question: "¿Cómo se hace Ruffini, número a número?",
          steps: [
            {
              say: "Colocamos los coeficientes y, a la izquierda, la raíz que hemos encontrado.",
              tex: String.raw`\text{raíz } 1: \qquad 1 \qquad 0 \qquad -7 \qquad 6`,
            },
            { say: "Bajamos el primer coeficiente tal cual.", tex: String.raw`1` },
            {
              say: "Lo multiplicamos por la raíz y lo sumamos al siguiente coeficiente.",
              tex: String.raw`1 \cdot 1 = 1 \qquad 0 + 1 = 1`,
            },
            { say: "Repetimos con el número que acabamos de obtener.", tex: String.raw`1 \cdot 1 = 1 \qquad -7 + 1 = -6` },
            {
              say: "Hacemos lo mismo una última vez, con el término independiente.",
              tex: String.raw`-6 \cdot 1 = -6 \qquad 6 + (-6) = 0`,
            },
            {
              say: "Leemos la fila de abajo: los primeros números son el cociente y el último, el resto.",
              tex: String.raw`1 \qquad 1 \qquad -6 \quad | \quad 0`,
            },
          ],
          result: {
            say: "Ruffini es multiplicar por la raíz y sumar, columna a columna: el cociente es x² + x − 6 y el resto, 0.",
            tex: String.raw`C(x) = x^2 + x - 6 \qquad r = 0`,
          },
        },
        {
          id: "por-que-ese-cociente",
          question: "¿Por qué el cociente es x² + x − 6?",
          steps: [
            {
              say: "Dividimos un polinomio de grado 3 entre uno de grado 1, así que el cociente tiene grado 2.",
              tex: String.raw`3 - 1 = 2`,
            },
            {
              say: "Asignamos los números de la última fila, sin el resto, a los grados de mayor a menor.",
              tex: String.raw`1 \to x^2 \qquad 1 \to x \qquad -6 \to \text{número}`,
            },
            { say: "Escribimos el cociente con esos coeficientes.", tex: String.raw`C(x) = x^2 + x - 6` },
          ],
          result: {
            say: "El cociente tiene un grado menos que P(x) y sus coeficientes son los de la última fila, salvo el resto.",
          },
        },
        {
          id: "por-que-producto",
          question: "¿Por qué podemos escribir P(x) = (x − 1)(x² + x − 6)?",
          steps: [
            {
              say: "Recordamos cómo se comprueba una división: dividendo = divisor · cociente + resto.",
              tex: String.raw`D = d \cdot C + r`,
            },
            { say: "Sustituimos lo que hemos obtenido con Ruffini.", tex: String.raw`P(x) = (x - 1)(x^2 + x - 6) + 0` },
            { say: "Como el resto es 0, lo quitamos y nos queda P(x) escrito como producto." },
            {
              say: "Lo comprobamos multiplicando.",
              tex: String.raw`(x - 1)(x^2 + x - 6) = x^3 + x^2 - 6x - x^2 - x + 6 = x^3 - 7x + 6`,
              note: "Los términos en x² se anulan: por eso P(x) no tenía término en x².",
            },
          ],
          result: {
            say: "Escribimos P(x) como divisor por cociente porque la división es exacta: ya tenemos el primer factor.",
          },
        },
      ],
    },
    {
      at: 3,
      doubts: [
        {
          id: "como-salen-2-y-menos-3",
          question: "¿Cómo salen las raíces 2 y −3?",
          steps: [
            {
              say: "Igualamos la cuadrática a 0 e identificamos a, b y c.",
              tex: String.raw`x^2 + x - 6 = 0 \qquad a = 1,\ b = 1,\ c = -6`,
            },
            {
              say: "Aplicamos la fórmula de la ecuación de segundo grado.",
              tex: String.raw`x = \frac{-1 \pm \sqrt{1^2 - 4 \cdot 1 \cdot (-6)}}{2 \cdot 1}`,
            },
            {
              say: "Calculamos el discriminante: menos por menos suma.",
              tex: String.raw`1 + 24 = 25 \qquad \sqrt{25} = 5`,
              note: "Si el discriminante fuera negativo, no habría raíces reales y la cuadrática no se podría descomponer más.",
            },
            {
              say: "Separamos el ± en dos soluciones.",
              tex: String.raw`x = \frac{-1 + 5}{2} = 2 \qquad x = \frac{-1 - 5}{2} = -3`,
            },
            {
              say: "Lo comprobamos de forma rápida: buscamos dos números que sumen −1 y multiplicados den −6.",
              tex: String.raw`2 + (-3) = -1 \qquad 2 \cdot (-3) = -6`,
              note: {
                q: "¿Por qué suma −1 y producto −6?",
                a: "En x² + bx + c, las raíces suman −b y multiplicadas dan c. Aquí b = 1 y c = −6.",
              },
            },
          ],
          result: { say: "Las raíces de x² + x − 6 son 2 y −3: salen de la fórmula de segundo grado." },
        },
        {
          id: "por-que-x-mas-3",
          question: "¿Por qué la raíz −3 da (x + 3) y no (x − 3)?",
          steps: [
            {
              say: "Recordamos que cada raíz a da un factor (x − a): el que se anula justo en a.",
              tex: String.raw`x = 2 \Rightarrow x - 2`,
            },
            { say: "Con a = −3 escribimos x menos menos tres.", tex: String.raw`x - (-3) = x + 3` },
            {
              say: "Lo comprobamos sustituyendo la raíz: el factor bueno vale 0.",
              tex: String.raw`-3 + 3 = 0 \qquad -3 - 3 = -6 \neq 0`,
            },
          ],
          result: { say: "Una raíz negativa da un factor con más: la raíz −3 corresponde a (x + 3).", tex: String.raw`x + 3` },
        },
        {
          id: "ruffini-otra-vez",
          question: "¿Podríamos usar Ruffini otra vez en lugar de la fórmula?",
          steps: [
            {
              say: "Probamos con los divisores de −6 en el cociente: el 2 lo anula.",
              tex: String.raw`2^2 + 2 - 6 = 0`,
            },
            {
              say: "Hacemos Ruffini de 1, 1 y −6 con el 2.",
              tex: String.raw`1 \qquad 1 \cdot 2 + 1 = 3 \qquad 3 \cdot 2 - 6 = 0`,
            },
            {
              say: "Nos queda un cociente de grado 1, x + 3, que ya es el último factor.",
              tex: String.raw`x^2 + x - 6 = (x - 2)(x + 3)`,
            },
          ],
          result: { say: "Sí: cuando las raíces son enteras, Ruffini y la fórmula dan la misma factorización." },
        },
      ],
    },
    {
      at: "resultado",
      doubts: [
        {
          id: "como-comprobar",
          question: "¿Cómo compruebo que la factorización está bien?",
          steps: [
            {
              say: "Multiplicamos primero los dos últimos factores.",
              tex: String.raw`(x - 2)(x + 3) = x^2 + 3x - 2x - 6 = x^2 + x - 6`,
            },
            {
              say: "Multiplicamos el resultado por (x − 1).",
              tex: String.raw`(x - 1)(x^2 + x - 6) = x^3 - 7x + 6`,
            },
            {
              say: "Comprobamos también las raíces: cada una tiene que anular P(x).",
              tex: String.raw`P(2) = 8 - 14 + 6 = 0 \qquad P(-3) = -27 + 21 + 6 = 0`,
            },
          ],
          result: {
            say: "Está bien: al multiplicar recuperamos P(x) y las tres raíces lo anulan.",
            tex: String.raw`x^3 - 7x + 6 = (x - 1)(x - 2)(x + 3)`,
          },
        },
        {
          id: "sin-numero-delante",
          question: "¿Por qué no hay ningún número delante de los paréntesis?",
          steps: [
            { say: "Miramos el coeficiente de mayor grado de P(x): el de x³ es 1.", tex: String.raw`1 \cdot x^3 - 7x + 6` },
            {
              say: "Multiplicamos los tres factores: el término de mayor grado sale de x · x · x.",
              tex: String.raw`x \cdot x \cdot x = x^3`,
            },
            {
              say: "Si el coeficiente principal fuera otro número, lo escribimos delante de los paréntesis.",
              tex: String.raw`2x^3 - 14x + 12 = 2\,(x - 1)(x - 2)(x + 3)`,
            },
          ],
          result: { say: "No escribimos nada delante porque el coeficiente principal de P(x) es 1." },
        },
      ],
    },
  ],
};
