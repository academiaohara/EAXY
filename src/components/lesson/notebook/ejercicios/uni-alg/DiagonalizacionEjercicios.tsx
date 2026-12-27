"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { COMPLEJOS, CRITERIO, DIAGONALIZAR, EDO, EXERCISES_EXAMEN, VALORES } from "./DiagonalizacionExamen";

/**
 * University; Álgebra Lineal; Tema 5 Diagonalización: ejercicios propios, uno o dos por lección, y detrás los de
 * examen y de la hoja de problemas (`DiagonalizacionExamen.tsx`). Dudas del tutor en
 * `src/lib/tutor/dudas/uni-alg5.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const PROPIOS: ExerciseSpec[] = [
  {
    title: "¿Cuáles son vectores propios?",
    level: "basico",
    lesson: 1,
    kind: VALORES,
    statement: r`Con $A = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}$, ¿cuáles de $u = (1, 1)$, $v = (1, 0)$ y $w = (2, 1)$ son vectores propios? Da su valor propio.`,
    steps: [
      s(r`Au = (4 - 2,\ 1 + 1) = (2, 2) = 2u`, "Multiplicamos A por u: sale el doble, así que es propio de valor 2."),
      s(r`Av = (4, 1) \ne \lambda(1, 0)`, "Multiplicamos por v: la segunda componente deja de ser 0, así que no es propio."),
      s(r`Aw = (8 - 2,\ 2 + 1) = (6, 3) = 3w`, "Multiplicamos por w: sale el triple, así que es propio de valor 3."),
    ],
    answer: "u es propio de valor 2 y w, de valor 3; v no es propio",
    answerTex: r`Au = 2u,\quad Aw = 3w`,
  },
  {
    title: "Valores propios con la traza y el determinante",
    level: "basico",
    lesson: 2,
    kind: VALORES,
    statement: r`Halla los valores propios y una base de cada subespacio propio de $A = \begin{pmatrix} 5 & 2 \\ -1 & 2 \end{pmatrix}$.`,
    steps: [
      s(r`p(\lambda) = \lambda^2 - 7\lambda + 12`, "Escribimos el polinomio con la traza, 5 + 2 = 7, y el determinante, 10 + 2 = 12."),
      s(r`\lambda = \frac{7 \pm \sqrt{49 - 48}}{2} \Rightarrow \lambda_1 = 3,\ \lambda_2 = 4`, "Resolvemos la ecuación de segundo grado."),
      s(r`\lambda = 3:\ 2x + 2y = 0 \Rightarrow S(3) = \langle (1, -1) \rangle`, "Restamos 3 en la diagonal y resolvemos con la primera fila."),
      s(r`\lambda = 4:\ x + 2y = 0 \Rightarrow S(4) = \langle (2, -1) \rangle`, "Hacemos lo mismo restando 4."),
    ],
    answer: "λ = 3 con S(3) = ⟨(1, −1)⟩ y λ = 4 con S(4) = ⟨(2, −1)⟩",
    answerTex: r`S(3) = \langle (1, -1) \rangle,\quad S(4) = \langle (2, -1) \rangle`,
  },
  {
    title: "Subespacios propios en ℝ³",
    level: "medio",
    lesson: 3,
    kind: VALORES,
    statement: r`Halla los valores propios de $A = \begin{pmatrix} 3 & 0 & 0 \\ 1 & 2 & 1 \\ -1 & 1 & 2 \end{pmatrix}$ con su multiplicidad y una base de cada subespacio propio.`,
    steps: [
      s(r`p(\lambda) = (3 - \lambda)\big((2 - \lambda)^2 - 1\big)`, "Desarrollamos por la primera fila, que tiene dos ceros."),
      s(r`= (3 - \lambda)^2(1 - \lambda) \Rightarrow \lambda = 3\ \text{(doble)},\ \lambda = 1`, "Factorizamos: de (2 − λ)² = 1 salen 1 y 3."),
      s(r`A - 3I = \begin{pmatrix} 0 & 0 & 0 \\ 1 & -1 & 1 \\ -1 & 1 & -1 \end{pmatrix} \Rightarrow x - y + z = 0`, "Restamos 3 en la diagonal: solo queda una ecuación."),
      s(r`S(3) = \langle (1, 1, 0), (0, 1, 1) \rangle`, "Damos un vector por cada parámetro: dimensión 2."),
      s(r`A - I:\ 2x = 0,\ x + y + z = 0 \Rightarrow S(1) = \langle (0, 1, -1) \rangle`, "Restamos 1 en la diagonal y resolvemos."),
    ],
    answer: "λ = 3 (doble), S(3) = ⟨(1, 1, 0), (0, 1, 1)⟩; λ = 1 (simple), S(1) = ⟨(0, 1, −1)⟩",
    answerTex: r`S(3) = \langle (1,1,0), (0,1,1) \rangle,\quad S(1) = \langle (0,1,-1) \rangle`,
  },
  {
    title: "Dos matrices que se parecen",
    level: "basico",
    lesson: 4,
    kind: CRITERIO,
    statement: r`¿Son diagonalizables en $\mathbb{R}$ las matrices $A = \begin{pmatrix} 2 & 1 \\ 0 & 2 \end{pmatrix}$ y $B = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$?`,
    steps: [
      s(r`A:\ \lambda = 2\ \text{(doble)}`, "Leemos la diagonal, porque es triangular: hace falta dim S(2) = 2."),
      s(r`A - 2I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix} \Rightarrow \dim S(2) = 2 - 1 = 1`, "Restamos el rango: falta un vector propio y A no es diagonalizable."),
      s(r`B:\ \lambda = 2,\ \lambda = 3`, "Leemos la diagonal de B: dos valores propios distintos en orden 2, así que B sí es diagonalizable."),
    ],
    answer: "A no es diagonalizable; B sí, con D = (2 0; 0 3)",
    answerTex: r`A\ \text{no},\quad B\ \text{sí}`,
  },
  {
    title: "Diagonalizable según un parámetro",
    level: "reto",
    lesson: 4,
    kind: CRITERIO,
    statement: r`¿Para qué valores de $a$ es diagonalizable en $\mathbb{R}$ la matriz $A = \begin{pmatrix} 2a - 1 & 0 & 2a - 2 \\ 1 & a & 2 \\ 1 - a & 0 & 2 - a \end{pmatrix}$?`,
    steps: [
      s(r`p(\lambda) = (a - \lambda) \begin{vmatrix} 2a - 1 - \lambda & 2a - 2 \\ 1 - a & 2 - a - \lambda \end{vmatrix}`, "Desarrollamos por la segunda columna, que tiene dos ceros."),
      s(r`= (a - \lambda)\big(\lambda^2 - (a + 1)\lambda + a\big) = (a - \lambda)^2(1 - \lambda)`, "Usamos la traza, a + 1, y el determinante, a, del menor: sus raíces son 1 y a."),
      s(r`a \ne 1:\ A - aI = \begin{pmatrix} a - 1 & 0 & 2(a - 1) \\ 1 & 0 & 2 \\ 1 - a & 0 & 2(1 - a) \end{pmatrix} \Rightarrow x + 2z = 0`, "Miramos el valor doble, a: las tres filas son proporcionales."),
      s(r`\dim S(a) = 3 - 1 = 2`, "Comparamos con su multiplicidad, 2: es diagonalizable para todo a distinto de 1."),
      s(r`a = 1:\ \operatorname{rg}(A - I) = 1 \Rightarrow \dim S(1) = 2 < 3`, "Estudiamos el caso especial: el 1 es triple y falta un vector propio."),
    ],
    answer: "Es diagonalizable si y solo si a es distinto de 1",
    answerTex: r`a \ne 1`,
  },
  {
    title: "Potencia n-ésima de orden 2",
    level: "medio",
    lesson: 5,
    kind: DIAGONALIZAR,
    statement: r`Diagonaliza $A = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ y calcula $A^n$.`,
    steps: [
      s(r`\lambda^2 - 2\lambda - 3 = 0 \Rightarrow \lambda_1 = 3,\ \lambda_2 = -1`, "Escribimos el polinomio con la traza, 2, y el determinante, −3, y lo resolvemos."),
      s(r`S(3) = \langle (1, 1) \rangle,\quad S(-1) = \langle (1, -1) \rangle`, "Hallamos los subespacios propios."),
      s(r`P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix},\quad P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}`, "Ponemos los vectores propios en columnas e invertimos P."),
      s(r`A^n = P \begin{pmatrix} 3^n & 0 \\ 0 & (-1)^n \end{pmatrix} P^{-1}`, "Elevamos solo la diagonal."),
      s(r`A^n = \frac{1}{2}\begin{pmatrix} 3^n + (-1)^n & 3^n - (-1)^n \\ 3^n - (-1)^n & 3^n + (-1)^n \end{pmatrix}`, "Multiplicamos. Comprobamos con n = 1: sale A."),
    ],
    answer: "En la diagonal, (3ⁿ + (−1)ⁿ)/2; fuera de ella, (3ⁿ − (−1)ⁿ)/2",
    answerTex: r`A^n = \frac{1}{2}\begin{pmatrix} 3^n + (-1)^n & 3^n - (-1)^n \\ 3^n - (-1)^n & 3^n + (-1)^n \end{pmatrix}`,
  },
  {
    title: "La matriz desde sus vectores propios",
    level: "medio",
    lesson: 5,
    kind: DIAGONALIZAR,
    statement: r`Halla la matriz $A$ que tiene a $(1, 1)$ como vector propio de valor propio $2$ y a $(1, 2)$ como vector propio de valor propio $3$.`,
    steps: [
      s(r`P = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix},\quad D = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}`, "Montamos P y D en el mismo orden."),
      s(r`P^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}`, "Invertimos P, que tiene determinante 1."),
      s(r`A = PDP^{-1} = \begin{pmatrix} 2 & 3 \\ 2 & 6 \end{pmatrix} \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ -2 & 4 \end{pmatrix}`, "Multiplicamos primero PD y después por la inversa."),
      s(r`\operatorname{tr} A = 5 = 2 + 3,\quad \det A = 6 = 2 \cdot 3`, "Comprobamos con la traza y el determinante."),
    ],
    answer: "A = (1 1; −2 4)",
    answerTex: r`A = \begin{pmatrix} 1 & 1 \\ -2 & 4 \end{pmatrix}`,
  },
  {
    title: "Diagonalizar en ℂ",
    level: "medio",
    lesson: 6,
    kind: COMPLEJOS,
    statement: r`Estudia si $A = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$ es diagonalizable en $\mathbb{R}$ y en $\mathbb{C}$, y da $P$ y $D$ donde lo sea.`,
    steps: [
      s(r`\lambda^2 - 2\lambda + 2 = 0 \Rightarrow \lambda = 1 \pm i`, "Resolvemos el polinomio característico: no hay raíces reales, así que en ℝ no es diagonalizable."),
      s(r`\lambda = 1 + i:\ -ix - y = 0 \Rightarrow v = (1, -i)`, "Restamos 1 + i en la diagonal y resolvemos con la primera fila."),
      s(r`\lambda = 1 - i:\ (1, i)`, "Conjugamos el vector para el otro valor propio."),
      s(r`P = \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix},\quad D = \begin{pmatrix} 1 + i & 0 \\ 0 & 1 - i \end{pmatrix}`, "Montamos P y D: en ℂ hay dos valores propios distintos."),
    ],
    answer: "En ℝ no; en ℂ sí, con vectores propios (1, −i) y (1, i)",
    answerTex: r`P = \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix},\quad D = \begin{pmatrix} 1 + i & 0 \\ 0 & 1 - i \end{pmatrix}`,
  },
  {
    title: "Un problema de valor inicial",
    level: "medio",
    lesson: 7,
    kind: EDO,
    statement: r`Resuelve el sistema $y_1' = 4y_1 - 2y_2$, $y_2' = y_1 + y_2$ con $y_1(0) = 3$, $y_2(0) = 2$.`,
    steps: [
      s(r`A = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}:\ \lambda^2 - 5\lambda + 6 = 0 \Rightarrow \lambda = 2,\ 3`, "Escribimos la matriz de coeficientes y hallamos sus valores propios."),
      s(r`S(2) = \langle (1, 1) \rangle,\quad S(3) = \langle (2, 1) \rangle`, "Calculamos los subespacios propios."),
      s(r`Y = C_1 e^{2x} \begin{pmatrix} 1 \\ 1 \end{pmatrix} + C_2 e^{3x} \begin{pmatrix} 2 \\ 1 \end{pmatrix}`, "Escribimos la solución general."),
      s(r`C_1 + 2C_2 = 3,\ C_1 + C_2 = 2 \Rightarrow C_2 = 1,\ C_1 = 1`, "Ponemos x = 0 e igualamos a la condición inicial."),
      s(r`y_1 = e^{2x} + 2e^{3x},\quad y_2 = e^{2x} + e^{3x}`, "Sustituimos las constantes."),
    ],
    answer: "y₁ = e²ˣ + 2e³ˣ; y₂ = e²ˣ + e³ˣ",
    answerTex: r`y_1 = e^{2x} + 2e^{3x},\quad y_2 = e^{2x} + e^{3x}`,
  },
  {
    title: "Soluciones reales con valores complejos",
    level: "medio",
    lesson: 8,
    kind: EDO,
    statement: r`Halla la solución general real del sistema $y_1' = y_1 - 2y_2$, $y_2' = 2y_1 + y_2$.`,
    steps: [
      s(r`\lambda^2 - 2\lambda + 5 = 0 \Rightarrow \lambda = 1 \pm 2i`, "Hallamos los valores propios: a = 1 y b = 2."),
      s(r`\lambda = 1 + 2i:\ -2ix - 2y = 0 \Rightarrow v = (1, -i)`, "Resolvemos el sistema de uno de los dos."),
      s(r`v = \begin{pmatrix} 1 \\ 0 \end{pmatrix} + i \begin{pmatrix} 0 \\ -1 \end{pmatrix}`, "Separamos el vector en parte real y parte imaginaria."),
      s(r`Y_1 = e^x \begin{pmatrix} \cos 2x \\ \operatorname{sen} 2x \end{pmatrix},\quad Y_2 = e^x \begin{pmatrix} \operatorname{sen} 2x \\ -\cos 2x \end{pmatrix}`, "Aplicamos las dos fórmulas con p = (1, 0) y q = (0, −1)."),
      s(r`Y = C_1 Y_1 + C_2 Y_2`, "Combinamos las dos soluciones reales."),
    ],
    answer: "y₁ = eˣ(C₁ cos 2x + C₂ sen 2x); y₂ = eˣ(C₁ sen 2x − C₂ cos 2x)",
    answerTex: r`Y = e^x \left[ C_1 \begin{pmatrix} \cos 2x \\ \operatorname{sen} 2x \end{pmatrix} + C_2 \begin{pmatrix} \operatorname{sen} 2x \\ -\cos 2x \end{pmatrix} \right]`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];
/** Número de ejercicios propios: los de examen van detrás. */
export const PROPIOS_COUNT = PROPIOS.length;

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function DiagonalizacionEjercicios() {
  return <ExerciseNotebook id="alg5-ejercicios" title="Diagonalización" level="Álgebra Lineal; Tema 5" exercises={EXERCISES} figures={FIGURES} />;
}
