import type { TestQuestion } from "../types";

const r = String.raw;

/**
 * Tema 6. Geometría euclídea: preguntas del tipo de las de los parciales. Las de verdadero o falso de examen se plantean
 * como «¿Cuál de estas afirmaciones es cierta?», con la justificación en los pasos y en los «¿por qué no?».
 */
export const TEMA_6: TestQuestion[] = [
  {
    id: "a6-condiciones",
    lesson: "producto-escalar",
    q: r`¿Cuál de estas expresiones es un producto escalar en $\mathbb{R}^2$?`,
    options: ["$x_1y_1 - x_2y_2$", "$x_1y_1 + x_2y_2 + 1$", "$2x_1y_1 + 3x_2y_2$", "$x_1y_1 + x_1y_2$"],
    answer: 2,
    steps: [
      { say: "Al cambiar x por y no varía, y cada término es lineal en x y en y:", tex: r`2x_1y_1 + 3x_2y_2 = 2y_1x_1 + 3y_2x_2` },
      { say: "Es definida positiva, porque es una suma de cuadrados con coeficientes positivos:", tex: r`x \cdot x = 2x_1^2 + 3x_2^2` },
    ],
  },
  {
    id: "a6-cuadrado-suma",
    lesson: "producto-escalar",
    q: r`Si $u \cdot u = 4$, $v \cdot v = 9$ y $u \cdot v = -2$, ¿cuánto vale $(u + v) \cdot (u + v)$?`,
    options: ["$13$", "$9$", "$17$", "$11$"],
    answer: 1,
    steps: [
      { say: "Por linealidad y simetría, se desarrolla como el cuadrado de una suma:", tex: r`(u + v) \cdot (u + v) = u \cdot u + 2\,u \cdot v + v \cdot v` },
      { say: "Al sustituir, el término del medio resta:", tex: r`4 + 2 \cdot (-2) + 9 = 9` },
    ],
  },
  {
    id: "a6-gram",
    lesson: "matriz-gram",
    q: r`¿Cuál es la matriz de Gram del producto escalar de cuadrado $x_1^2 + 6x_1x_2 + 10x_2^2$?`,
    options: [
      r`$\begin{pmatrix} 1 & 3 \\ 3 & 10 \end{pmatrix}$`,
      r`$\begin{pmatrix} 1 & 6 \\ 6 & 10 \end{pmatrix}$`,
      r`$\begin{pmatrix} 1 & 6 \\ 0 & 10 \end{pmatrix}$`,
      r`$\begin{pmatrix} 10 & 3 \\ 3 & 1 \end{pmatrix}$`,
    ],
    answer: 0,
    steps: [
      { say: "Los coeficientes de los cuadrados van en la diagonal, en su orden:", tex: r`g_{11} = 1,\quad g_{22} = 10` },
      { say: "El término cruzado se reparte entre dos posiciones iguales:", tex: r`2g_{12} = 6 \Rightarrow g_{12} = g_{21} = 3` },
    ],
  },
  {
    id: "a6-producto-gram",
    lesson: "matriz-gram",
    q: r`Con $G = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$, ¿cuánto vale $u \cdot v$ si $u = (1, -1)$ y $v = (2, 1)$?`,
    options: ["$1$", "$4$", "$-3$", "$0$"],
    answer: 3,
    steps: [
      { say: "Primero se multiplica la fila de u por G:", tex: r`(1, -1)\,G = (2 - 1,\ 1 - 3) = (1, -2)` },
      { say: "Después, el resultado por v:", tex: r`1 \cdot 2 + (-2) \cdot 1 = 0` },
    ],
  },
  {
    id: "a6-cambio-base",
    lesson: "matriz-gram",
    q: r`$C$ tiene en columnas una base nueva y $G$ es la matriz de Gram en la antigua. ¿Cuál es la matriz de Gram en la nueva?`,
    options: ["$C^{-1} G C$", "$C G C^t$", "$C^t G C$", "$G C$"],
    answer: 2,
    steps: [
      { say: "Las coordenadas antiguas se obtienen multiplicando las nuevas por C:", tex: r`x = C\hat x,\quad y = C\hat y` },
      { say: "Al sustituir, la C del primer vector queda traspuesta:", tex: r`x^t G y = \hat x^t (C^t G C)\, \hat y` },
    ],
  },
  {
    id: "a6-criterio",
    lesson: "criterio-producto-escalar",
    q: r`¿Para qué valores de $a$ es $\begin{pmatrix} a & 2 \\ 2 & 1 \end{pmatrix}$ la matriz de un producto escalar?`,
    options: ["$a > 0$", "$a > 4$", "$a < 4$", r`$a \ge 4$`],
    answer: 1,
    steps: [
      { say: "La matriz es simétrica, y el primer menor tiene que ser positivo:", tex: r`\Delta_1 = a > 0` },
      { say: "El determinante también, y es la condición más exigente:", tex: r`\Delta_2 = a - 4 > 0` },
    ],
  },
  {
    id: "a6-diagonal-vf",
    lesson: "criterio-producto-escalar",
    q: "$G$ es una matriz simétrica de orden 3 con todos los números de la diagonal positivos. ¿Cuál de estas afirmaciones es cierta?",
    options: [
      "$G$ es la matriz de un producto escalar",
      "$G$ puede ser o no la matriz de un producto escalar",
      "$G$ no puede ser la matriz de un producto escalar",
      r`Si además $\det G > 0$, es la matriz de un producto escalar`,
    ],
    answer: 1,
    steps: [
      { say: "La diagonal positiva solo dice que los vectores de la base tienen cuadrado positivo; con la identidad, sí es un producto escalar:", tex: r`e_i \cdot e_i = g_{ii} > 0` },
      { say: "Con unos en la diagonal y doses fuera, la diagonal es positiva y el menor de orden 2 falla:", tex: r`\Delta_2 = \begin{vmatrix} 1 & 2 \\ 2 & 1 \end{vmatrix} = -3 < 0` },
    ],
  },
  {
    id: "a6-norma",
    lesson: "norma-angulo-distancia",
    q: r`Con $G = \begin{pmatrix} 1 & 1 \\ 1 & 3 \end{pmatrix}$, ¿cuál es la norma de $(1, 1)$?`,
    options: [r`$\sqrt 2$`, "$6$", r`$\sqrt 6$`, "$2$"],
    answer: 2,
    steps: [
      { say: "El cuadrado escalar se calcula con todos los números de G:", tex: r`u \cdot u = 1 + 1 + 1 + 3 = 6` },
      { say: "La norma es su raíz:", tex: r`\lVert u \rVert = \sqrt{u \cdot u} = \sqrt 6` },
    ],
  },
  {
    id: "a6-angulo",
    lesson: "norma-angulo-distancia",
    q: r`Si $\lVert u \rVert = 2$, $\lVert v \rVert = 3$ y $u \cdot v = -3$, ¿qué ángulo forman $u$ y $v$?`,
    options: [r`$60^{\circ}$`, r`$30^{\circ}$`, r`$150^{\circ}$`, r`$120^{\circ}$`],
    answer: 3,
    steps: [
      { say: "El coseno es el producto dividido entre las dos normas:", tex: r`\cos\theta = \frac{-3}{2 \cdot 3} = -\frac{1}{2}` },
      { say: "Al ser negativo, el ángulo es obtuso:", tex: r`\theta = 180^{\circ} - 60^{\circ} = 120^{\circ}` },
    ],
  },
  {
    id: "a6-pitagoras",
    lesson: "gram-schmidt",
    q: "$u$ y $v$ son dos vectores no nulos y ortogonales. ¿Cuál de estas afirmaciones es cierta?",
    options: [
      r`$\lVert u + v \rVert^2 = \lVert u \rVert^2 + \lVert v \rVert^2$`,
      r`$\lVert u + v \rVert = \lVert u \rVert + \lVert v \rVert$`,
      "$u$ y $v$ son linealmente dependientes",
      r`$\lVert u + v \rVert = 0$`,
    ],
    answer: 0,
    steps: [
      { say: "El cuadrado de la norma de la suma se desarrolla con el producto escalar:", tex: r`\lVert u + v \rVert^2 = u \cdot u + 2\,u \cdot v + v \cdot v` },
      { say: "Al ser ortogonales, el término del medio es 0; es el teorema de Pitágoras:", tex: r`u \cdot v = 0` },
    ],
  },
  {
    id: "a6-gram-schmidt",
    lesson: "gram-schmidt",
    q: r`Con el producto usual, se aplica Gram-Schmidt a $v_1 = (1, 1)$ y $v_2 = (3, 1)$, con $u_1 = v_1$. ¿Cuál es $u_2$?`,
    options: ["$(1, -1)$", "$(2, 0)$", "$(5, 3)$", "$(3, -1)$"],
    answer: 0,
    steps: [
      { say: "Se calcula cuántas veces tiene v₂ al vector u₁:", tex: r`\frac{v_2 \cdot u_1}{u_1 \cdot u_1} = \frac{3 + 1}{1 + 1} = 2` },
      { say: "Se le quita esa parte:", tex: r`(3, 1) - 2(1, 1) = (1, -1)` },
    ],
  },
  {
    id: "a6-dimension",
    lesson: "suplemento-ortogonal",
    q: r`¿Qué dimensión tiene el suplemento ortogonal de $U = \{x + y + z + t = 0\}$ en $\mathbb{R}^4$?`,
    options: ["$3$", "$1$", "$2$", "$4$"],
    answer: 1,
    steps: [
      { say: "U tiene una sola ecuación, así que pierde una dimensión:", tex: r`\dim U = 4 - 1 = 3` },
      { say: "Las dimensiones de U y de su suplemento suman la del espacio, con cualquier producto escalar:", tex: r`\dim U^{\perp} = 4 - 3 = 1` },
    ],
  },
  {
    id: "a6-suplemento",
    lesson: "suplemento-ortogonal",
    q: r`Con $G = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, ¿qué vector genera el suplemento ortogonal de $\langle (1, 1) \rangle$?`,
    options: ["$(1, -1)$", "$(1, 1)$", "$(1, 2)$", "$(2, -1)$"],
    answer: 3,
    steps: [
      { say: "La ecuación del suplemento sale de multiplicar el vector por G:", tex: r`(1, 1)\,G = (1, 2) \Rightarrow x + 2y = 0` },
      { say: "Con y = −1 sale x = 2:", tex: r`(2, -1)` },
    ],
  },
  {
    id: "a6-proyeccion",
    lesson: "proyeccion-ortogonal",
    q: r`Con el producto usual, ¿cuál es la proyección ortogonal de $(3, 1)$ sobre $\langle (1, 1) \rangle$?`,
    options: ["$(4, 4)$", "$(1, -1)$", "$(2, 2)$", r`$(2\sqrt 2, 2\sqrt 2)$`],
    answer: 2,
    steps: [
      { say: "El coeficiente es el producto de los dos vectores entre el cuadrado de (1, 1):", tex: r`\frac{(3, 1) \cdot (1, 1)}{(1, 1) \cdot (1, 1)} = \frac{4}{2} = 2` },
      { say: "Ese número multiplica al vector sobre el que se proyecta:", tex: r`2(1, 1)` },
    ],
  },
  {
    id: "a6-proyeccion-vf",
    lesson: "proyeccion-ortogonal",
    q: "$V$ es un subespacio de un espacio euclídeo y $v$ es un vector no nulo de $V$. ¿Cuál de estas afirmaciones es cierta?",
    options: [
      "La proyección ortogonal de $v$ sobre $V$ es $0$",
      "La proyección ortogonal de $v$ sobre $V$ es $v$",
      "La proyección ortogonal de $v$ sobre $V$ es unitaria",
      "La proyección ortogonal de $v$ sobre $V$ depende de la base de $V$",
    ],
    answer: 1,
    steps: [
      { say: "Cada vector se descompone de una sola manera en una parte de V y otra ortogonal a V:", tex: r`v = p + q,\quad p \in V,\quad q \in V^{\perp}` },
      { say: "Si v ya está en V, esa descomposición es v más el vector nulo:", tex: r`v = v + 0` },
    ],
  },
  {
    id: "a6-simetrico",
    lesson: "operadores-simetricos",
    q: r`En una base con $G = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, un operador tiene matriz $A = \begin{pmatrix} 1 & a \\ 1 & 3 \end{pmatrix}$. ¿Para qué valor de $a$ es simétrico?`,
    options: ["$2$", "$1$", r`$\frac{1}{2}$`, "$0$"],
    answer: 0,
    steps: [
      { say: "El operador es simétrico cuando la matriz GA lo es:", tex: r`GA = \begin{pmatrix} 1 & a \\ 2 & 6 \end{pmatrix}` },
      { say: "Los dos números de fuera de la diagonal tienen que ser iguales:", tex: r`a = 2` },
    ],
  },
  {
    id: "a6-propios-vf",
    lesson: "operadores-simetricos",
    q: r`$u$ y $v$ son vectores propios de $T$, de valores propios distintos. ¿Cuál de estas afirmaciones es cierta?`,
    options: [
      "$u$ y $v$ son siempre ortogonales",
      "$u$ y $v$ nunca son ortogonales",
      "Si $T$ es simétrico, $u$ y $v$ son unitarios",
      "Si $T$ es simétrico, $u$ y $v$ son ortogonales",
    ],
    answer: 3,
    steps: [
      { say: "Si T es simétrico, da igual aplicarlo a u o a v:", tex: r`T(u) \cdot v = u \cdot T(v) \Rightarrow \lambda\,u \cdot v = \mu\,u \cdot v` },
      { say: "Al pasar todo a un lado, el producto tiene que ser 0, porque los valores son distintos:", tex: r`(\lambda - \mu)\,u \cdot v = 0 \Rightarrow u \cdot v = 0` },
    ],
  },
  {
    id: "a6-espectral-vf",
    lesson: "diagonalizacion-ortogonal",
    q: r`$A$ es una matriz real y simétrica. ¿Cuál de estas afirmaciones es cierta?`,
    options: [
      "Todos los valores propios de $A$ son positivos",
      "Todos los valores propios de $A$ son distintos",
      "Hay una matriz ortogonal $P$ con $P^t A P$ diagonal",
      "Toda matriz $P$ que diagonaliza $A$ es ortogonal",
    ],
    answer: 2,
    steps: [
      { say: "Con el producto usual, el operador de matriz A es simétrico, y tiene una base ortonormal de vectores propios:", tex: r`G = I,\quad GA = A = A^t` },
      { say: "Con esa base en columnas, la inversa de P es su traspuesta:", tex: r`P^t P = I \Rightarrow P^{-1} A P = P^t A P` },
    ],
  },
  {
    id: "a6-segundo-propio",
    lesson: "diagonalizacion-ortogonal",
    q: r`$A$ es simétrica de orden 2, con valores propios $3$ y $-1$, y $S(3) = \langle (1, 2) \rangle$. ¿Qué vector genera $S(-1)$?`,
    options: ["$(2, 1)$", "$(2, -1)$", "$(-1, -2)$", "$(1, -2)$"],
    answer: 1,
    steps: [
      { say: "Al ser A simétrica, los dos subespacios propios son ortogonales con el producto usual:", tex: r`(x, y) \cdot (1, 2) = 0` },
      { say: "En el plano, los vectores que lo cumplen forman una recta:", tex: r`x = -2y \Rightarrow \langle (2, -1) \rangle` },
    ],
  },
];
