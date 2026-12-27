"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { DETERMINANTES, DISCUSION, EXERCISES_EXAMEN, INVERSA, OPERACIONES, RANGO, SISTEMAS } from "./SistemasExamen";

/**
 * University; Álgebra Lineal; Tema 2 Sistemas de ecuaciones lineales y matrices: ejercicios propios, uno o dos por
 * lección, y detrás los de examen y de la hoja (`SistemasExamen.tsx`). Dudas del tutor en
 * `src/lib/tutor/dudas/uni-alg2.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string): ExerciseStep => ({ tex, say });

const PROPIOS: ExerciseSpec[] = [
  {
    title: "Dos productos en distinto orden",
    level: "basico",
    lesson: 1,
    kind: OPERACIONES,
    statement: r`Con $A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ y $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, calcula $AB$ y $BA$.`,
    steps: [
      s(r`AB = \begin{pmatrix} 1 \cdot 0 + 2 \cdot 1 & 1 \cdot 1 + 2 \cdot 0 \\ 3 \cdot 0 + 4 \cdot 1 & 3 \cdot 1 + 4 \cdot 0 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}`, "Multiplicamos cada fila de A por cada columna de B: se intercambian las columnas de A."),
      s(r`BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}`, "Multiplicamos en el otro orden: ahora se intercambian las filas de A."),
    ],
    answer: "AB = (2 1; 4 3), BA = (3 4; 1 2): distintas",
    answerTex: r`AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix} \ne BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}`,
  },
  {
    title: "Las matrices que conmutan con una dada",
    level: "medio",
    lesson: 1,
    kind: OPERACIONES,
    statement: r`Halla todas las matrices $X$ de orden 2 que cumplen $AX = XA$ con $$A = \begin{pmatrix} -1 & 2 \\ 2 & 0 \end{pmatrix}.$$`,
    steps: [
      s(r`X = \begin{pmatrix} x & y \\ z & t \end{pmatrix}`, "Escribimos X con cuatro incógnitas."),
      s(r`AX = \begin{pmatrix} -x + 2z & -y + 2t \\ 2x & 2y \end{pmatrix},\quad XA = \begin{pmatrix} -x + 2y & 2x \\ -z + 2t & 2z \end{pmatrix}`, "Calculamos los dos productos."),
      s(r`2z = 2y,\quad -y + 2t = 2x`, "Igualamos casilla a casilla; las otras dos igualdades repiten estas."),
      s(r`z = y,\quad t = x + \frac{y}{2}`, "Despejamos z y t en función de x e y."),
    ],
    answer: "X = (x y; y x + y/2), con x, y reales",
    answerTex: r`X = \begin{pmatrix} x & y \\ y & x + \frac{y}{2} \end{pmatrix}`,
  },
  {
    title: "Dos columnas alineadas",
    level: "basico",
    lesson: 2,
    kind: DETERMINANTES,
    statement: r`¿Para qué valores de $k$ son proporcionales las columnas de $$\begin{pmatrix} k & 3 \\ 2 & k + 1 \end{pmatrix}?$$`,
    steps: [
      s(r`\begin{vmatrix} k & 3 \\ 2 & k + 1 \end{vmatrix} = k(k + 1) - 6`, "Las columnas están alineadas si el determinante es 0."),
      s(r`k^2 + k - 6 = 0 \Rightarrow k = \frac{-1 \pm 5}{2}`, "Resolvemos la ecuación de segundo grado."),
    ],
    answer: "k = 2 y k = −3",
    answerTex: r`k = 2,\quad k = -3`,
  },
  {
    title: "Un determinante 3 × 3 por Sarrus",
    level: "basico",
    lesson: 2,
    kind: DETERMINANTES,
    statement: r`Calcula $$\begin{vmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{vmatrix}.$$`,
    steps: [
      s(r`2 \cdot 3 \cdot 2 + 1 \cdot 1 \cdot 0 + 0 \cdot 1 \cdot 1 = 12`, "Sumamos los tres productos de la diagonal principal y sus triángulos."),
      s(r`0 \cdot 3 \cdot 0 + 2 \cdot 1 \cdot 1 + 1 \cdot 1 \cdot 2 = 4`, "Calculamos los tres productos de la otra diagonal."),
      s(r`12 - 4 = 8`, "Restamos."),
    ],
    answer: "8",
    answerTex: r`8`,
  },
  {
    title: "Un determinante 4 × 4 por adjuntos",
    level: "medio",
    lesson: 3,
    kind: DETERMINANTES,
    statement: r`Calcula $$\begin{vmatrix} 2 & 0 & 1 & 3 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 2 & 1 \\ 0 & 0 & 1 & 1 \end{vmatrix}.$$`,
    steps: [
      s(r`a_{22}A_{22} = 1 \cdot (-1)^{2+2} M_{22}`, "Desarrollamos por la segunda fila: solo el 1 no es 0."),
      s(r`M_{22} = \begin{vmatrix} 2 & 1 & 3 \\ 1 & 2 & 1 \\ 0 & 1 & 1 \end{vmatrix}`, "Tachamos la fila 2 y la columna 2."),
      s(r`2(2 - 1) - 1(1 - 0) + 3(1 - 0) = 4`, "Desarrollamos el menor por su primera fila."),
    ],
    answer: "4",
    answerTex: r`4`,
  },
  {
    title: "Propiedades del determinante",
    level: "basico",
    lesson: 3,
    kind: DETERMINANTES,
    statement: r`Si $A$ es $3 \times 3$ y $\det A = 3$, calcula $\det(2A)$, $\det(A^{-1})$ y $\det(A^t A)$.`,
    steps: [
      s(r`\det(2A) = 2^3 \det A = 24`, "Multiplicar la matriz por 2 multiplica sus tres filas por 2."),
      s(r`\det(A^{-1}) = \frac{1}{\det A} = \frac{1}{3}`, "La inversa deshace lo que A estira."),
      s(r`\det(A^t A) = \det A^t \cdot \det A = 3 \cdot 3 = 9`, "Aplicamos el determinante del producto y el de la traspuesta."),
    ],
    answer: "24; 1/3; 9",
    answerTex: r`24;\quad \frac{1}{3};\quad 9`,
  },
  {
    title: "Rango con un parámetro",
    level: "basico",
    lesson: 4,
    kind: RANGO,
    statement: r`Calcula según $a$ el rango de $$\begin{pmatrix} 1 & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & a \end{pmatrix}.$$`,
    steps: [
      s(r`F_2 - F_1,\ F_3 - F_1:\ \begin{pmatrix} 1 & 1 & 1 \\ 0 & a - 1 & 0 \\ 0 & 0 & a - 1 \end{pmatrix}`, "Hacemos ceros en la primera columna: ya queda escalonada."),
      s(r`a \ne 1:\ 3\ \text{pivotes}`, "Si a no es 1, hay tres pivotes."),
      s(r`a = 1:\ \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}`, "Si a = 1, las dos últimas filas se anulan."),
    ],
    answer: "rango 3 si a ≠ 1; rango 1 si a = 1",
    answerTex: r`a \ne 1:\ 3;\quad a = 1:\ 1`,
  },
  {
    title: "Resolver por Gauss un sistema 3 × 3",
    level: "basico",
    lesson: 5,
    kind: SISTEMAS,
    statement: r`Resuelve $$x + y + z = 6,\quad x - y = -1,\quad x + 2y - z = 2.$$`,
    steps: [
      s(r`F_2 - F_1,\ F_3 - F_1:\ (0\ \ {-2}\ \ {-1} \mid -7),\ (0\ \ 1\ \ {-2} \mid -4)`, "Hacemos ceros en la primera columna de la ampliada."),
      s(r`2F_3 + F_2:\ (0\ \ 0\ \ {-5} \mid -15)`, "Hacemos cero bajo el segundo pivote: tres pivotes, compatible determinado."),
      s(r`z = 3,\quad -2y - 3 = -7 \Rightarrow y = 2,\quad x = 6 - 2 - 3 = 1`, "Despejamos de abajo arriba."),
    ],
    answer: "x = 1, y = 2, z = 3",
    answerTex: r`(x;\,y;\,z) = (1;\,2;\,3)`,
  },
  {
    title: "Dos rectas que dependen de a",
    level: "medio",
    lesson: 6,
    kind: DISCUSION,
    statement: r`Discute según $a$ el sistema $$ax + y = 1,\quad x + ay = 1.$$`,
    steps: [
      s(r`\det A = \begin{vmatrix} a & 1 \\ 1 & a \end{vmatrix} = a^2 - 1`, "Calculamos el determinante de los coeficientes."),
      s(r`a \ne \pm 1:\ \text{SCD}`, "Si no se anula, las rectas se cortan en un punto."),
      s(r`a = 1:\ x + y = 1\ \text{dos veces}:\ \text{SCI}`, "Con a = 1 las dos ecuaciones son la misma recta."),
      s(r`a = -1:\ -x + y = 1,\ x - y = 1 \Rightarrow 0 = 2`, "Con a = −1, al sumar sale una contradicción: son paralelas."),
    ],
    answer: "SCD si a ≠ ±1; SCI si a = 1; SI si a = −1",
    answerTex: r`a \ne \pm 1:\ \text{SCD};\ \ a = 1:\ \text{SCI};\ \ a = -1:\ \text{SI}`,
  },
  {
    title: "La inversa de una 2 × 2",
    level: "basico",
    lesson: 7,
    kind: INVERSA,
    statement: r`Calcula la inversa de $$A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}.$$`,
    steps: [
      s(r`\det A = 6 - 5 = 1`, "Comprobamos que el determinante no es 0."),
      s(r`A^{-1} = \frac{1}{1}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}`, "Intercambiamos los de la diagonal, cambiamos el signo de los otros y dividimos entre el determinante."),
    ],
    answer: "A⁻¹ = (3 −1; −5 2)",
    answerTex: r`A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}`,
  },
  {
    title: "Inversa 3 × 3 por Gauss-Jordan",
    level: "medio",
    lesson: 7,
    kind: INVERSA,
    statement: r`Calcula por Gauss-Jordan la inversa de $$A = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 2 \end{pmatrix}.$$`,
    steps: [
      s(r`\left(\begin{array}{ccc|ccc} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 1 & 0 & 2 & 0 & 0 & 1 \end{array}\right)`, "Escribimos A con la identidad al lado."),
      s(r`F_3 - F_1:\ (0\ \ 0\ \ 1 \mid -1\ \ 0\ \ 1)`, "Hacemos cero bajo el primer pivote."),
      s(r`F_1 - F_3:\ (1\ \ 0\ \ 0 \mid 2\ \ 0\ \ {-1})`, "Hacemos cero encima del tercer pivote: a la izquierda queda I."),
    ],
    answer: "A⁻¹ = (2 0 −1; 0 1 0; −1 0 1)",
    answerTex: r`A^{-1} = \begin{pmatrix} 2 & 0 & -1 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];
/** Número de ejercicios propios: los de examen van detrás. */
export const PROPIOS_COUNT = PROPIOS.length;

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function SistemasEjercicios() {
  return (
    <ExerciseNotebook id="alg2-ejercicios" title="Sistemas de ecuaciones lineales y matrices" level="Álgebra Lineal; Tema 2" exercises={EXERCISES} figures={FIGURES} />
  );
}
