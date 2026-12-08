"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO · 06 Ecuaciones e inecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Con denominadores",
    level: "basico",
    lesson: 2,
    statement: String.raw`Resuelve: $$\frac{x + 1}{3} - \frac{x - 2}{4} = 1$$`,
    steps: [
      { tex: String.raw`4\,(x + 1) - 3\,(x - 2) = 12`, say: "Multiplicamos todo por 12, el m.c.m. de 3 y 4." },
      { tex: String.raw`4x + 4 - 3x + 6 = 12`, say: "Quitamos los paréntesis: el menos cambia los dos signos." },
      { tex: String.raw`x + 10 = 12 \paso{Resto 10 a los dos miembros} x = 2`, say: "Reducimos y despejamos." },
    ],
    answer: "x = 2",
    answerTex: String.raw`x = 2`,
  },
  {
    title: "Segundo grado completa",
    level: "basico",
    lesson: 4,
    statement: "Resuelve: $$2x^2 - 3x - 2 = 0$$",
    steps: [
      { tex: String.raw`\Delta = (-3)^2 - 4 \cdot 2 \cdot (-2) = 9 + 16 = 25`, say: "Calculamos el discriminante: es positivo, así que hay dos soluciones." },
      { tex: String.raw`x = \frac{3 \pm 5}{4}`, say: "Aplicamos la fórmula general, con 2a = 4 abajo." },
      { tex: String.raw`x_1 = \frac{8}{4} = 2 \qquad x_2 = \frac{-2}{4} = -\frac{1}{2}`, say: "Separamos las dos soluciones.", note: "En la gráfica, son los dos puntos donde la parábola corta al eje.", fig: { from: 0 } },
    ],
    answer: "x = 2 y x = −1/2",
    answerTex: String.raw`x_1 = 2 \qquad x_2 = -\frac{1}{2}`,
  },
  {
    title: "Producto igual a cero",
    level: "medio",
    lesson: 5,
    statement: String.raw`Resuelve: $$(x - 3) \cdot (2x + 5) = 0$$`,
    steps: [
      { say: "Usamos que ya está factorizada: un producto es cero si lo es algún factor." },
      { tex: String.raw`x - 3 = 0 \to x = 3`, say: "Igualamos a cero el primer factor." },
      { tex: String.raw`2x + 5 = 0 \to x = -\frac{5}{2}`, say: "Igualamos a cero el segundo factor." },
    ],
    answer: "x = 3 y x = −5/2",
    answerTex: String.raw`x_1 = 3 \qquad x_2 = -\frac{5}{2}`,
  },
  {
    title: "Ecuación bicuadrada",
    level: "medio",
    lesson: 7,
    statement: "Resuelve: $$x^4 - 13x^2 + 36 = 0$$",
    steps: [
      { tex: String.raw`t = x^2 \qquad t^2 - 13t + 36 = 0`, say: "Cambiamos x² por t, porque solo aparecen x a la cuarta y x al cuadrado." },
      { tex: String.raw`t = \frac{13 \pm 5}{2} \qquad t_1 = 9 \quad t_2 = 4`, say: "Resolvemos la ecuación de segundo grado en t." },
      { tex: String.raw`x^2 = 9 \to x = \pm 3 \qquad x^2 = 4 \to x = \pm 2`, say: "Deshacemos el cambio: cada t positiva da dos soluciones." },
    ],
    answer: "x = 3, −3, 2 y −2",
    answerTex: String.raw`x = \pm 3 \qquad x = \pm 2`,
  },
  {
    title: "Una inecuación",
    level: "reto",
    lesson: 8,
    statement: "Resuelve la inecuación y representa la solución: $$3x - 5 < x + 3$$",
    steps: [
      { tex: String.raw`3x - x < 3 + 5`, say: "Pasamos los términos de un lado a otro, como en una ecuación." },
      { tex: String.raw`2x < 8 \paso x < 4`, say: "Dividimos entre 2, que es positivo, así que el sentido de la desigualdad no cambia." },
      { tex: String.raw`(-\infty,\ 4)`, say: "Escribimos la solución: los números menores que 4, sin el 4, con punto hueco.", fig: { from: 0 } },
    ],
    answer: "x < 4",
    answerTex: String.raw`x < 4 \qquad (-\infty,\ 4)`,
  },
  {
    title: "Dos números consecutivos",
    level: "reto",
    lesson: 6,
    statement: <p>El producto de dos números enteros consecutivos es 156. ¿Cuáles son?</p>,
    steps: [
      { tex: String.raw`x\,(x + 1) = 156`, say: "Llamamos x al primero y x + 1 al siguiente, y planteamos el producto." },
      { tex: String.raw`x^2 + x - 156 = 0 \qquad \Delta = 1 + 624 = 625`, say: "Pasamos la ecuación a la forma general." },
      { tex: String.raw`x = \frac{-1 \pm 25}{2} \qquad x_1 = 12 \quad x_2 = -13`, say: "Aplicamos la fórmula: las dos soluciones valen, porque son enteros." },
    ],
    answer: "12 y 13, o bien −13 y −12",
  },
];

function Parabola({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={-2} x1={3} y0={-4} y1={6} label="Parábola y = 2x² − 3x − 2">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 2 * x * x - 3 * x - 2} from={-1.6} to={2.8} k={k} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={2} y={0} color={C.derivative} label="2" />
            <Dot a={a} x={-0.5} y={0} color={C.derivative} label="−1/2" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Inecuacion({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <NumberLine label="Solución x menor que 4" min={-2} max={8} tick={1} every={1} height={180} y={110} fmt={(v) => (v < 0 ? `−${-v}` : String(v))}>
      {(line) => (
        <>
          <line x1={line.x(4)} x2={line.x(4) - (line.x(4) - line.x(-2) + 14) * k} y1={line.y - 12} y2={line.y - 12} stroke={C.curve} strokeWidth={5} strokeLinecap="round" />
          <circle cx={line.x(4)} cy={line.y - 12} r={7} fill="#fffef7" stroke={C.curve} strokeWidth={2.4} />
        </>
      )}
    </NumberLine>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, Parabola, null, null, Inecuacion, null];

export default function EcuacionesEjercicios() {
  return (
    <ExerciseNotebook id="e4e-ecuaciones" title="Ecuaciones e inecuaciones" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as ECUACIONES4_EJERCICIOS };
