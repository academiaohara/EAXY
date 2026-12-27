"use client";

import type { ExerciseSpec, ExerciseStep } from "../ExerciseSheet";

/**
 * University; Álgebra Lineal; Tema 2: problemas de exámenes parciales y de la hoja de problemas, con su enunciado. Van
 * detrás de los ejercicios propios de `SistemasEjercicios.tsx`, con los mismos tipos (`kind`). En `source` solo se
 * dice si es de examen o de la hoja, sin nombrar universidad, grupo ni curso.
 */

const r = String.raw;

export const OPERACIONES = "Operaciones con matrices";
export const DETERMINANTES = "Determinantes";
export const RANGO = "Rango";
export const SISTEMAS = "Resolver sistemas";
export const DISCUSION = "Discutir con parámetros";
export const INVERSA = "Matriz inversa";

const EXAMEN = "Examen parcial";
const hoja = (n: number) => `Hoja de problemas; ${n}`;

const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

export const EXERCISES_EXAMEN: ExerciseSpec[] = [
  {
    title: "Rango de una matriz 4 × 4",
    level: "basico",
    lesson: 4,
    kind: RANGO,
    source: hoja(2),
    statement: r`Determina el rango de la matriz $$A = \begin{pmatrix} 1 & 3 & 1 & 0 \\ 2 & -1 & 1 & 1 \\ -1 & 11 & 1 & -2 \\ -1 & 1 & 1 & 3 \end{pmatrix}.$$`,
    steps: [
      s(r`F_2 - 2F_1,\ F_3 + F_1,\ F_4 + F_1:\ \begin{pmatrix} 1 & 3 & 1 & 0 \\ 0 & -7 & -1 & 1 \\ 0 & 14 & 2 & -2 \\ 0 & 4 & 2 & 3 \end{pmatrix}`, "Hacemos ceros en la primera columna con el pivote 1."),
      s(r`F_3 + 2F_2 = (0\ \ 0\ \ 0\ \ 0)`, "Vemos que la tercera fila es −2 veces la segunda: se anula."),
      s(r`7F_4 + 4F_2 = (0\ \ 0\ \ 10\ \ 25)`, "Hacemos cero bajo el pivote −7 en la cuarta fila."),
      s(r`\text{pivotes}:\ 1,\ -7,\ 10`, "Contamos los pivotes de la escalonada."),
    ],
    answer: "rg A = 3",
    answerTex: r`\operatorname{rg} A = 3`,
  },
  {
    title: "Una matriz cuyo cuadrado es 25 I",
    level: "medio",
    lesson: 7,
    kind: INVERSA,
    source: hoja(4),
    statement: r`Dada $$A = \begin{pmatrix} -2 & 4 & 2 & 1 \\ 4 & 2 & 1 & -2 \\ 2 & 1 & -2 & 4 \\ 1 & -2 & 4 & 2 \end{pmatrix},$$ calcula $A^2$ y, si existe, $A^{-1}$.`,
    steps: [
      s(r`(A^2)_{11} = 4 + 16 + 4 + 1 = 25`, "Multiplicamos la fila 1 por la columna 1: A es simétrica, así que es la fila por sí misma."),
      s(r`(A^2)_{12} = -8 + 8 + 2 - 2 = 0`, "Multiplicamos la fila 1 por la columna 2: se anula."),
      s(r`A^2 = 25\,I`, "Todas las filas miden lo mismo y son perpendiculares entre sí: fuera de la diagonal sale 0."),
      s(r`A \cdot \frac{A}{25} = I \Rightarrow A^{-1} = \frac{1}{25}A`, "Dividimos entre 25: la propia A, dividida, es su inversa."),
    ],
    answer: "A² = 25 I; A⁻¹ = A/25",
    answerTex: r`A^2 = 25\,I,\quad A^{-1} = \frac{1}{25}\,A`,
  },
  {
    title: "Añadir una ecuación para cambiar el tipo de sistema",
    level: "medio",
    lesson: 5,
    kind: SISTEMAS,
    source: hoja(6),
    statement: r`Dado el sistema $$2x - 3y + 4z = 1,\quad 4x + 3y + 3z = 3,$$ añade una ecuación para que sea a) incompatible, b) compatible indeterminado, c) compatible determinado.`,
    steps: [
      s(r`(2x - 3y + 4z) + (4x + 3y + 3z) = 6x + 7z`, "Sumamos las partes izquierdas: sale una combinación de las dos ecuaciones.", "a) Incompatible"),
      s(r`6x + 7z = 6`, "Con el término independiente cambiado, el rango de A sigue en 2 y el de A* sube a 3."),
      s(r`6x + 7z = 4`, "Con la suma completa, 1 + 3 = 4, la ecuación no añade nada: rango 2 en las dos.", "b) Compatible indeterminado"),
      s(r`3z = 1:\ \det\begin{pmatrix} 2 & -3 & 4 \\ 4 & 3 & 3 \\ 0 & 0 & 3 \end{pmatrix} = 3 \cdot 18 = 54 \ne 0`, "Añadimos una ecuación que no sea combinación: el determinante no se anula y el rango es 3.", "c) Compatible determinado"),
    ],
    answer: "a) 6x + 7z = 6; b) 6x + 7z = 4; c) 3z = 1 (por ejemplo)",
    answerTex: r`\text{a)}\ 6x + 7z = 6;\ \ \text{b)}\ 6x + 7z = 4;\ \ \text{c)}\ 3z = 1`,
  },
  {
    title: "Un sistema 3 × 3 con soluciones fraccionarias",
    level: "medio",
    lesson: 5,
    kind: SISTEMAS,
    source: hoja(7),
    statement: r`Estudia y resuelve, si es compatible, $$4x - 3y + 3z = 0,\quad 6x + y - 9z = 9,\quad 2x - 5y - 6z = 5.$$`,
    steps: [
      s(r`\left(\begin{array}{ccc|c} 2 & -5 & -6 & 5 \\ 4 & -3 & 3 & 0 \\ 6 & 1 & -9 & 9 \end{array}\right)`, "Ponemos primero la ecuación que empieza por 2, para que el pivote sea pequeño."),
      s(r`F_2 - 2F_1,\ F_3 - 3F_1:\ (0\ \ 7\ \ 15 \mid -10),\ (0\ \ 16\ \ 9 \mid -6)`, "Hacemos ceros en la primera columna."),
      s(r`7F_3 - 16F_2:\ (0\ \ 0\ \ -177 \mid 118)`, "Hacemos cero bajo el segundo pivote: hay tres pivotes, compatible determinado."),
      s(r`z = -\frac{118}{177} = -\frac{2}{3},\quad 7y - 10 = -10 \Rightarrow y = 0`, "Despejamos z y la sustituimos en la segunda ecuación."),
      s(r`2x - 0 + 4 = 5 \Rightarrow x = \frac{1}{2}`, "Sustituimos en la primera."),
    ],
    answer: "SCD: x = 1/2, y = 0, z = −2/3",
    answerTex: r`x = \frac{1}{2},\quad y = 0,\quad z = -\frac{2}{3}`,
  },
  {
    title: "Homogéneo con un parámetro en la diagonal",
    level: "reto",
    lesson: 6,
    kind: DISCUSION,
    source: hoja(10),
    statement: r`Estudia según $\alpha$ el sistema $$(\alpha + 3)x - y + z = 0,\quad 5x + (\alpha - 3)y + z = 0,\quad 6x - 6y + (\alpha + 4)z = 0$$ y resuélvelo cuando sea compatible indeterminado.`,
    steps: [
      s(r`\det A = (\alpha - 2)(\alpha + 2)(\alpha + 4)`, "Calculamos el determinante y lo factorizamos."),
      s(r`\alpha \ne 2, -2, -4:\ \text{SCD},\ (0;\,0;\,0)`, "Si no se anula, solo está la solución nula."),
      s(r`\alpha = -2:\ (1\ {-1}\ 1),\ (0\ 0\ {-4}) \Rightarrow z = 0,\ x = y`, "Sustituimos α = −2 y escalonamos: z = 0 y x = y.", "α = −2"),
      s(r`\alpha = 2:\ (1\ {-1}\ 1),\ (0\ 4\ {-4}) \Rightarrow y = z,\ x = 0`, "Sustituimos α = 2: la tercera fila dividida entre 6 sirve de pivote.", "α = 2"),
      s(r`\alpha = -4:\ x = y,\ z = 2x`, "Sustituimos α = −4: la tercera ecuación da x = y y la primera, z = 2x.", "α = −4"),
    ],
    answer: "α = −2: (t; t; 0); α = 2: (0; t; t); α = −4: (t; t; 2t)",
    answerTex: r`\alpha = -2:\ (t;\,t;\,0);\ \ \alpha = 2:\ (0;\,t;\,t);\ \ \alpha = -4:\ (t;\,t;\,2t)`,
  },
  {
    title: "Cuatro ecuaciones y tres incógnitas con un parámetro",
    level: "reto",
    lesson: 6,
    kind: DISCUSION,
    source: EXAMEN,
    statement: r`Estudia según $a$ y resuelve cuando sea posible $$x + y + z = 4,\quad ax + y + z = 1,\quad x + ay + z = 2,\quad x + y + az = 3.$$`,
    steps: [
      s(r`F_2 - F_1,\ F_3 - F_1,\ F_4 - F_1:\ (a{-}1)x = -3,\ (a{-}1)y = -2,\ (a{-}1)z = -1`, "Restamos la primera ecuación a las demás: cada una deja una sola incógnita."),
      s(r`a = 1:\ 0 = -3`, "Si a = 1 aparece una ecuación imposible: incompatible."),
      s(r`a \ne 1:\ x = \frac{-3}{a - 1},\ y = \frac{-2}{a - 1},\ z = \frac{-1}{a - 1}`, "Si a no es 1, despejamos las tres incógnitas."),
      s(r`\frac{-6}{a - 1} = 4 \Rightarrow a = -\frac{1}{2}`, "Sustituimos en la primera ecuación: solo un valor de a la cumple."),
      s(r`a = -\frac{1}{2}:\ x = 2,\ y = \frac{4}{3},\ z = \frac{2}{3}`, "Con ese valor calculamos la solución; para cualquier otro a, incompatible."),
    ],
    answer: "Compatible determinado solo si a = −1/2: (2; 4/3; 2/3); si no, incompatible",
    answerTex: r`a = -\tfrac{1}{2}:\ (2;\ \tfrac{4}{3};\ \tfrac{2}{3});\quad a \ne -\tfrac{1}{2}:\ \text{SI}`,
  },
  {
    title: "Discutir, resolver y el sistema homogéneo",
    level: "medio",
    lesson: 6,
    kind: DISCUSION,
    source: EXAMEN,
    statement: r`Dado $$x + y - az = 0,\quad ax + ay - 4z = 0,\quad -x + y + z = a,$$ a) discútelo según $a$; b) resuélvelo para $a = -2$; c) discútelo y resuélvelo cuando sea homogéneo.`,
    steps: [
      s(r`\det A = \begin{vmatrix} 1 & 1 & -a \\ a & a & -4 \\ -1 & 1 & 1 \end{vmatrix} = 8 - 2a^2`, "Calculamos el determinante de los coeficientes.", "a) Discusión"),
      s(r`a \ne \pm 2:\ \text{SCD}`, "Si no se anula, compatible determinado."),
      s(r`a = \pm 2:\ F_2 = a F_1 \Rightarrow \operatorname{rg} A = \operatorname{rg} A^* = 2`, "En a = ±2 la segunda ecuación es múltiplo de la primera: compatible indeterminado."),
      s(r`x + y + 2z = 0,\ -x + y + z = -2 \Rightarrow x = 1 - t,\ y = -1 - 3t,\ z = 2t`, "Con a = −2 quedan dos ecuaciones; tomamos z = 2t y despejamos.", "b) a = −2"),
      s(r`a = 0:\ \det A = 8 \ne 0 \Rightarrow (0;\,0;\,0)`, "Es homogéneo si a = 0; el determinante no se anula y solo está la solución nula.", "c) Homogéneo"),
    ],
    answer: "a) SCD si a ≠ ±2, SCI si a = ±2; b) (1 − t; −1 − 3t; 2t); c) solo (0; 0; 0)",
    answerTex: r`\text{b)}\ (1 - t;\ -1 - 3t;\ 2t);\quad \text{c)}\ (0;\,0;\,0)`,
  },
  {
    title: "Compatibilidad con dos parámetros",
    level: "reto",
    lesson: 6,
    kind: DISCUSION,
    source: EXAMEN,
    statement: r`El sistema tiene por matriz ampliada $$M = \begin{pmatrix} 1 & 1 & 1 & 0 \\ 1 & 1-a & 1-a & 0 \\ 3 & 3-2a & 4-3a & b-2 \\ 2 & 2-a & 3-2a & b-2 \end{pmatrix}.$$ a) Discute su compatibilidad según $a, b$. b) ¿Hay valores para los que el sistema homogéneo con matriz de coeficientes $M$ solo tenga la solución nula?`,
    steps: [
      s(r`\begin{pmatrix} 1 & 1 & 1 & 0 \\ 0 & -a & -a & 0 \\ 0 & 0 & 1-a & b-2 \\ 0 & 0 & 0 & 0 \end{pmatrix}`, "Escalonamos M como en la lección de rango.", "a) Compatibilidad"),
      s(r`a \ne 0,\ a \ne 1:\ \operatorname{rg} A = \operatorname{rg} M = 3 = n`, "Con tres pivotes en A (las tres primeras columnas), compatible determinado."),
      s(r`a = 0:\ \operatorname{rg} A = \operatorname{rg} M = 2 < 3`, "Con a = 0 se anula la segunda fila: compatible indeterminado."),
      s(r`a = 1:\ (0\ \ 0\ \ 0 \mid b - 2)`, "Con a = 1 la tercera fila pide b − 2 = 0: si b ≠ 2 es incompatible; si b = 2, indeterminado."),
      s(r`\operatorname{rg} M \le 3 < 4`, "El homogéneo tiene 4 incógnitas y el rango de M nunca llega a 4.", "b) Homogéneo"),
    ],
    answer: "a) SCD si a ≠ 0, 1; SCI si a = 0, o a = 1 y b = 2; SI si a = 1 y b ≠ 2. b) No: siempre hay soluciones no nulas",
    answerTex: r`\text{b)}\ \operatorname{rg} M \le 3 < 4:\ \text{nunca solo la nula}`,
  },
  {
    title: "Determinante de un sistema cuadrado incompatible",
    level: "basico",
    lesson: 6,
    kind: DISCUSION,
    source: EXAMEN,
    statement: r`Justifica si es cierto o falso: «La matriz de coeficientes de un sistema de $n$ ecuaciones con $n$ incógnitas incompatible tiene determinante nulo».`,
    steps: [
      s(r`\det A \ne 0 \Rightarrow \operatorname{rg} A = n`, "Suponemos que el determinante no es 0: el rango de A es n."),
      s(r`n \le \operatorname{rg} A^* \le n`, "La ampliada tiene n filas, así que su rango tampoco puede pasar de n."),
      s(r`\operatorname{rg} A = \operatorname{rg} A^* = n \Rightarrow \text{SCD}`, "Por Rouché sería compatible: contradice que sea incompatible."),
    ],
    answer: "Cierto: si det A ≠ 0 el sistema sería compatible determinado",
    answerTex: r`\text{Cierto}`,
  },
];
