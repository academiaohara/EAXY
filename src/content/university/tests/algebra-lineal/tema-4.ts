import type { TestQuestion } from "../types";

const r = String.raw;

/**
 * Tema 4. Aplicaciones lineales: preguntas del tipo de las de los parciales. Las de verdadero o falso de examen se
 * plantean como «¿Cuál de estas afirmaciones es cierta?», con la justificación en los pasos y en los «¿por qué no?».
 */
export const TEMA_4: TestQuestion[] = [
  {
    id: "a4-es-lineal",
    lesson: "aplicacion-lineal",
    q: "¿Cuál de estas aplicaciones de $\\mathbb{R}^2$ en $\\mathbb{R}^2$ es lineal?",
    options: ["$T(x, y) = (x + 1,\\ y)$", "$T(x, y) = (xy,\\ x)$", "$T(x, y) = (2x - y,\\ 3y)$", "$T(x, y) = (x^2,\\ y)$"],
    answer: 2,
    steps: [
      { say: "Sus dos componentes son combinaciones de x e y, sin términos sueltos ni productos:", tex: r`T(x, y) = x(2, 0) + y(-1, 3)` },
      { say: "Por eso respeta las combinaciones, que es lo que pide la definición:", tex: r`T(\lambda u + \mu v) = \lambda T(u) + \mu T(v)` },
    ],
  },
  {
    id: "a4-cero-vf",
    lesson: "aplicacion-lineal",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "Si $T(0) = 0$, entonces $T$ es lineal",
      "Toda aplicación lineal lleva el vector nulo al vector nulo",
      "El determinante es una aplicación lineal de $M_2$ en $\\mathbb{R}$",
      "La traslación $T(v) = v + w$, con $w$ no nulo, es lineal",
    ],
    answer: 1,
    steps: [
      { say: "Tomando el número 0 en la condición del producto:", tex: r`T(0) = T(0 \cdot u) = 0 \cdot T(u)` },
      { say: "Cualquier vector multiplicado por 0 es el vector nulo:", tex: r`T(0) = 0` },
    ],
  },
  {
    id: "a4-imagen-combinacion",
    lesson: "aplicacion-lineal",
    q: "Si $T$ es lineal, $T(u) = (1, 2)$ y $T(v) = (0, -1)$, ¿cuánto vale $T(3u - 2v)$?",
    options: ["$(3, 8)$", "$(3, 4)$", "$(3, 6)$", "$(1, 1)$"],
    answer: 0,
    steps: [
      { say: "Por linealidad, la imagen de la combinación es la combinación de las imágenes:", tex: r`T(3u - 2v) = 3T(u) - 2T(v)` },
      { say: "Sustituyendo y operando:", tex: r`3(1, 2) - 2(0, -1) = (3, 6) + (0, 2) = (3, 8)` },
    ],
  },
  {
    id: "a4-ligado-vf",
    lesson: "imagenes-base",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "La imagen de un sistema libre siempre es libre",
      "La imagen de un sistema ligado siempre es ligada",
      "Una aplicación lineal de $\\mathbb{R}^2$ queda fijada por las imágenes de dos vectores cualesquiera",
      "Si $T(u_1)$ y $T(u_2)$ son libres, $u_1$ y $u_2$ pueden ser ligados",
    ],
    answer: 1,
    steps: [
      { say: "Si el sistema es ligado, hay una combinación nula con algún coeficiente distinto de cero:", tex: r`\lambda_1 u_1 + \dots + \lambda_k u_k = 0` },
      { say: "Aplicando T, la misma combinación de las imágenes da 0, así que también son ligadas:", tex: r`\lambda_1 T(u_1) + \dots + \lambda_k T(u_k) = T(0) = 0` },
    ],
  },
  {
    id: "a4-desde-datos",
    lesson: "imagenes-base",
    q: "$T$ es lineal, $T(1, 1) = (2, 0)$ y $T(1, -1) = (0, 2)$. ¿Cuánto vale $T(e_1)$?",
    options: ["$(2, 2)$", "$(1, -1)$", "$(2, 0)$", "$(1, 1)$"],
    answer: 3,
    steps: [
      { say: "El vector e₁ es la semisuma de los dos vectores de los datos:", tex: r`e_1 = \tfrac{1}{2}(1, 1) + \tfrac{1}{2}(1, -1)` },
      { say: "Por linealidad, su imagen es la semisuma de las imágenes:", tex: r`T(e_1) = \tfrac{1}{2}(2, 0) + \tfrac{1}{2}(0, 2) = (1, 1)` },
    ],
  },
  {
    id: "a4-tamano",
    lesson: "matriz-asociada",
    q: "¿De qué tamaño es la matriz asociada a una aplicación lineal $T: \\mathbb{R}^3 \\to \\mathbb{R}^5$?",
    options: ["$3 \\times 5$", "$5 \\times 3$", "$5 \\times 5$", "$3 \\times 3$"],
    answer: 1,
    steps: [
      { say: "Cada columna es la imagen de un vector de la base de salida, que tiene 3:", tex: r`T(e_1),\ T(e_2),\ T(e_3)` },
      { say: "Cada imagen tiene 5 coordenadas, que son las filas:", tex: r`A \in M_{5 \times 3}` },
    ],
  },
  {
    id: "a4-matriz",
    lesson: "matriz-asociada",
    q: "¿Cuál es la matriz en las bases canónicas de $T(x, y, z) = (x - z,\\ 2y + z)$?",
    options: [
      "$\\begin{pmatrix} 1 & 0 & -1 \\\\ 0 & 2 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\\\ -1 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & -1 & 0 \\\\ 2 & 1 & 0 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 2 \\\\ -1 & 1 \\end{pmatrix}$",
    ],
    answer: 0,
    steps: [
      { say: "Las columnas son las imágenes de la base canónica:", tex: r`T(e_1) = (1, 0),\ T(e_2) = (0, 2),\ T(e_3) = (-1, 1)` },
      { say: "Puestas en columnas, cada fila queda con los coeficientes de una componente:", tex: r`A = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 2 & 1 \end{pmatrix}` },
    ],
  },
  {
    id: "a4-cambio-base",
    lesson: "cambio-base-composicion",
    q: "$A$ es la matriz de $T$ en las bases $B$ y $C$; $P$ es la matriz de cambio de $B'$ a $B$ y $Q$ la de $C'$ a $C$. ¿Cuál es la matriz de $T$ en $B'$ y $C'$?",
    options: ["$PAQ^{-1}$", "$QAP^{-1}$", "$Q^{-1}AP$", "$P^{-1}AQ$"],
    answer: 2,
    steps: [
      { say: "Por los dos caminos del diagrama se llega a las coordenadas de T(v) en C:", tex: r`Q\,M = A\,P` },
      { say: "Despejando la matriz nueva:", tex: r`M = Q^{-1} A P` },
    ],
  },
  {
    id: "a4-semejantes-vf",
    lesson: "cambio-base-composicion",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "Dos matrices equivalentes tienen siempre el mismo determinante",
      "La matriz de $S \\circ T$ es $M(T)\\,M(S)$",
      "Dos matrices cuadradas con el mismo rango son siempre semejantes",
      "Las matrices de un endomorfismo en dos bases distintas tienen el mismo determinante",
    ],
    answer: 3,
    steps: [
      { say: "Las dos matrices son semejantes, con P la matriz de cambio de base:", tex: r`M = P^{-1}AP` },
      { say: "El determinante del producto es el producto de determinantes, y los de P se cancelan:", tex: r`\det M = \det(P^{-1}) \det A \det P = \det A` },
    ],
  },
  {
    id: "a4-composicion",
    lesson: "cambio-base-composicion",
    q: "Con $S(x, y) = (y, x)$ y $T(x, y) = (x + y, 0)$, ¿cuál es la matriz de $S \\circ T$?",
    options: [
      "$\\begin{pmatrix} 1 & 1 \\\\ 0 & 0 \\end{pmatrix}$",
      "$\\begin{pmatrix} 0 & 0 \\\\ 1 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 0 & 1 \\\\ 1 & 1 \\end{pmatrix}$",
      "$\\begin{pmatrix} 1 & 0 \\\\ 1 & 0 \\end{pmatrix}$",
    ],
    answer: 1,
    steps: [
      { say: "Primero actúa T y después S, que intercambia las componentes:", tex: r`S(T(x, y)) = S(x + y,\ 0) = (0,\ x + y)` },
      { say: "Sus columnas son las imágenes de e₁ y e₂, o el producto de las matrices con la de S a la izquierda:", tex: r`\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 1 & 1 \end{pmatrix}` },
    ],
  },
  {
    id: "a4-nucleo",
    lesson: "nucleo-imagen",
    q: "¿Cuál es el núcleo de $T(x, y, z) = (x + y,\\ y - z)$?",
    options: [
      "$\\langle (1, 1, 1) \\rangle$",
      "$\\langle (1, -1, 0), (0, 1, 1) \\rangle$",
      "$\\langle (-1, 1, 1) \\rangle$",
      "$\\{0\\}$",
    ],
    answer: 2,
    steps: [
      { say: "El núcleo son las soluciones del sistema homogéneo:", tex: r`x + y = 0,\quad y - z = 0` },
      { say: "Con y como parámetro, z = y y x = −y:", tex: r`(-y,\ y,\ y) = y(-1, 1, 1)` },
    ],
  },
  {
    id: "a4-dim-imagen",
    lesson: "nucleo-imagen",
    q: "¿Qué dimensión tiene la imagen de la aplicación de matriz $A = \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\end{pmatrix}$?",
    options: ["$1$", "$2$", "$3$", "$0$"],
    answer: 0,
    steps: [
      { say: "La imagen la generan las columnas, y su dimensión es el rango de A:", tex: r`\dim \operatorname{Im} T = \operatorname{rg} A` },
      { say: "La segunda fila es el doble de la primera:", tex: r`\operatorname{rg} A = 1` },
    ],
  },
  {
    id: "a4-dim-nucleo",
    lesson: "dimension-inyectividad",
    q: "Si $T: \\mathbb{R}^5 \\to \\mathbb{R}^3$ es lineal y suprayectiva, ¿qué dimensión tiene su núcleo?",
    options: ["$0$", "$3$", "$2$", "$5$"],
    answer: 2,
    steps: [
      { say: "Al ser suprayectiva, la imagen es todo el espacio de llegada:", tex: r`\dim \operatorname{Im} T = 3` },
      { say: "Por el teorema de la dimensión:", tex: r`\dim \ker T = 5 - 3 = 2` },
    ],
  },
  {
    id: "a4-inyectiva-vf",
    lesson: "dimension-inyectividad",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "Una aplicación lineal de $\\mathbb{R}^3$ en $\\mathbb{R}^2$ puede ser inyectiva",
      "Una aplicación lineal de $\\mathbb{R}^2$ en $\\mathbb{R}^3$ puede ser suprayectiva",
      "Un endomorfismo inyectivo de $\\mathbb{R}^3$ es biyectivo",
      "Si $\\ker T = \\{0\\}$, $T$ es suprayectiva",
    ],
    answer: 2,
    steps: [
      { say: "Si es inyectivo, el núcleo es el cero; por el teorema de la dimensión:", tex: r`\dim \operatorname{Im} T = 3 - 0 = 3` },
      { say: "Una imagen de dimensión 3 dentro de un espacio de dimensión 3 es todo el espacio:", tex: r`\operatorname{Im} T = \mathbb{R}^3` },
    ],
  },
  {
    id: "a4-antiimagen",
    lesson: "imagen-antiimagen",
    q: "Con $T(x, y) = (x + y,\\ 2x + 2y)$, ¿qué es $T^{-1}(1, 3)$?",
    options: ["La recta $x + y = 1$", "El vector $(1, 0)$", "La recta $x + y = 3$", "El conjunto vacío"],
    answer: 3,
    steps: [
      { say: "Hay que resolver el sistema T(x, y) = (1, 3):", tex: r`x + y = 1,\quad 2x + 2y = 3` },
      { say: "La segunda ecuación pide que x + y valga 3/2, y la primera, 1: es incompatible:", tex: r`T^{-1}(1, 3) \text{ no tiene ningún vector}` },
    ],
  },
  {
    id: "a4-antiimagen-vf",
    lesson: "imagen-antiimagen",
    q: "¿Cuál de estas afirmaciones es cierta?",
    options: [
      "La antiimagen de un vector no nulo es un subespacio",
      "La antiimagen de un subespacio contiene al núcleo",
      "La antiimagen de un vector siempre tiene un único elemento",
      "Si $w$ está en la imagen, $T^{-1}(w) = \\ker T$",
    ],
    answer: 1,
    steps: [
      { say: "Los vectores del núcleo van al vector nulo:", tex: r`T(k) = 0` },
      { say: "El vector nulo está en cualquier subespacio U, así que el núcleo está en su antiimagen:", tex: r`T(k) = 0 \in U \Rightarrow k \in T^{-1}(U)` },
    ],
  },
];
