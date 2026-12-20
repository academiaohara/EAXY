import type { ExerciseDoubts } from "../doubts";

/**
 * 2.º Bachillerato · Sistemas de ecuaciones: dudas de alumno de cada ejercicio del cuaderno
 * `e2b-sistemas` (`src/components/lesson/notebook/ejercicios/bach2/SistemasEjercicios.tsx`). Una entrada por
 * ejercicio, con `index` desde 0. Cómo se escriben: `docs/tutor-dudas.md`.
 */
export const DUDAS_E2B_SISTEMAS: ExerciseDoubts[] = [
  /* 0 · Forma matricial e inversa: x + 2y = 5, 3x − y = 1 → (1, 2). */
  {
    id: "e2b-sistemas-inversa",
    setId: "e2b-sistemas",
    index: 0,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sist-inv-por-que-matrices",
            question: "¿Para qué escribirlo con matrices si lo sé resolver por sustitución?",
            steps: [
              { say: "Reconocemos que con dos ecuaciones sustitución es igual de rápido." },
              { say: "Usamos matrices porque la misma escritura, AX = B, nos vale para 3, 4 o más incógnitas." },
              { say: "Además, el determinante de A nos dice de antemano si hay solución única." },
            ],
            result: { say: "La forma matricial sirve para cualquier tamaño y nos deja usar determinantes e inversas." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sist-inv-como-se-forma",
            question: "¿Cómo sé qué va en cada matriz?",
            steps: [
              { say: "Ponemos en A los coeficientes, cada ecuación en una fila y cada incógnita en una columna.", tex: String.raw`A = \begin{pmatrix} 1 & 2 \\ 3 & -1 \end{pmatrix}` },
              { say: "Escribimos en X las incógnitas en columna, y en B los términos independientes.", tex: String.raw`X = \begin{pmatrix} x \\ y \end{pmatrix} \qquad B = \begin{pmatrix} 5 \\ 1 \end{pmatrix}` },
            ],
            result: { say: "Coeficientes en A, incógnitas en X y lo que va tras el igual en B." },
          },
          {
            id: "sist-inv-vuelve-sistema",
            question: "¿Cómo veo que es el mismo sistema?",
            steps: [
              { say: "Multiplicamos A por X, fila por columna.", tex: String.raw`\begin{pmatrix} 1 & 2 \\ 3 & -1 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x + 2y \\ 3x - y \end{pmatrix}` },
              { say: "Igualamos casilla a casilla con B y nos salen las dos ecuaciones.", tex: String.raw`x + 2y = 5 \qquad 3x - y = 1` },
            ],
            result: { say: "Al hacer el producto AX vuelven a aparecer las ecuaciones del enunciado." },
          },
          {
            id: "sist-inv-signo-menos",
            question: "¿Por qué hay un −1 en A si en la ecuación pone −y?",
            steps: [
              { say: "Leemos −y como −1 · y: el coeficiente de y es −1.", tex: String.raw`3x - y = 3x + (-1)\,y` },
              { say: "Ponemos el signo dentro del coeficiente, nunca lo dejamos fuera." },
            ],
            result: { say: "−y lleva un −1 delante, aunque no se escriba." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sist-inv-det-menos-7",
            question: "¿De dónde sale |A| = −7?",
            steps: [
              { say: "Multiplicamos la diagonal principal y restamos la secundaria.", tex: String.raw`1 \cdot (-1) - 2 \cdot 3 = -1 - 6 = -7` },
            ],
            result: { say: "El determinante es −7, distinto de cero.", tex: String.raw`|A| = -7` },
          },
          {
            id: "sist-inv-matriz-inversa",
            question: "¿Cómo sale la matriz de dentro de la inversa?",
            steps: [
              { say: "Intercambiamos los elementos de la diagonal: el 1 y el −1.", tex: String.raw`\begin{pmatrix} -1 & \cdot \\ \cdot & 1 \end{pmatrix}` },
              { say: "Cambiamos de signo los otros dos: el 2 pasa a −2 y el 3 a −3.", tex: String.raw`\begin{pmatrix} -1 & -2 \\ -3 & 1 \end{pmatrix}` },
              { say: "Lo dejamos todo multiplicado por 1/|A|, que es 1/(−7)." },
            ],
            result: { say: "Es el truco de la inversa de orden 2, dividido entre el determinante." },
          },
          {
            id: "sist-inv-fraccion-fuera",
            question: "¿Por qué dejamos el 1/(−7) fuera?",
            steps: [
              { say: "Lo dejamos fuera para no arrastrar fracciones en cada casilla." },
              { say: "Multiplicamos primero por B con números enteros, y dividimos al final." },
            ],
            result: { say: "Es solo por comodidad: dividimos al final y evitamos séptimos por el camino." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sist-inv-producto",
            question: "¿De dónde salen el −7 y el −14?",
            steps: [
              { say: "Multiplicamos la primera fila de la matriz por B.", tex: String.raw`(-1) \cdot 5 + (-2) \cdot 1 = -7` },
              { say: "Multiplicamos la segunda fila por B.", tex: String.raw`(-3) \cdot 5 + 1 \cdot 1 = -14` },
              { say: "Dividimos los dos entre −7.", tex: String.raw`\frac{-7}{-7} = 1 \qquad \frac{-14}{-7} = 2` },
            ],
            result: { say: "Salen x = 1 e y = 2.", tex: String.raw`X = \begin{pmatrix} 1 \\ 2 \end{pmatrix}` },
          },
          {
            id: "sist-inv-rectas",
            question: "¿Por qué dice que las rectas se cortan en (1, 2)?",
            steps: [
              { say: "Vemos cada ecuación con dos incógnitas como una recta del plano." },
              { say: "Buscamos el punto que cumple las dos: el que está en ambas rectas, su corte." },
            ],
            result: { say: "Resolver el sistema es encontrar dónde se cortan las dos rectas: en (1, 2)." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sist-inv-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [
              { say: "Sustituimos x = 1 e y = 2 en la primera ecuación.", tex: String.raw`1 + 2 \cdot 2 = 5` },
              { say: "Sustituimos en la segunda.", tex: String.raw`3 \cdot 1 - 2 = 1` },
            ],
            result: { say: "Cumple las dos ecuaciones: la solución es correcta." },
          },
        ],
      },
    ],
  },

  /* 1 · Regla de Cramer: 2x + y = 7, x − y = −1 → (2, 3). */
  {
    id: "e2b-sistemas-cramer",
    setId: "e2b-sistemas",
    index: 1,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sist-cramer-cuando",
            question: "¿Cuándo se puede usar Cramer?",
            steps: [
              { say: "Necesitamos tantas ecuaciones como incógnitas, para que A sea cuadrada." },
              { say: "Y necesitamos que |A| no sea 0, porque dividimos entre él." },
            ],
            result: { say: "Cramer sirve para sistemas cuadrados con determinante distinto de cero: los compatibles determinados." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sist-cramer-det-sistema",
            question: "¿Cómo sale |A| = −3?",
            steps: [
              { say: "Escribimos los coeficientes: de x, 2 y 1; de y, 1 y −1.", tex: String.raw`\begin{vmatrix} 2 & 1 \\ 1 & -1 \end{vmatrix}` },
              { say: "Calculamos principal menos secundaria.", tex: String.raw`2 \cdot (-1) - 1 \cdot 1 = -2 - 1 = -3` },
            ],
            result: { say: "El determinante es −3, distinto de cero: podemos usar Cramer.", tex: String.raw`|A| = -3` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sist-cramer-cambiar-columna",
            question: "¿Por qué se cambia la columna de x por los términos independientes?",
            steps: [
              { say: "Escribimos la columna de términos como x veces la columna de x más y veces la de y.", tex: String.raw`\begin{pmatrix} 7 \\ -1 \end{pmatrix} = x\begin{pmatrix} 2 \\ 1 \end{pmatrix} + y\begin{pmatrix} 1 \\ -1 \end{pmatrix}` },
              { say: "Al ponerla en el lugar de la columna de x, vemos que el trozo con y se anula, porque repetiría una columna." },
              { say: "Nos queda x por el determinante de A, y despejamos x.", tex: String.raw`\begin{vmatrix} 7 & 1 \\ -1 & -1 \end{vmatrix} = x \cdot |A|` },
            ],
            result: { say: "Ese cambio aísla la x: por eso dividimos entre |A| y sale x." },
          },
          {
            id: "sist-cramer-menos-6",
            question: "¿Cómo sale el −6?",
            steps: [
              { say: "Calculamos el determinante con la columna cambiada.", tex: String.raw`7 \cdot (-1) - 1 \cdot (-1) = -7 + 1 = -6` },
              { say: "Dividimos entre |A|.", tex: String.raw`\frac{-6}{-3} = 2` },
            ],
            result: { say: "Nos sale x = 2.", tex: String.raw`x = 2` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sist-cramer-y",
            question: "¿Por qué ahora el 7 y el −1 van a la derecha?",
            steps: [
              { say: "Buscamos la y, que está en la segunda columna: esa es la que cambiamos." },
              { say: "Dejamos la columna de x tal cual.", tex: String.raw`\begin{vmatrix} 2 & 7 \\ 1 & -1 \end{vmatrix} = 2 \cdot (-1) - 7 \cdot 1 = -9` },
              { say: "Dividimos entre el mismo |A|.", tex: String.raw`y = \frac{-9}{-3} = 3` },
            ],
            result: { say: "Cada incógnita cambia su propia columna; el denominador es siempre |A|." },
          },
          {
            id: "sist-cramer-sustituir",
            question: "¿No es más rápido sustituir x = 2?",
            steps: [
              { say: "Sustituimos x = 2 en la segunda ecuación.", tex: String.raw`2 - y = -1 \to y = 3` },
              { say: "Nos da lo mismo y sirve como comprobación de la y de Cramer." },
            ],
            result: { say: "Sí, se puede; con Cramer cada incógnita sale sin depender de las otras." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sist-cramer-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [
              { say: "Sustituimos (2, 3) en la primera.", tex: String.raw`2 \cdot 2 + 3 = 7` },
              { say: "Sustituimos en la segunda.", tex: String.raw`2 - 3 = -1` },
            ],
            result: { say: "Cumple las dos: x = 2, y = 3." },
          },
        ],
      },
    ],
  },

  /* 2 · Gauss con la matriz ampliada: x + y + z = 3, x − y + 2z = 2, 2x + y − z = 2 → (1, 1, 1). */
  {
    id: "e2b-sistemas-gauss",
    setId: "e2b-sistemas",
    index: 2,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sist-gauss-por-que-gauss",
            question: "¿Por qué Gauss y no Cramer?",
            steps: [
              { say: "Contamos: con Cramer necesitamos cuatro determinantes de orden 3." },
              { say: "Con Gauss hacemos ceros fila a fila y lo resolvemos de abajo arriba, con menos cuentas." },
              { say: "Además, Gauss nos sirve aunque el sistema no tenga solución única." },
            ],
            result: { say: "Gauss suele ser más corto en orden 3 y funciona siempre." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sist-gauss-ampliada",
            question: "¿Qué es la matriz ampliada y para qué la raya?",
            steps: [
              { say: "Añadimos a la matriz de coeficientes la columna de términos independientes." },
              { say: "Separamos con la raya lo que va antes y después del igual.", tex: String.raw`\left(\begin{array}{ccc|c} 1 & 1 & 1 & 3 \end{array}\right) \to x + y + z = 3` },
              { say: "Así trabajamos con números y nos ahorramos escribir x, y, z en cada paso." },
            ],
            result: { say: "La ampliada es el sistema sin letras; la raya marca el signo igual." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sist-gauss-f2-f1",
            question: "¿Cómo sale la nueva fila 2?",
            steps: [
              { say: "Restamos la fila 1 a la fila 2, casilla a casilla.", tex: String.raw`(1 - 1,\ -1 - 1,\ 2 - 1 \mid 2 - 3)` },
              { say: "Operamos.", tex: String.raw`(0,\ -2,\ 1 \mid -1)` },
            ],
            result: { say: "F₂ − F₁ deja un 0 bajo el primer pivote." },
          },
          {
            id: "sist-gauss-f3-2f1",
            question: "¿Por qué a la fila 3 le restamos 2F₁?",
            steps: [
              { say: "Miramos el primer número de la fila 3: es un 2, y el pivote es un 1." },
              { say: "Multiplicamos la fila 1 por 2 para que también empiece por 2.", tex: String.raw`2F_1 = (2,\ 2,\ 2 \mid 6)` },
              { say: "Restamos.", tex: String.raw`(2 - 2,\ 1 - 2,\ -1 - 2 \mid 2 - 6) = (0,\ -1,\ -3 \mid -4)` },
            ],
            result: { say: "Elegimos el 2 para que el primer número se anule." },
          },
          {
            id: "sist-gauss-que-es-pivote",
            question: "¿Qué es el pivote?",
            steps: [
              { say: "Llamamos pivote al primer número distinto de cero de la fila que usamos para hacer ceros debajo." },
              { say: "Preferimos que sea un 1: así los múltiplos son fáciles y no salen fracciones." },
            ],
            result: { say: "El pivote es el número con el que hacemos ceros en su columna." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sist-gauss-2f3-f2",
            question: "¿Por qué 2F₃ − F₂ y no F₃ − F₂?",
            steps: [
              { say: "Miramos la segunda columna: abajo hay −2 y −1.", tex: String.raw`-2 \qquad -1` },
              { say: "Multiplicamos F₃ por 2 para tener −2 en las dos.", tex: String.raw`2F_3 = (0,\ -2,\ -6 \mid -8)` },
              { say: "Restamos F₂ y desaparece la y.", tex: String.raw`(0,\ -2 + 2,\ -6 - 1 \mid -8 + 1) = (0,\ 0,\ -7 \mid -7)` },
            ],
            result: { say: "Con F₃ − F₂ no se anularía; con 2F₃ − F₂ sí, y sin fracciones." },
          },
          {
            id: "sist-gauss-multiplicar-fila",
            question: "¿Se puede multiplicar una fila por 2 sin cambiar el sistema?",
            steps: [
              { say: "Multiplicamos los dos lados de una ecuación por 2: la igualdad se mantiene.", tex: String.raw`-y - 3z = -4 \to -2y - 6z = -8` },
              { say: "Las soluciones son las mismas mientras no multipliquemos por 0." },
            ],
            result: { say: "Sí: multiplicar una ecuación por un número distinto de cero no cambia sus soluciones." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sist-gauss-de-abajo-arriba",
            question: "¿Cómo salen z, y, x?",
            steps: [
              { say: "Leemos la última fila: −7z = −7.", tex: String.raw`z = \frac{-7}{-7} = 1` },
              { say: "Sustituimos z en la segunda: −2y + z = −1.", tex: String.raw`-2y + 1 = -1 \to y = 1` },
              { say: "Sustituimos las dos en la primera.", tex: String.raw`x = 3 - 1 - 1 = 1` },
            ],
            result: { say: "Resolvemos de abajo arriba: cada fila nos da una incógnita nueva.", tex: String.raw`(x,\ y,\ z) = (1,\ 1,\ 1)` },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sist-gauss-comprobar",
            question: "¿Cómo compruebo la solución?",
            steps: [
              { say: "Sustituimos (1, 1, 1) en las tres ecuaciones.", tex: String.raw`1 + 1 + 1 = 3 \qquad 1 - 1 + 2 = 2 \qquad 2 + 1 - 1 = 2` },
            ],
            result: { say: "Cumple las tres: los tres planos se cortan en el punto (1, 1, 1)." },
          },
        ],
      },
    ],
  },

  /* 3 · Rouché–Frobenius: x + y + z = 1, 2x + 2y + 2z = 3 → incompatible. */
  {
    id: "e2b-sistemas-rouche",
    setId: "e2b-sistemas",
    index: 3,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sist-rouche-clasificar",
            question: "¿Qué significa clasificar el sistema?",
            steps: [
              { say: "Decidimos si tiene solución y cuántas, sin necesidad de resolverlo." },
              { say: "Lo comparamos con tres casos: una solución (SCD), infinitas (SCI) o ninguna (SI)." },
            ],
            result: { say: "Clasificar es decir si es compatible determinado, indeterminado o incompatible." },
          },
          {
            id: "sist-rouche-teorema",
            question: "¿Qué dice el teorema de Rouché–Frobenius?",
            steps: [
              { say: "Comparamos el rango de A con el de la ampliada A*." },
              { say: "Si son distintos, no tenemos solución; si son iguales, sí la hay." },
              { say: "Si además coinciden con el número de incógnitas, tenemos solución única; si son menores, infinitas." },
            ],
            result: { say: "Los rangos de A y A* deciden el tipo de sistema." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sist-rouche-rango-1",
            question: "¿Por qué el rango de A es 1?",
            steps: [
              { say: "Escribimos la matriz de coeficientes.", tex: String.raw`A = \begin{pmatrix} 1 & 1 & 1 \\ 2 & 2 & 2 \end{pmatrix}` },
              { say: "Vemos que la fila 2 es el doble de la fila 1: solo hay una fila independiente.", tex: String.raw`F_2 = 2F_1` },
              { say: "Lo confirmamos: todos los menores de orden 2 dan 0.", tex: String.raw`\begin{vmatrix} 1 & 1 \\ 2 & 2 \end{vmatrix} = 2 - 2 = 0` },
            ],
            result: { say: "Las filas son proporcionales: rango 1.", tex: String.raw`\operatorname{rg} A = 1` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sist-rouche-rango-ampliada",
            question: "¿Cómo se ve que el rango de la ampliada es 2?",
            steps: [
              { say: "Añadimos la columna de términos independientes.", tex: String.raw`A^* = \left(\begin{array}{ccc|c} 1 & 1 & 1 & 1 \\ 2 & 2 & 2 & 3 \end{array}\right)` },
              { say: "Buscamos un menor de orden 2 no nulo usando esa columna.", tex: String.raw`\begin{vmatrix} 1 & 1 \\ 2 & 3 \end{vmatrix} = 3 - 2 = 1` },
            ],
            result: { say: "Ese menor vale 1: el rango de la ampliada es 2.", tex: String.raw`\operatorname{rg} A^* = 2` },
          },
          {
            id: "sist-rouche-proporcion",
            question: "¿Qué quiere decir que 1 y 3 no guardan la proporción?",
            steps: [
              { say: "Multiplicamos la primera ecuación entera por 2.", tex: String.raw`2x + 2y + 2z = 2` },
              { say: "Comparamos con la segunda: mismo lado izquierdo, pero pide 3 en lugar de 2.", tex: String.raw`2x + 2y + 2z = 3` },
            ],
            result: { say: "Los coeficientes van por 2, pero el término independiente no: la segunda fila ya no es múltiplo de la primera." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sist-rouche-contradiccion",
            question: "¿Por qué no tiene solución?",
            steps: [
              { say: "Dividimos la segunda ecuación entre 2.", tex: String.raw`x + y + z = \frac{3}{2}` },
              { say: "Nos pide que la misma suma valga 1 y 3/2 a la vez: imposible.", tex: String.raw`1 = \frac{3}{2}` },
            ],
            result: { say: "Las dos ecuaciones se contradicen: el sistema es incompatible." },
          },
          {
            id: "sist-rouche-planos",
            question: "¿Por qué son planos paralelos?",
            steps: [
              { say: "Vemos cada ecuación con tres incógnitas como un plano del espacio." },
              { say: "Comparamos los coeficientes (1, 1, 1) y (2, 2, 2): proporcionales, así que los planos tienen la misma orientación." },
              { say: "Como los términos no siguen la proporción, no coinciden: los vemos paralelos y separados." },
            ],
            result: { say: "Dos planos paralelos distintos no tienen ningún punto en común." },
          },
          {
            id: "sist-rouche-si-fuera-2",
            question: "¿Y si en la segunda pusiera 2 en vez de 3?",
            steps: [
              { say: "Tenemos entonces la segunda ecuación igual a la primera multiplicada por 2." },
              { say: "Calculamos los rangos: los dos valen 1, menos que las 3 incógnitas.", tex: String.raw`\operatorname{rg} A = \operatorname{rg} A^* = 1 < 3` },
            ],
            result: { say: "Sería compatible indeterminado: un solo plano, con infinitas soluciones." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sist-rouche-sin-rangos",
            question: "¿Se podía ver sin calcular rangos?",
            steps: [
              { say: "Restamos a la segunda ecuación el doble de la primera.", tex: String.raw`(2x + 2y + 2z) - 2(x + y + z) = 3 - 2` },
              { say: "Nos queda una igualdad falsa.", tex: String.raw`0 = 1` },
            ],
            result: { say: "Sí: con Gauss sale 0 = 1, señal de sistema incompatible." },
          },
        ],
      },
    ],
  },

  /* 4 · Discusión con un parámetro: x + y = 1, x + ay = 2 → a ≠ 1 SCD; a = 1 SI. */
  {
    id: "e2b-sistemas-parametro",
    setId: "e2b-sistemas",
    index: 6,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sist-param-discutir",
            question: "¿Qué es discutir un sistema?",
            steps: [
              { say: "Clasificamos el sistema para cada valor posible del parámetro a." },
              { say: "Separamos los valores de a en grupos, según el tipo de sistema que sale." },
            ],
            result: { say: "Discutir es decir, según a, si el sistema es SCD, SCI o SI." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sist-param-por-que-det",
            question: "¿Por qué empezamos por el determinante?",
            steps: [
              { say: "Sabemos que si |A| no es 0, el rango de A es 2, el máximo: solución única." },
              { say: "Así que los únicos valores que tenemos que estudiar con cuidado son los que lo anulan." },
              { say: "Calculamos y lo igualamos a 0.", tex: String.raw`a - 1 = 0 \to a = 1` },
            ],
            result: { say: "El determinante nos dice qué valores de a son los especiales: aquí solo a = 1." },
          },
          {
            id: "sist-param-a-menos-1",
            question: "¿Cómo sale a − 1?",
            steps: [{ say: "Multiplicamos la diagonal principal y restamos la secundaria.", tex: String.raw`1 \cdot a - 1 \cdot 1 = a - 1` }],
            result: { say: "Es el determinante de orden 2 con a en una casilla.", tex: String.raw`|A| = a - 1` },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sist-param-scd",
            question: "¿Por qué si a no es 1 el sistema es compatible determinado?",
            steps: [
              { say: "Vemos que |A| no es 0, así que el rango de A es 2.", tex: String.raw`\operatorname{rg} A = 2` },
              { say: "Miramos la ampliada: tiene solo 2 filas, así que su rango no pasa de 2, y es al menos el de A.", tex: String.raw`\operatorname{rg} A^* = 2` },
              { say: "Comparamos con las 2 incógnitas: los tres números coinciden." },
            ],
            result: { say: "Rangos iguales e iguales al número de incógnitas: solución única." },
          },
          {
            id: "sist-param-solucion",
            question: "¿Y cuál es esa solución única?",
            steps: [
              { say: "Restamos la primera ecuación a la segunda.", tex: String.raw`(a - 1)\,y = 1` },
              { say: "Despejamos y, que se puede porque a − 1 no es 0.", tex: String.raw`y = \frac{1}{a - 1}` },
              { say: "Sustituimos en la primera.", tex: String.raw`x = 1 - \frac{1}{a - 1} = \frac{a - 2}{a - 1}` },
            ],
            result: { say: "Depende de a, pero para cada a es un único punto.", tex: String.raw`\left(\frac{a - 2}{a - 1},\ \frac{1}{a - 1}\right)` },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sist-param-a-1-rangos",
            question: "¿Por qué con a = 1 los rangos son 1 y 2?",
            steps: [
              { say: "Sustituimos a = 1: las dos filas de A son iguales.", tex: String.raw`A = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \to \operatorname{rg} A = 1` },
              { say: "En la ampliada buscamos un menor con la columna de términos.", tex: String.raw`\begin{vmatrix} 1 & 1 \\ 1 & 2 \end{vmatrix} = 2 - 1 = 1` },
            ],
            result: { say: "Ese menor no es 0, así que el rango de A* es 2: rangos distintos, incompatible." },
          },
          {
            id: "sist-param-paralelas",
            question: "¿Por qué las rectas son paralelas?",
            steps: [
              { say: "Sustituimos a = 1 en el sistema.", tex: String.raw`x + y = 1 \qquad x + y = 2` },
              { say: "Vemos dos rectas con la misma pendiente, −1, pero a distinta altura." },
            ],
            result: { say: "Misma dirección y distinta posición: paralelas, sin punto en común." },
          },
          {
            id: "sist-param-sci",
            question: "¿Podría salir compatible indeterminado?",
            steps: [
              { say: "Para eso, en a = 1 las dos ecuaciones nos tendrían que dar la misma." },
              { say: "Comprobamos que no: los términos independientes son 1 y 2, distintos." },
              { say: "Si el 2 fuera un 1, nos quedaría x + y = 1 dos veces: infinitas soluciones." },
            ],
            result: { say: "Aquí no: con estos datos solo hay SCD o SI." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sist-param-comprobar-a",
            question: "¿Cómo lo compruebo con un valor concreto?",
            steps: [
              { say: "Probamos a = 2: nos queda x + y = 1 y x + 2y = 2.", tex: String.raw`y = 1 \qquad x = 0` },
              { say: "Lo comparamos con la fórmula general.", tex: String.raw`\left(\frac{2 - 2}{2 - 1},\ \frac{1}{2 - 1}\right) = (0,\ 1)` },
            ],
            result: { say: "Coincide: con a distinto de 1 hay una única solución." },
          },
        ],
      },
    ],
  },

  /* 5 · Sistema homogéneo: x + y − z = 0, 2x − y + z = 0, x + 2y − 2z = 0 → (0, λ, λ). */
  {
    id: "e2b-sistemas-homogeneo",
    setId: "e2b-sistemas",
    index: 7,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: "enunciado",
        doubts: [
          {
            id: "sist-homog-que-es",
            question: "¿Qué es un sistema homogéneo?",
            steps: [
              { say: "Miramos los términos independientes: todos valen 0." },
              { say: "Vemos que x = y = z = 0 siempre lo cumple: la solución trivial.", tex: String.raw`0 + 0 - 0 = 0` },
            ],
            result: { say: "Homogéneo es con todos los términos independientes nulos: siempre es compatible." },
          },
        ],
      },
      {
        at: 1,
        doubts: [
          {
            id: "sist-homog-det-cuentas",
            question: "¿De dónde salen el 0, el −5 y el 5?",
            steps: [
              { say: "Desarrollamos por la primera fila; el primer menor tacha fila 1 y columna 1.", tex: String.raw`\begin{vmatrix} -1 & 1 \\ 2 & -2 \end{vmatrix} = 2 - 2 = 0` },
              { say: "Para el segundo tachamos la columna 2.", tex: String.raw`\begin{vmatrix} 2 & 1 \\ 1 & -2 \end{vmatrix} = -4 - 1 = -5` },
              { say: "Para el tercero tachamos la columna 3.", tex: String.raw`\begin{vmatrix} 2 & -1 \\ 1 & 2 \end{vmatrix} = 4 + 1 = 5` },
              { say: "Multiplicamos por 1, −1 y −1, con los signos +, −, +.", tex: String.raw`1 \cdot 0 - 1 \cdot (-5) + (-1) \cdot 5 = 0 + 5 - 5 = 0` },
            ],
            result: { say: "El determinante es 0.", tex: String.raw`|A| = 0` },
          },
          {
            id: "sist-homog-por-que-mas",
            question: "¿Por qué el determinante 0 nos dice que hay más soluciones?",
            steps: [
              { say: "Sabemos que el sistema es compatible, porque tiene la solución nula." },
              { say: "Con |A| = 0, deducimos que el rango es menor que 3, el número de incógnitas.", tex: String.raw`\operatorname{rg} A < 3` },
              { say: "Aplicamos Rouché: compatible y rango menor que incógnitas, indeterminado." },
            ],
            result: { say: "Determinante 0 en un homogéneo significa infinitas soluciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sist-homog-por-que-sumar",
            question: "¿Por qué sumamos justo las dos primeras?",
            steps: [
              { say: "Miramos la y y la z: en la primera son +y − z y en la segunda −y + z." },
              { say: "Sumamos y se cancelan las dos a la vez.", tex: String.raw`(x + y - z) + (2x - y + z) = 3x` },
            ],
            result: { say: "Elegimos esas dos porque al sumarlas solo queda la x.", tex: String.raw`3x = 0 \to x = 0` },
          },
          {
            id: "sist-homog-tercera",
            question: "¿Y la tercera ecuación no se usa?",
            steps: [
              { say: "Sustituimos x = 0 en la tercera.", tex: String.raw`2y - 2z = 0` },
              { say: "Vemos que es la misma que y − z = 0 multiplicada por 2: no aporta nada nuevo." },
            ],
            result: { say: "La tercera depende de las otras; por eso el rango es 2 y no 3." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sist-homog-de-donde-y-z",
            question: "¿De dónde sale y − z = 0?",
            steps: [
              { say: "Sustituimos x = 0 en la primera ecuación.", tex: String.raw`0 + y - z = 0` },
              { say: "Nos queda que y y z tienen que ser iguales.", tex: String.raw`y = z` },
            ],
            result: { say: "Con x = 0, cualquier ecuación nos pide y = z." },
          },
          {
            id: "sist-homog-lambda",
            question: "¿Qué es λ?",
            steps: [
              { say: "Llamamos λ a un número cualquiera: es el parámetro." },
              { say: "Damos a y ese valor y, como z = y, z también vale λ.", tex: String.raw`y = \lambda \qquad z = \lambda` },
              { say: "Por ejemplo, con λ = 2 obtenemos una solución concreta.", tex: String.raw`(0,\ 2,\ 2)` },
            ],
            result: { say: "λ recorre todos los números: cada valor da una solución distinta.", tex: String.raw`(0,\ \lambda,\ \lambda)` },
          },
          {
            id: "sist-homog-libre",
            question: "¿Por qué hay una sola incógnita libre?",
            steps: [
              { say: "Restamos al número de incógnitas el rango.", tex: String.raw`3 - \operatorname{rg} A = 3 - 2 = 1` },
              { say: "Nos sale 1: un parámetro, que podemos poner en la y o en la z." },
            ],
            result: { say: "Incógnitas menos rango da el número de parámetros: aquí uno." },
          },
        ],
      },
      {
        at: "resultado",
        doubts: [
          {
            id: "sist-homog-comprobar",
            question: "¿Cómo compruebo que (0, λ, λ) funciona?",
            steps: [
              { say: "Sustituimos en las tres ecuaciones.", tex: String.raw`0 + \lambda - \lambda = 0 \qquad 0 - \lambda + \lambda = 0 \qquad 0 + 2\lambda - 2\lambda = 0` },
              { say: "Vemos que se cumplen para cualquier λ." },
            ],
            result: { say: "Las tres dan 0 = 0: hay infinitas soluciones, una recta que pasa por el origen." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-sistemas-cajero",
    setId: "e2b-sistemas",
    index: 4,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sib2-cajero-1a",
            question: "¿Cuántas ecuaciones?",
            steps: [
              { say: "Contamos las condiciones: número de billetes, dinero y la relación entre los de 10 y 50." },
            ],
            result: { say: "Tres ecuaciones." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sib2-cajero-2a",
            question: "¿Cómo sale 2y + 7z?",
            steps: [
              { say: "Sustituimos x: 20z + 20y + 50z = 260, y dividimos entre 10." },
            ],
            result: { say: "2y + 7z = 26." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sib2-cajero-3a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Sumamos 40 + 120 + 100 = 260 € y 4 + 6 + 2 = 12 billetes." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-sistemas-test",
    setId: "e2b-sistemas",
    index: 5,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sib2-test-1a",
            question: "¿Por qué 3a − f?",
            steps: [
              { say: "Sumamos 3 por cada acierto y restamos 1 por cada fallo." },
            ],
            result: { say: "136 puntos." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sib2-test-2a",
            question: "¿Por qué f = 2b?",
            steps: [
              { say: "Leemos: los blancos son la mitad de los fallos, así que los fallos son el doble." },
            ],
            result: { say: "f = 2b." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sib2-test-3a",
            question: "¿Cómo sale 180 − 11b?",
            steps: [
              { say: "Multiplicamos 3(60 − 3b) = 180 − 9b y restamos 2b." },
            ],
            result: { say: "b = 4." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sib2-test-4a",
            question: "¿Cómo lo compruebo?",
            steps: [
              { say: "Calculamos 3 · 48 − 8 = 136 y 48 + 8 + 4 = 60." },
            ],
            result: { say: "Cuadra." },
          },
        ],
      },
    ],
  },
  {
    id: "e2b-sistemas-discutir",
    setId: "e2b-sistemas",
    index: 8,
    course: "2.º de Bachillerato",
    sections: [
      {
        at: 1,
        doubts: [
          {
            id: "sib2-discutir-1a",
            question: "¿Por qué el determinante?",
            steps: [
              { say: "Buscamos los valores que hacen que la matriz pierda rango: son los que anulan el determinante." },
            ],
            result: { say: "(a − 1)²." },
          },
        ],
      },
      {
        at: 2,
        doubts: [
          {
            id: "sib2-discutir-2a",
            question: "¿Por qué determinado?",
            steps: [
              { say: "Aplicamos Rouché: rangos iguales al número de incógnitas." },
            ],
            result: { say: "Una única solución." },
          },
        ],
      },
      {
        at: 3,
        doubts: [
          {
            id: "sib2-discutir-3a",
            question: "¿Por qué la misma?",
            steps: [
              { say: "Sustituimos a = 1 en cada ecuación: queda x + y + z = 1." },
            ],
            result: { say: "Rango 1." },
          },
        ],
      },
      {
        at: 4,
        doubts: [
          {
            id: "sib2-discutir-4a",
            question: "¿Qué son dos parámetros?",
            steps: [
              { say: "Restamos rango e incógnitas: 3 − 1 = 2 incógnitas libres, por ejemplo y y z." },
            ],
            result: { say: "Un plano de soluciones." },
          },
        ],
      },
    ],
  },
];
