"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { ANTIIMAGEN, CAMBIO, EXERCISES_EXAMEN, LINEALIDAD, MATRIZ, NUCLEO, TIPOS } from "./AplicacionesExamen";

/**
 * University; Álgebra Lineal; Tema 4 Aplicaciones lineales: ejercicios propios, uno o dos por lección, y detrás los de
 * examen y de hojas de problemas (`AplicacionesExamen.tsx`). Dudas del tutor en `src/lib/tutor/dudas/uni-alg4.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const PROPIOS: ExerciseSpec[] = [
  {
    title: "¿Son lineales?",
    level: "basico",
    lesson: 1,
    kind: LINEALIDAD,
    statement: r`¿Son lineales $T(x, y) = (2x - y,\ x + 3y)$ y $S(x, y) = (x + y,\ 1)$?`,
    steps: [
      s(r`T(\lambda u + \mu v) = \big(2(\lambda x + \mu x') - (\lambda y + \mu y'),\ \dots\big)`, "Aplicamos T a una combinación de u = (x, y) y v = (x′, y′)."),
      s(r`= \lambda(2x - y,\ x + 3y) + \mu(2x' - y',\ x' + 3y') = \lambda T(u) + \mu T(v)`, "Separamos lo que va con λ y lo que va con μ: T es lineal."),
      s(r`S(0, 0) = (0, 1) \ne (0, 0)`, "Probamos S en el vector nulo: no va al nulo, así que S no es lineal."),
    ],
    answer: "T es lineal; S no, porque S(0, 0) = (0, 1)",
    answerTex: r`T \text{ sí},\quad S \text{ no}`,
  },
  {
    title: "T desde las imágenes de una base",
    level: "basico",
    lesson: 2,
    kind: LINEALIDAD,
    statement: r`$T: \mathbb{R}^2 \to \mathbb{R}^2$ es lineal, $T(1, 2) = (3, 0)$ y $T(0, 1) = (1, 1)$. Halla $T(x, y)$.`,
    steps: [
      s(r`T(e_2) = T(0, 1) = (1, 1)`, "Reconocemos que el segundo dato ya es la imagen de e₂."),
      s(r`T(e_1) = T(1, 2) - 2T(0, 1) = (3, 0) - (2, 2) = (1, -2)`, "Escribimos e₁ = (1, 2) − 2(0, 1) y usamos la linealidad."),
      s(r`T(x, y) = x(1, -2) + y(1, 1) = (x + y,\ -2x + y)`, "Combinamos las imágenes de la base canónica."),
    ],
    answer: "T(x, y) = (x + y, −2x + y)",
    answerTex: r`T(x, y) = (x + y,\ -2x + y)`,
  },
  {
    title: "La matriz de la derivada",
    level: "basico",
    lesson: 3,
    kind: MATRIZ,
    statement: r`Halla la matriz de la derivada $D: \mathbb{R}_2[x] \to \mathbb{R}_1[x]$, $D(p) = p'$, en las bases canónicas $\{1, x, x^2\}$ y $\{1, x\}$.`,
    steps: [
      s(r`D(1) = 0,\quad D(x) = 1,\quad D(x^2) = 2x`, "Derivamos cada polinomio de la base de salida."),
      s(r`0 = (0, 0),\quad 1 = (1, 0),\quad 2x = (0, 2)`, "Escribimos cada imagen en coordenadas de {1, x}."),
      s(r`M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}`, "Ponemos esas coordenadas en columnas: es 2 × 3."),
    ],
    answer: "M = (0 1 0; 0 0 2)",
    answerTex: r`M = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}`,
  },
  {
    title: "Matriz respecto de una base no canónica",
    level: "medio",
    lesson: 3,
    kind: MATRIZ,
    statement: r`Halla la matriz de $T(x, y) = (x + y,\ x - y)$ respecto de la base $B = \{(1, 1), (1, 0)\}$, usada a la salida y a la llegada.`,
    steps: [
      s(r`T(1, 1) = (2, 0),\quad T(1, 0) = (1, 1)`, "Calculamos las imágenes de los vectores de B."),
      s(r`(2, 0) = 0\,(1, 1) + 2\,(1, 0) \Rightarrow (0, 2)_B`, "Escribimos la primera imagen en la base B."),
      s(r`(1, 1) = 1\,(1, 1) + 0\,(1, 0) \Rightarrow (1, 0)_B`, "Escribimos la segunda imagen en la base B."),
      s(r`M_B = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}`, "Ponemos esas coordenadas en columnas."),
    ],
    answer: "M_B = (0 1; 2 0)",
    answerTex: r`M_B = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}`,
  },
  {
    title: "Componer en los dos órdenes",
    level: "basico",
    lesson: 4,
    kind: CAMBIO,
    statement: r`Con $S(x, y) = (x + y,\ y)$ y $T(x, y) = (2x,\ x - y)$, halla las matrices de $S \circ T$ y de $T \circ S$.`,
    steps: [
      s(r`M(S) = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix},\quad M(T) = \begin{pmatrix} 2 & 0 \\ 1 & -1 \end{pmatrix}`, "Escribimos las dos matrices en la canónica."),
      s(r`M(S \circ T) = M(S)\,M(T) = \begin{pmatrix} 3 & -1 \\ 1 & -1 \end{pmatrix}`, "Multiplicamos con la de S a la izquierda, porque actúa después."),
      s(r`M(T \circ S) = M(T)\,M(S) = \begin{pmatrix} 2 & 2 \\ 1 & 0 \end{pmatrix}`, "Multiplicamos en el otro orden: sale otra matriz."),
    ],
    answer: "S ∘ T tiene matriz (3 −1; 1 −1) y T ∘ S, (2 2; 1 0)",
    answerTex: r`M(S \circ T) = \begin{pmatrix} 3 & -1 \\ 1 & -1 \end{pmatrix},\quad M(T \circ S) = \begin{pmatrix} 2 & 2 \\ 1 & 0 \end{pmatrix}`,
  },
  {
    title: "Una base que diagonaliza",
    level: "medio",
    lesson: 4,
    kind: CAMBIO,
    statement: r`El endomorfismo $T$ tiene matriz $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ en la canónica. Halla su matriz en la base $B = \{(1, 1), (1, -1)\}$.`,
    steps: [
      s(r`A(1, 1) = (3, 3) = 3\,(1, 1)`, "Calculamos la imagen del primer vector de B: es 3 veces él mismo."),
      s(r`A(1, -1) = (1, -1) = 1\,(1, -1)`, "Calculamos la imagen del segundo: es él mismo."),
      s(r`M = P^{-1}AP = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}`, "Ponemos en columnas las coordenadas en B de las imágenes: sale diagonal."),
    ],
    answer: "M = (3 0; 0 1)",
    answerTex: r`M = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}`,
  },
  {
    title: "Núcleo e imagen en ℝ³",
    level: "basico",
    lesson: 5,
    kind: NUCLEO,
    statement: r`Halla una base del núcleo y una base e implícitas de la imagen de $T(x, y, z) = (x + y,\ y + z,\ x - z)$.`,
    steps: [
      s(r`A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & -1 \end{pmatrix} \sim \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{pmatrix}`, "Escribimos la matriz y escalonamos con F₃ − F₁ y F₃ + F₂."),
      s(r`x + y = 0,\ y + z = 0 \Rightarrow \ker T = \langle (1, -1, 1) \rangle`, "Resolvemos el sistema homogéneo con y como parámetro."),
      s(r`\operatorname{Im} T = \langle (1, 0, 1), (0, 1, -1) \rangle`, "Tomamos dos columnas libres: la segunda es la suma de las otras dos."),
      s(r`\begin{vmatrix} 1 & 0 & x \\ 0 & 1 & y \\ 1 & -1 & z \end{vmatrix} = z - x + y = 0`, "Exigimos que un vector genérico no suba el rango: x − y − z = 0."),
    ],
    answer: "Ker T = ⟨(1, −1, 1)⟩; Im T = ⟨(1, 0, 1), (0, 1, −1)⟩ con x − y − z = 0",
    answerTex: r`\ker T = \langle (1,-1,1) \rangle,\quad \operatorname{Im} T:\ x - y - z = 0`,
  },
  {
    title: "Dimensiones de una T de ℝ⁴ en ℝ³",
    level: "medio",
    lesson: 6,
    kind: TIPOS,
    statement: r`Para $T(x, y, z, t) = (x + y,\ z + t,\ x + y + z + t)$, halla las dimensiones y unas bases del núcleo y de la imagen. ¿Es inyectiva? ¿Suprayectiva?`,
    steps: [
      s(r`\operatorname{rg} A = 2`, "Vemos que la tercera componente es la suma de las dos primeras: dos filas independientes."),
      s(r`\dim \ker T = 4 - 2 = 2,\quad \ker T = \langle (1,-1,0,0), (0,0,1,-1) \rangle`, "Aplicamos el teorema de la dimensión y resolvemos y = −x, t = −z."),
      s(r`\operatorname{Im} T = \langle (1, 0, 1), (0, 1, 1) \rangle:\ z = x + y`, "Tomamos las columnas de x y de z; la imagen cumple la relación de las componentes."),
      s(r`\ker T \ne \{0\},\quad \operatorname{Im} T \ne \mathbb{R}^3`, "Comparamos: no es inyectiva ni suprayectiva."),
    ],
    answer: "dim Ker T = 2 y dim Im T = 2; no es inyectiva ni suprayectiva",
    answerTex: r`\dim \ker T = \dim \operatorname{Im} T = 2`,
  },
  {
    title: "Biyectiva según un parámetro",
    level: "medio",
    lesson: 6,
    kind: TIPOS,
    statement: r`¿Para qué valores de $a$ es biyectivo el endomorfismo de matriz $A = \begin{pmatrix} 1 & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & a \end{pmatrix}$? Para los demás, da $\dim \ker T$.`,
    steps: [
      s(r`A \sim \begin{pmatrix} 1 & 1 & 1 \\ 0 & a - 1 & 0 \\ 0 & 0 & a - 1 \end{pmatrix}`, "Restamos la primera fila a las otras dos."),
      s(r`\det A = (a - 1)^2`, "Multiplicamos la diagonal de la triangular."),
      s(r`a \ne 1:\ \text{biyectiva}`, "Con determinante no nulo, el rango es 3."),
      s(r`a = 1:\ \operatorname{rg} A = 1,\ \dim \ker T = 3 - 1 = 2`, "Con a = 1 las tres filas son iguales; aplicamos el teorema de la dimensión."),
    ],
    answer: "Biyectiva si a no es 1; con a = 1, dim Ker T = 2",
    answerTex: r`a \ne 1;\quad a = 1:\ \dim \ker T = 2`,
  },
  {
    title: "La antiimagen de un vector",
    level: "basico",
    lesson: 7,
    kind: ANTIIMAGEN,
    statement: r`Con $T(x, y, z) = (x + y,\ y + z)$, halla $T^{-1}(1, 2)$.`,
    steps: [
      s(r`x + y = 1,\quad y + z = 2`, "Igualamos T(x, y, z) a (1, 2)."),
      s(r`y = t:\ x = 1 - t,\ z = 2 - t`, "Resolvemos con y como parámetro."),
      s(r`T^{-1}(1, 2) = (1, 0, 2) + \langle (-1, 1, -1) \rangle`, "Separamos la parte sin parámetro y la que va con t: el núcleo."),
    ],
    answer: "T⁻¹(1, 2) = (1, 0, 2) + ⟨(−1, 1, −1)⟩",
    answerTex: r`(1,0,2) + \langle (-1,1,-1) \rangle`,
  },
  {
    title: "La antiimagen de una recta",
    level: "medio",
    lesson: 7,
    kind: ANTIIMAGEN,
    statement: r`Con la misma $T(x, y, z) = (x + y,\ y + z)$ y $U = \langle (1, 1) \rangle$, halla las implícitas y la dimensión de $T^{-1}(U)$.`,
    steps: [
      s(r`U:\ y_1 - y_2 = 0`, "Escribimos la implícita de U: las dos componentes son iguales."),
      s(r`(x + y) - (y + z) = 0 \Rightarrow x - z = 0`, "Exigimos esa ecuación a T(x, y, z)."),
      s(r`\dim T^{-1}(U) = 3 - 1 = 2`, "Contamos: una implícita en ℝ³ deja un plano."),
      s(r`(1, -1, 1):\ 1 - 1 = 0`, "Comprobamos que el núcleo, ⟨(1, −1, 1)⟩, está dentro."),
    ],
    answer: "T⁻¹(U): x − z = 0, de dimensión 2",
    answerTex: r`T^{-1}(U):\ x - z = 0`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];
/** Número de ejercicios propios: los de examen van detrás. */
export const PROPIOS_COUNT = PROPIOS.length;

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function AplicacionesEjercicios() {
  return <ExerciseNotebook id="alg4-ejercicios" title="Aplicaciones lineales" level="Álgebra Lineal; Tema 4" exercises={EXERCISES} figures={FIGURES} />;
}
