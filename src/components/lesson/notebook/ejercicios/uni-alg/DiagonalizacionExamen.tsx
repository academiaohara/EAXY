"use client";

import type { ExerciseSpec, ExerciseStep } from "../ExerciseSheet";

/**
 * University; Álgebra Lineal; Tema 5: problemas de exámenes y de la hoja de problemas, con su enunciado. Van detrás de
 * los ejercicios propios de `DiagonalizacionEjercicios.tsx`, con los mismos tipos (`kind`). En `source` solo se dice
 * de dónde es, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

export const VALORES = "Valores y vectores propios";
export const CRITERIO = "¿Es diagonalizable?";
export const DIAGONALIZAR = "Matrices P y D, y potencias";
export const COMPLEJOS = "Valores propios complejos";
export const EDO = "Sistemas de ecuaciones diferenciales";

const EXAMEN = "Examen parcial";
const FINAL = "Examen final";
const hoja = (k: number) => `Hoja de problemas; ${k}`;

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  {
    title: "¿Diagonalizable? Tres casos con datos parciales",
    level: "medio",
    lesson: 4,
    kind: CRITERIO,
    source: EXAMEN,
    statement: r`$A \in M_4(\mathbb{R})$ representa a un endomorfismo de $\mathbb{R}^4$. Di, razonadamente, en qué casos es diagonalizable: i) $\lambda_1 = -1$ es doble con $S(\lambda_1) = \{x - y + t = 0,\ z - 2t = 0\}$ y $\lambda_2 = 3$ es doble con $S(\lambda_2) = \{3x - y = 0,\ -x + z - t = 0\}$; ii) $\lambda_1 = 1$ tiene multiplicidad 4 con $S(\lambda_1) = \langle (1,2,1,1), (2,-1,-3,1), (3,1,-2,2), (0,0,0,1) \rangle$; iii) $|A - \lambda I| = (\lambda - 4)(\lambda - 2)\lambda^2$ con $\ker A = \langle (1,1,1,1) \rangle$.`,
    steps: [
      s(r`\dim S(-1) = 4 - 2 = 2,\quad \dim S(3) = 4 - 2 = 2`, "Restamos a 4 las ecuaciones independientes de cada subespacio.", "Caso i"),
      s(r`2 + 2 = 4`, "Comparamos con las multiplicidades: coinciden y suman 4, así que es diagonalizable."),
      s(r`(3, 1, -2, 2) = (1, 2, 1, 1) + (2, -1, -3, 1)`, "Vemos que el tercer generador sobra: es la suma de los dos primeros.", "Caso ii"),
      s(r`\dim S(1) = 3 < 4`, "Contamos los generadores libres: falta uno y no es diagonalizable."),
      s(r`\lambda = 0\ \text{(doble)},\quad S(0) = \ker A \Rightarrow \dim S(0) = 1 < 2`, "Leemos el 0 como raíz doble y su subespacio propio, que es el núcleo: no es diagonalizable.", "Caso iii"),
    ],
    answer: "Solo es diagonalizable en el caso i",
    answerTex: r`\text{Solo el caso i}`,
  },
  {
    title: "¿Es T diagonalizable? Con imágenes de combinaciones",
    level: "reto",
    lesson: 5,
    kind: DIAGONALIZAR,
    source: EXAMEN,
    statement: r`Dada una aplicación lineal $T: \mathbb{R}^3 \to \mathbb{R}^3$ y la base $B = \{u_1, u_2, u_3\}$, se sabe que $u_3$ es un vector propio de valor propio $\lambda = -2$ y que $T(u_1 - u_2) = -2u_1 + 2u_2$ y $T(u_2 + u_3) = -2u_1 + 2u_2 + 2u_3$. ¿Es $T$ diagonalizable? Si lo es, da una base en la que su matriz sea diagonal y esa matriz.`,
    steps: [
      s(r`T(u_3) = -2u_3,\quad T(u_1 - u_2) = -2(u_1 - u_2)`, "Reconocemos otro vector propio de valor −2 en el primer dato."),
      s(r`T(u_2) = -2u_1 + 2u_2 + 4u_3,\quad T(u_1) = -4u_1 + 4u_2 + 4u_3`, "Despejamos: a T(u₂ + u₃) le restamos T(u₃), y a T(u₁ − u₂) le sumamos T(u₂)."),
      s(r`A = \begin{pmatrix} -4 & -2 & 0 \\ 4 & 2 & 0 \\ 4 & 4 & -2 \end{pmatrix}`, "Ponemos las tres imágenes en columnas."),
      s(r`p(\lambda) = (-2 - \lambda)(\lambda^2 + 2\lambda) = -\lambda(\lambda + 2)^2`, "Desarrollamos por la tercera columna: 0 es simple y −2, doble."),
      s(r`S(-2) = \langle u_1 - u_2,\ u_3 \rangle,\quad \dim S(-2) = 2`, "Usamos los dos vectores propios que ya teníamos, que son libres: T es diagonalizable."),
      s(r`AX = 0:\ 2x + y = 0,\ 2x + 2y - z = 0 \Rightarrow S(0) = \langle u_1 - 2u_2 - 2u_3 \rangle`, "Resolvemos el sistema del valor propio 0."),
      s(r`D = \begin{pmatrix} -2 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & 0 \end{pmatrix}`, "Escribimos la matriz en la base de vectores propios, en el mismo orden."),
    ],
    answer: "Sí: en la base {u₁ − u₂, u₃, u₁ − 2u₂ − 2u₃} la matriz es diagonal, con −2, −2 y 0",
    answerTex: r`\{u_1 - u_2,\ u_3,\ u_1 - 2u_2 - 2u_3\},\quad D = \begin{pmatrix} -2 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & 0 \end{pmatrix}`,
  },
  {
    title: "Diagonalizable según el cuerpo",
    level: "medio",
    lesson: 6,
    kind: COMPLEJOS,
    source: FINAL,
    statement: r`Sean $V$ un espacio vectorial sobre un cuerpo $K$ ($\mathbb{R}$ o $\mathbb{C}$), $B = \{v_1, v_2\}$ una base de $V$ y $f: V \to V$ el endomorfismo con $f(v_1) = 2v_2$ y $f(v_1 + v_2) = -2v_1 + 2v_2$. ¿Es $f$ diagonalizable?`,
    steps: [
      s(r`f(v_2) = f(v_1 + v_2) - f(v_1) = -2v_1`, "Restamos los dos datos para aislar f(v₂)."),
      s(r`A = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}`, "Ponemos las imágenes de la base en columnas."),
      s(r`p(\lambda) = \lambda^2 + 4 = 0 \Rightarrow \lambda = \pm 2i`, "Calculamos los valores propios."),
      s(r`K = \mathbb{R}:\ \text{no},\qquad K = \mathbb{C}:\ \text{sí}`, "Comparamos: en ℝ no hay valores propios y en ℂ hay dos distintos."),
      s(r`S(2i) = \langle v_1 - i v_2 \rangle,\quad S(-2i) = \langle v_1 + i v_2 \rangle`, "Damos la base de vectores propios en ℂ: el segundo es el conjugado del primero."),
    ],
    answer: "Si K = ℝ, no; si K = ℂ, sí, con valores propios 2i y −2i",
    answerTex: r`K = \mathbb{R}:\ \text{no};\quad K = \mathbb{C}:\ \text{sí}`,
  },
  {
    title: "Solución general con un vector propio dado",
    level: "medio",
    lesson: 8,
    kind: EDO,
    source: EXAMEN,
    statement: r`Sabiendo que $u = (1, -1 + i)$ es vector propio de valor propio $\lambda = 2 + 2i$ de la matriz de coeficientes del sistema $y_1' = 4y_1 + 2y_2$, $y_2' = -4y_1$, determina su solución general.`,
    steps: [
      s(r`u = \begin{pmatrix} 1 \\ -1 \end{pmatrix} + i \begin{pmatrix} 0 \\ 1 \end{pmatrix}`, "Separamos el vector propio en parte real y parte imaginaria."),
      s(r`e^{(2 + 2i)x} = e^{2x}(\cos 2x + i \operatorname{sen} 2x)`, "Escribimos la exponencial con la fórmula de Euler."),
      s(r`Y_1 = e^{2x} \begin{pmatrix} \cos 2x \\ -\cos 2x - \operatorname{sen} 2x \end{pmatrix}`, "Tomamos la parte real del producto."),
      s(r`Y_2 = e^{2x} \begin{pmatrix} \operatorname{sen} 2x \\ \cos 2x - \operatorname{sen} 2x \end{pmatrix}`, "Tomamos la parte imaginaria."),
      s(r`Y = C_1 Y_1 + C_2 Y_2`, "Combinamos las dos: son un sistema fundamental de soluciones."),
    ],
    answer: "y₁ = e²ˣ(C₁ cos 2x + C₂ sen 2x); y₂ = e²ˣ((C₂ − C₁) cos 2x − (C₁ + C₂) sen 2x)",
    answerTex: r`Y = e^{2x} \left[ C_1 \begin{pmatrix} \cos 2x \\ -\cos 2x - \operatorname{sen} 2x \end{pmatrix} + C_2 \begin{pmatrix} \operatorname{sen} 2x \\ \cos 2x - \operatorname{sen} 2x \end{pmatrix} \right]`,
  },
  {
    title: "Sistema fundamental de orden 3",
    level: "medio",
    lesson: 8,
    kind: EDO,
    source: FINAL,
    statement: r`Determina un sistema fundamental de soluciones y la solución general del sistema $y_1' = y_1 + 2y_3$, $y_2' = 3y_2$, $y_3' = -2y_1 + y_3$.`,
    steps: [
      s(r`p(\lambda) = \begin{vmatrix} 1 - \lambda & 0 & 2 \\ 0 & 3 - \lambda & 0 \\ -2 & 0 & 1 - \lambda \end{vmatrix} = (3 - \lambda)\big((1 - \lambda)^2 + 4\big)`, "Desarrollamos por la segunda fila."),
      s(r`\lambda = 3,\quad \lambda = 1 \pm 2i`, "Resolvemos: un valor real y un par conjugado."),
      s(r`S(3) = \langle (0, 1, 0) \rangle,\quad S(1 + 2i) = \langle (1, 0, i) \rangle`, "Hallamos los vectores propios; del par basta con uno."),
      s(r`Y_1 = e^{3x} \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix},\ Y_2 = e^x \begin{pmatrix} \cos 2x \\ 0 \\ -\operatorname{sen} 2x \end{pmatrix},\ Y_3 = e^x \begin{pmatrix} \operatorname{sen} 2x \\ 0 \\ \cos 2x \end{pmatrix}`, "Escribimos el sistema fundamental: la exponencial del 3 y las partes real e imaginaria del par, con p = (1, 0, 0) y q = (0, 0, 1)."),
      s(r`Y = C_1 Y_1 + C_2 Y_2 + C_3 Y_3`, "Combinamos las tres soluciones."),
    ],
    answer: "y₁ = eˣ(C₂ cos 2x + C₃ sen 2x); y₂ = C₁e³ˣ; y₃ = eˣ(−C₂ sen 2x + C₃ cos 2x)",
    answerTex: r`Y = \begin{pmatrix} e^x(C_2 \cos 2x + C_3 \operatorname{sen} 2x) \\ C_1 e^{3x} \\ e^x(-C_2 \operatorname{sen} 2x + C_3 \cos 2x) \end{pmatrix}`,
  },
  {
    title: "Soluciones reales sin conocer la matriz",
    level: "medio",
    lesson: 8,
    kind: EDO,
    source: EXAMEN,
    statement: r`Un endomorfismo $T: \mathbb{R}^3 \to \mathbb{R}^3$ tiene matriz $A$ en la base canónica. Dos de sus valores propios son $\lambda_1 = 2 - i$ y $\lambda_2 = 1$, con vectores propios $v_1 = (i, -1, 1)$ y $v_2 = (2, 1, 0)$. Halla un sistema fundamental de soluciones reales del sistema de ecuaciones diferenciales de matriz $A$ y su solución general.`,
    steps: [
      s(r`\lambda_3 = 2 + i`, "Añadimos el conjugado de 2 − i, porque A es real: ya tenemos los tres."),
      s(r`v_1 = \begin{pmatrix} 0 \\ -1 \\ 1 \end{pmatrix} + i \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix},\quad e^{(2 - i)x} = e^{2x}(\cos x - i \operatorname{sen} x)`, "Separamos el vector y la exponencial: la parte imaginaria de λ es −1."),
      s(r`Y_1 = e^{2x} \begin{pmatrix} \operatorname{sen} x \\ -\cos x \\ \cos x \end{pmatrix}`, "Tomamos la parte real del producto."),
      s(r`Y_2 = e^{2x} \begin{pmatrix} \cos x \\ \operatorname{sen} x \\ -\operatorname{sen} x \end{pmatrix}`, "Tomamos la parte imaginaria."),
      s(r`Y = C_1 Y_1 + C_2 Y_2 + C_3 e^x \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}`, "Añadimos la solución del valor propio real y combinamos."),
    ],
    answer: "Y = C₁Y₁ + C₂Y₂ + C₃eˣ(2, 1, 0), con Y₁ = e²ˣ(sen x, −cos x, cos x) e Y₂ = e²ˣ(cos x, sen x, −sen x)",
    answerTex: r`Y = C_1 e^{2x} \begin{pmatrix} \operatorname{sen} x \\ -\cos x \\ \cos x \end{pmatrix} + C_2 e^{2x} \begin{pmatrix} \cos x \\ \operatorname{sen} x \\ -\operatorname{sen} x \end{pmatrix} + C_3 e^x \begin{pmatrix} 2 \\ 1 \\ 0 \end{pmatrix}`,
  },
  {
    title: "La suma de dos vectores propios",
    level: "basico",
    lesson: 1,
    kind: VALORES,
    source: EXAMEN,
    statement: r`Justifica si es cierto o falso: dados $e_1$ y $e_2$, dos vectores propios asociados a un valor propio $\lambda$, entonces $e_1 + e_2$ es vector propio asociado a $2\lambda$.`,
    steps: [
      s(r`T(e_1) = \lambda e_1,\quad T(e_2) = \lambda e_2`, "Escribimos lo que nos dan."),
      s(r`T(e_1 + e_2) = \lambda e_1 + \lambda e_2 = \lambda(e_1 + e_2)`, "Aplicamos la linealidad: el valor propio sigue siendo λ, no 2λ."),
      s(r`T = I,\ \lambda = 1:\ T(e_1 + e_2) = 1 \cdot (e_1 + e_2)`, "Damos un contraejemplo con la identidad: es falso."),
    ],
    answer: "Falso: si la suma no es nula, es vector propio de valor λ",
    answerTex: r`T(e_1 + e_2) = \lambda(e_1 + e_2)`,
  },
  {
    title: "Potencia n-ésima de orden 3",
    level: "medio",
    lesson: 5,
    kind: DIAGONALIZAR,
    source: hoja(2),
    statement: r`Calcula la potencia n-ésima de $A = \begin{pmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}$.`,
    steps: [
      s(r`p(\lambda) = (2 - \lambda)(\lambda + 1)^2`, "Sumamos las columnas en A − λI y hacemos ceros: 2 es simple y −1, doble."),
      s(r`S(2) = \langle (1,1,1) \rangle,\quad S(-1) = \langle (1,0,-1), (0,1,-1) \rangle`, "Hallamos los subespacios propios: hay tres vectores."),
      s(r`P = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 1 & -1 & -1 \end{pmatrix},\quad P^{-1} = \frac{1}{3}\begin{pmatrix} 1 & 1 & 1 \\ 2 & -1 & -1 \\ -1 & 2 & -1 \end{pmatrix}`, "Montamos P e invertimos."),
      s(r`A^n = P \begin{pmatrix} 2^n & 0 & 0 \\ 0 & (-1)^n & 0 \\ 0 & 0 & (-1)^n \end{pmatrix} P^{-1}`, "Elevamos la diagonal."),
      s(r`A^n = \begin{pmatrix} \alpha & \mu & \mu \\ \mu & \alpha & \mu \\ \mu & \mu & \alpha \end{pmatrix},\quad \alpha = \frac{2^n + 2(-1)^n}{3},\ \mu = \frac{2^n - (-1)^n}{3}`, "Multiplicamos: un valor en la diagonal y otro fuera de ella."),
    ],
    answer: "En la diagonal, (2ⁿ + 2(−1)ⁿ)/3; fuera de ella, (2ⁿ − (−1)ⁿ)/3",
    answerTex: r`\alpha = \frac{2^n + 2(-1)^n}{3},\quad \mu = \frac{2^n - (-1)^n}{3}`,
  },
  {
    title: "Tres matrices, en ℝ y en ℂ",
    level: "medio",
    lesson: 6,
    kind: COMPLEJOS,
    source: hoja(4),
    statement: r`Decide si son diagonalizables en $\mathbb{R}$ y en $\mathbb{C}$: $A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 0 \\ -1 & 0 & 1 \end{pmatrix}$ y $C = \begin{pmatrix} -\frac{2\sqrt{2}}{3} & \frac{1}{3} \\ -\frac{1}{3} & -\frac{2\sqrt{2}}{3} \end{pmatrix}$.`,
    steps: [
      s(r`\lambda = 1\ \text{(triple)},\quad \operatorname{rg}(A - I) = 1 \Rightarrow \dim S(1) = 2 < 3`, "Leemos la diagonal y calculamos la dimensión: no lo es en ningún cuerpo.", "Matriz A"),
      s(r`p(\lambda) = (1 - \lambda)(\lambda^2 - \lambda - 1)`, "Desarrollamos por la tercera columna.", "Matriz B"),
      s(r`\lambda = 1,\quad \lambda = \frac{1 \pm \sqrt{5}}{2}`, "Resolvemos: tres raíces reales distintas, así que lo es en ℝ y en ℂ."),
      s(r`\left(-\frac{2\sqrt{2}}{3} - \lambda\right)^2 + \frac{1}{9} = 0 \Rightarrow \lambda = -\frac{2\sqrt{2}}{3} \pm \frac{1}{3}i`, "Calculamos los valores propios de C: son complejos y distintos, así que solo lo es en ℂ.", "Matriz C"),
    ],
    answer: "A no lo es en ninguno; B lo es en los dos; C, solo en ℂ",
    answerTex: r`A:\ \text{no};\quad B:\ \mathbb{R}\ \text{y}\ \mathbb{C};\quad C:\ \text{solo}\ \mathbb{C}`,
  },
  {
    title: "Una matriz 6 × 6 de la que solo se sabe p(λ)",
    level: "medio",
    lesson: 3,
    kind: VALORES,
    source: hoja(7),
    statement: r`Sea $A$ una matriz $6 \times 6$ con polinomio característico $p(\lambda) = (1 + \lambda)(1 - \lambda)^2(2 - \lambda)^3$. a) Prueba que no hay tres vectores linealmente independientes $v_1, v_2, v_3$ de $\mathbb{R}^6$ con $Av_i = v_i$. b) Si $A$ es diagonalizable, di la dimensión de cada subespacio propio.`,
    steps: [
      s(r`Av_i = v_i \Rightarrow v_i \in S(1)`, "Traducimos: los tres estarían en el subespacio propio del 1.", "Apartado a"),
      s(r`\dim S(1) \le 2`, "Usamos que la dimensión no pasa de la multiplicidad, que es 2: no caben tres vectores libres."),
      s(r`\dim S(-1) = 1,\quad \dim S(1) = 2,\quad \dim S(2) = 3`, "Aplicamos el criterio: en una diagonalizable, cada dimensión es igual a la multiplicidad.", "Apartado b"),
    ],
    answer: "a) dim S(1) es como mucho 2; b) dim S(−1) = 1, dim S(1) = 2 y dim S(2) = 3",
    answerTex: r`\dim S(-1) = 1,\quad \dim S(1) = 2,\quad \dim S(2) = 3`,
  },
  {
    title: "Un endomorfismo de polinomios",
    level: "medio",
    lesson: 5,
    kind: DIAGONALIZAR,
    source: hoja(10),
    statement: r`En $\mathbb{R}_3[x]$ se define el endomorfismo $T(ax^3 + bx^2 + cx + d) = dx^3 + cx^2 + bx + a$. Halla su matriz en la base $\{1, x, x^2, x^3\}$ y una base en la que la matriz de $T$ sea diagonal.`,
    steps: [
      s(r`T(1) = x^3,\ T(x) = x^2,\ T(x^2) = x,\ T(x^3) = 1`, "Calculamos las imágenes de la base: T le da la vuelta a los coeficientes."),
      s(r`A = \begin{pmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}`, "Ponemos sus coordenadas en columnas."),
      s(r`T(T(p)) = p \Rightarrow \lambda^2 = 1 \Rightarrow \lambda = 1,\ \lambda = -1`, "Usamos que aplicar T dos veces deja el polinomio igual: solo pueden salir 1 y −1."),
      s(r`T(p) = p:\ a = d,\ b = c \Rightarrow S(1) = \langle 1 + x^3,\ x + x^2 \rangle`, "Buscamos los polinomios que no cambian: dimensión 2."),
      s(r`T(p) = -p:\ a = -d,\ b = -c \Rightarrow S(-1) = \langle 1 - x^3,\ x - x^2 \rangle`, "Buscamos los que cambian de signo: dimensión 2."),
      s(r`D = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -1 \end{pmatrix}`, "Juntamos las dos bases: suman 4 vectores y la matriz es diagonal."),
    ],
    answer: "En la base {1 + x³, x + x², 1 − x³, x − x²} la matriz es diagonal, con 1, 1, −1 y −1",
    answerTex: r`\{1 + x^3,\ x + x^2,\ 1 - x^3,\ x - x^2\}`,
  },
];
