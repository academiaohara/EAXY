import type { TestQuestion } from "../types";

const r = String.raw;

/**
 * Tema 5. Diagonalización: preguntas del tipo de las de los parciales. Las de verdadero o falso de examen se plantean
 * como «¿Cuál de estas afirmaciones es cierta?», con la justificación en los pasos y en los «¿por qué no?».
 */
export const TEMA_5: TestQuestion[] = [
  {
    id: "a5-es-propio",
    lesson: "valores-vectores-propios",
    q: "¿Cuál de estos vectores es vector propio de $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$?",
    options: ["$(0, 1)$", "$(1, 1)$", "$(1, 2)$", "$(1, -1)$"],
    answer: 1,
    steps: [
      { say: "Es propio si al multiplicarlo por A sale un múltiplo suyo:", tex: r`Av = \lambda v` },
      { say: "Con (1, 1) sale el triple, así que es propio de valor 3:", tex: r`A(1, 1)^t = (2 + 1,\ 0 + 3)^t = 3(1, 1)^t` },
    ],
  },
  {
    id: "a5-suma-vf",
    lesson: "valores-vectores-propios",
    q: "$u$ y $v$ son vectores propios independientes de $T$, los dos de valor propio $\\lambda$. ¿Cuál de estas afirmaciones es cierta?",
    options: [
      "$u + v$ es vector propio de valor $2\\lambda$",
      "$u + v$ no es vector propio de $T$",
      "$2u$ es vector propio de valor $2\\lambda$",
      "$u + v$ es vector propio de valor $\\lambda$",
    ],
    answer: 3,
    steps: [
      { say: "Por linealidad, la imagen de la suma es la suma de las imágenes:", tex: r`T(u + v) = T(u) + T(v) = \lambda u + \lambda v` },
      { say: "λ sale factor común una sola vez, y la suma no es nula porque son independientes:", tex: r`T(u + v) = \lambda(u + v)` },
    ],
  },
  {
    id: "a5-polinomio",
    lesson: "polinomio-caracteristico",
    q: "¿Cuáles son los valores propios de $A = \\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$?",
    options: ["$2$ y $5$", "$3$ y $4$", "$-2$ y $-5$", "$1$ y $10$"],
    answer: 0,
    steps: [
      { say: "La traza es 7 y el determinante, 12 − 2 = 10:", tex: r`p(\lambda) = \lambda^2 - 7\lambda + 10` },
      { say: "Los dos números que suman 7 y multiplican 10 son 2 y 5:", tex: r`p(\lambda) = (\lambda - 2)(\lambda - 5)` },
    ],
  },
  {
    id: "a5-singular-vf",
    lesson: "polinomio-caracteristico",
    q: "$A$ es una matriz cuadrada con $\\det A = 0$. ¿Cuál de estas afirmaciones es cierta?",
    options: ["$A$ no es diagonalizable", "Todos los valores propios de $A$ son 0", "$0$ es valor propio de $A$", "$A$ no tiene vectores propios"],
    answer: 2,
    steps: [
      { say: "Los valores propios son los números que anulan el polinomio característico:", tex: r`p(\lambda) = |A - \lambda I|` },
      { say: "En λ = 0 el polinomio vale el determinante de A, que es 0:", tex: r`p(0) = |A| = 0` },
    ],
  },
  {
    id: "a5-dimension",
    lesson: "subespacios-propios",
    q: "¿Qué dimensión tiene el subespacio propio $S(2)$ de $A = \\begin{pmatrix} 2 & 0 & 1 \\\\ 0 & 2 & 3 \\\\ 0 & 0 & 5 \\end{pmatrix}$?",
    options: ["$1$", "$2$", "$3$", "$0$"],
    answer: 1,
    steps: [
      { say: "Al restar 2 en la diagonal quedan tres filas proporcionales:", tex: r`A - 2I = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 0 & 3 \\ 0 & 0 & 3 \end{pmatrix}` },
      { say: "El rango es 1, y la dimensión es el orden menos el rango:", tex: r`\dim S(2) = 3 - 1 = 2` },
    ],
  },
  {
    id: "a5-tope-vf",
    lesson: "subespacios-propios",
    q: "$\\lambda$ es una raíz triple del polinomio característico de $A$. ¿Qué se puede asegurar de $\\dim S(\\lambda)$?",
    options: ["Que es exactamente 3", "Que es 0 o 3", "Que es al menos 3", "Que está entre 1 y 3"],
    answer: 3,
    steps: [
      { say: "Por ser valor propio, tiene algún vector propio:", tex: r`\dim S(\lambda) \ge 1` },
      { say: "Y la dimensión no pasa nunca de la multiplicidad:", tex: r`1 \le \dim S(\lambda) \le 3` },
    ],
  },
  {
    id: "a5-criterio",
    lesson: "criterio-diagonalizacion",
    q: "¿Cuál de estas matrices no es diagonalizable en $\\mathbb{R}$?",
    options: [
      "$\\begin{pmatrix} 1 & 5 \\\\ 0 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 4 & 0 \\\\ 0 & 4 \\end{pmatrix}$",
      "$\\begin{pmatrix} 4 & 1 \\\\ 0 & 4 \\end{pmatrix}$",
      "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$",
    ],
    answer: 2,
    steps: [
      { say: "Es triangular, con el 4 repetido en la diagonal: valor propio doble.", tex: r`p(\lambda) = (4 - \lambda)^2` },
      { say: "Su subespacio propio solo tiene dimensión 1, menos que la multiplicidad:", tex: r`\dim S(4) = 2 - \operatorname{rg}\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} = 1` },
    ],
  },
  {
    id: "a5-criterio-vf",
    lesson: "criterio-diagonalizacion",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "Si $A$ de orden 3 tiene tres valores propios reales distintos, es diagonalizable",
      "Si $A$ es diagonalizable, todos sus valores propios son distintos",
      "Si $A$ es diagonalizable, es invertible",
      "Si $A$ es invertible, es diagonalizable",
    ],
    answer: 0,
    steps: [
      { say: "Cada valor propio da al menos un vector propio:", tex: r`\dim S(\lambda_i) \ge 1` },
      { say: "Los de valores distintos son independientes: hay tres, que son una base de vectores propios.", tex: r`1 + 1 + 1 = 3` },
    ],
  },
  {
    id: "a5-pyd",
    lesson: "diagonalizar-matriz",
    q: "$A$ tiene $S(1) = \\langle (1, 2) \\rangle$ y $S(5) = \\langle (3, 4) \\rangle$. Si $D = \\begin{pmatrix} 5 & 0 \\\\ 0 & 1 \\end{pmatrix}$, ¿qué matriz $P$ cumple $D = P^{-1}AP$?",
    options: [
      "$\\begin{pmatrix} 1 & 3 \\\\ 2 & 4 \\end{pmatrix}$",
      "$\\begin{pmatrix} 3 & 4 \\\\ 1 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$",
    ],
    answer: 2,
    steps: [
      { say: "Las columnas de P son vectores propios, en el mismo orden que los valores de D:", tex: r`\lambda_1 = 5,\quad \lambda_2 = 1` },
      { say: "La primera columna es la del 5 y la segunda, la del 1:", tex: r`P = \begin{pmatrix} 3 & 1 \\ 4 & 2 \end{pmatrix}` },
    ],
  },
  {
    id: "a5-potencia",
    lesson: "diagonalizar-matriz",
    q: "Si $A = PDP^{-1}$ con $D$ diagonal, ¿cuánto vale $A^{10}$?",
    options: ["$P^{10}DP^{-10}$", "$PD^{10}P^{-1}$", "$D^{10}$", "$10\\,PDP^{-1}$"],
    answer: 1,
    steps: [
      { say: "Al multiplicar A por sí misma, los factores del medio dan la identidad:", tex: r`A^2 = PD\,(P^{-1}P)\,DP^{-1} = PD^2P^{-1}` },
      { say: "Al repetirlo hasta diez factores solo crece la potencia de D:", tex: r`A^{10} = PD^{10}P^{-1}` },
    ],
  },
  {
    id: "a5-cuerpo",
    lesson: "valores-propios-complejos",
    q: "¿Qué se puede decir de $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$?",
    options: [
      "Es diagonalizable en $\\mathbb{C}$, pero no en $\\mathbb{R}$",
      "Es diagonalizable en $\\mathbb{R}$ y en $\\mathbb{C}$",
      "Es diagonalizable en $\\mathbb{R}$, pero no en $\\mathbb{C}$",
      "No es diagonalizable en $\\mathbb{R}$ ni en $\\mathbb{C}$",
    ],
    answer: 0,
    steps: [
      { say: "Su polinomio característico no tiene raíces reales:", tex: r`p(\lambda) = \lambda^2 + 1 = 0 \Rightarrow \lambda = \pm i` },
      { say: "En los complejos hay dos valores propios distintos, y el orden es 2:", tex: r`\dim S(i) + \dim S(-i) = 1 + 1 = 2` },
    ],
  },
  {
    id: "a5-conjugado",
    lesson: "valores-propios-complejos",
    q: "$A$ es una matriz real y $(1, 2 - i)$ es vector propio de valor propio $3 + i$. ¿Qué otro vector propio tiene, y de qué valor?",
    options: [
      "$(1, 2 - i)$, de valor $3 - i$",
      "$(1, 2 + i)$, de valor $3 + i$",
      "$(1, -2 + i)$, de valor $-3 - i$",
      "$(1, 2 + i)$, de valor $3 - i$",
    ],
    answer: 3,
    steps: [
      { say: "Al conjugar la igualdad, A no cambia porque es real:", tex: r`Av = \lambda v \Rightarrow A\bar{v} = \bar{\lambda}\,\bar{v}` },
      { say: "Se conjugan el vector y el valor propio:", tex: r`\bar{v} = (1,\ 2 + i),\quad \bar{\lambda} = 3 - i` },
    ],
  },
  {
    id: "a5-solucion",
    lesson: "sistemas-diferenciales",
    q: "En el sistema $Y' = AY$, $A$ tiene $S(2) = \\langle (1, 1) \\rangle$ y $S(-1) = \\langle (1, -2) \\rangle$. ¿Cuál es $y_2$ en la solución general?",
    options: ["$C_1 e^{2x} + C_2 e^{-x}$", "$C_1 e^{2x} - 2C_2 e^{-x}$", "$C_1 e^{x} + C_2 e^{-2x}$", "$2C_1 e^{x} - C_2 e^{-2x}$"],
    answer: 1,
    steps: [
      { say: "Cada valor propio da una exponencial que multiplica a su vector:", tex: r`Y = C_1 e^{2x}\begin{pmatrix} 1 \\ 1 \end{pmatrix} + C_2 e^{-x}\begin{pmatrix} 1 \\ -2 \end{pmatrix}` },
      { say: "La segunda fila es y₂:", tex: r`y_2 = C_1 e^{2x} - 2C_2 e^{-x}` },
    ],
  },
  {
    id: "a5-inicial",
    lesson: "sistemas-diferenciales",
    q: "Con $Y = C_1 e^{x}(1, 1) + C_2 e^{4x}(1, -1)$ e $Y(0) = (5, 1)$, ¿cuánto valen las constantes?",
    options: ["$C_1 = 5,\\ C_2 = 1$", "$C_1 = 2,\\ C_2 = 3$", "$C_1 = 3,\\ C_2 = 2$", "$C_1 = 6,\\ C_2 = 4$"],
    answer: 2,
    steps: [
      { say: "En x = 0 las exponenciales valen 1:", tex: r`C_1 + C_2 = 5,\quad C_1 - C_2 = 1` },
      { say: "Sumando las dos ecuaciones sale la primera constante, y después la otra:", tex: r`2C_1 = 6 \Rightarrow C_1 = 3,\quad C_2 = 2` },
    ],
  },
  {
    id: "a5-forma",
    lesson: "sistemas-complejos",
    q: "Si la matriz real de un sistema $Y' = AY$ tiene el valor propio $-1 + 3i$, ¿qué funciones aparecen en sus soluciones reales?",
    options: [
      "$e^{-x}\\cos 3x$ y $e^{-x}\\operatorname{sen} 3x$",
      "$e^{3x}\\cos x$ y $e^{3x}\\operatorname{sen} x$",
      "$e^{-x}$ y $e^{3x}$",
      "$\\cos 3x$ y $\\operatorname{sen} 3x$, sin exponencial",
    ],
    answer: 0,
    steps: [
      { say: "La parte real queda en la exponencial y la imaginaria pasa a la fórmula de Euler:", tex: r`e^{(-1 + 3i)x} = e^{-x}(\cos 3x + i\operatorname{sen} 3x)` },
      { say: "Las partes real e imaginaria llevan esas dos funciones:", tex: r`e^{-x}\cos 3x,\quad e^{-x}\operatorname{sen} 3x` },
    ],
  },
  {
    id: "a5-partes",
    lesson: "sistemas-complejos",
    q: "$A$ es real y tiene el valor propio $i$ con vector propio $(1, i)$. ¿Cuál de estas es solución de $Y' = AY$?",
    options: ["$(\\cos x,\\ \\operatorname{sen} x)$", "$(\\operatorname{sen} x,\\ -\\cos x)$", "$(e^{x},\\ 0)$", "$(\\cos x,\\ -\\operatorname{sen} x)$"],
    answer: 3,
    steps: [
      { say: "Al multiplicar la exponencial por el vector propio queda:", tex: r`(\cos x + i\operatorname{sen} x)(1,\ i) = (\cos x + i\operatorname{sen} x,\ i\cos x - \operatorname{sen} x)` },
      { say: "Su parte real es una solución real:", tex: r`Y_1 = (\cos x,\ -\operatorname{sen} x)` },
    ],
  },
];
