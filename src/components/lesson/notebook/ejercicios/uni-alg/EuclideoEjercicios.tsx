"use client";

import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec, type ExerciseStep } from "../ExerciseSheet";
import { ESPECTRAL, EXERCISES_EXAMEN, GRAM, NORMAS, ORTOGONAL, PROYECCION } from "./EuclideoExamen";

/**
 * University; Álgebra Lineal; Tema 6 Geometría euclídea: ejercicios propios, uno o dos por lección, y detrás los de
 * examen y de la hoja de problemas (`EuclideoExamen.tsx`). Dudas del tutor en `src/lib/tutor/dudas/uni-alg6.ts`.
 */

const r = String.raw;
const s = (tex: string, say: string, part?: string): ExerciseStep => ({ tex, say, ...(part ? { part } : {}) });

const PROPIOS: ExerciseSpec[] = [
  {
    title: "¿Cuáles son productos escalares?",
    level: "basico",
    lesson: 1,
    kind: GRAM,
    statement: r`¿Cuáles de estas aplicaciones son productos escalares en $\mathbb{R}^2$? a) $x \cdot y = x_1y_1 + 2x_2y_2$; b) $x \cdot y = x_1y_1 + x_1y_2 + x_2y_2$; c) $x \cdot y = x_1y_1 - x_2y_2$.`,
    steps: [
      s(r`x \cdot y = y \cdot x,\quad x \cdot x = x_1^2 + 2x_2^2 > 0\ \text{si}\ x \ne 0`, "Comprobamos las propiedades: es simétrica, lineal y definida positiva. Sí es un producto escalar.", "a"),
      s(r`e_1 \cdot e_2 = 1,\quad e_2 \cdot e_1 = 0`, "Probamos con la base canónica: al cambiar el orden sale otro número. No es simétrica.", "b"),
      s(r`e_2 \cdot e_2 = -1 < 0`, "Buscamos un vector con cuadrado negativo: no es definida positiva.", "c"),
    ],
    answer: "Solo la a",
    answerTex: r`\text{Solo la a}`,
  },
  {
    title: "Gram de los polinomios de grado 1",
    level: "medio",
    lesson: 2,
    kind: GRAM,
    statement: r`En los polinomios de grado menor o igual que 1, con $p \cdot q = \int_0^1 p(x)q(x)\,dx$, halla la matriz de Gram en la base $\{1, x\}$ y calcula $(1 + 2x) \cdot (3 - x)$ con ella.`,
    steps: [
      s(r`1 \cdot 1 = \int_0^1 dx = 1,\quad 1 \cdot x = \int_0^1 x\,dx = \frac{1}{2}`, "Calculamos los productos del 1 con los dos vectores de la base."),
      s(r`x \cdot x = \int_0^1 x^2\,dx = \frac{1}{3}`, "Calculamos el que falta."),
      s(r`G = \begin{pmatrix} 1 & 1/2 \\ 1/2 & 1/3 \end{pmatrix}`, "Ponemos cada producto en su sitio."),
      s(r`(1, 2)\,G = \left(2,\ \frac{7}{6}\right)`, "Escribimos 1 + 2x en coordenadas y lo multiplicamos por G."),
      s(r`\left(2,\ \frac{7}{6}\right) \cdot (3, -1) = 6 - \frac{7}{6} = \frac{29}{6}`, "Multiplicamos por las coordenadas de 3 − x."),
    ],
    answer: "G = (1 1/2; 1/2 1/3); el producto vale 29/6",
    answerTex: r`G = \begin{pmatrix} 1 & 1/2 \\ 1/2 & 1/3 \end{pmatrix},\quad \frac{29}{6}`,
  },
  {
    title: "Del cuadrado escalar a la matriz de Gram",
    level: "basico",
    lesson: 2,
    kind: GRAM,
    statement: r`Un producto escalar de $\mathbb{R}^2$ tiene cuadrado escalar $x_1^2 + 4x_1x_2 + 5x_2^2$. Halla su matriz de Gram, el producto de $u = (1, 1)$ y $v = (3, -1)$, y la matriz de Gram en la base $\{(1, 0), (-2, 1)\}$.`,
    steps: [
      s(r`G = \begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix}`, "Ponemos los cuadrados en la diagonal y repartimos el 4 entre las otras dos posiciones."),
      s(r`(1, 1)\,G = (3, 7) \Rightarrow u \cdot v = 9 - 7 = 2`, "Multiplicamos la fila de u por G y después por v."),
      s(r`C = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}`, "Ponemos la base nueva en columnas."),
      s(r`C^t G\, C = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`, "Aplicamos el cambio de base: sale la identidad, así que esa base es ortonormal."),
    ],
    answer: "G = (1 2; 2 5); u · v = 2; en la otra base, la identidad",
    answerTex: r`G = \begin{pmatrix} 1 & 2 \\ 2 & 5 \end{pmatrix},\quad u \cdot v = 2,\quad G_1 = I`,
  },
  {
    title: "Producto escalar según un parámetro",
    level: "medio",
    lesson: 3,
    kind: GRAM,
    statement: r`¿Para qué valores de $a$ es $G = \begin{pmatrix} 1 & 2 & 0 \\ 2 & a & 1 \\ 0 & 1 & 1 \end{pmatrix}$ la matriz de un producto escalar de $\mathbb{R}^3$?`,
    steps: [
      s(r`G = G^t,\quad \Delta_1 = 1 > 0`, "Vemos que es simétrica y que el primer menor es positivo."),
      s(r`\Delta_2 = \begin{vmatrix} 1 & 2 \\ 2 & a \end{vmatrix} = a - 4 > 0 \Rightarrow a > 4`, "Calculamos el menor de orden 2."),
      s(r`\Delta_3 = |G| = (a - 1) - 2 \cdot 2 = a - 5 > 0 \Rightarrow a > 5`, "Desarrollamos el determinante por la primera fila."),
      s(r`a > 4\ \text{y}\ a > 5 \Rightarrow a > 5`, "Juntamos las dos condiciones: manda la más exigente."),
    ],
    answer: "Para a > 5",
    answerTex: r`a > 5`,
  },
  {
    title: "Ángulo y distancia en ℝ³",
    level: "basico",
    lesson: 4,
    kind: NORMAS,
    statement: r`Con el producto usual, halla el coseno del ángulo que forman $u = (1, 2, 2)$ y $v = (3, 0, 4)$ y la distancia entre ellos.`,
    steps: [
      s(r`\lVert u \rVert = \sqrt{1 + 4 + 4} = 3,\quad \lVert v \rVert = \sqrt{9 + 16} = 5`, "Calculamos las dos normas."),
      s(r`u \cdot v = 3 + 0 + 8 = 11`, "Multiplicamos componente a componente y sumamos."),
      s(r`\cos\theta = \frac{11}{3 \cdot 5} = \frac{11}{15}`, "Dividimos entre el producto de las normas."),
      s(r`u - v = (-2, 2, -2) \Rightarrow \lVert u - v \rVert = \sqrt{12} = 2\sqrt 3`, "Restamos y calculamos la norma."),
    ],
    answer: "cos θ = 11/15; distancia 2√3",
    answerTex: r`\cos\theta = \frac{11}{15},\quad d(u, v) = 2\sqrt 3`,
  },
  {
    title: "Una base ortonormal con Gram-Schmidt",
    level: "medio",
    lesson: 5,
    kind: ORTOGONAL,
    statement: r`Con el producto usual, halla una base ortonormal de $\mathbb{R}^3$ aplicando Gram-Schmidt a $v_1 = (1, 1, 0)$, $v_2 = (1, 0, 1)$ y $v_3 = (0, 1, 1)$.`,
    steps: [
      s(r`u_1 = (1, 1, 0),\quad u_1 \cdot u_1 = 2`, "Dejamos el primero como está."),
      s(r`v_2 - \frac{1}{2}u_1 = \left(\frac{1}{2}, -\frac{1}{2}, 1\right) \to u_2 = (1, -1, 2)`, "Le quitamos a v₂ su parte en u₁ y multiplicamos por 2."),
      s(r`v_3 - \frac{1}{2}u_1 - \frac{1}{6}u_2 = \left(-\frac{2}{3}, \frac{2}{3}, \frac{2}{3}\right) \to u_3 = (-1, 1, 1)`, "Le quitamos a v₃ sus dos partes y multiplicamos por 3/2."),
      s(r`\lVert u_1 \rVert = \sqrt 2,\quad \lVert u_2 \rVert = \sqrt 6,\quad \lVert u_3 \rVert = \sqrt 3`, "Calculamos las normas para dividir cada vector entre la suya."),
    ],
    answer: "(1, 1, 0)/√2, (1, −1, 2)/√6 y (−1, 1, 1)/√3",
    answerTex: r`\left\{ \frac{1}{\sqrt 2}(1, 1, 0),\ \frac{1}{\sqrt 6}(1, -1, 2),\ \frac{1}{\sqrt 3}(-1, 1, 1) \right\}`,
  },
  {
    title: "Suplemento ortogonal de una recta de ℝ³",
    level: "basico",
    lesson: 6,
    kind: ORTOGONAL,
    statement: r`Con el producto usual, sea $U = \{x - y + 2z = 0,\ y + z = 0\}$ en $\mathbb{R}^3$. Halla una base de $U$, y una base y las ecuaciones de $U^{\perp}$.`,
    steps: [
      s(r`y = -z,\quad x = y - 2z = -3z \Rightarrow U = \langle (-3, -1, 1) \rangle`, "Resolvemos el sistema: U es una recta."),
      s(r`U^{\perp} = \langle (1, -1, 2),\ (0, 1, 1) \rangle`, "Tomamos los coeficientes de las ecuaciones de U: con el producto usual son ortogonales a U."),
      s(r`U^{\perp}:\ -3x - y + z = 0`, "Escribimos su ecuación con el vector que genera U."),
      s(r`\dim U + \dim U^{\perp} = 1 + 2 = 3`, "Comprobamos las dimensiones."),
    ],
    answer: "U = ⟨(−3, −1, 1)⟩; su suplemento es ⟨(1, −1, 2), (0, 1, 1)⟩, de ecuación 3x + y − z = 0",
    answerTex: r`U^{\perp} = \langle (1,-1,2), (0,1,1) \rangle = \{3x + y - z = 0\}`,
  },
  {
    title: "Una parte proporcional y otra ortogonal",
    level: "basico",
    lesson: 7,
    kind: PROYECCION,
    statement: r`Con el producto usual, escribe $v = (4, 1, 3)$ como suma de un vector proporcional a $u = (1, 2, 1)$ y otro ortogonal a $u$.`,
    steps: [
      s(r`v \cdot u = 4 + 2 + 3 = 9,\quad u \cdot u = 1 + 4 + 1 = 6`, "Calculamos los dos productos."),
      s(r`p = \frac{9}{6}\,u = \left(\frac{3}{2}, 3, \frac{3}{2}\right)`, "Proyectamos v sobre u: es la parte proporcional."),
      s(r`w = v - p = \left(\frac{5}{2}, -2, \frac{3}{2}\right)`, "Restamos para sacar la otra parte."),
      s(r`w \cdot u = \frac{5}{2} - 4 + \frac{3}{2} = 0`, "Comprobamos que es ortogonal a u."),
    ],
    answer: "v = (3/2, 3, 3/2) + (5/2, −2, 3/2)",
    answerTex: r`v = \left(\frac{3}{2}, 3, \frac{3}{2}\right) + \left(\frac{5}{2}, -2, \frac{3}{2}\right)`,
  },
  {
    title: "Proyección sobre un plano y distancia",
    level: "medio",
    lesson: 7,
    kind: PROYECCION,
    statement: r`Con el producto usual, halla la proyección ortogonal de $v = (1, 2, 6)$ sobre el plano $U = \{x + y + z = 0\}$ y la distancia de $v$ a $U$.`,
    steps: [
      s(r`U^{\perp} = \langle n \rangle,\quad n = (1, 1, 1)`, "Leemos el vector ortogonal en la ecuación del plano."),
      s(r`\operatorname{proy}_{U^{\perp}}(v) = \frac{v \cdot n}{n \cdot n}\,n = \frac{9}{3}\,n = (3, 3, 3)`, "Proyectamos sobre la recta, que solo necesita un vector."),
      s(r`p = v - (3, 3, 3) = (-2, -1, 3)`, "Restamos para sacar la proyección sobre U."),
      s(r`d(v, U) = \lVert (3, 3, 3) \rVert = 3\sqrt 3`, "Calculamos la norma de la parte ortogonal: es la distancia."),
    ],
    answer: "p = (−2, −1, 3); distancia 3√3",
    answerTex: r`p = (-2, -1, 3),\quad d(v, U) = 3\sqrt 3`,
  },
  {
    title: "Simétrico con una matriz que no lo es",
    level: "medio",
    lesson: 8,
    kind: ESPECTRAL,
    statement: r`En una base con $G = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$, un operador $T$ tiene matriz $A = \begin{pmatrix} 1 & a \\ 1 & 3 \end{pmatrix}$. Halla $a$ para que $T$ sea simétrico y comprueba que sus vectores propios son ortogonales.`,
    steps: [
      s(r`GA = \begin{pmatrix} 2 & a + 3 \\ 3 & a + 6 \end{pmatrix}`, "Multiplicamos G por A."),
      s(r`a + 3 = 3 \Rightarrow a = 0`, "Igualamos los dos números de fuera de la diagonal."),
      s(r`A = \begin{pmatrix} 1 & 0 \\ 1 & 3 \end{pmatrix} \Rightarrow \lambda_1 = 1,\ \lambda_2 = 3`, "Leemos los valores propios en la diagonal, porque A es triangular."),
      s(r`S(1) = \langle (2, -1) \rangle,\quad S(3) = \langle (0, 1) \rangle`, "Resolvemos los dos sistemas."),
      s(r`(0, 1)\,G = (1, 2) \Rightarrow (0, 1) \cdot (2, -1) = 2 - 2 = 0`, "Multiplicamos con G, no con el producto usual: son ortogonales."),
    ],
    answer: "a = 0; S(1) = ⟨(2, −1)⟩ y S(3) = ⟨(0, 1)⟩, ortogonales con G",
    answerTex: r`a = 0,\quad S(1) = \langle (2,-1) \rangle \perp S(3) = \langle (0,1) \rangle`,
  },
  {
    title: "Diagonalización ortogonal en ℝ³",
    level: "medio",
    lesson: 9,
    kind: ESPECTRAL,
    statement: r`Con el producto usual, halla una matriz ortogonal $P$ y una diagonal $D$ con $P^t A P = D$, siendo $A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$.`,
    steps: [
      s(r`A = A^t,\quad p(\lambda) = (4 - \lambda)(1 - \lambda)^2`, "Vemos que A es simétrica, así que el operador también lo es, y hallamos los valores propios: 4 y 1 (doble)."),
      s(r`S(4) = \langle (1, 1, 1) \rangle,\quad S(1): x + y + z = 0`, "Resolvemos los dos sistemas."),
      s(r`S(1) = \langle (1, -1, 0),\ (1, 1, -2) \rangle`, "Elegimos en S(1) dos vectores que ya sean ortogonales."),
      s(r`\lVert (1,1,1) \rVert = \sqrt 3,\quad \lVert (1,-1,0) \rVert = \sqrt 2,\quad \lVert (1,1,-2) \rVert = \sqrt 6`, "Calculamos las normas para dividir."),
      s(r`P = \begin{pmatrix} 1/\sqrt 3 & 1/\sqrt 2 & 1/\sqrt 6 \\ 1/\sqrt 3 & -1/\sqrt 2 & 1/\sqrt 6 \\ 1/\sqrt 3 & 0 & -2/\sqrt 6 \end{pmatrix}`, "Ponemos los vectores unitarios en columnas."),
    ],
    answer: "P con columnas (1, 1, 1)/√3, (1, −1, 0)/√2 y (1, 1, −2)/√6; D con 4, 1 y 1",
    answerTex: r`D = \begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix},\quad P^{-1} = P^t`,
  },
];

export const EXERCISES: ExerciseSpec[] = [...PROPIOS, ...EXERCISES_EXAMEN];
/** Número de ejercicios propios: los de examen van detrás. */
export const PROPIOS_COUNT = PROPIOS.length;

const FIGURES: (ExerciseFigure | null)[] = EXERCISES.map(() => null);

export default function EuclideoEjercicios() {
  return <ExerciseNotebook id="alg6-ejercicios" title="Geometría euclídea" level="Álgebra Lineal; Tema 6" exercises={EXERCISES} figures={FIGURES} />;
}
