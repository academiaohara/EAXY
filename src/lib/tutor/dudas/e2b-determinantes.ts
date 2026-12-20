import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Determinantes: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-determinantes` (`src/components/lesson/notebook/ejercicios/bach2/DeterminantesEjercicios.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_DETERMINANTES: ExerciseDoubts[] = [
  /* 0 · Determinante de orden 2: |3 2 ; 1 4| = 10, área del paralelogramo. */
  {
    id: "e2b-determinantes-orden2",
    setId: "e2b-determinantes",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "det-orden2-barras",
            question: "¿Las barras significan valor absoluto?",
            steps: [
              { say: "Vemos que las barras rodean una tabla de números, no un solo número: indican determinante.", tex: String.raw`\begin{vmatrix} 3 & 2 \\ 1 & 4 \end{vmatrix} = |A|` },
              { say: "Lo comprobamos: un determinante puede salir negativo, y un valor absoluto nunca.", tex: String.raw`\begin{vmatrix} 2 & 3 \\ 4 & 1 \end{vmatrix} = 2 - 12 = -10` },
            ],
            result: { say: "No: con una matriz dentro, las barras son el determinante, que puede ser negativo." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "det-orden2-cual-diagonal",
            question: "¿Cuál es la diagonal principal y cuál la secundaria?",
            steps: [
              { say: "Llamamos principal a la que baja de arriba a la izquierda hasta abajo a la derecha: 3 y 4.", tex: String.raw`3 \cdot 4 = 12` },
              { say: "La secundaria la recorremos de arriba a la derecha hasta abajo a la izquierda: 2 y 1.", tex: String.raw`2 \cdot 1 = 2` },
              { say: "Restamos siempre principal menos secundaria.", tex: String.raw`12 - 2 = 10` },
            ],
            result: { say: "Principal menos secundaria: 12 − 2 = 10.", tex: String.raw`\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc` },
          },
          {
            id: "det-orden2-orden-resta",
            question: "¿Y si resto al revés?",
            steps: [
              { say: "Calculamos secundaria menos principal.", tex: String.raw`2 - 12 = -10` },
              { say: "Nos sale el signo cambiado, y el signo del determinante importa: dice la orientación de los vectores." },
            ],
            result: { say: "El orden es fijo: principal menos secundaria; al revés sale el opuesto." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "det-orden2-por-que-area",
            question: "¿Por qué el determinante es un área?",
            steps: [
              { say: "Dibujamos los vectores columna (3, 1) y (2, 4) desde el origen y completamos el paralelogramo." },
              { say: "Encerramos el paralelogramo en un rectángulo de 5 por 5.", tex: String.raw`5 \cdot 5 = 25` },
              { say: "Quitamos las esquinas que sobran: dos triángulos de 3 · 1 / 2, dos de 2 · 4 / 2 y dos rectángulos de 2 · 1.", tex: String.raw`2 \cdot 1{,}5 + 2 \cdot 4 + 2 \cdot 2 = 15` },
              { say: "Restamos y nos queda lo mismo que el determinante.", tex: String.raw`25 - 15 = 10` },
            ],
            result: { say: "El área del paralelogramo coincide con el determinante: 10 unidades cuadradas." },
          },
          {
            id: "det-orden2-filas-o-columnas",
            question: "¿Daría igual tomar las filas como vectores?",
            steps: [
              { say: "Tomamos las filas, (3, 2) y (1, 4): es el determinante de la traspuesta.", tex: String.raw`\begin{vmatrix} 3 & 1 \\ 2 & 4 \end{vmatrix} = 12 - 2 = 10` },
              { say: "Nos sale lo mismo, aunque el paralelogramo es otro.", note: "Tienen distinta forma pero la misma área." },
            ],
            result: { say: "Sí: filas o columnas dan el mismo determinante, y por tanto la misma área." },
          },
          {
            id: "det-orden2-negativo",
            question: "¿Qué pasa si el determinante sale negativo?",
            steps: [
              { say: "Tomamos el valor absoluto para el área: un área no es negativa." },
              { say: "Interpretamos el signo: nos dice si para ir del primer vector al segundo giramos en sentido antihorario (+) u horario (−)." },
            ],
            result: { say: "El área es el valor absoluto del determinante; el signo indica la orientación." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "det-orden2-si-cero",
            question: "¿Qué significaría que diera 0?",
            steps: [
              { say: "Imaginamos un paralelogramo de área 0: está aplastado sobre una recta." },
              { say: "Lo vemos cuando los dos vectores tienen la misma dirección, uno múltiplo del otro.", tex: String.raw`\begin{vmatrix} 1 & 2 \\ 2 & 4 \end{vmatrix} = 4 - 4 = 0` },
            ],
            result: { say: "Determinante 0 quiere decir vectores proporcionales: no encierran área." },
          },
        ],
      },
    ],
  },

  /* 1 · Regla de Sarrus: |1 2 0 ; 3 1 2 ; 0 1 1| = 1 − 8 = −7. */
  {
    id: "e2b-determinantes-sarrus",
    setId: "e2b-determinantes",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "det-sarrus-que-es",
            question: "¿Qué es la regla de Sarrus?",
            steps: [
              { say: "Usamos una forma de recordar los seis productos de un determinante 3 × 3." },
              { say: "Sumamos tres productos, los de la diagonal principal y sus paralelas, y restamos los otros tres." },
              { say: "No la usamos en orden 4 o mayor: allí desarrollamos por adjuntos o hacemos ceros." },
            ],
            result: { say: "Sarrus es una receta para calcular determinantes de orden 3, y solo de orden 3." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "det-sarrus-paralelas",
            question: "¿Cuáles son las «paralelas» a la diagonal?",
            steps: [
              { say: "Tomamos primero la diagonal principal: 1, 1 y 1.", tex: String.raw`1 \cdot 1 \cdot 1` },
              { say: "Hacemos un triángulo con el 2 de arriba, el 2 de la fila del medio y el 0 de abajo a la izquierda.", tex: String.raw`2 \cdot 2 \cdot 0` },
              { say: "Hacemos el otro triángulo con el 0 de arriba a la derecha, el 3 y el 1 de abajo.", tex: String.raw`0 \cdot 3 \cdot 1` },
            ],
            result: { say: "Son la diagonal y dos triángulos con un lado paralelo a ella: cada producto usa una casilla de cada fila y de cada columna." },
          },
          {
            id: "det-sarrus-copiar-columnas",
            question: "¿Hay alguna forma de no liarse con los triángulos?",
            steps: [
              { say: "Copiamos las dos primeras columnas a la derecha del determinante.", tex: String.raw`\begin{matrix} 1 & 2 & 0 & 1 & 2 \\ 3 & 1 & 2 & 3 & 1 \\ 0 & 1 & 1 & 0 & 1 \end{matrix}` },
              { say: "Leemos las tres diagonales que bajan hacia la derecha: son los productos que sumamos.", tex: String.raw`1 \cdot 1 \cdot 1 \qquad 2 \cdot 2 \cdot 0 \qquad 0 \cdot 3 \cdot 1` },
              { say: "Las tres que bajan hacia la izquierda son las que restamos." },
            ],
            result: { say: "Copiando las dos primeras columnas, los seis productos quedan en diagonales rectas." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "det-sarrus-de-donde-8",
            question: "¿De dónde sale el 8?",
            steps: [
              { say: "Tomamos la diagonal secundaria: 0, 1 y 0.", tex: String.raw`0 \cdot 1 \cdot 0 = 0` },
              { say: "Calculamos sus dos paralelas.", tex: String.raw`1 \cdot 2 \cdot 1 = 2 \qquad 2 \cdot 3 \cdot 1 = 6` },
              { say: "Sumamos los tres.", tex: String.raw`0 + 2 + 6 = 8` },
            ],
            result: { say: "Los tres productos que restan suman 8." },
          },
          {
            id: "det-sarrus-signo-dentro",
            question: "¿Por qué escribimos estos productos sumados si luego restan?",
            steps: [
              { say: "Agrupamos primero los tres en un paréntesis y restamos el total de una sola vez.", tex: String.raw`(1 + 0 + 0) - (0 + 2 + 6)` },
              { say: "Así evitamos equivocarnos con un signo por el camino." },
            ],
            result: { say: "Sumamos cada grupo por separado y al final restamos uno del otro." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "det-sarrus-negativo-mal",
            question: "¿Sale negativo, está bien?",
            steps: [
              { say: "Recordamos que un determinante puede ser cualquier número, también negativo." },
              { say: "Lo comprobamos desarrollando por la primera fila.", tex: String.raw`1 \cdot (1 - 2) - 2 \cdot (3 - 0) + 0 = -1 - 6 = -7` },
            ],
            result: { say: "Sí: por los dos caminos sale −7.", tex: String.raw`\begin{vmatrix} 1 & 2 & 0 \\ 3 & 1 & 2 \\ 0 & 1 & 1 \end{vmatrix} = -7` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "det-sarrus-significado",
            question: "¿Qué me dice ese −7?",
            steps: [
              { say: "Vemos que no es 0: la matriz tiene inversa y sus tres filas son independientes." },
              { say: "Lo interpretamos como volumen: el paralelepípedo de sus tres vectores mide 7 unidades cúbicas." },
            ],
            result: { say: "Que no sea 0 es lo importante: matriz invertible, rango 3." },
          },
        ],
      },
    ],
  },

  /* 2 · Propiedades: |A| = 3 en orden 3 → |2A| = 24, |Aᵗ| = 3, |A⁻¹| = 1/3. */
  {
    id: "e2b-determinantes-propiedades",
    setId: "e2b-determinantes",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "det-prop-sin-matriz",
            question: "¿Cómo lo calculo si no me dan la matriz?",
            steps: [
              { say: "No necesitamos los números: usamos propiedades que valen para cualquier matriz." },
              { say: "Nos basta saber el orden, 3, y el determinante, 3." },
            ],
            result: { say: "Con las propiedades de los determinantes no hace falta conocer la matriz." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "det-prop-2-al-cubo",
            question: "¿Por qué 2³ y no solo 2?",
            steps: [
              { say: "Recordamos que si multiplicamos una sola fila por 2, el determinante se multiplica por 2." },
              { say: "En 2A multiplicamos las tres filas por 2: sacamos un 2 por cada fila.", tex: String.raw`|2A| = 2 \cdot 2 \cdot 2 \cdot |A|` },
              { say: "Operamos.", tex: String.raw`8 \cdot 3 = 24` },
            ],
            result: { say: "Sale un 2 por cada fila, y hay tres.", tex: String.raw`|kA| = k^n\,|A|` },
          },
          {
            id: "det-prop-orden-2",
            question: "¿Y si A fuera de orden 2?",
            steps: [
              { say: "Sacamos el 2 de cada una de las dos filas.", tex: String.raw`|2A| = 2^2 \cdot |A| = 4\,|A|` },
              { say: "Lo comprobamos con un ejemplo.", tex: String.raw`\begin{vmatrix} 2 & 0 \\ 0 & 2 \end{vmatrix} = 4 = 2^2 \cdot \begin{vmatrix} 1 & 0 \\ 0 & 1 \end{vmatrix}` },
            ],
            result: { say: "El exponente es el orden de la matriz: en orden 2, por 4." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "det-prop-traspuesta",
            question: "¿Por qué trasponer no cambia el determinante?",
            steps: [
              { say: "Trasponemos: las filas pasan a ser columnas." },
              { say: "Vemos en orden 2 que los productos son los mismos.", tex: String.raw`\begin{vmatrix} a & c \\ b & d \end{vmatrix} = ad - cb = \begin{vmatrix} a & b \\ c & d \end{vmatrix}` },
              { say: "En orden 3 vemos lo mismo: cada producto toma una casilla por fila y por columna, y al trasponer se intercambian esos papeles." },
            ],
            result: { say: "Los productos del determinante no cambian al cambiar filas por columnas.", tex: String.raw`|A^t| = |A|` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "det-prop-inversa",
            question: "¿Por qué el determinante de la inversa es 1/3?",
            steps: [
              { say: "Partimos de que A por su inversa es la identidad.", tex: String.raw`A \cdot A^{-1} = I` },
              { say: "Tomamos determinantes y usamos que el de un producto es el producto de los determinantes.", tex: String.raw`|A| \cdot |A^{-1}| = |I| = 1` },
              { say: "Despejamos.", tex: String.raw`|A^{-1}| = \frac{1}{|A|} = \frac{1}{3}` },
            ],
            result: { say: "El determinante de la inversa es el inverso del determinante.", tex: String.raw`|A^{-1}| = \frac{1}{3}` },
          },
          {
            id: "det-prop-identidad",
            question: "¿Por qué el determinante de la identidad es 1?",
            steps: [
              { say: "Aplicamos Sarrus a la identidad: solo la diagonal principal no tiene ceros.", tex: String.raw`\begin{vmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{vmatrix} = 1 \cdot 1 \cdot 1 = 1` },
            ],
            result: { say: "Los demás productos llevan algún 0, así que solo queda 1." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "det-prop-suma",
            question: "¿Y |A + B| es |A| + |B|?",
            steps: [
              { say: "Lo probamos con la identidad de orden 2: A = B = I.", tex: String.raw`|I + I| = |2I| = 2^2 = 4` },
              { say: "Sumamos los determinantes por separado.", tex: String.raw`|I| + |I| = 1 + 1 = 2` },
            ],
            result: { say: "No: el determinante respeta el producto, pero no la suma.", tex: String.raw`|AB| = |A|\,|B|` },
          },
        ],
      },
    ],
  },

  /* 3 · Desarrollo por adjuntos: |2 0 1 ; 1 3 0 ; 0 1 4| = 25. */
  {
    id: "e2b-determinantes-adjuntos",
    setId: "e2b-determinantes",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "det-adj-que-es-desarrollar",
            question: "¿Qué es desarrollar por una fila?",
            steps: [
              { say: "Convertimos un determinante de orden 3 en una suma de tres de orden 2." },
              { say: "Multiplicamos cada elemento de la fila por su adjunto y sumamos.", tex: String.raw`|A| = a_{11}A_{11} + a_{12}A_{12} + a_{13}A_{13}` },
            ],
            result: { say: "Desarrollar es rebajar el orden: un 3 × 3 pasa a ser tres 2 × 2." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "det-adj-que-menor",
            question: "¿Cómo sé qué menor va con cada elemento?",
            steps: [
              { say: "Tachamos la fila y la columna del elemento, y nos quedamos con lo que sobra.", tex: String.raw`a_{11} = 2 \to \begin{vmatrix} 3 & 0 \\ 1 & 4 \end{vmatrix}` },
              { say: "Con el 1 de la tercera columna tachamos la fila 1 y la columna 3.", tex: String.raw`a_{13} = 1 \to \begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix}` },
            ],
            result: { say: "El menor de cada elemento es el determinante que queda al tachar su fila y su columna." },
          },
          {
            id: "det-adj-signos",
            question: "¿De dónde salen los signos alternos?",
            steps: [
              { say: "Usamos el tablero de signos: empieza en + y va alternando, como un ajedrez.", tex: String.raw`\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}` },
              { say: "Lo calculamos con la posición: si fila más columna es par, +; si es impar, −.", tex: String.raw`(-1)^{1+2} = -1` },
            ],
            result: { say: "Por eso en la primera fila los signos son +, −, +." },
          },
          {
            id: "det-adj-por-que-primera-fila",
            question: "¿Por qué la primera fila y no otra?",
            steps: [
              { say: "Sabemos que podemos desarrollar por cualquier fila o columna y sale lo mismo." },
              { say: "Elegimos una con ceros, porque cada cero nos ahorra calcular un menor." },
              {
                say: "Aquí la primera fila tiene un cero, igual que otras; nos lo pide el enunciado.",
                note: "La columna 3 (1, 0, 4) también tiene un cero y daría 25.",
              },
            ],
            result: { say: "Cualquier fila sirve; conviene la que tenga más ceros." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "det-adj-12-y-1",
            question: "¿De dónde salen el 12 y el 1?",
            steps: [
              { say: "Calculamos el primer menor.", tex: String.raw`\begin{vmatrix} 3 & 0 \\ 1 & 4 \end{vmatrix} = 3 \cdot 4 - 0 \cdot 1 = 12` },
              { say: "Calculamos el tercero.", tex: String.raw`\begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix} = 1 \cdot 1 - 3 \cdot 0 = 1` },
              { say: "Multiplicamos cada uno por su elemento y sumamos.", tex: String.raw`2 \cdot 12 + 1 \cdot 1 = 25` },
            ],
            result: { say: "Son los dos menores de orden 2 que no van multiplicados por cero." },
          },
          {
            id: "det-adj-comprobar-sarrus",
            question: "¿Saldría lo mismo con Sarrus?",
            steps: [
              { say: "Sumamos los productos de la diagonal principal y sus paralelas.", tex: String.raw`2 \cdot 3 \cdot 4 + 0 \cdot 0 \cdot 0 + 1 \cdot 1 \cdot 1 = 25` },
              { say: "Restamos los otros tres, que aquí son todos 0.", tex: String.raw`1 \cdot 3 \cdot 0 + 2 \cdot 0 \cdot 1 + 0 \cdot 1 \cdot 4 = 0` },
            ],
            result: { say: "Sí: 25 − 0 = 25, el mismo resultado." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "det-adj-cuando-adjuntos",
            question: "¿Cuándo me conviene adjuntos en vez de Sarrus?",
            steps: [
              { say: "Usamos adjuntos cuando hay una fila o columna con ceros, o cuando el orden es 4 o más." },
              { say: "Antes de desarrollar, podemos hacer ceros restando filas, que no cambia el determinante." },
            ],
            result: { say: "Adjuntos funciona en cualquier orden y gana cuando hay ceros." },
          },
        ],
      },
    ],
  },

  /* 4 · Determinante con parámetro: |1 1 1 ; 1 a 1 ; 1 1 a| = (a − 1)² → a = 1. */
  {
    id: "e2b-determinantes-parametro",
    setId: "e2b-determinantes",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "det-param-para-que",
            question: "¿Para qué interesa saber cuándo se anula?",
            steps: [
              { say: "Sabemos que si el determinante es 0, la matriz no tiene inversa y su rango baja." },
              { say: "En los sistemas, esos valores del parámetro son justo los que tenemos que estudiar aparte." },
            ],
            result: { say: "Los valores que anulan el determinante son los casos especiales de la matriz." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "det-param-sarrus-a",
            question: "¿De dónde sale cada término?",
            steps: [
              { say: "Sumamos la diagonal principal y sus paralelas.", tex: String.raw`1 \cdot a \cdot a + 1 \cdot 1 \cdot 1 + 1 \cdot 1 \cdot 1 = a^2 + 1 + 1` },
              { say: "Restamos la secundaria y sus paralelas.", tex: String.raw`1 \cdot a \cdot 1 + 1 \cdot 1 \cdot 1 + 1 \cdot 1 \cdot a = a + 1 + a` },
              { say: "Juntamos los términos iguales.", tex: String.raw`a^2 + 2 - 2a - 1 = a^2 - 2a + 1` },
            ],
            result: { say: "Es Sarrus de siempre, con a en lugar de un número.", tex: String.raw`a^2 - 2a + 1` },
          },
          {
            id: "det-param-hacer-ceros",
            question: "¿Hay una forma más rápida?",
            steps: [
              { say: "Restamos la fila 1 a las otras dos: el determinante no cambia.", tex: String.raw`\begin{vmatrix} 1 & 1 & 1 \\ 0 & a - 1 & 0 \\ 0 & 0 & a - 1 \end{vmatrix}` },
              { say: "Nos queda triangular: multiplicamos la diagonal.", tex: String.raw`1 \cdot (a - 1) \cdot (a - 1) = (a - 1)^2` },
            ],
            result: { say: "Haciendo ceros sale ya factorizado." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "det-param-cuadrado",
            question: "¿Cómo reconozco el cuadrado perfecto?",
            steps: [
              { say: "Recordamos la identidad notable del cuadrado de una resta.", tex: String.raw`(a - b)^2 = a^2 - 2ab + b^2` },
              { say: "Comparamos con b = 1: el término del medio es −2 · a · 1.", tex: String.raw`a^2 - 2 \cdot a \cdot 1 + 1^2 = (a - 1)^2` },
            ],
            result: { say: "Es la identidad notable con b = 1." },
          },
          {
            id: "det-param-sin-verlo",
            question: "¿Y si no veo la identidad notable?",
            steps: [
              { say: "Resolvemos la ecuación de segundo grado con la fórmula.", tex: String.raw`a = \frac{2 \pm \sqrt{4 - 4}}{2}` },
              { say: "Vemos que el discriminante es 0: hay una sola raíz, doble.", tex: String.raw`a = \frac{2}{2} = 1` },
            ],
            result: { say: "Con la fórmula también sale a = 1, como raíz doble." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "det-param-filas-iguales",
            question: "¿Por qué con a = 1 las tres filas son iguales?",
            steps: [
              { say: "Sustituimos a = 1 en la matriz.", tex: String.raw`\begin{vmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{vmatrix}` },
              { say: "Vemos tres filas iguales, y con dos filas iguales el determinante ya es 0." },
            ],
            result: { say: "Con a = 1 las filas coinciden, y eso anula el determinante." },
          },
          {
            id: "det-param-una-solucion",
            question: "¿Por qué solo una solución si es de segundo grado?",
            steps: [
              { say: "Igualamos a cero un cuadrado: solo vale 0 si lo de dentro vale 0.", tex: String.raw`(a - 1)^2 = 0 \to a - 1 = 0` },
              { say: "Tenemos una raíz doble, que contamos una vez." },
            ],
            result: { say: "Es una raíz doble: un solo valor, a = 1.", tex: String.raw`a = 1` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "det-param-signo",
            question: "¿Puede ser negativo para algún a?",
            steps: [
              { say: "Miramos la forma factorizada: es un cuadrado.", tex: String.raw`(a - 1)^2` },
              { say: "Sabemos que un cuadrado nunca es negativo: vale 0 en a = 1 y es positivo en los demás." },
            ],
            result: { say: "No: el determinante es positivo para todo a distinto de 1." },
          },
        ],
      },
    ],
  },

  /* 5 · Inversa por adjuntos: A = (1 2 ; 3 4) → A⁻¹ = (−2 1 ; 3/2 −1/2). */
  {
    id: "e2b-determinantes-inversa",
    setId: "e2b-determinantes",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "det-inv-formula",
            question: "¿Cuál es la fórmula de la inversa con adjuntos?",
            steps: [
              { say: "Cambiamos cada elemento por su adjunto, trasponemos y dividimos entre el determinante.", tex: String.raw`A^{-1} = \frac{1}{|A|}\,(\operatorname{Adj} A)^t` },
              { say: "Necesitamos que |A| no sea 0, porque dividimos entre él." },
            ],
            result: { say: "Tres pasos: adjunta, traspuesta y dividir entre |A|." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "det-inv-menos-2",
            question: "¿Cómo sale |A| = 4 − 6?",
            steps: [
              { say: "Multiplicamos la diagonal principal y la secundaria.", tex: String.raw`1 \cdot 4 = 4 \qquad 2 \cdot 3 = 6` },
              { say: "Restamos.", tex: String.raw`4 - 6 = -2` },
            ],
            result: { say: "El determinante es −2: no es cero, así que hay inversa.", tex: String.raw`|A| = -2` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "det-inv-adjuntos-uno-a-uno",
            question: "¿Cómo sale cada adjunto?",
            steps: [
              { say: "Tachamos la fila y la columna de cada elemento; en orden 2 nos queda un solo número.", tex: String.raw`A_{11} = 4 \qquad A_{12} = -3 \qquad A_{21} = -2 \qquad A_{22} = 1` },
              { say: "Ponemos el signo del tablero: + en la diagonal y − fuera.", tex: String.raw`\begin{pmatrix} + & - \\ - & + \end{pmatrix}` },
            ],
            result: { say: "Cada adjunto es lo que queda al tachar, con el signo de su casilla.", tex: String.raw`\operatorname{Adj}(A) = \begin{pmatrix} 4 & -3 \\ -2 & 1 \end{pmatrix}` },
          },
          {
            id: "det-inv-adjunto-vs-menor",
            question: "¿Qué diferencia hay entre menor y adjunto?",
            steps: [
              { say: "Llamamos menor al determinante que queda al tachar; el adjunto es ese menor con su signo.", tex: String.raw`A_{ij} = (-1)^{i+j}\,M_{ij}` },
              { say: "Lo vemos con a₁₂: su menor es 3, pero su adjunto es −3.", tex: String.raw`A_{12} = (-1)^{1+2} \cdot 3 = -3` },
            ],
            result: { say: "El adjunto es el menor con el signo del tablero." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "det-inv-por-que-trasponer",
            question: "¿Por qué hay que trasponer la adjunta?",
            steps: [
              { say: "Multiplicamos A por la adjunta traspuesta.", tex: String.raw`\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} -2 & 0 \\ 0 & -2 \end{pmatrix}` },
              { say: "Vemos que sale |A| por la identidad: cada fila se cruza con sus propios adjuntos en la diagonal." },
              { say: "Si no trasponemos, las filas se cruzan con adjuntos que no son los suyos y no sale." },
            ],
            result: { say: "Trasponemos para que cada fila se multiplique por sus adjuntos y salga |A| · I." },
          },
          {
            id: "det-inv-fracciones",
            question: "¿De dónde salen 3/2 y −1/2?",
            steps: [
              { say: "Dividimos cada elemento de la adjunta traspuesta entre −2.", tex: String.raw`\frac{4}{-2} = -2 \qquad \frac{-2}{-2} = 1` },
              { say: "Hacemos lo mismo con la segunda fila.", tex: String.raw`\frac{-3}{-2} = \frac{3}{2} \qquad \frac{1}{-2} = -\frac{1}{2}` },
            ],
            result: { say: "Salen al dividir entre el determinante, que es −2." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "det-inv-comprobar",
            question: "¿Cómo compruebo la inversa?",
            steps: [
              { say: "Multiplicamos la primera fila de A por las columnas de A⁻¹.", tex: String.raw`1 \cdot (-2) + 2 \cdot \frac{3}{2} = 1 \qquad 1 \cdot 1 + 2 \cdot \left(-\frac{1}{2}\right) = 0` },
              { say: "Multiplicamos la segunda fila.", tex: String.raw`3 \cdot (-2) + 4 \cdot \frac{3}{2} = 0 \qquad 3 \cdot 1 + 4 \cdot \left(-\frac{1}{2}\right) = 1` },
            ],
            result: { say: "Sale la identidad: la inversa es correcta." },
          },
          {
            id: "det-inv-truco",
            question: "¿Sale lo mismo con el truco de orden 2?",
            steps: [
              { say: "Intercambiamos la diagonal y cambiamos el signo de la otra.", tex: String.raw`\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix}` },
              { say: "Vemos que es justo la adjunta traspuesta: el truco es la misma fórmula, abreviada." },
            ],
            result: { say: "Sí: en orden 2, el truco y los adjuntos dan lo mismo." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-determinantes-sin-calcular",
    setId: "e2b-determinantes",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dtb2-sin-calcular-1a",
            question: "¿Por qué 3 al cubo?",
            steps: [
              { say: "Sacamos el 3 de cada fila: lo hacemos tres veces." },
            ],
            result: { say: "No es 3 · 5." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dtb2-sin-calcular-2a",
            question: "¿De dónde sale 1/5?",
            steps: [
              { say: "Aplicamos |A| · |A⁻¹| = |I| = 1." },
            ],
            result: { say: "1/5." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dtb2-sin-calcular-3a",
            question: "¿Por qué |Aᵗ| = |A|?",
            steps: [
              { say: "Recordamos que cambiar filas por columnas no altera el determinante." },
            ],
            result: { say: "25." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-determinantes-se-anula",
    setId: "e2b-determinantes",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dtb2-se-anula-1a",
            question: "¿Por qué no cambia?",
            steps: [
              { say: "Recordamos que sumar a una fila un múltiplo de otra deja el determinante igual." },
            ],
            result: { say: "Hacemos ceros." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dtb2-se-anula-2a",
            question: "¿Por qué la diagonal?",
            steps: [
              { say: "Desarrollamos por la primera columna: solo queda el 1 por el menor, que es otra vez triangular." },
            ],
            result: { say: "(x − 1)²." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dtb2-se-anula-3a",
            question: "¿Tiene sentido x = 1?",
            steps: [
              { say: "Sustituimos x = 1: las tres filas son iguales." },
            ],
            result: { say: "Determinante cero." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-determinantes-rango-parametro",
    setId: "e2b-determinantes",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "dtb2-rango-parametro-1a",
            question: "¿Cómo sale −(a − 2)²?",
            steps: [
              { say: "Juntamos 4 − a² − 4 + 2a + 2a − 4 = −a² + 4a − 4." },
            ],
            result: { say: "Cambiado de signo, el cuadrado de a − 2." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "dtb2-rango-parametro-2a",
            question: "¿Por qué rango 3?",
            steps: [
              { say: "Usamos que un menor de orden 3 distinto de cero garantiza rango 3." },
            ],
            result: { say: "Para a distinto de 2." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "dtb2-rango-parametro-3a",
            question: "¿Por qué 1 y no 2?",
            steps: [
              { say: "Comparamos: la segunda fila es el doble de la primera y la tercera es igual a la primera." },
            ],
            result: { say: "Solo una fila independiente." },
          },
        ],
      },
    ],
  },
];
