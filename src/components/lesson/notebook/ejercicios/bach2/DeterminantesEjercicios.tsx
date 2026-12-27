"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Ejes } from "../ejes";

/** 2.º Bachillerato · 02 Determinantes: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Determinante de orden 2",
    level: "basico",
    lesson: 1,
    statement: String.raw`Calcula este determinante e interprétalo como un área: $$\begin{vmatrix} 3 & 2 \\ 1 & 4 \end{vmatrix}$$`,
    steps: [
      { tex: String.raw`\begin{vmatrix} 3 & 2 \\ 1 & 4 \end{vmatrix} = 3 \cdot 4 - 2 \cdot 1 = 10`, say: "Restamos a la diagonal principal la secundaria." },
      { say: "Interpretamos el resultado.", note: "Es el área del paralelogramo que forman los vectores columna (3, 1) y (2, 4).", fig: { from: 0 } },
    ],
    answer: "El determinante vale 10",
  },
  {
    title: "Regla de Sarrus",
    level: "basico",
    lesson: 1,
    statement: String.raw`Calcula: $$\begin{vmatrix} 1 & 2 & 0 \\ 3 & 1 & 2 \\ 0 & 1 & 1 \end{vmatrix}$$`,
    steps: [
      { tex: String.raw`1 \cdot 1 \cdot 1 + 2 \cdot 2 \cdot 0 + 0 \cdot 3 \cdot 1 = 1`, say: "Sumamos los tres productos de la diagonal principal y sus dos paralelas." },
      { tex: String.raw`0 \cdot 1 \cdot 0 + 1 \cdot 2 \cdot 1 + 2 \cdot 3 \cdot 1 = 8`, say: "Calculamos los tres que restan: la otra diagonal y sus paralelas." },
      { tex: String.raw`1 - 8 = -7`, say: "Restamos." },
    ],
    answer: "El determinante vale −7",
    answerTex: String.raw`\begin{vmatrix} 1 & 2 & 0 \\ 3 & 1 & 2 \\ 0 & 1 & 1 \end{vmatrix} = -7`,
  },
  {
    title: "Sin conocer la matriz",
    level: "basico",
    lesson: 4,
    statement: String.raw`$A$ es una matriz cuadrada de orden 3 con $|A| = 5$. Calcula $|3A|$, $|A^{-1}|$ y $|A \cdot A^t|$.`,
    steps: [
      { tex: String.raw`|3A| = 3^3 \cdot |A| = 27 \cdot 5 = 135`, say: "Multiplicar la matriz por 3 multiplica por 3 cada una de sus 3 filas." },
      { tex: String.raw`|A^{-1}| = \frac{1}{|A|} = \frac{1}{5}`, say: "Porque A por su inversa es la identidad, de determinante 1." },
      { tex: String.raw`|A \cdot A^t| = |A| \cdot |A^t| = 5 \cdot 5 = 25`, say: "El determinante de un producto es el producto, y la traspuesta no lo cambia." },
    ],
    answer: "135; 1/5; 25",
    answerTex: String.raw`135 \qquad \frac{1}{5} \qquad 25`,
  },
  {
    title: "Propiedades de los determinantes",
    level: "medio",
    lesson: 4,
    statement: "$A$ es cuadrada de orden 3 y $|A| = 3$. Calcula $|2A|$, $|A^t|$ y $|A^{-1}|$.",
    steps: [
      { tex: String.raw`|2A| = 2^3 \cdot |A| = 24`, say: "Multiplicamos por 2 cada una de las 3 filas: el determinante se multiplica por 2³." },
      { tex: String.raw`|A^t| = |A| = 3`, say: "Trasponemos: el determinante no cambia." },
      { tex: String.raw`|A^{-1}| = \frac{1}{|A|} = \frac{1}{3}`, say: "Invertimos: el determinante pasa a su inverso.", note: "A por su inversa es la identidad, cuyo determinante es 1." },
    ],
    answer: "|2A| = 24, |Aᵗ| = 3 y |A⁻¹| = 1/3",
    answerTex: String.raw`|2A| = 24 \qquad |A^t| = 3 \qquad |A^{-1}| = \frac{1}{3}`,
  },
  {
    title: "Desarrollo por adjuntos",
    level: "medio",
    lesson: 6,
    statement: String.raw`Calcula desarrollando por la primera fila: $$\begin{vmatrix} 2 & 0 & 1 \\ 1 & 3 & 0 \\ 0 & 1 & 4 \end{vmatrix}$$`,
    steps: [
      { tex: String.raw`2 \begin{vmatrix} 3 & 0 \\ 1 & 4 \end{vmatrix} - 0 + 1 \begin{vmatrix} 1 & 3 \\ 0 & 1 \end{vmatrix}`, say: "Desarrollamos por adjuntos, con signos alternos; el cero nos ahorra un menor." },
      { tex: String.raw`2 \cdot 12 + 1 \cdot 1 = 25`, say: "Calculamos los menores de orden 2." },
    ],
    answer: "El determinante vale 25",
  },
  {
    title: "Un determinante que se anula",
    level: "medio",
    lesson: 3,
    statement: String.raw`Calcula $\begin{vmatrix} 1 & 1 & 1 \\ 1 & x & 1 \\ 1 & 1 & x \end{vmatrix}$ y di para qué valores de $x$ vale cero.`,
    steps: [
      { tex: String.raw`\begin{vmatrix} 1 & 1 & 1 \\ 0 & x - 1 & 0 \\ 0 & 0 & x - 1 \end{vmatrix}`, say: "Restamos la primera fila a las otras dos: el determinante no cambia." },
      { tex: String.raw`= (x - 1)^2`, say: "Es triangular: multiplicamos la diagonal." },
      { tex: String.raw`(x - 1)^2 = 0 \;\Rightarrow\; x = 1`, say: "Igualamos a cero." },
    ],
    answer: "(x − 1)²; se anula solo para x = 1",
    answerTex: String.raw`(x - 1)^2 \qquad x = 1`,
  },
  {
    title: "Determinante con parámetro",
    level: "reto",
    lesson: 8,
    statement: String.raw`¿Para qué valores de $a$ se anula este determinante? $$\begin{vmatrix} 1 & 1 & 1 \\ 1 & a & 1 \\ 1 & 1 & a \end{vmatrix}$$`,
    steps: [
      { tex: String.raw`a^2 + 1 + 1 - a - 1 - a = a^2 - 2a + 1`, say: "Aplicamos Sarrus con el parámetro." },
      { tex: String.raw`a^2 - 2a + 1 = (a - 1)^2`, say: "Reconocemos un cuadrado perfecto." },
      { tex: String.raw`(a - 1)^2 = 0 \to a = 1`, say: "Igualamos a cero: solo se anula para a = 1, cuando las tres filas son iguales." },
    ],
    answer: "Solo para a = 1",
    answerTex: String.raw`a = 1`,
  },
  {
    title: "Inversa por adjuntos",
    level: "reto",
    lesson: 10,
    statement: String.raw`Calcula con la matriz adjunta la inversa de $$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$$`,
    steps: [
      { tex: String.raw`|A| = 4 - 6 = -2`, say: "Calculamos el determinante: no es cero, así que existe la inversa." },
      { tex: String.raw`\operatorname{Adj}(A) = \begin{pmatrix} 4 & -3 \\ -2 & 1 \end{pmatrix}`, say: "Cambiamos cada elemento por su adjunto." },
      { tex: String.raw`A^{-1} = \frac{1}{-2}\begin{pmatrix} 4 & -2 \\ -3 & 1 \end{pmatrix} = \begin{pmatrix} -2 & 1 \\ \frac{3}{2} & -\frac{1}{2} \end{pmatrix}`, say: "Trasponemos la adjunta y dividimos entre el determinante." },
    ],
    answer: "A⁻¹ = (−2 1 ; 3/2 −1/2)",
    answerTex: String.raw`A^{-1} = \begin{pmatrix} -2 & 1 \\ \frac{3}{2} & -\frac{1}{2} \end{pmatrix}`,
  },
  {
    title: "El rango según a",
    level: "reto",
    lesson: 12,
    statement: String.raw`Estudia el rango de $A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 4 & a \\ 1 & a & 1 \end{pmatrix}$ según los valores de $a$.`,
    steps: [
      { tex: String.raw`|A| = (4 - a^2) - 2\,(2 - a) + (2a - 4) = -(a - 2)^2`, say: "Desarrollamos por la primera fila y simplificamos." },
      { tex: String.raw`a \neq 2: \ |A| \neq 0 \;\Rightarrow\; \operatorname{rg} A = 3`, say: "Si el determinante no es cero, el rango es máximo." },
      { tex: String.raw`a = 2: \ A = \begin{pmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 1 \end{pmatrix} \;\Rightarrow\; \operatorname{rg} A = 1`, say: "Con a = 2 todas las filas son proporcionales a la primera." },
    ],
    answer: "Rango 3 si a ≠ 2; rango 1 si a = 2",
    answerTex: String.raw`a \neq 2: \operatorname{rg} = 3 \qquad a = 2: \operatorname{rg} = 1`,
  },
];

function Paralelogramo({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={8} y0={-1} y1={6} label="Paralelogramo de los vectores (3, 1) y (2, 4)">
      {(a) => (
        <>
          <path
            d={`M${a.X(0)},${a.Y(0)} L${a.X(3)},${a.Y(1)} L${a.X(5)},${a.Y(5)} L${a.X(2)},${a.Y(4)} Z`}
            fill={`${C.secant}44`}
            stroke={C.secant}
            strokeWidth={1.6}
            opacity={k}
          />
          <line x1={a.X(0)} y1={a.Y(0)} x2={a.X(3)} y2={a.Y(1)} stroke={C.curve} strokeWidth={3} />
          <line x1={a.X(0)} y1={a.Y(0)} x2={a.X(2)} y2={a.Y(4)} stroke={C.tangent} strokeWidth={3} />
          <Show at={2} beat={beat}>
            <text x={a.X(2.5)} y={a.Y(2.5)} textAnchor="middle" fontSize={18} fill={C.derivative}>
              área 10
            </text>
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Paralelogramo,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];

export default function DeterminantesEjercicios() {
  return <ExerciseNotebook id="e2b-determinantes" title="Determinantes" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as DETERMINANTES2B_EJERCICIOS };
