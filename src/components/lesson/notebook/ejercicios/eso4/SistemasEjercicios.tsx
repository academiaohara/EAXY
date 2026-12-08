"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { Curve, Dot, Ejes } from "../ejes";

/** 4.º ESO · 07 Sistemas de ecuaciones: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Sustitución",
    level: "basico",
    lesson: 3,
    statement: String.raw`Resuelve: $$\begin{cases} x + 3y = 11 \\ 2x - y = 1 \end{cases}$$`,
    steps: [
      { tex: String.raw`x = 11 - 3y`, say: "Despejamos la x de la primera, que no lleva coeficiente." },
      { tex: String.raw`2\,(11 - 3y) - y = 1 \quad 22 - 7y = 1 \quad y = 3`, say: "Sustituimos en la segunda y resolvemos." },
      { tex: String.raw`x = 11 - 9 = 2`, say: "Calculamos la x con la expresión despejada.", fig: { from: 0 } },
    ],
    answer: "x = 2, y = 3",
    answerTex: String.raw`x = 2,\ y = 3`,
  },
  {
    title: "Igualación",
    level: "basico",
    lesson: 4,
    statement: String.raw`Resuelve: $$\begin{cases} x = 2y + 1 \\ x = 7 - y \end{cases}$$`,
    steps: [
      { tex: String.raw`2y + 1 = 7 - y`, say: "Igualamos lo que vale la x en cada ecuación." },
      { tex: String.raw`3y = 6 \paso{Divido entre 3} y = 2`, say: "Despejamos y." },
      { tex: String.raw`x = 2 \cdot 2 + 1 = 5`, say: "Calculamos x.", fig: { from: 0 } },
    ],
    answer: "x = 5, y = 2",
    answerTex: String.raw`x = 5,\ y = 2`,
  },
  {
    title: "Reducción",
    level: "medio",
    lesson: 5,
    statement: String.raw`Resuelve: $$\begin{cases} 3x + 2y = 7 \\ 5x - 3y = 37 \end{cases}$$`,
    steps: [
      { tex: String.raw`9x + 6y = 21 \qquad 10x - 6y = 74`, say: "Multiplicamos la primera por 3 y la segunda por 2 para que las y queden opuestas." },
      { tex: String.raw`19x = 95 \paso{Divido entre 19} x = 5`, say: "Sumamos las dos ecuaciones." },
      { tex: String.raw`15 + 2y = 7 \paso{Resto 15 y divido entre 2} y = -4`, say: "Sustituimos en la primera.", fig: { from: 0 } },
    ],
    answer: "x = 5, y = −4",
    answerTex: String.raw`x = 5,\ y = -4`,
  },
  {
    title: "Sistema no lineal",
    level: "medio",
    lesson: 6,
    statement: String.raw`Resuelve: $$\begin{cases} x + y = 7 \\ x \cdot y = 12 \end{cases}$$`,
    steps: [
      { tex: String.raw`y = 7 - x`, say: "Despejamos y de la ecuación lineal." },
      { tex: String.raw`x\,(7 - x) = 12 \paso{Quito el paréntesis y lo paso todo a un miembro} x^2 - 7x + 12 = 0`, say: "Sustituimos: sale una ecuación de segundo grado." },
      { tex: String.raw`x = 3 \to y = 4 \qquad x = 4 \to y = 3`, say: "Calculamos las dos soluciones.", note: "Hay dos porque la recta corta dos veces a la curva.", fig: { from: 0 } },
    ],
    answer: "(3, 4) y (4, 3)",
    answerTex: String.raw`(3,\ 4) \qquad (4,\ 3)`,
  },
  {
    title: "Perímetro y diagonal",
    level: "reto",
    lesson: 7,
    statement: <p>Un rectángulo tiene 34 cm de perímetro y 13 cm de diagonal. ¿Cuánto miden sus lados?</p>,
    steps: [
      { tex: String.raw`x + y = 17 \qquad x^2 + y^2 = 169`, say: "Planteamos la mitad del perímetro y Pitágoras con la diagonal." },
      { tex: String.raw`x^2 + (17 - x)^2 = 169`, say: "Sustituimos y = 17 − x." },
      { tex: String.raw`2x^2 - 34x + 120 = 0 \paso x^2 - 17x + 60 = 0`, say: "Desarrollamos y simplificamos entre 2." },
      { tex: String.raw`x = \frac{17 \pm 7}{2} \qquad x = 12 \ \text{o}\ x = 5`, say: "Resolvemos: si un lado es 12, el otro es 5, y al revés.", fig: { from: 0 } },
    ],
    answer: "Los lados miden 12 cm y 5 cm",
  },
  {
    title: "Las edades",
    level: "reto",
    lesson: 7,
    statement: (
      <p>Hace 5 años la edad de un padre era cuatro veces la de su hijo, y dentro de 5 años será el doble. ¿Qué edad tiene cada uno?</p>
    ),
    steps: [
      { tex: String.raw`p - 5 = 4\,(h - 5)`, say: "Planteamos la condición de hace 5 años, cuando los dos tenían 5 menos." },
      { tex: String.raw`p + 5 = 2\,(h + 5)`, say: "Planteamos la de dentro de 5 años, cuando los dos tendrán 5 más." },
      { tex: String.raw`p = 4h - 15 \qquad 4h - 15 + 5 = 2h + 10 \paso{Las h a un lado y los números al otro: 2h = 20} h = 10`, say: "Despejamos p de la primera y sustituimos en la segunda." },
      { tex: String.raw`p = 40 - 15 = 25`, say: "Comprobamos: hace 5 años, 20 y 5; dentro de 5, 30 y 15." },
    ],
    answer: "El padre tiene 25 años y el hijo, 10",
  },
];

const rectas =
  (fs: ((x: number) => number)[], box: [number, number, number, number], cut: [number, number], sy = 1): ExerciseFigure =>
  function Fig({ beat }) {
    const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
    const [x0, x1, y0, y1] = box;
    const fmt = (v: number) => (v < 0 ? `−${-v}` : String(v));
    return (
      <Ejes x0={x0} x1={x1} y0={y0} y1={y1} sy={sy} step={sy > 1 ? 1 : 2} label="Rectas del sistema">
        {(a) => (
          <>
            {fs.map((f, i) => (
              <Curve key={i} a={a} f={f} from={x0} to={x1} k={k} color={[C.curve, C.tangent][i]} />
            ))}
            <Show at={3} beat={beat}>
              <Dot a={a} x={cut[0]} y={cut[1]} color={C.derivative} label={`(${fmt(cut[0])}, ${fmt(cut[1])})`} />
            </Show>
          </>
        )}
      </Ejes>
    );
  };

function NoLineal({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  return (
    <Ejes x0={0} x1={8} y0={0} y1={8} label="Recta x + y = 7 e hipérbola xy = 12">
      {(a) => (
        <>
          <Curve a={a} f={(x) => 7 - x} from={0} to={8} k={k} color={C.curve} />
          <Curve a={a} f={(x) => 12 / x} from={1.5} to={8} k={k} color={C.tangent} />
          <Show at={3} beat={beat}>
            <Dot a={a} x={3} y={4} color={C.derivative} label="(3, 4)" />
            <Dot a={a} x={4} y={3} color={C.derivative} label="(4, 3)" />
          </Show>
        </>
      )}
    </Ejes>
  );
}

function Rectangulo({ beat }: { beat: number }) {
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1400);
  const u = 22,
    x0 = 100,
    y0 = 40;
  return (
    <svg className="nb-graph" viewBox="0 0 480 220" role="img" aria-label="Rectángulo de 12 por 5 con diagonal 13">
      <rect x={x0} y={y0} width={12 * u} height={5 * u} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2} />
      <line x1={x0} y1={y0 + 5 * u} x2={x0 + 12 * u} y2={y0} stroke={C.derivative} strokeWidth={2.6} />
      <text x={x0 + 6 * u + 10} y={y0 + 2.5 * u - 8} fontSize={16} fill={C.derivative}>
        13
      </text>
      <text x={x0 + 6 * u} y={y0 + 5 * u + 22} textAnchor="middle" fontSize={16} fill={C.ink} opacity={k}>
        12
      </text>
      <text x={x0 - 10} y={y0 + 2.5 * u + 6} textAnchor="end" fontSize={16} fill={C.ink} opacity={k}>
        5
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  rectas([(x) => (11 - x) / 3, (x) => 2 * x - 1], [-1, 6, -1, 6], [2, 3]),
  rectas([(x) => (x - 1) / 2, (x) => 7 - x], [0, 8, -1, 6], [5, 2]),
  rectas([(x) => (7 - 3 * x) / 2, (x) => (5 * x - 37) / 3], [-1, 8, -8, 6], [5, -4], 1),
  NoLineal,
  Rectangulo,
  null,
];

export default function SistemasEjercicios() {
  return <ExerciseNotebook id="e4e-sistemas" title="Sistemas de ecuaciones" level="4.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as SISTEMAS4_EJERCICIOS };
