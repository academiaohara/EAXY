"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Arrow3, Dot3, Ejes3D, Poly, Seg } from "../espacio";

/** 2.º Bachillerato · 05 Rectas y planos en el espacio: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Ecuaciones de una recta",
    level: "basico",
    statement: "Escribe las ecuaciones paramétricas y continua de la recta que pasa por $A(1, 0, 2)$ con vector director $(2, -1, 3)$.",
    steps: [
      { tex: String.raw`x = 1 + 2t \qquad y = -t \qquad z = 2 + 3t`, say: "Escribimos las paramétricas: el punto más t veces el vector, coordenada a coordenada.", fig: { from: 0 } },
      { tex: String.raw`\frac{x - 1}{2} = \frac{y}{-1} = \frac{z - 2}{3}`, say: "Despejamos t en las tres e igualamos para la continua." },
    ],
    answer: "(x − 1)/2 = y/(−1) = (z − 2)/3",
    answerTex: String.raw`\frac{x - 1}{2} = \frac{y}{-1} = \frac{z - 2}{3}`,
  },
  {
    title: "Plano por tres puntos",
    level: "basico",
    lesson: 5,
    statement: "Halla el plano que pasa por $A(1, 0, 0)$, $B(0, 2, 0)$ y $C(0, 0, 3)$.",
    steps: [
      { tex: String.raw`\overrightarrow{AB} = (-1,\ 2,\ 0) \qquad \overrightarrow{AC} = (-1,\ 0,\ 3)`, say: "Calculamos dos vectores dentro del plano." },
      { tex: String.raw`\vec n = \overrightarrow{AB} \times \overrightarrow{AC} = (6,\ 3,\ 2)`, say: "Hacemos su producto vectorial, perpendicular al plano: el vector normal." },
      { tex: String.raw`6x + 3y + 2z = 6`, say: "Ajustamos el término independiente con A: 6 · 1 = 6.", fig: { from: 0 } },
    ],
    answer: "6x + 3y + 2z = 6",
    answerTex: String.raw`6x + 3y + 2z - 6 = 0`,
  },
  {
    title: "Plano con un vector normal",
    level: "basico",
    lesson: 4,
    statement: String.raw`Halla el plano que pasa por $P(1,\ -2,\ 3)$ y es perpendicular al vector $\vec n = (2,\ 1,\ -1)$.`,
    steps: [
      { tex: String.raw`2x + y - z + D = 0`, say: "Las coordenadas del vector normal son los coeficientes de x, y, z." },
      { tex: String.raw`2 - 2 - 3 + D = 0 \;\Rightarrow\; D = 3`, say: "Obligamos a que pase por P." },
      { tex: String.raw`\pi: \ 2x + y - z + 3 = 0`, say: "Escribimos el plano." },
    ],
    answer: "2x + y − z + 3 = 0",
    answerTex: String.raw`2x + y - z + 3 = 0`,
  },
  {
    title: "Posición de dos planos",
    level: "medio",
    lesson: 6,
    statement: String.raw`Estudia la posición de estos planos: $$\pi_1: x + y - z = 1 \qquad \pi_2: 2x + 2y - 2z = 5$$`,
    steps: [
      { tex: String.raw`\frac{1}{2} = \frac{1}{2} = \frac{-1}{-2}`, say: "Comparamos los coeficientes de x, y, z: son proporcionales, normales paralelos." },
      { tex: String.raw`\frac{1}{5} \neq \frac{1}{2}`, say: "Comparamos los términos independientes: no siguen la proporción, así que son paralelos y distintos." },
    ],
    answer: "Son planos paralelos",
  },
  {
    title: "Recta que corta a un plano",
    level: "medio",
    lesson: 8,
    statement: String.raw`Halla el punto donde la recta corta al plano: $$r: (x, y, z) = (1, 0, 0) + t\,(1, 1, 1) \qquad \pi: x + y + z = 6$$`,
    steps: [
      { tex: String.raw`(1 + t) + t + t = 6`, say: "Sustituimos el punto genérico de la recta en el plano." },
      { tex: String.raw`1 + 3t = 6 \paso{Resto 1 y divido entre 3} t = \frac{5}{3}`, say: "Despejamos el parámetro." },
      { tex: String.raw`\left(\frac{8}{3},\ \frac{5}{3},\ \frac{5}{3}\right)`, say: "Volvemos a la recta con ese valor de t." },
    ],
    answer: "El punto (8/3, 5/3, 5/3)",
    answerTex: String.raw`\left(\tfrac{8}{3},\ \tfrac{5}{3},\ \tfrac{5}{3}\right)`,
  },
  {
    title: "Donde la recta atraviesa el plano",
    level: "medio",
    lesson: 8,
    statement: String.raw`Halla el punto donde la recta $(x,\ y,\ z) = (1,\ 0,\ 2) + t\,(1,\ 1,\ -1)$ corta al plano $x + 2y + z = 9$.`,
    steps: [
      { tex: String.raw`(1 + t) + 2t + (2 - t) = 9`, say: "Sustituimos las paramétricas de la recta en el plano." },
      { tex: String.raw`3 + 2t = 9 \;\Rightarrow\; t = 3`, say: "Despejamos el parámetro." },
      { tex: String.raw`(4,\ 3,\ -1)`, say: "Lo llevamos a la recta." },
    ],
    answer: "(4, 3, −1)",
    answerTex: String.raw`(4,\ 3,\ -1)`,
  },
  {
    title: "Dos rectas que se cruzan",
    level: "reto",
    lesson: 9,
    statement: String.raw`Estudia la posición de estas rectas: $$r: (x, y, z) = (0, 0, 0) + t\,(1, 0, 0)$$ $$s: (x, y, z) = (0, 1, 1) + \lambda\,(0, 1, 0)$$`,
    steps: [
      { say: "Comparamos los vectores (1, 0, 0) y (0, 1, 0): no son proporcionales, así que no son paralelas." },
      { tex: String.raw`(t,\ 0,\ 0) = (0,\ 1 + \lambda,\ 1)`, say: "Igualamos los puntos genéricos para ver si se cortan." },
      { tex: String.raw`0 = 1`, say: "Llegamos a 0 = 1: no se cortan, así que se cruzan.", fig: { from: 0 } },
    ],
    answer: "Se cruzan: ni paralelas ni secantes",
  },
  {
    title: "Plano que contiene una recta y un punto",
    level: "reto",
    lesson: 11,
    statement: String.raw`Halla el plano que contiene a la recta $$r: (x, y, z) = (1, 0, 0) + t\,(0, 1, 1)$$ y al punto $P(2, 1, 0)$.`,
    steps: [
      { tex: String.raw`\overrightarrow{AP} = (1,\ 1,\ 0)`, say: "Calculamos un segundo vector del plano: del punto de la recta a P." },
      { tex: String.raw`\vec n = (0,\ 1,\ 1) \times (1,\ 1,\ 0) = (-1,\ 1,\ -1)`, say: "Hacemos el producto vectorial de los dos para el normal." },
      { tex: String.raw`-x + y - z + 1 = 0 \to x - y + z - 1 = 0`, say: "Ajustamos con A(1, 0, 0) y comprobamos con P: 2 − 1 + 0 − 1 = 0." },
    ],
    answer: "x − y + z − 1 = 0",
    answerTex: String.raw`x - y + z - 1 = 0`,
  },
  {
    title: "Tres planos con una recta común",
    level: "reto",
    lesson: 7,
    statement: String.raw`Estudia la posición de los planos $x + y + z = 3$, $x - y + z = 1$ y $2x + 2z = 4$.`,
    steps: [
      { tex: String.raw`(x + y + z) + (x - y + z) = 2x + 2z = 4`, say: "Al sumar las dos primeras ecuaciones sale la tercera." },
      { tex: String.raw`\operatorname{rg} A = \operatorname{rg} A^* = 2`, say: "Solo hay dos ecuaciones independientes y son compatibles." },
      { tex: String.raw`y = 1,\ x + z = 2 \;\Rightarrow\; (t,\ 1,\ 2 - t)`, say: "Resolvemos: restando las dos primeras, 2y = 2." },
    ],
    answer: "Se cortan en una recta: (t, 1, 2 − t)",
    answerTex: String.raw`(x,\ y,\ z) = (t,\ 1,\ 2 - t)`,
  },
];

function Recta({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Recta por A con vector director">
      <Ejes3D />
      <Seg a={[1 - 2 * 0.6, 0.6, 2 - 3 * 0.6]} b={[1 + 2 * 0.6, -0.6, 2 + 3 * 0.6]} color={C.curve} k={k} />
      <Arrow3 v={[2 * 0.5, -0.5, 3 * 0.5]} from={[1, 0, 2]} color={C.secant} label="v" />
      <Dot3 p={[1, 0, 2]} label="A" />
    </svg>
  );
}

function Plano({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1400);
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Plano por tres puntos de los ejes">
      <Ejes3D />
      <Poly pts={[[1, 0, 0], [0, 2, 0], [0, 0, 3]]} color={C.tangent} opacity={k} />
      <Dot3 p={[1, 0, 0]} label="A" />
      <Dot3 p={[0, 2, 0]} label="B" />
      <Dot3 p={[0, 0, 3]} label="C" />
      <Show at={3} beat={beat}>
        <text x={400} y={70} textAnchor="end" fontSize={16} fill={C.derivative}>
          6x + 3y + 2z = 6
        </text>
      </Show>
    </svg>
  );
}

function Cruzan({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Dos rectas que se cruzan">
      <Ejes3D />
      <Seg a={[-0.5, 0, 0]} b={[3, 0, 0]} color={C.curve} width={3} />
      <Seg a={[0, -0.5, 1]} b={[0, 3.8, 1]} color={C.secant} width={3} />
      <g opacity={k}>
        <Seg a={[0, 0, 0]} b={[0, 0, 1]} color={C.derivative} dashed />
      </g>
      <text x={400} y={60} textAnchor="end" fontSize={15} fill={C.derivative} opacity={k}>
        a distinta altura
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Recta,
  Plano,
  null,
  null,
  null,
  null,
  Cruzan,
  null,
  null,
];

export default function RectasPlanosEjercicios() {
  return (
    <ExerciseNotebook id="e2b-rectasplanos" title="Rectas y planos en el espacio" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as RECTASPLANOS2B_EJERCICIOS };
