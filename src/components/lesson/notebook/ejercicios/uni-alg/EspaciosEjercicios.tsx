"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { BASES, CAMBIO, COMBINACION, ECUACIONES, EXERCISES_EXAMEN, SUBESPACIOS, SUMA } from "./EspaciosExamen";

/**
 * University; Álgebra Lineal; Tema 3 Espacios vectoriales: ejercicios propios, uno o dos por lección, y detrás los de
 * examen y de hojas de problemas (`EspaciosExamen.tsx`). Dudas del tutor en `src/lib/tutor/dudas/uni-alg3.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const PROPIOS: ExerciseSpec[] = [
  {
    title: "Una recta y una parábola",
    level: "basico",
    lesson: 1,
    kind: SUBESPACIOS,
    statement: r`¿Son subespacios de $\mathbb{R}^2$ los conjuntos $S = \{(x, y) : y = 3x\}$ y $T = \{(x, y) : y = x^2\}$?`,
    steps: [
      s(r`(a, 3a),\ (b, 3b) \in S`, "Tomamos dos vectores cualesquiera de S."),
      s(r`\lambda(a, 3a) + \mu(b, 3b) = (\lambda a + \mu b,\ 3(\lambda a + \mu b)) \in S`, "Hacemos una combinación: la segunda componente sigue siendo el triple de la primera."),
      s(r`(1, 1) \in T,\quad 2(1, 1) = (2, 2) \notin T`, "Buscamos un contraejemplo en T: 2 no es 2 al cuadrado."),
    ],
    answer: "S es subespacio; T no",
    answerTex: r`S \text{ sí},\quad T \text{ no}`,
  },
  {
    title: "Un vector como combinación de dos",
    level: "basico",
    lesson: 2,
    kind: COMBINACION,
    statement: r`¿Es $w = (2, 5, -3)$ combinación lineal de $u = (1, 1, 0)$ y $v = (0, 1, -1)$? Si lo es, da los coeficientes.`,
    steps: [
      s(r`a(1, 1, 0) + b(0, 1, -1) = (a,\ a + b,\ -b)`, "Escribimos la combinación genérica."),
      s(r`a = 2,\quad -b = -3 \Rightarrow b = 3`, "Igualamos la primera y la tercera componente."),
      s(r`a + b = 5\ \checkmark`, "Comprobamos la segunda componente: se cumple."),
    ],
    answer: "Sí: w = 2u + 3v",
    answerTex: r`w = 2u + 3v`,
  },
  {
    title: "¿Generan ℝ³ tres vectores?",
    level: "basico",
    lesson: 2,
    kind: COMBINACION,
    statement: r`¿Es $\{(1, 0, 1), (0, 1, 1), (1, 1, 0)\}$ un sistema generador de $\mathbb{R}^3$?`,
    steps: [
      s(r`\begin{vmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{vmatrix} = 1(0 - 1) - 0 + 1(0 - 1) = -2`, "Ponemos los vectores en filas y calculamos el determinante."),
      s(r`\operatorname{rg} = 3 = \dim \mathbb{R}^3`, "Como no es 0, el rango es 3: generan un subespacio de dimensión 3, que es todo ℝ³."),
    ],
    answer: "Sí: el determinante es −2 y el rango es 3",
    answerTex: r`\text{Sí},\ \det = -2`,
  },
  {
    title: "Independencia con un parámetro",
    level: "medio",
    lesson: 3,
    kind: COMBINACION,
    statement: r`¿Para qué valores de $k$ son linealmente independientes $(1, 0, k)$, $(0, 1, 1)$ y $(k, 1, 2)$?`,
    steps: [
      s(r`\begin{vmatrix} 1 & 0 & k \\ 0 & 1 & 1 \\ k & 1 & 2 \end{vmatrix} = 1(2 - 1) - 0 + k(0 - k) = 1 - k^2`, "Ponemos los vectores en filas y desarrollamos por la primera fila."),
      s(r`1 - k^2 = 0 \iff k = 1 \text{ o } k = -1`, "Buscamos dónde se anula."),
      s(r`k \ne 1,\ k \ne -1:\ \text{libres}`, "Concluimos: fuera de esos dos valores el rango es 3."),
    ],
    answer: "Son independientes si k no es 1 ni −1",
    answerTex: r`k \ne \pm 1`,
  },
  {
    title: "Tres polinomios libres",
    level: "basico",
    lesson: 3,
    kind: COMBINACION,
    statement: r`¿Son linealmente independientes en $\mathbb{R}_2[x]$ los polinomios $1 + x$, $x + x^2$ y $1 + x^2$?`,
    steps: [
      s(r`(1, 1, 0),\quad (0, 1, 1),\quad (1, 0, 1)`, "Pasamos a coordenadas en la base 1, x, x²."),
      s(r`\begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{vmatrix} = 1(1 - 0) - 1(0 - 1) + 0 = 2`, "Calculamos el determinante de las coordenadas."),
      s(r`\det \ne 0 \Rightarrow \text{libres}`, "Concluimos: además, como son tres en un espacio de dimensión 3, forman base."),
    ],
    answer: "Sí, son independientes (y forman base de ℝ₂[x])",
    answerTex: r`\det = 2 \ne 0`,
  },
  {
    title: "Base de las matrices simétricas",
    level: "basico",
    lesson: 4,
    kind: BASES,
    statement: r`Halla una base y la dimensión del subespacio de las matrices simétricas de orden 2.`,
    steps: [
      s(r`A = A^t \iff \begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} a & c \\ b & d \end{pmatrix} \iff b = c`, "Escribimos la condición de simetría: una sola ecuación."),
      s(r`\begin{pmatrix} a & b \\ b & d \end{pmatrix} = a\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} + b\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} + d\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}`, "Separamos por parámetros: tres matrices libres."),
    ],
    answer: "Base (1 0; 0 0), (0 1; 1 0), (0 0; 0 1); dimensión 3",
    answerTex: r`\dim = 3`,
  },
  {
    title: "Completar una base de ℝ³",
    level: "basico",
    lesson: 4,
    kind: BASES,
    statement: r`Completa $\{(1, 2, 0), (0, 1, 1)\}$ hasta una base de $\mathbb{R}^3$.`,
    steps: [
      s(r`\{(1, 2, 0), (0, 1, 1), e_3\},\quad e_3 = (0, 0, 1)`, "Probamos a añadir un vector de la base canónica."),
      s(r`\begin{vmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{vmatrix} = 1`, "Calculamos el determinante: es triangular, el producto de la diagonal."),
      s(r`\det \ne 0 \Rightarrow \text{base}`, "Concluimos que son tres vectores libres en ℝ³."),
    ],
    answer: "Por ejemplo, añadiendo (0, 0, 1)",
    answerTex: r`\{(1,2,0), (0,1,1), (0,0,1)\}`,
  },
  {
    title: "Coordenadas de un polinomio en otra base",
    level: "medio",
    lesson: 5,
    kind: CAMBIO,
    statement: r`Halla las coordenadas de $p(x) = 3 + 2x + x^2$ en la base $B = \{1,\ 1 + x,\ 1 + x + x^2\}$ de $\mathbb{R}_2[x]$.`,
    steps: [
      s(r`a \cdot 1 + b(1 + x) + c(1 + x + x^2) = (a + b + c) + (b + c)x + cx^2`, "Escribimos la combinación genérica y agrupamos por potencias."),
      s(r`c = 1,\quad b + c = 2,\quad a + b + c = 3`, "Igualamos los coeficientes con los de p."),
      s(r`c = 1,\quad b = 1,\quad a = 1`, "Resolvemos de abajo arriba."),
    ],
    answer: "p = (1, 1, 1) en B",
    answerTex: r`p = (1, 1, 1)_B`,
  },
  {
    title: "Matriz de cambio y su inversa en ℝ²",
    level: "medio",
    lesson: 5,
    kind: CAMBIO,
    statement: r`Sea $B = \{(1, 1), (1, 2)\}$. Escribe la matriz $P$ de cambio de $B$ a la canónica, su inversa y las coordenadas en $B$ de $w = (4, 7)$.`,
    steps: [
      s(r`P = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}`, "Ponemos los vectores de B en columnas."),
      s(r`P^{-1} = \frac{1}{1}\begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}`, "Invertimos: el determinante es 1; cambiamos la diagonal y el signo del resto."),
      s(r`X_B = P^{-1}\begin{pmatrix} 4 \\ 7 \end{pmatrix} = \begin{pmatrix} 8 - 7 \\ -4 + 7 \end{pmatrix} = \begin{pmatrix} 1 \\ 3 \end{pmatrix}`, "Multiplicamos la inversa por las coordenadas canónicas."),
    ],
    answer: "P = (1 1; 1 2), P⁻¹ = (2 −1; −1 1), w = (1, 3) en B",
    answerTex: r`w = (1, 3)_B`,
  },
  {
    title: "Implícitas de un plano de ℝ³",
    level: "basico",
    lesson: 6,
    kind: ECUACIONES,
    statement: r`Halla las ecuaciones implícitas de $U = \text{gen}\{(1, 2, 0), (0, 1, 3)\}$.`,
    steps: [
      s(r`\dim U = 2 \Rightarrow 3 - 2 = 1 \text{ implícita}`, "Contamos: los dos vectores son libres, así que falta una ecuación."),
      s(r`\begin{vmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ x & y & z \end{vmatrix} = 0`, "Imponemos que el vector genérico no añada rango."),
      s(r`1(z - 3y) - 2(0 - 3x) = 6x - 3y + z`, "Desarrollamos por la primera fila."),
    ],
    answer: "U: 6x − 3y + z = 0",
    answerTex: r`U:\ 6x - 3y + z = 0`,
  },
  {
    title: "Dos rectas de ℝ³ en suma directa",
    level: "basico",
    lesson: 7,
    kind: SUMA,
    statement: r`Con $U = \text{gen}\{(1, 0, 0)\}$ y $W = \text{gen}\{(0, 1, 1)\}$ en $\mathbb{R}^3$, ¿es $U + W$ suma directa? ¿Son $U$ y $W$ suplementarios?`,
    steps: [
      s(r`\operatorname{rg}\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix} = 2 \Rightarrow \dim(U + W) = 2`, "Juntamos los generadores: son libres."),
      s(r`\dim(U \cap W) = 1 + 1 - 2 = 0`, "Aplicamos Grassmann: la intersección es {0} y la suma es directa."),
      s(r`\dim(U \oplus W) = 2 < 3`, "Comparamos con ℝ³: la suma es un plano, no todo el espacio."),
    ],
    answer: "Es suma directa, pero no son suplementarios en ℝ³",
    answerTex: r`U \oplus W \ne \mathbb{R}^3`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];
/** Número de ejercicios propios: los de examen van detrás. */
export const PROPIOS_COUNT = PROPIOS.length;

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function EspaciosEjercicios() {
  return <ExerciseNotebook id="alg3-ejercicios" title="Espacios vectoriales" level="Álgebra Lineal; Tema 3" exercises={EXERCISES} figures={FIGURES} />;
}
