import type { TestQuestion } from "../types";

const r = String.raw;

/**
 * Tema 3. Espacios vectoriales: preguntas del tipo de las de los parciales. Las de verdadero o falso de examen se
 * plantean como «¿Cuál de estas afirmaciones es cierta?», con la justificación en los pasos y en los «¿por qué no?».
 */
export const TEMA_3: TestQuestion[] = [
  {
    id: "a3-subespacio-vf",
    lesson: "espacio-vectorial-subespacios",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "$\\{(x, y, z, t) : x + 2y = z + 2\\}$ es subespacio de $\\mathbb{R}^4$",
      "$\\{(x, y, z, t) : x = z,\\ y = t = 0\\}$ es subespacio de $\\mathbb{R}^4$",
      "$\\{(x, y) : y = x^2\\}$ es subespacio de $\\mathbb{R}^2$",
      "$\\{(x, y) : xy = 0\\}$ es subespacio de $\\mathbb{R}^2$",
    ],
    answer: 1,
    steps: [
      { say: "Los vectores del segundo conjunto son los de la forma (a, 0, a, 0):", tex: r`(a, 0, a, 0) = a(1, 0, 1, 0)` },
      { say: "Es el conjunto de los múltiplos de un vector, así que cualquier combinación vuelve a estar dentro:", tex: r`\lambda a(1,0,1,0) + \mu b(1,0,1,0) = (\lambda a + \mu b)(1,0,1,0)` },
    ],
  },
  {
    id: "a3-dim-polinomios",
    lesson: "espacio-vectorial-subespacios",
    q: "¿Cuál es la dimensión de $\\mathbb{R}_3[x]$, los polinomios de grado menor o igual que 3?",
    options: ["$3$", "$6$", "$4$", "Infinita"],
    answer: 2,
    steps: [
      { say: "Todo polinomio de grado como mucho 3 es combinación de cuatro polinomios:", tex: r`a + bx + cx^2 + dx^3` },
      { say: "Esos cuatro son libres, así que son base y la dimensión es 4:", tex: r`B_c = \{1, x, x^2, x^3\}` },
    ],
  },
  {
    id: "a3-combinacion",
    lesson: "combinacion-generador",
    q: "¿Para qué valor de $a$ es $(1, a, 3)$ combinación lineal de $(1, 0, 1)$ y $(0, 1, 1)$?",
    options: ["$a = 2$", "$a = 3$", "$a = 0$", "Para ningún valor"],
    answer: 0,
    steps: [
      { say: "Una combinación de los dos vectores tiene la forma:", tex: r`\lambda(1, 0, 1) + \mu(0, 1, 1) = (\lambda,\ \mu,\ \lambda + \mu)` },
      { say: "Igualando, la primera da 1 y la segunda da a; la tercera obliga a que sumen 3:", tex: r`1 + a = 3 \Rightarrow a = 2` },
    ],
  },
  {
    id: "a3-generador-vf",
    lesson: "combinacion-generador",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "Un sistema generador de un subespacio siempre tiene más vectores que su dimensión",
      "Tres vectores cualesquiera de $\\mathbb{R}^2$ generan $\\mathbb{R}^2$",
      "Si a un sistema generador de $V$ se le añade un vector de $V$, sigue generando $V$",
      "Dos vectores no alineados generan $\\mathbb{R}^3$",
    ],
    answer: 2,
    steps: [
      { say: "Todo lo que generaban los vectores de antes se sigue obteniendo, con coeficiente 0 en el nuevo:", tex: r`v = \lambda_1 u_1 + \dots + \lambda_k u_k + 0 \cdot w` },
      { say: "Y como el vector añadido está en V, no se genera nada de fuera:", tex: r`\langle u_1, \dots, u_k, w \rangle = V` },
    ],
  },
  {
    id: "a3-ligado-vf",
    lesson: "dependencia-independencia",
    q: "En un espacio vectorial $V$ de dimensión 4, ¿cuál de estas afirmaciones es cierta?",
    options: [
      "Cinco vectores de $V$ forman siempre un sistema ligado",
      "Si $v_1, v_2, v_3, v_4$ son ligados, entonces $v_1, v_2$ son libres",
      "Si $v_1, v_2$ son libres y $v_3$ no es múltiplo de ninguno de ellos, los tres son libres",
      "Un sistema que contiene el vector nulo puede ser libre",
    ],
    answer: 0,
    steps: [
      { say: "En un espacio de dimensión 4 no puede haber más de 4 vectores libres:", tex: r`\operatorname{rg}(v_1, \dots, v_5) \le 4` },
      { say: "Con cinco vectores el rango es menor que el número de vectores, así que son ligados:", tex: r`\operatorname{rg} < 5` },
    ],
  },
  {
    id: "a3-param-k",
    lesson: "dependencia-independencia",
    q: "¿Para qué valor de $k$ son linealmente dependientes $(1, 1, 0)$, $(1, 0, 1)$ y $(0, 1, k)$?",
    options: ["$k = 1$", "$k = -1$", "$k = 0$", "Para ningún valor"],
    answer: 1,
    steps: [
      { say: "Son tres vectores de tres componentes: se calcula el determinante con ellos en filas:", tex: r`\begin{vmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & k \end{vmatrix} = -1 - k` },
      { say: "Son dependientes justo cuando el determinante se anula:", tex: r`-1 - k = 0 \iff k = -1` },
    ],
  },
  {
    id: "a3-polinomios-vf",
    lesson: "base-dimension-coordenadas",
    q: "Si $1 + x^3$, $1 + x^2$ y $1 + x$ pertenecen a un subespacio $V$ de $\\mathbb{R}_3[x]$, ¿qué se puede asegurar?",
    options: ["$\\dim V = 2$", "$\\dim V = 1$", "$\\dim V = 4$", "$\\dim V \\geq 3$"],
    answer: 3,
    steps: [
      { say: "En coordenadas de la base 1, x, x², x³ son estos tres vectores:", tex: r`(1,0,0,1),\ (1,0,1,0),\ (1,1,0,0)` },
      { say: "Son libres, así que V contiene tres vectores libres y su dimensión es al menos 3:", tex: r`\operatorname{rg} = 3 \Rightarrow \dim V \ge 3` },
    ],
  },
  {
    id: "a3-r4-vf",
    lesson: "base-dimension-coordenadas",
    q: "Los vectores $(1, 2, -1, 3)$, $(0, 1, 2, 3)$ y $(-1, 0, 1, 1)$ están en un subespacio $V$ de $\\mathbb{R}^4$. ¿Puede ser $\\dim V = 2$?",
    options: [
      "No: son libres, así que $\\dim V \\geq 3$",
      "Sí: son tres vectores de $\\mathbb{R}^4$",
      "Sí, siempre que uno sea combinación de los otros dos",
      "No: $V$ tendría que ser $\\mathbb{R}^4$",
    ],
    answer: 0,
    steps: [
      { say: "Se escalonan los tres vectores en filas:", tex: r`(1,2,-1,3),\ (0,1,2,3),\ (0,0,-4,-2)` },
      { say: "Quedan tres filas no nulas: son libres y V no puede tener dimensión 2:", tex: r`\operatorname{rg} = 3 \Rightarrow \dim V \ge 3` },
    ],
  },
  {
    id: "a3-coordenadas",
    lesson: "base-dimension-coordenadas",
    q: "¿Cuáles son las coordenadas de $(3, 1)$ en la base $B = \\{(1, 1), (-1, 1)\\}$?",
    options: ["$(3, 1)_B$", "$(1, 2)_B$", "$(2, -1)_B$", "$(-1, 2)_B$"],
    answer: 2,
    steps: [
      { say: "Se buscan los números a y b que dan (3, 1) al combinar los dos vectores de B:", tex: r`a - b = 3,\quad a + b = 1` },
      { say: "Sumando las dos ecuaciones sale a, y después b:", tex: r`2a = 4 \Rightarrow a = 2,\quad b = -1` },
    ],
  },
  {
    id: "a3-cambio",
    lesson: "cambio-base",
    q: "Si $P$ es la matriz de cambio de base de $B$ a la canónica, con $X_C = P X_B$, ¿qué tiene $P$ en sus columnas?",
    options: [
      "Los vectores de la canónica escritos en $B$",
      "Los vectores de $B$ escritos en la canónica",
      "Las coordenadas en $B$ de un vector cualquiera",
      "Los vectores de $B$ escritos en filas",
    ],
    answer: 1,
    steps: [
      { say: "Las coordenadas en B del primer vector de B son 1 y luego ceros; P por ellas da la primera columna:", tex: r`P \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix} = \text{columna } 1` },
      { say: "Y eso tiene que ser el primer vector de B en la canónica; igual con los demás:", tex: r`P = (u_1\ \ u_2\ \ \dots\ \ u_n)` },
    ],
  },
  {
    id: "a3-cambio-polinomio",
    lesson: "cambio-base",
    q: "¿Cuáles son las coordenadas de $3 + 2x + x^2$ en la base $B = \\{1,\\ 1 + x,\\ 1 + x + x^2\\}$?",
    options: ["$(3, 2, 1)_B$", "$(1, 1, 3)_B$", "$(2, 1, 1)_B$", "$(1, 1, 1)_B$"],
    answer: 3,
    steps: [
      { say: "Se escribe la combinación y se agrupan las potencias:", tex: r`a + b(1 + x) + c(1 + x + x^2) = (a + b + c) + (b + c)x + cx^2` },
      { say: "Igualando con 3 + 2x + x² y resolviendo de abajo arriba:", tex: r`c = 1,\quad b = 1,\quad a = 1` },
    ],
  },
  {
    id: "a3-implicitas-n",
    lesson: "parametricas-implicitas",
    q: "¿Cuántas ecuaciones implícitas independientes describen un subespacio de dimensión 2 de $\\mathbb{R}^5$?",
    options: ["$2$", "$5$", "$3$", "$7$"],
    answer: 2,
    steps: [
      { say: "Cada implícita independiente quita una dimensión al espacio:", tex: r`\text{n.º de implícitas} = \dim V - \dim U` },
      { say: "Aquí el espacio tiene dimensión 5 y el subespacio 2:", tex: r`5 - 2 = 3` },
    ],
  },
  {
    id: "a3-implicita",
    lesson: "parametricas-implicitas",
    q: "¿Cuál es una ecuación implícita de $U = \\langle (1, 0, 1), (0, 1, 1) \\rangle$?",
    options: ["$x + y - z = 0$", "$x + y + z = 0$", "$x - y = 0$", "$z = 1$"],
    answer: 0,
    steps: [
      { say: "Un vector (x, y, z) está en U si no aumenta el rango de los dos generadores:", tex: r`\begin{vmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ x & y & z \end{vmatrix} = 0` },
      { say: "Desarrollando por la primera fila:", tex: r`(z - y) + (0 - x) = 0 \Rightarrow x + y - z = 0` },
    ],
  },
  {
    id: "a3-grassmann",
    lesson: "suma-interseccion",
    q: "En $\\mathbb{R}^4$, $\\dim U = 3$, $\\dim W = 3$ y $U + W = \\mathbb{R}^4$. ¿Cuánto vale $\\dim(U \\cap W)$?",
    options: ["$0$", "$1$", "$3$", "$2$"],
    answer: 3,
    steps: [
      { say: "La fórmula de Grassmann relaciona las cuatro dimensiones:", tex: r`\dim(U + W) = \dim U + \dim W - \dim(U \cap W)` },
      { say: "Sustituyendo y despejando:", tex: r`4 = 3 + 3 - \dim(U \cap W) \Rightarrow \dim(U \cap W) = 2` },
    ],
  },
  {
    id: "a3-directa-vf",
    lesson: "suma-interseccion",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "Si $U \\cap W = \\{0\\}$, entonces $U + W$ es todo el espacio",
      "Dos planos de $\\mathbb{R}^3$ que pasan por el origen pueden estar en suma directa",
      "Si $U \\oplus W = V$, cada vector de $V$ se escribe de una sola forma como $u + w$, con $u \\in U$ y $w \\in W$",
      "La unión de dos subespacios siempre es un subespacio",
    ],
    answer: 2,
    steps: [
      { say: "Si un vector tuviera dos repartos, restándolos quedaría un vector que está en U y en W:", tex: r`u + w = u' + w' \Rightarrow u - u' = w' - w` },
      { say: "En una suma directa ese vector común solo puede ser el nulo, así que los dos repartos coinciden:", tex: r`u - u' = 0,\quad w' - w = 0` },
    ],
  },
  {
    id: "a3-interseccion",
    lesson: "suma-interseccion",
    q: "En $\\mathbb{R}^4$, ¿cuál es la dimensión de la intersección de $U: z = t$ y $V: x = y$?",
    options: ["$1$", "$2$", "$3$", "$0$"],
    answer: 1,
    steps: [
      { say: "La intersección cumple las implícitas de los dos a la vez:", tex: r`z = t,\quad x = y` },
      { say: "Son dos ecuaciones independientes en un espacio de dimensión 4:", tex: r`4 - 2 = 2` },
    ],
  },
];
