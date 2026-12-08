"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 1.º Bachillerato · 02 Álgebra: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Factorizar con Ruffini",
    level: "basico",
    lesson: 5,
    statement: "Factoriza: $$P(x) = x^3 - 7x + 6$$",
    steps: [
      { tex: String.raw`P(1) = 1 - 7 + 6 = 0`, say: "Probamos con divisores de 6: el 1 es raíz." },
      { tex: String.raw`P(x) = (x - 1)(x^2 + x - 6)`, say: "Aplicamos Ruffini con 1, 0, −7 y 6: el cociente es x² + x − 6." },
      { tex: String.raw`x^2 + x - 6 = (x - 2)(x + 3)`, say: "Factorizamos la cuadrática: raíces 2 y −3.", fig: { from: 0 } },
    ],
    answer: "(x − 1)(x − 2)(x + 3)",
    answerTex: String.raw`x^3 - 7x + 6 = (x - 1)(x - 2)(x + 3)`,
  },
  {
    title: "Ecuación bicuadrada",
    level: "basico",
    statement: "Resuelve: $$x^4 - 5x^2 + 4 = 0$$",
    steps: [
      { tex: String.raw`t = x^2 \qquad t^2 - 5t + 4 = 0`, say: "Hacemos el cambio de variable t = x²." },
      { tex: String.raw`t = 4,\ t = 1`, say: "Resolvemos la ecuación de segundo grado en t." },
      { tex: String.raw`x = \pm 2 \qquad x = \pm 1`, say: "Deshacemos el cambio: cada t positiva da dos valores de x." },
    ],
    answer: "x = ±1 y x = ±2",
    answerTex: String.raw`x \in \{-2,\ -1,\ 1,\ 2\}`,
  },
  {
    title: "Inecuación de segundo grado",
    level: "medio",
    statement: String.raw`Resuelve: $$x^2 - 4x + 3 \ge 0$$`,
    steps: [
      { tex: String.raw`x^2 - 4x + 3 = 0 \to x = 1,\ x = 3`, say: "Calculamos las raíces, que separan la recta en tres tramos." },
      { say: "Estudiamos el signo: la parábola abre hacia arriba, así que es positiva fuera de las raíces.", fig: { from: 0 } },
      { tex: String.raw`(-\infty,\ 1] \cup [3,\ +\infty)`, say: "Incluimos las raíces, porque la desigualdad no es estricta." },
    ],
    answer: "(−∞, 1] ∪ [3, +∞)",
    answerTex: String.raw`(-\infty,\ 1] \cup [3,\ +\infty)`,
  },
  {
    title: "Método de Gauss",
    level: "medio",
    statement: String.raw`Resuelve: $$\begin{cases} x + y + z = 6 \\ 2x - y + z = 3 \\ x + 2y - z = 2 \end{cases}$$`,
    steps: [
      { tex: String.raw`E_2 - 2E_1: \ -3y - z = -9 \qquad E_3 - E_1: \ y - 2z = -4`, say: "Eliminamos la x de la segunda y la tercera usando la primera." },
      { tex: String.raw`y = 2z - 4 \qquad -3\,(2z - 4) - z = -9 \paso{Quito el paréntesis: −7z + 12 = −9, luego −7z = −21} z = 3`, say: "Despejamos y sustituimos en las dos ecuaciones en y, z." },
      { tex: String.raw`y = 2 \qquad x = 6 - 2 - 3 = 1`, say: "Subimos hacia atrás hasta la x." },
    ],
    answer: "x = 1, y = 2, z = 3",
    answerTex: String.raw`(x,\ y,\ z) = (1,\ 2,\ 3)`,
  },
  {
    title: "Discutir un sistema",
    level: "reto",
    statement: String.raw`Discute según $k$ el sistema: $$\begin{cases} x + y = 2 \\ 2x + 2y = k \end{cases}$$`,
    steps: [
      { tex: String.raw`2x + 2y = 4`, say: "Multiplicamos la primera por 2: 2x + 2y vale 4." },
      { tex: String.raw`k = 4`, say: "Estudiamos k = 4: las dos ecuaciones son la misma, compatible indeterminado." },
      { tex: String.raw`k \neq 4`, say: "Estudiamos otro k: piden dos valores distintos a la vez, incompatible." },
    ],
    answer: "k = 4: infinitas soluciones; k distinto de 4: ninguna",
    answerTex: String.raw`k = 4:\ \text{compatible indeterminado} \qquad k \neq 4:\ \text{incompatible}`,
  },
  {
    title: "Inecuaciones con dos incógnitas",
    level: "reto",
    statement: String.raw`Representa la región: $$x + y \le 4 \qquad x \ge 0 \qquad y \ge 0$$`,
    steps: [
      { say: "Dibujamos la recta x + y = 4 y probamos con el origen: 0 + 0 no pasa de 4, así que es su lado." },
      { say: "Añadimos las otras dos: dejan solo el primer cuadrante.", fig: { from: 0 } },
      { tex: String.raw`(0,\ 0) \quad (4,\ 0) \quad (0,\ 4)`, say: "Leemos la región: el triángulo con estos vértices, bordes incluidos." },
    ],
    answer: "El triángulo de vértices (0, 0), (4, 0) y (0, 4)",
  },
];

function Cubica({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-4} x1={4} y0={-6} y1={14} sy={2} step={1} label="Gráfica de x³ − 7x + 6">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x ** 3 - 7 * x + 6} from={-3.6} to={3.3} k={k} />
          {[-3, 1, 2].map((r) => (
            <Dot key={r} a={a} x={r} y={0} color={C.derivative} />
          ))}
        </>
      )}
    </Ejes>
  );
}

function Signo({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-1} x1={5} y0={-2} y1={6} label="Parábola y = x² − 4x + 3">
      {(a) => (
        <>
          <Curve a={a} f={(x) => x * x - 4 * x + 3} from={-0.8} to={4.8} color={C.curve} />
          <g opacity={k}>
            <Curve a={a} f={(x) => x * x - 4 * x + 3} from={-0.8} to={1} color={C.tangent} />
            <Curve a={a} f={(x) => x * x - 4 * x + 3} from={3} to={4.8} color={C.tangent} />
            <line x1={a.X(-1)} x2={a.X(1)} y1={a.Y(0)} y2={a.Y(0)} stroke={C.tangent} strokeWidth={5} />
            <line x1={a.X(3)} x2={a.X(5)} y1={a.Y(0)} y2={a.Y(0)} stroke={C.tangent} strokeWidth={5} />
          </g>
          <Dot a={a} x={1} y={0} color={C.tangent} />
          <Dot a={a} x={3} y={0} color={C.tangent} />
        </>
      )}
    </Ejes>
  );
}

function Region({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  return (
    <Ejes x0={-1} x1={6} y0={-1} y1={6} label="Región x + y ≤ 4 en el primer cuadrante">
      {(a) => (
        <>
          <path d={`M${a.X(0)},${a.Y(0)} L${a.X(4)},${a.Y(0)} L${a.X(0)},${a.Y(4)} Z`} fill={`${C.tangent}44`} opacity={k} />
          <Curve a={a} f={(x) => 4 - x} from={-1} to={5} color={C.curve} />
          <Show at={2} beat={beat}>
            <Dot a={a} x={0} y={0} color={C.derivative} />
            <Dot a={a} x={4} y={0} color={C.derivative} />
            <Dot a={a} x={0} y={4} color={C.derivative} />
          </Show>
        </>
      )}
    </Ejes>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Cubica, null, Signo, null, null, Region];

export default function AlgebraEjercicios() {
  return <ExerciseNotebook id="e1b-algebra" title="Álgebra" level="1.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ALGEBRA1B_EJERCICIOS };
