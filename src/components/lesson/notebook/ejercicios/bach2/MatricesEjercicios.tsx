"use client";

import { C } from "../../kit";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º Bachillerato · 01 Matrices: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Combinación de matrices",
    level: "basico",
    lesson: 3,
    statement: String.raw`Con $$A = \begin{pmatrix} 1 & 2 \\ 0 & -1 \end{pmatrix} \qquad B = \begin{pmatrix} 3 & 0 \\ 1 & 2 \end{pmatrix}$$ calcula $2A - B$.`,
    steps: [
      { tex: String.raw`2A = \begin{pmatrix} 2 & 4 \\ 0 & -2 \end{pmatrix}`, say: "Multiplicamos todos los elementos por 2." },
      { tex: String.raw`2A - B = \begin{pmatrix} 2 - 3 & 4 - 0 \\ 0 - 1 & -2 - 2 \end{pmatrix}`, say: "Restamos elemento a elemento, en la misma posición." },
      { tex: String.raw`= \begin{pmatrix} -1 & 4 \\ -1 & -4 \end{pmatrix}`, say: "Operamos." },
    ],
    answer: "2A − B = (−1 4 ; −1 −4)",
    answerTex: String.raw`2A - B = \begin{pmatrix} -1 & 4 \\ -1 & -4 \end{pmatrix}`,
  },
  {
    title: "El producto no conmuta",
    level: "basico",
    lesson: 5,
    statement: String.raw`Con $$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} \qquad B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$ calcula $AB$ y $BA$.`,
    steps: [
      { say: "Multiplicamos cada fila de la primera por cada columna de la segunda.", fig: { from: 0 } },
      { tex: String.raw`AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}`, say: "Calculamos fila 1 por columna 1, 1 · 0 + 2 · 1 = 2, y así con todas." },
      { tex: String.raw`BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}`, say: "Multiplicamos al revés: sale otra matriz.", note: "B a la izquierda intercambia las filas de A, y a la derecha, sus columnas." },
    ],
    answer: "AB ≠ BA",
    answerTex: String.raw`AB = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix} \neq BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}`,
  },
  {
    title: "La potencia 50",
    level: "basico",
    lesson: 6,
    statement: String.raw`Calcula $A^{50}$ para $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$.`,
    steps: [
      { tex: String.raw`A^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I`, say: "Calculamos las primeras potencias buscando una pauta." },
      { tex: String.raw`A^4 = (A^2)^2 = (-I)^2 = I`, say: "Al llegar a la identidad, las potencias se repiten cada 4." },
      { tex: String.raw`A^{50} = A^{48} \cdot A^2 = I \cdot (-I) = -I`, say: "Dividimos 50 entre 4: sobra 2." },
    ],
    answer: "A⁵⁰ = −I",
    answerTex: String.raw`A^{50} = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}`,
  },
  {
    title: "Potencias de una matriz",
    level: "medio",
    lesson: 6,
    statement: String.raw`Con $$A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$$ calcula $A^2$ y $A^3$ y deduce $A^n$.`,
    steps: [
      { tex: String.raw`A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} \qquad A^3 = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}`, say: "Multiplicamos y observamos qué cambia." },
      { say: "Vemos que solo cambia el elemento de arriba a la derecha, que coincide con el exponente." },
      { tex: String.raw`A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}`, say: "Generalizamos a la potencia n.", note: "Se demostraría por inducción." },
    ],
    answer: "Aⁿ = (1 n ; 0 1)",
    answerTex: String.raw`A^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}`,
  },
  {
    title: "Matriz inversa",
    level: "medio",
    lesson: 8,
    statement: String.raw`Calcula la inversa de $$A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix}$$`,
    steps: [
      { tex: String.raw`|A| = 2 \cdot 3 - 1 \cdot 5 = 1`, say: "Calculamos el determinante: no es cero, así que tiene inversa." },
      { tex: String.raw`A^{-1} = \frac{1}{|A|}\begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}`, say: "Intercambiamos la diagonal y cambiamos de signo la otra, como se hace en orden 2." },
      { tex: String.raw`A \cdot A^{-1} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`, say: "Comprobamos que sale la identidad." },
    ],
    answer: "A⁻¹ = (3 −1 ; −5 2)",
    answerTex: String.raw`A^{-1} = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}`,
  },
  {
    title: "Matrices que conmutan",
    level: "medio",
    lesson: 5,
    statement: String.raw`Halla todas las matrices $X$ de orden 2 que conmutan con $A = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.`,
    steps: [
      { tex: String.raw`X = \begin{pmatrix} a & b \\ c & d \end{pmatrix}`, say: "Escribimos X con cuatro incógnitas." },
      { tex: String.raw`AX = \begin{pmatrix} a + c & b + d \\ c & d \end{pmatrix} \qquad XA = \begin{pmatrix} a & a + b \\ c & c + d \end{pmatrix}`, say: "Multiplicamos en los dos órdenes." },
      { tex: String.raw`a + c = a,\ \ b + d = a + b \;\Rightarrow\; c = 0,\ d = a`, say: "Igualamos término a término." },
      { tex: String.raw`X = \begin{pmatrix} a & b \\ 0 & a \end{pmatrix}`, say: "Quedan dos números libres." },
    ],
    answer: "Las de la forma (a b; 0 a), con a y b cualesquiera",
    answerTex: String.raw`X = \begin{pmatrix} a & b \\ 0 & a \end{pmatrix}`,
  },
  {
    title: "Un sistema de matrices",
    level: "medio",
    lesson: 10,
    statement: String.raw`Halla $X$ e $Y$ sabiendo que $X + Y = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$ y $X - Y = \begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix}$.`,
    steps: [
      { tex: String.raw`2X = \begin{pmatrix} 4 & 0 \\ 2 & 6 \end{pmatrix} \;\Rightarrow\; X = \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}`, say: "Sumamos las dos ecuaciones: Y se va." },
      { tex: String.raw`Y = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix} - X = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}`, say: "Despejamos Y de la primera." },
    ],
    answer: "X = (2 0; 1 3) e Y = (1 1; 1 1)",
    answerTex: String.raw`X = \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix} \quad Y = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}`,
  },
  {
    title: "Ecuación matricial",
    level: "reto",
    lesson: 10,
    statement: String.raw`Resuelve $AX = B$ con $$A = \begin{pmatrix} 2 & 1 \\ 5 & 3 \end{pmatrix} \qquad B = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$$`,
    steps: [
      { tex: String.raw`X = A^{-1} B`, say: "Multiplicamos por la inversa por la izquierda.", note: "El orden importa: el producto de matrices no es conmutativo." },
      { tex: String.raw`X = \begin{pmatrix} 3 & -1 \\ -5 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \end{pmatrix}`, say: "Usamos la inversa de A, que calculamos en el ejercicio «Matriz inversa»." },
      { tex: String.raw`X = \begin{pmatrix} 1 \\ -1 \end{pmatrix}`, say: "Operamos: 3 − 2 = 1 y −5 + 4 = −1." },
    ],
    answer: "X = (1 ; −1)",
    answerTex: String.raw`X = \begin{pmatrix} 1 \\ -1 \end{pmatrix}`,
  },
  {
    title: "Rango de una matriz",
    level: "reto",
    lesson: 11,
    statement: String.raw`Calcula el rango de $$\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{pmatrix}$$`,
    steps: [
      { tex: String.raw`F_2 = 2F_1`, say: "Vemos que la segunda fila es el doble de la primera: no aporta nada nuevo." },
      { tex: String.raw`\begin{vmatrix} 1 & 2 \\ 1 & 0 \end{vmatrix} = -2 \neq 0`, say: "Buscamos un menor de orden 2 no nulo con las filas 1 y 3." },
      { tex: String.raw`\operatorname{rg} = 2`, say: "Concluimos que hay dos filas independientes." },
    ],
    answer: "El rango es 2",
    answerTex: String.raw`\operatorname{rg}(A) = 2`,
  },
  {
    title: "Inversa por Gauss-Jordan",
    level: "reto",
    lesson: 9,
    statement: String.raw`Calcula la inversa de $A = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 2 \end{pmatrix}$ por Gauss-Jordan.`,
    steps: [
      { tex: String.raw`\left(\begin{array}{ccc|ccc} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 1 & 0 & 2 & 0 & 0 & 1 \end{array}\right)`, say: "Ponemos A y la identidad lado a lado." },
      { tex: String.raw`F_3 - F_1: \quad (0\ \ 0\ \ 1 \mid -1\ \ 0\ \ 1)`, say: "Hacemos cero debajo del primer 1." },
      { tex: String.raw`F_1 - F_3: \quad (1\ \ 0\ \ 0 \mid 2\ \ 0\ \ -1)`, say: "Hacemos cero encima del último 1." },
      { tex: String.raw`A^{-1} = \begin{pmatrix} 2 & 0 & -1 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}`, say: "A la izquierda ya está la identidad: a la derecha queda la inversa." },
    ],
    answer: "A⁻¹ = (2 0 −1; 0 1 0; −1 0 1)",
    answerTex: String.raw`A^{-1} = \begin{pmatrix} 2 & 0 & -1 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}`,
  },
];

/** Fila por columna: la fila 1 de A sobre la columna 1 de B. */
function FilaColumna({ beat }: { beat: number }) {
  const cell = 46;
  const mat = (x: number, y: number, m: number[][], hiRow: number | null, hiCol: number | null, color: string) => (
    <g>
      {m.map((row, i) =>
        row.map((v, j) => {
          const hi = (hiRow !== null && i === hiRow) || (hiCol !== null && j === hiCol);
          return (
            <g key={`${i}${j}`}>
              <rect x={x + j * cell} y={y + i * cell} width={cell} height={cell} fill={hi ? `${color}33` : "#fffef7"} stroke={hi ? color : `${C.muted}66`} />
              <text x={x + j * cell + cell / 2} y={y + i * cell + 30} textAnchor="middle" fontSize={20} fill={C.ink}>
                {v}
              </text>
            </g>
          );
        }),
      )}
    </g>
  );
  const on = beat >= 1;
  return (
    <svg className="nb-graph" viewBox="0 0 480 200" role="img" aria-label="Fila de A por columna de B">
      {mat(40, 50, [[1, 2], [3, 4]], on ? 0 : null, null, C.curve)}
      <text x={150} y={110} fontSize={22} fill={C.ink}>
        ·
      </text>
      {mat(170, 50, [[0, 1], [1, 0]], null, on ? 0 : null, C.secant)}
      <text x={280} y={110} fontSize={22} fill={C.ink}>
        =
      </text>
      {mat(310, 50, [[2, 1], [4, 3]], null, null, C.ink)}
      <rect x={310} y={50} width={cell} height={cell} fill={`${C.derivative}33`} stroke={C.derivative} strokeWidth={2} opacity={on ? 1 : 0} />
      <text x={240} y={180} textAnchor="middle" fontSize={15} fill={C.derivative} opacity={on ? 1 : 0}>
        1 · 0 + 2 · 1 = 2
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  null,
  FilaColumna,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];

export default function MatricesEjercicios() {
  return <ExerciseNotebook id="e2b-matrices" title="Matrices" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as MATRICES2B_EJERCICIOS };
