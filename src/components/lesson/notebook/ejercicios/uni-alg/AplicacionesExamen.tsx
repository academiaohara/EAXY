"use client";

import type { ExerciseSpec, ExerciseStep } from "../ExerciseSheet";

/**
 * University; Álgebra Lineal; Tema 4: problemas de exámenes parciales y de hojas de problemas resueltos, con su
 * enunciado. Van detrás de los ejercicios propios de `AplicacionesEjercicios.tsx`, con los mismos tipos (`kind`). En
 * `source` solo se dice de dónde es, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

export const LINEALIDAD = "Linealidad e imágenes de una base";
export const MATRIZ = "Matriz asociada";
export const CAMBIO = "Cambio de base y composición";
export const NUCLEO = "Núcleo e imagen";
export const TIPOS = "Inyectiva, suprayectiva y biyectiva";
export const ANTIIMAGEN = "Imagen y antiimagen";

const EXAMEN = "Examen parcial";
const FINAL = "Examen final";
const HOJA = "Problemas de aplicaciones lineales; 2";

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

/** Datos del parcial: e₁ + e₃ en Ker T, T(e₁ + e₂) = e′₂ + e′₃ y T(e₃) = e′₂ + e′₄. */
const DATOS = r`Dadas las bases canónicas $B = \{e_1, e_2, e_3\}$ de $\mathbb{R}^3$ y $C = \{e'_1, e'_2, e'_3, e'_4\}$ de $\mathbb{R}^4$, y una aplicación lineal $T: \mathbb{R}^3 \to \mathbb{R}^4$ de la que se sabe que $e_1 + e_3 \in \ker T$, $T(e_1 + e_2) = e'_2 + e'_3$ y $T(e_3) = e'_2 + e'_4$:`;

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  {
    title: "Matriz asociada con datos sueltos",
    level: "reto",
    lesson: 4,
    kind: MATRIZ,
    source: EXAMEN,
    statement: r`${DATOS} halla la matriz asociada a $T$ respecto de $B_1 = \{e_1 + e_3, e_1 + e_2, e_3\}$ y $C$, y respecto de $B$ y $C_1 = \{e'_1, e'_1 + e'_2, e'_1 + e'_3, e'_1 + e'_4\}$.`,
    steps: [
      s(r`M_{B_1C} = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}`, "Ponemos en columnas las imágenes de los vectores de B₁, que son los datos.", "Respecto de B₁ y C"),
      s(r`T(e_1) = -T(e_3) = (0, -1, 0, -1),\quad T(e_2) = (0, 2, 1, 1)`, "Despejamos las imágenes de la base canónica.", "Respecto de B y C₁"),
      s(r`(y_1, y_2, y_3, y_4) = (y_1 - y_2 - y_3 - y_4,\ y_2,\ y_3,\ y_4)_{C_1}`, "Vemos cómo se pasan coordenadas canónicas a la base C₁."),
      s(r`M_{BC_1} = \begin{pmatrix} 2 & -4 & -2 \\ -1 & 2 & 1 \\ 0 & 1 & 0 \\ -1 & 1 & 1 \end{pmatrix}`, "Pasamos T(e₁), T(e₂) y T(e₃) a C₁ y las ponemos en columnas."),
    ],
    answer: "Respecto de B₁ y C, columnas 0, (0, 1, 1, 0) y (0, 1, 0, 1); respecto de B y C₁, columnas (2, −1, 0, −1), (−4, 2, 1, 1) y (−2, 1, 0, 1)",
    answerTex: r`M_{BC_1} = \begin{pmatrix} 2 & -4 & -2 \\ -1 & 2 & 1 \\ 0 & 1 & 0 \\ -1 & 1 & 1 \end{pmatrix}`,
  },
  {
    title: "Núcleo, imagen y tipo de la misma T",
    level: "medio",
    lesson: 6,
    kind: TIPOS,
    source: EXAMEN,
    statement: r`${DATOS} da una base de $\ker T$ y sus implícitas respecto de $B$, una base de $\operatorname{Im} T$ y justifica si $T$ es inyectiva, suprayectiva o biyectiva.`,
    steps: [
      s(r`A = \begin{pmatrix} 0 & 0 & 0 \\ -1 & 2 & 1 \\ 0 & 1 & 0 \\ -1 & 1 & 1 \end{pmatrix}`, "Escribimos la matriz en las canónicas, con T(e₁), T(e₂) y T(e₃) en columnas.", "Núcleo"),
      s(r`-x + 2y + z = 0,\ y = 0,\ -x + y + z = 0 \Rightarrow y = 0,\ z = x`, "Resolvemos AX = 0."),
      s(r`\ker T = \langle (1, 0, 1) \rangle:\ \ y = 0,\ x - z = 0`, "Damos la base y las dos implícitas."),
      s(r`\dim \operatorname{Im} T = 3 - 1 = 2,\quad \operatorname{Im} T = \langle (0,1,1,0), (0,1,0,1) \rangle`, "Aplicamos el teorema de la dimensión y tomamos dos imágenes libres.", "Imagen"),
      s(r`\ker T \ne \{0\},\quad \dim \operatorname{Im} T = 2 < 4`, "Comparamos: no es inyectiva ni suprayectiva, así que tampoco biyectiva.", "Tipo"),
    ],
    answer: "Ker T = ⟨(1, 0, 1)⟩ con y = 0, x − z = 0; Im T = ⟨(0, 1, 1, 0), (0, 1, 0, 1)⟩; no es inyectiva, ni suprayectiva, ni biyectiva",
    answerTex: r`\ker T = \langle (1,0,1) \rangle,\quad \dim \operatorname{Im} T = 2`,
  },
  {
    title: "Imagen en dos bases y una antiimagen vacía",
    level: "medio",
    lesson: 7,
    kind: ANTIIMAGEN,
    source: EXAMEN,
    statement: r`${DATOS} obtén $T(2e_1 + e_2 - e_3)$ y exprésalo respecto de $C$ y de $C_1 = \{e'_1, e'_1 + e'_2, e'_1 + e'_3, e'_1 + e'_4\}$. ¿Existe $T^{-1}(2e'_1 + e'_2 - e'_3)$?`,
    steps: [
      s(r`T(2e_1 + e_2 - e_3) = 2(0,-1,0,-1) + (0,2,1,1) - (0,1,0,1)`, "Usamos la linealidad con las imágenes de la base.", "Imagen"),
      s(r`= (0, -1, 1, -2)_C`, "Sumamos componente a componente."),
      s(r`(0 + 1 - 1 + 2,\ -1,\ 1,\ -2) = (2, -1, 1, -2)_{C_1}`, "Pasamos a C₁: la primera coordenada es y₁ − y₂ − y₃ − y₄."),
      s(r`T(x, y, z) = (0, \dots) \ne (2, 1, -1, 0) \Rightarrow T^{-1}(2e'_1 + e'_2 - e'_3) = \varnothing`, "Miramos la primera componente: toda imagen tiene un 0 y aquí hay un 2.", "Antiimagen"),
    ],
    answer: "T(2e₁ + e₂ − e₃) = (0, −1, 1, −2) en C y (2, −1, 1, −2) en C₁; la antiimagen es vacía",
    answerTex: r`(0,-1,1,-2)_C = (2,-1,1,-2)_{C_1}`,
  },
  {
    title: "Matriz, imagen y núcleo en ℝ⁴",
    level: "medio",
    lesson: 5,
    kind: NUCLEO,
    source: FINAL,
    statement: r`Sea $B = \{v_1, v_2, v_3, v_4\}$ una base de $V$ y $f: V \to V$ dada por $f(v) = (x_1 + 2x_2 + x_3 + 3x_4,\ 2x_1 + 3x_2 + x_3 + 5x_4,\ x_2 + x_3 + x_4,\ x_1 + 2x_2 + x_3 + 4x_4)_B$ si $v = (x_1, x_2, x_3, x_4)_B$. Halla la matriz de $f$ respecto de $B$, una base e implícitas de $\operatorname{Im} f$ y la dimensión de $\ker f$.`,
    steps: [
      s(r`A = \begin{pmatrix} 1 & 2 & 1 & 3 \\ 2 & 3 & 1 & 5 \\ 0 & 1 & 1 & 1 \\ 1 & 2 & 1 & 4 \end{pmatrix}`, "Escribimos los coeficientes de cada componente en filas.", "Matriz"),
      s(r`A \sim \begin{pmatrix} 1 & 2 & 1 & 3 \\ 0 & -1 & -1 & -1 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix} \Rightarrow \operatorname{rg} A = 3`, "Escalonamos con F₂ − 2F₁, F₄ − F₁ y F₃ + F₂.", "Imagen"),
      s(r`c_2 = c_1 + c_3 \Rightarrow \operatorname{Im} f = \langle (1,2,0,1), (1,1,1,1), (3,5,1,4) \rangle`, "Quitamos la segunda columna, que es la suma de la primera y la tercera."),
      s(r`\operatorname{Im} f:\ -2x_1 + x_2 + x_3 = 0`, "Buscamos la única implícita que cumplen las tres columnas."),
      s(r`\dim \ker f = 4 - 3 = 1`, "Aplicamos el teorema de la dimensión.", "Núcleo"),
    ],
    answer: "Im f = ⟨(1, 2, 0, 1), (1, 1, 1, 1), (3, 5, 1, 4)⟩ con −2x₁ + x₂ + x₃ = 0; dim Ker f = 1",
    answerTex: r`\operatorname{Im} f:\ -2x_1 + x_2 + x_3 = 0,\quad \dim \ker f = 1`,
  },
  {
    title: "De ℝ⁴ a los polinomios: la matriz",
    level: "medio",
    lesson: 3,
    kind: MATRIZ,
    source: HOJA,
    statement: r`Se considera la aplicación lineal $f: \mathbb{R}^4 \to \mathbb{R}_3[x]$ con $f(1,1,1,1) = f(0,1,1,1) = 1 + 2x + x^3$, $f(0,0,1,1) = -1 + 3x + 2x^2 + 3x^3$ y $f(0,0,0,1) = 1 - 2x + x^3$. Halla su matriz en las bases canónicas.`,
    steps: [
      s(r`f(e_1) = f(1,1,1,1) - f(0,1,1,1) = 0`, "Restamos los dos primeros datos para aislar e₁."),
      s(r`f(e_2) = f(0,1,1,1) - f(0,0,1,1) = 2 - x - 2x^2 - 2x^3`, "Restamos el segundo y el tercero para aislar e₂."),
      s(r`f(e_3) = f(0,0,1,1) - f(0,0,0,1) = -2 + 5x + 2x^2 + 2x^3`, "Restamos el tercero y el cuarto para aislar e₃."),
      s(r`M = \begin{pmatrix} 0 & 2 & -2 & 1 \\ 0 & -1 & 5 & -2 \\ 0 & -2 & 2 & 0 \\ 0 & -2 & 2 & 1 \end{pmatrix}`, "Ponemos en columnas los coeficientes en 1, x, x², x³; f(e₄) es el último dato."),
    ],
    answer: "M tiene columnas 0, (2, −1, −2, −2), (−2, 5, 2, 2) y (1, −2, 0, 1)",
    answerTex: r`M = \begin{pmatrix} 0 & 2 & -2 & 1 \\ 0 & -1 & 5 & -2 \\ 0 & -2 & 2 & 0 \\ 0 & -2 & 2 & 1 \end{pmatrix}`,
  },
  {
    title: "De ℝ⁴ a los polinomios: núcleo e imagen",
    level: "medio",
    lesson: 5,
    kind: NUCLEO,
    source: HOJA,
    statement: r`Con la $f: \mathbb{R}^4 \to \mathbb{R}_3[x]$ del ejercicio anterior, de matriz $M = \begin{pmatrix} 0 & 2 & -2 & 1 \\ 0 & -1 & 5 & -2 \\ 0 & -2 & 2 & 0 \\ 0 & -2 & 2 & 1 \end{pmatrix}$, halla una base e implícitas de $\ker f$ y de $\operatorname{Im} f$.`,
    steps: [
      s(r`M \sim \begin{pmatrix} 0 & -1 & 5 & -2 \\ 0 & 0 & 8 & -3 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix} \Rightarrow \operatorname{rg} M = 3`, "Escalonamos: queda una fila nula.", "Núcleo"),
      s(r`x_2 = x_3 = x_4 = 0 \Rightarrow \ker f = \langle (1, 0, 0, 0) \rangle`, "Resolvemos MX = 0: solo x₁ queda libre."),
      s(r`\operatorname{Im} f = \langle 1 - 2x + x^3,\ x + 2x^2 + 4x^3,\ x^2 + 2x^3 \rangle`, "Escalonamos las tres columnas no nulas y tomamos las filas que quedan.", "Imagen"),
      s(r`\operatorname{Im} f:\ a_0 + 2a_2 - a_3 = 0`, "Buscamos la implícita en los coeficientes a₀ + a₁x + a₂x² + a₃x³: hace falta 4 − 3 = 1."),
    ],
    answer: "Ker f = ⟨(1, 0, 0, 0)⟩ con x₂ = x₃ = x₄ = 0; Im f = ⟨1 − 2x + x³, x + 2x² + 4x³, x² + 2x³⟩ con a₀ + 2a₂ − a₃ = 0",
    answerTex: r`\ker f = \langle e_1 \rangle,\quad \operatorname{Im} f:\ a_0 + 2a_2 - a_3 = 0`,
  },
  {
    title: "Matrices de un endomorfismo en dos bases",
    level: "basico",
    lesson: 4,
    kind: CAMBIO,
    source: EXAMEN,
    statement: r`Justifica si es cierto o falso: dos matrices $A$ y $M$ asociadas a un mismo endomorfismo respecto de dos bases diferentes tienen el mismo determinante.`,
    steps: [
      s(r`M = P^{-1} A P`, "Escribimos la relación entre las dos matrices: son semejantes, con P la matriz de cambio de base."),
      s(r`\det M = \det(P^{-1}) \det A \det P`, "Aplicamos que el determinante del producto es el producto de determinantes."),
      s(r`\det(P^{-1}) \det P = \det(P^{-1}P) = \det I = 1`, "Juntamos los factores de P."),
      s(r`\det M = \det A`, "Concluimos: es cierto."),
    ],
    answer: "Cierto: son semejantes y det(P⁻¹AP) = det A",
    answerTex: r`\det(P^{-1}AP) = \det A`,
  },
];
