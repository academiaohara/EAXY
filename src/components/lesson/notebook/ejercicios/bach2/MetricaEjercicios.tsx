"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Dot3, Ejes3D, Poly, Seg, type V3 } from "../espacio";

/** 2.º Bachillerato · 06 Geometría métrica en el espacio: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Distancia de un punto a un plano",
    level: "basico",
    lesson: 7,
    statement: "Calcula la distancia de $P(1, 2, 3)$ al plano $2x - y + 2z - 3 = 0$.",
    steps: [
      { tex: String.raw`d = \frac{|A x_0 + B y_0 + C z_0 + D|}{\sqrt{A^2 + B^2 + C^2}}`, say: "Escribimos la fórmula de la distancia punto-plano." },
      { tex: String.raw`d = \frac{|2 - 2 + 6 - 3|}{\sqrt{4 + 1 + 4}} = \frac{3}{3} = 1`, say: "Sustituimos el punto en la ecuación del plano." },
    ],
    answer: "La distancia es 1",
  },
  {
    title: "Ángulo entre dos planos",
    level: "basico",
    lesson: 2,
    statement: "Calcula el ángulo entre los planos $x + y = 0$ e $y + z = 0$.",
    steps: [
      { tex: String.raw`\vec n_1 = (1,\ 1,\ 0) \qquad \vec n_2 = (0,\ 1,\ 1)`, say: "Tomamos los vectores normales: el ángulo entre planos es el de sus normales." },
      { tex: String.raw`\cos\alpha = \frac{|\vec n_1 \cdot \vec n_2|}{|\vec n_1||\vec n_2|} = \frac{1}{\sqrt{2}\sqrt{2}} = \frac{1}{2}`, say: "Calculamos el coseno con valor absoluto, para quedarnos con el ángulo agudo." },
      { tex: String.raw`\alpha = 60^{\circ}`, say: "Buscamos el ángulo cuyo coseno es 1/2." },
    ],
    answer: "Forman 60°",
    answerTex: String.raw`\alpha = 60^{\circ}`,
  },
  {
    title: "Ángulo entre recta y plano",
    level: "medio",
    lesson: 1,
    statement: "Calcula el ángulo entre la recta de vector $(1, 0, 1)$ y el plano $z = 0$.",
    steps: [
      { tex: String.raw`\vec v = (1,\ 0,\ 1) \qquad \vec n = (0,\ 0,\ 1)`, say: "Tomamos el vector de la recta y el normal del plano." },
      { tex: String.raw`\operatorname{sen}\alpha = \frac{|\vec v \cdot \vec n|}{|\vec v||\vec n|} = \frac{1}{\sqrt{2}}`, say: "Calculamos el seno, no el coseno.", note: "El ángulo con el plano es el complementario del ángulo con la normal." },
      { tex: String.raw`\alpha = 45^{\circ}`, say: "Leemos el ángulo.", note: "La recta sube 1 por cada 1 que avanza." },
    ],
    answer: "Forman 45°",
    answerTex: String.raw`\alpha = 45^{\circ}`,
  },
  {
    title: "Proyección de un punto sobre un plano",
    level: "medio",
    lesson: 3,
    statement: "Halla la proyección ortogonal de $P(2, 2, 2)$ sobre el plano $x + y + z = 3$.",
    steps: [
      { tex: String.raw`(2 + t,\ 2 + t,\ 2 + t)`, say: "Trazamos la recta por P perpendicular al plano: su vector es el normal (1, 1, 1)." },
      { tex: String.raw`6 + 3t = 3 \paso{Resto 6 y divido entre 3} t = -1`, say: "Buscamos dónde corta al plano." },
      { tex: String.raw`Q = (1,\ 1,\ 1)`, say: "Calculamos ese punto, que es la proyección.", fig: { from: 0 } },
    ],
    answer: "La proyección es Q(1, 1, 1)",
    answerTex: String.raw`Q = (1,\ 1,\ 1)`,
  },
  {
    title: "Simétrico respecto de un plano",
    level: "reto",
    lesson: 5,
    statement: "Con los datos anteriores, halla el simétrico de $P(2, 2, 2)$ respecto del plano $x + y + z = 3$.",
    steps: [
      { say: "Usamos que la proyección Q es el punto medio entre P y su simétrico P prima." },
      { tex: String.raw`P' = 2Q - P = (2 - 2,\ 2 - 2,\ 2 - 2)`, say: "Despejamos P prima de la fórmula del punto medio." },
      { tex: String.raw`P' = (0,\ 0,\ 0)`, say: "Leemos el resultado: es el origen.", fig: { from: 0 } },
    ],
    answer: "El simétrico es el origen (0, 0, 0)",
    answerTex: String.raw`P' = (0,\ 0,\ 0)`,
  },
  {
    title: "Distancia de un punto a una recta",
    level: "reto",
    lesson: 8,
    statement: "Calcula la distancia de $P(1, 1, 0)$ al eje $Z$.",
    steps: [
      { tex: String.raw`A = (0,\ 0,\ 0) \qquad \vec v = (0,\ 0,\ 1) \qquad \overrightarrow{AP} = (1,\ 1,\ 0)`, say: "Tomamos un punto y el vector de la recta." },
      { tex: String.raw`d = \frac{|\overrightarrow{AP} \times \vec v|}{|\vec v|} = \frac{|(1,\ -1,\ 0)|}{1} = \sqrt{2}`, say: "Dividimos el área del paralelogramo entre la base." },
    ],
    answer: "La distancia es √2",
    answerTex: String.raw`d = \sqrt{2}`,
  },
];

/** Plano x + y + z = 3, el punto P y su proyección o su simétrico. */
function Proyeccion({ beat, sim }: { beat: number; sim: boolean }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const Pp: V3 = [2, 2, 2],
    Q: V3 = [1, 1, 1],
    S: V3 = [0, 0, 0];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Proyección de un punto sobre un plano">
      <Ejes3D />
      <Poly pts={[[3, 0, 0], [0, 3, 0], [0, 0, 3]]} color={C.tangent} />
      <Dot3 p={Pp} label="P" />
      <Seg a={Pp} b={sim ? S : Q} color={C.derivative} dashed k={k} />
      {k > 0.95 && <Dot3 p={Q} color={C.derivative} label="Q" />}
      {sim && k > 0.95 && <Dot3 p={S} color={C.secant} label="P'" />}
    </svg>
  );
}

function Proy({ beat }: { beat: number }) {
  return <Proyeccion beat={beat} sim={false} />;
}

function Sim({ beat }: { beat: number }) {
  return <Proyeccion beat={beat} sim />;
}

const FIGURES: (ExerciseFigure | null)[] = [null, null, null, Proy, Sim, null];

export default function MetricaEjercicios() {
  return (
    <ExerciseNotebook id="e2b-metrica" title="Geometría métrica en el espacio" level="2.º de Bachillerato" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as METRICA2B_EJERCICIOS };
