"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 3.º ESO · 06 Sistemas de ecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Sustitución",
    level: "basico",
    lesson: 4,
    statement: String.raw`Resuelve el sistema: $$\begin{cases} y = 2x - 1 \\ 3x + y = 9 \end{cases}$$`,
    steps: [
      { tex: String.raw`3x + (2x - 1) = 9`, say: "Sustituimos la y, que ya está despejada, en la segunda." },
      { tex: String.raw`5x - 1 = 9 \paso{Sumo 1 y divido entre 5} x = 2`, say: "Resolvemos la ecuación de una incógnita." },
      { tex: String.raw`y = 2 \cdot 2 - 1 = 3`, say: "Volvemos a la primera para calcular y.", fig: { from: 0 } },
    ],
    answer: "x = 2, y = 3",
    answerTex: String.raw`x = 2,\ y = 3`,
  },
  {
    title: "Igualación",
    level: "basico",
    statement: String.raw`Resuelve el sistema: $$\begin{cases} y = x + 4 \\ y = -2x + 1 \end{cases}$$`,
    steps: [
      { tex: String.raw`x + 4 = -2x + 1`, say: "Igualamos lo que vale la y en cada ecuación." },
      { tex: String.raw`3x = -3 \paso{Divido entre 3} x = -1`, say: "Despejamos x." },
      { tex: String.raw`y = -1 + 4 = 3`, say: "Calculamos y en cualquiera de las dos.", fig: { from: 0 } },
    ],
    answer: "x = −1, y = 3",
    answerTex: String.raw`x = -1,\ y = 3`,
  },
  {
    title: "Reducción",
    level: "medio",
    statement: String.raw`Resuelve el sistema: $$\begin{cases} 2x + 3y = 12 \\ 4x - 3y = 6 \end{cases}$$`,
    steps: [
      { say: "Observamos que las y llevan coeficientes opuestos, 3 y −3: al sumar, desaparecen." },
      { tex: String.raw`6x = 18 \paso{Divido entre 6} x = 3`, say: "Sumamos miembro a miembro." },
      { tex: String.raw`2 \cdot 3 + 3y = 12 \quad 3y = 6 \quad y = 2`, say: "Sustituimos en la primera.", fig: { from: 0 } },
    ],
    answer: "x = 3, y = 2",
    answerTex: String.raw`x = 3,\ y = 2`,
  },
  {
    title: "Rectas paralelas",
    level: "medio",
    lesson: 3,
    statement: String.raw`¿Cuántas soluciones tiene este sistema? $$\begin{cases} x + 2y = 4 \\ 2x + 4y = 3 \end{cases}$$`,
    steps: [
      { tex: String.raw`2x + 4y = 8`, say: "Multiplicamos la primera por 2 para compararla con la segunda." },
      { tex: String.raw`2x + 4y = 8 \qquad 2x + 4y = 3`, say: "Comparamos: la misma expresión no puede valer 8 y 3 a la vez." },
      { say: "Concluimos que no hay solución: las rectas son paralelas.", fig: { from: 0 } },
    ],
    answer: "Ninguna: es un sistema incompatible",
  },
  {
    title: "La misma recta",
    level: "reto",
    lesson: 3,
    statement: String.raw`¿Cuántas soluciones tiene este sistema? $$\begin{cases} x - y = 2 \\ 3x - 3y = 6 \end{cases}$$`,
    steps: [
      { tex: String.raw`3x - 3y = 6 \quad \to \quad x - y = 2`, say: "Dividimos la segunda entre 3: sale la primera." },
      { say: "Concluimos que las dos rectas coinciden.", fig: { from: 0 } },
      { tex: String.raw`(2,\,0) \quad (3,\,1) \quad (4,\,2) \ldots`, say: "Damos puntos de la recta: todos son solución." },
    ],
    answer: "Infinitas: es un sistema compatible indeterminado",
  },
  {
    title: "Mezcla de café",
    level: "reto",
    lesson: 5,
    statement: (
      <p>Se mezclan café de 8 €/kg y café de 12 €/kg para obtener 20 kg a 9,60 €/kg. ¿Cuántos kilos de cada tipo se usan?</p>
    ),
    steps: [
      { tex: String.raw`x + y = 20`, say: "Llamamos x a los kilos del barato e y a los del caro: entre los dos, 20 kg." },
      { tex: String.raw`8x + 12y = 20 \cdot 9{,}60 = 192`, say: "Igualamos el dinero de la mezcla a la suma del de cada parte." },
      { tex: String.raw`8\,(20 - y) + 12y = 192 \quad 4y = 32 \quad y = 8`, say: "Despejamos x = 20 − y y sustituimos." },
      { tex: String.raw`x = 20 - 8 = 12`, say: "Calculamos los kilos de café barato." },
    ],
    answer: "12 kg del de 8 €/kg y 8 kg del de 12 €/kg",
  },
];

const lineFig =
  (lines: { f: (x: number) => number; color: string }[], box: [number, number, number, number], draw: number, cut?: [number, number], label?: string): ExerciseFigure =>
  function Fig({ beat }) {
    const k = useTween(beat >= draw ? 1 : 0, beat, 1600);
    const [x0, x1, y0, y1] = box;
    return (
      <Ejes x0={x0} x1={x1} y0={y0} y1={y1} label="Rectas del sistema">
        {(a) => (
          <>
            {lines.map((l, i) => (
              <Curve key={i} a={a} f={l.f} from={x0} to={x1} k={k} color={l.color} dashed={i === 1 && lines.length === 2 && !cut && label === "same"} />
            ))}
            {cut && (
              <Show at={draw} beat={beat}>
                <Dot a={a} x={cut[0]} y={cut[1]} color={C.derivative} label={`(${cut[0] < 0 ? `−${-cut[0]}` : cut[0]}, ${cut[1]})`} />
              </Show>
            )}
          </>
        )}
      </Ejes>
    );
  };

const FIGURES: (ExerciseFigure | null)[] = [
  lineFig(
    [
      { f: (x) => 2 * x - 1, color: C.curve },
      { f: (x) => 9 - 3 * x, color: C.tangent },
    ],
    [0, 4, -1, 7],
    3,
    [2, 3],
  ),
  lineFig(
    [
      { f: (x) => x + 4, color: C.curve },
      { f: (x) => -2 * x + 1, color: C.tangent },
    ],
    [-3, 2, -1, 6],
    3,
    [-1, 3],
  ),
  lineFig(
    [
      { f: (x) => (12 - 2 * x) / 3, color: C.curve },
      { f: (x) => (4 * x - 6) / 3, color: C.tangent },
    ],
    [0, 6, -1, 6],
    3,
    [3, 2],
  ),
  lineFig(
    [
      { f: (x) => (4 - x) / 2, color: C.curve },
      { f: (x) => (3 - 2 * x) / 4, color: C.tangent },
    ],
    [-2, 5, -1, 4],
    3,
  ),
  lineFig(
    [
      { f: (x) => x - 2, color: C.curve },
      { f: (x) => x - 2, color: C.tangent },
    ],
    [-1, 6, -3, 4],
    2,
    undefined,
    "same",
  ),
  null,
];

export default function SistemasEjercicios() {
  return (
    <ExerciseNotebook id="e3e-sistemas" title="Sistemas de ecuaciones" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as SISTEMAS3_EJERCICIOS };
