"use client";

import type { ExerciseSpec, ExerciseStep } from "../ExerciseSheet";

/**
 * University; Álgebra Lineal; Tema 3: problemas de exámenes parciales y de hojas de problemas resueltos, con su
 * enunciado. Van detrás de los ejercicios propios de `EspaciosEjercicios.tsx`, con los mismos tipos (`kind`). En
 * `source` solo se dice de dónde es, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

export const SUBESPACIOS = "Subespacios";
export const COMBINACION = "Combinación lineal e independencia";
export const BASES = "Bases y coordenadas";
export const CAMBIO = "Cambio de base";
export const ECUACIONES = "Ecuaciones de subespacios";
export const SUMA = "Suma e intersección";

const EXAMEN = "Examen parcial";

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  {
    title: "Tres conjuntos de ℝ⁴: ¿subespacios?",
    level: "basico",
    lesson: 1,
    kind: SUBESPACIOS,
    source: EXAMEN,
    statement: r`¿Son subespacios de $\mathbb{R}^4$ los siguientes conjuntos? En caso afirmativo, da su dimensión. $$V_1:\ x = a,\ y = b,\ z = a + b,\ t = c;\qquad V_2:\ t = 2;\qquad V_3:\ x + y + z = 0.$$`,
    steps: [
      s(r`(x, y, z, t) = a(1, 0, 1, 0) + b(0, 1, 1, 0) + c(0, 0, 0, 1)`, "Separamos los parámetros de V₁: es el conjunto de combinaciones de tres vectores."),
      s(r`V_1 = \text{gen}\{(1,0,1,0), (0,1,1,0), (0,0,0,1)\},\ \dim V_1 = 3`, "Vemos que es un subespacio generado y que los tres vectores son libres."),
      s(r`(0, 0, 0, 2) + (0, 0, 0, 2) = (0, 0, 0, 4) \notin V_2`, "Sumamos dos vectores de V₂: la cuarta componente sale 4, así que V₂ no es subespacio."),
      s(r`V_3:\ \text{una ecuación homogénea},\ \dim V_3 = 4 - 1 = 3`, "Reconocemos en V₃ una implícita homogénea: es subespacio de dimensión 3."),
    ],
    answer: "V₁ y V₃ son subespacios de dimensión 3; V₂ no",
    answerTex: r`\dim V_1 = \dim V_3 = 3,\quad V_2 \text{ no es subespacio}`,
  },
  {
    title: "Intersección, suma y un vector repartido",
    level: "reto",
    lesson: 7,
    kind: SUMA,
    source: EXAMEN,
    statement: r`Con $V_1:\ z = x + y$ y $V_3:\ x + y + z = 0$ en $\mathbb{R}^4$: halla una base de $V_1 \cap V_3$, la dimensión de $V_1 + V_3$, di si la suma es directa y escribe $(3, 2, 1, 0)$ como suma de un vector de $V_1 \cap V_3$ y otro de un suplementario suyo.`,
    steps: [
      s(r`z = x + y,\ x + y + z = 0 \Rightarrow x + y = 0,\ z = 0`, "Juntamos las dos implícitas y simplificamos.", "Intersección"),
      s(r`(a, -a, 0, t) \Rightarrow V_1 \cap V_3 = \text{gen}\{(1,-1,0,0), (0,0,0,1)\}`, "Resolvemos con x = a y t libres: la intersección tiene dimensión 2."),
      s(r`\dim(V_1 + V_3) = 3 + 3 - 2 = 4`, "Aplicamos Grassmann: la suma es todo ℝ⁴ y no es directa, porque la intersección no es {0}.", "Suma"),
      s(r`\{(1,-1,0,0), (0,0,0,1), e_2, e_3\}\ \text{base de } \mathbb{R}^4`, "Completamos la base de la intersección con e₂ y e₃: generan un suplementario.", "Suplementario"),
      s(r`(3,2,1,0) = 3(1,-1,0,0) + 5e_2 + e_3 = (3,-3,0,0) + (0,5,1,0)`, "Igualamos componentes: x da 3, y da 5, z da 1 y t da 0."),
    ],
    answer: "Base de la intersección (1, −1, 0, 0), (0, 0, 0, 1); suma ℝ⁴, no directa; (3, 2, 1, 0) = (3, −3, 0, 0) + (0, 5, 1, 0)",
    answerTex: r`(3,2,1,0) = (3,-3,0,0) + (0,5,1,0)`,
  },
  {
    title: "Base de V e implícitas de W en ℝ⁴",
    level: "medio",
    lesson: 6,
    kind: ECUACIONES,
    source: EXAMEN,
    statement: r`En $\mathbb{R}^4$ se consideran $V:\ x + y = 0,\ x - z + t = 0$ y $W = \text{gen}\{(0,1,2,2), (1,-1,1,0), (1,1,0,1)\}$. Da una base de $V$ y describe $W$ con ecuaciones implícitas.`,
    steps: [
      s(r`x = -y,\quad t = z - x = z + y`, "Despejamos x y t en las implícitas de V: y y z quedan libres.", "Base de V"),
      s(r`(-a, a, b, a + b) = a(-1,1,0,1) + b(0,0,1,1)`, "Ponemos y = a, z = b y separamos: dos vectores libres, dim V = 2."),
      s(r`(1,-1,1,0),\ (0,1,2,2),\ (0,0,-5,-3)`, "Escalonamos los generadores de W: tres filas no nulas, dim W = 3.", "Implícitas de W"),
      s(r`4 - 3 = 1:\ \ ax + by + cz + dt = 0`, "Contamos: falta una sola implícita; buscamos sus coeficientes."),
      s(r`b + 2c + 2d = 0,\ a - b + c = 0,\ a + b + d = 0 \Rightarrow (1, 4, 3, -5)`, "Imponemos que la cumplan los tres generadores y resolvemos."),
    ],
    answer: "Base de V: (−1, 1, 0, 1), (0, 0, 1, 1); W: x + 4y + 3z − 5t = 0",
    answerTex: r`W:\ x + 4y + 3z - 5t = 0`,
  },
  {
    title: "Suma, intersección y suplementario de V",
    level: "reto",
    lesson: 7,
    kind: SUMA,
    source: EXAMEN,
    statement: r`Con los subespacios del ejercicio anterior, $V:\ x + y = 0,\ x - z + t = 0$ y $W:\ x + 4y + 3z - 5t = 0$, calcula $V \cap W$ y $V + W$. ¿Son suma directa? Da un suplementario $U$ de $V$ y escribe $(1, 2, 3, 1)$ como un vector de $V$ más otro de $U$.`,
    steps: [
      s(r`-a + 4a + 3b - 5(a + b) = -2a - 2b = 0`, "Sustituimos el vector genérico de V en la implícita de W.", "Intersección"),
      s(r`b = -a \Rightarrow V \cap W = \text{gen}\{(-1, 1, -1, 0)\}`, "Despejamos b: la intersección es una recta."),
      s(r`\dim(V + W) = 2 + 3 - 1 = 4 \Rightarrow V + W = \mathbb{R}^4`, "Aplicamos Grassmann; no es directa porque la intersección no es {0}.", "Suma"),
      s(r`U = \text{gen}\{e_1, e_2\}`, "Completamos la base de V con e₁ y e₂: el rango llega a 4.", "Suplementario"),
      s(r`(1,2,3,1) = (2,-2,3,1) + (-1,4,0,0)`, "Escribimos a(−1, 1, 0, 1) + b(0, 0, 1, 1) + c·e₁ + d·e₂ e igualamos: b = 3, a = −2, c = −1 y d = 4."),
    ],
    answer: "V ∩ W = gen{(−1, 1, −1, 0)}; V + W = ℝ⁴, no directa; (1, 2, 3, 1) = (2, −2, 3, 1) + (−1, 4, 0, 0)",
    answerTex: r`(1,2,3,1) = \underbrace{(2,-2,3,1)}_{V} + \underbrace{(-1,4,0,0)}_{U}`,
  },
  {
    title: "Un subespacio de M₂",
    level: "basico",
    lesson: 4,
    kind: BASES,
    source: EXAMEN,
    statement: r`Justifica que $$V = \left\{ \begin{pmatrix} a & b \\ c & d \end{pmatrix} : a + b = 0,\ c + 2a = 0 \right\}$$ es un subespacio de $M_2(\mathbb{R})$ y halla una base y su dimensión.`,
    steps: [
      s(r`a + b = 0,\quad c + 2a = 0`, "Vemos que son dos ecuaciones lineales homogéneas en las coordenadas: V es subespacio."),
      s(r`b = -a,\quad c = -2a,\quad a, d \text{ libres}`, "Despejamos b y c."),
      s(r`\begin{pmatrix} a & -a \\ -2a & d \end{pmatrix} = a\begin{pmatrix} 1 & -1 \\ -2 & 0 \end{pmatrix} + d\begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}`, "Separamos lo que va con cada parámetro."),
    ],
    answer: "Es subespacio; base (1 −1; −2 0), (0 0; 0 1); dimensión 2",
    answerTex: r`\dim V = 2`,
  },
  {
    title: "Los vectores de B₂ a partir de la matriz de cambio",
    level: "basico",
    lesson: 5,
    kind: CAMBIO,
    source: "Problemas de cambio de base; 2",
    statement: r`En $\mathbb{R}^3$, $B_1 = \{u_1 = (1,0,1),\ u_2 = (1,1,0),\ u_3 = (0,0,1)\}$. La matriz de cambio que tiene en columnas los vectores de $B_2$ escritos en $B_1$ es $$P = \begin{pmatrix} 1 & 1 & 2 \\ 2 & 1 & 1 \\ -1 & -1 & 1 \end{pmatrix}.$$ Calcula los vectores de $B_2$.`,
    steps: [
      s(r`v_1 = u_1 + 2u_2 - u_3 = (3, 2, 0)`, "Leemos la primera columna: son las coordenadas de v₁ en B₁; hacemos la combinación."),
      s(r`v_2 = u_1 + u_2 - u_3 = (2, 1, 0)`, "Hacemos lo mismo con la segunda columna."),
      s(r`v_3 = 2u_1 + u_2 + u_3 = (3, 1, 3)`, "Y con la tercera."),
    ],
    answer: "v₁ = (3, 2, 0), v₂ = (2, 1, 0), v₃ = (3, 1, 3)",
    answerTex: r`v_1 = (3,2,0),\ v_2 = (2,1,0),\ v_3 = (3,1,3)`,
  },
  {
    title: "Un subespacio contenido en otro",
    level: "medio",
    lesson: 7,
    kind: SUMA,
    source: "Problemas de subespacios; 2",
    statement: r`Calcula una base de la suma y una de la intersección de $U_1 = \text{gen}\{(1,0,1,1), (0,1,1,1)\}$ y $U_2 = \text{gen}\{(1,-1,0,0), (1,1,1,1), (1,0,0,0)\}$.`,
    steps: [
      s(r`(1,0,0,0),\ (0,-1,0,0),\ (0,0,1,1)`, "Escalonamos los generadores de U₂: son libres y dim U₂ = 3."),
      s(r`U_2:\ z = t`, "Vemos que todos cumplen z = t; con dimensión 3, es su única implícita."),
      s(r`(1,0,1,1),\ (0,1,1,1) \in U_2`, "Comprobamos que los generadores de U₁ también cumplen z = t: U₁ está dentro de U₂."),
      s(r`U_1 + U_2 = U_2,\quad U_1 \cap U_2 = U_1`, "Si uno está contenido en el otro, la suma es el grande y la intersección el pequeño."),
    ],
    answer: "Suma: U₂, de dimensión 3; intersección: U₁, de dimensión 2",
    answerTex: r`U_1 + U_2 = U_2,\quad U_1 \cap U_2 = U_1`,
  },
];
