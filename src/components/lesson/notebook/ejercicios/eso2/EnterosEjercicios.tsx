"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Jump, Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 01 Divisibilidad y números enteros: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Árbol de factores",
    level: "basico",
    lesson: 3,
    statement: <p>Descompón 180 en factores primos.</p>,
    steps: [
      { tex: String.raw`180 = 18 \cdot 10`, say: "Partimos el número en dos factores que conocemos bien." },
      { tex: String.raw`18 = 2 \cdot 3 \cdot 3 \qquad 10 = 2 \cdot 5`, say: "Seguimos partiendo cada rama hasta que solo queden primos.", fig: { from: 0 } },
      { tex: String.raw`180 = 2^2 \cdot 3^2 \cdot 5`, say: "Juntamos las hojas del árbol y agrupamos en potencias." },
    ],
    answer: "180 = 2² · 3² · 5",
    answerTex: String.raw`180 = 2^2 \cdot 3^2 \cdot 5`,
  },
  {
    title: "Sumas y restas de enteros",
    level: "basico",
    lesson: 6,
    statement: "Calcula: $$(-7) + (+12) - (-3) - 5$$",
    steps: [
      { tex: String.raw`-7 + 12 + 3 - 5`, say: "Quitamos los paréntesis: restar un negativo es sumar." },
      { tex: String.raw`12 + 3 = 15 \qquad -7 - 5 = -12`, say: "Juntamos por un lado lo que sumamos y por otro lo que restamos." },
      { tex: String.raw`15 - 12 = 3`, say: "Restamos: gana el positivo por 3.", fig: { from: 0 } },
    ],
    answer: "El resultado es 3",
  },
  {
    title: "La regla de los signos",
    level: "medio",
    lesson: 7,
    statement: String.raw`Calcula: $$(-3) \cdot (+4) : (-6)$$`,
    steps: [
      { tex: String.raw`(-3) \cdot (+4) = -12`, say: "Multiplicamos: menos por más, menos." },
      { tex: String.raw`(-12) : (-6) = +2`, say: "Dividimos, de izquierda a derecha: menos entre menos, más.", fig: { from: 0 } },
    ],
    answer: "El resultado es +2",
  },
  {
    title: "Potencias de base negativa",
    level: "medio",
    lesson: 8,
    statement: String.raw`Calcula: $$(-2)^3 \cdot (-2)^2$$`,
    steps: [
      { tex: String.raw`(-2)^3 \cdot (-2)^2 = (-2)^{3+2} = (-2)^5`, say: "Sumamos los exponentes, porque la base es la misma." },
      { tex: String.raw`(-2)^5 = -32`, say: "Calculamos la potencia: con exponente impar, el signo menos se queda." },
      { tex: String.raw`(-8) \cdot (+4) = -32`, say: "Lo comprobamos haciendo cada potencia por separado." },
    ],
    answer: "(−2)³ · (−2)² = −32",
    answerTex: String.raw`(-2)^3 \cdot (-2)^2 = -32`,
  },
  {
    title: "Embaldosar el suelo",
    level: "reto",
    lesson: 5,
    statement: (
      <p>
        Un suelo rectangular mide 360 cm por 240 cm. Queremos cubrirlo con baldosas cuadradas, todas iguales, lo más grandes
        posible y sin cortar ninguna. ¿Cuánto mide el lado de cada baldosa? ¿Cuántas hacen falta?
      </p>
    ),
    datos: true,
    steps: [
      { say: "Buscamos el m.c.d.: el lado tiene que caber justo en 360 y en 240, y ser el mayor." },
      { tex: String.raw`360 = 2^3 \cdot 3^2 \cdot 5 \qquad 240 = 2^4 \cdot 3 \cdot 5`, say: "Descomponemos los dos números." },
      { tex: String.raw`\text{m.c.d.}(360,\,240) = 2^3 \cdot 3 \cdot 5 = 120`, say: "Tomamos los primos comunes con el menor exponente." },
      {
        tex: String.raw`360 : 120 = 3 \qquad 240 : 120 = 2 \qquad 3 \cdot 2 = 6`,
        say: "Contamos las baldosas: 3 a lo largo y 2 a lo ancho.",
        fig: { from: 0 },
      },
    ],
    answer: "Baldosas de 120 cm de lado; hacen falta 6",
  },
  {
    title: "Raíz cuadrada exacta",
    level: "reto",
    lesson: 9,
    statement: <p>Calcula las raíces cuadradas de 144. ¿Tiene raíz cuadrada −16?</p>,
    steps: [
      { tex: String.raw`144 = 2^4 \cdot 3^2`, say: "Descomponemos: todos los exponentes son pares." },
      { tex: String.raw`\sqrt{144} = 2^2 \cdot 3 = 12`, say: "Dividimos cada exponente entre 2.", fig: { from: 0 } },
      { tex: String.raw`12^2 = 144 \qquad (-12)^2 = 144`, say: "Añadimos la raíz negativa, porque −12 al cuadrado también da 144." },
      { tex: String.raw`(+4)^2 = 16 \qquad (-4)^2 = 16`, say: "Comprobamos que −16 no tiene raíz: ningún entero al cuadrado da negativo." },
    ],
    answer: "Las raíces de 144 son 12 y −12; −16 no tiene raíz cuadrada",
  },
];

/** Árbol de factores de 180. */
function Arbol({ beat }: { beat: number }) {
  const node = (x: number, y: number, label: string, prime = false) => (
    <g>
      {prime && <circle cx={x} cy={y - 8} r={18} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1.6} />}
      <text x={x} y={y} textAnchor="middle" fontSize={22} fill={prime ? C.tangent : C.ink}>
        {label}
      </text>
    </g>
  );
  const edge = (x1: number, y1: number, x2: number, y2: number) => (
    <line x1={x1} y1={y1 + 8} x2={x2} y2={y2 - 28} stroke={C.muted} strokeWidth={1.6} />
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de factores de 180">
      {node(240, 40, "180")}
      <Show at={1} beat={beat}>
        {edge(240, 40, 150, 110)}
        {edge(240, 40, 330, 110)}
        {node(150, 110, "18")}
        {node(330, 110, "10")}
      </Show>
      <Show at={2} beat={beat}>
        {edge(150, 110, 100, 180)}
        {edge(150, 110, 200, 180)}
        {node(100, 180, "2", true)}
        {node(200, 180, "9")}
        {edge(200, 180, 165, 250)}
        {edge(200, 180, 235, 250)}
        {node(165, 250, "3", true)}
        {node(235, 250, "3", true)}
        {edge(330, 110, 300, 180)}
        {edge(330, 110, 380, 180)}
        {node(300, 180, "2", true)}
        {node(380, 180, "5", true)}
      </Show>
    </svg>
  );
}

/** Los saltos en la recta: −7, +12, +3, −5. */
function Saltos({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 3 ? 4 : 0, beat, 2400));
  const path: [number, number][] = [
    [0, -7],
    [-7, 5],
    [5, 8],
    [8, 3],
  ];
  const labels = ["−7", "+12", "+3", "−5"];
  return (
    <NumberLine label="Saltos en la recta de los enteros" min={-10} max={10} tick={1} every={5} height={220} y={130}>
      {(line) => (
        <>
          <Mark line={line} at={0} />
          {path.slice(0, n).map(([a, b], i) => (
            <Jump key={i} line={line} from={a} to={b} label={labels[i]} color={b > a ? C.tangent : C.derivative} below={i % 2 === 1} />
          ))}
          {n >= 4 && <Mark line={line} at={3} label="3" color={C.curve} above={false} />}
        </>
      )}
    </NumberLine>
  );
}

/** Tabla de la regla de los signos. */
function Signos({ beat }: { beat: number }) {
  const cells: [string, string, string, number][] = [
    ["+", "+", "+", 0],
    ["+", "−", "−", 0],
    ["−", "+", "−", 1],
    ["−", "−", "+", 2],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Regla de los signos">
      {cells.map(([a, b, r, at], i) => (
        <g key={i} opacity={beat >= at + 1 || at === 0 ? 1 : 0.35}>
          <text x={140} y={60 + i * 56} textAnchor="middle" fontSize={30} fill={C.ink}>
            {a}
          </text>
          <text x={200} y={60 + i * 56} textAnchor="middle" fontSize={24} fill={C.muted}>
            ·
          </text>
          <text x={260} y={60 + i * 56} textAnchor="middle" fontSize={30} fill={C.ink}>
            {b}
          </text>
          <text x={320} y={60 + i * 56} textAnchor="middle" fontSize={24} fill={C.muted}>
            =
          </text>
          <text x={380} y={60 + i * 56} textAnchor="middle" fontSize={30} fill={r === "+" ? C.tangent : C.derivative}>
            {r}
          </text>
          {at > 0 && beat >= at && <rect x={110} y={28 + i * 56} width={300} height={44} rx={10} fill="none" stroke={C.point} strokeWidth={2} />}
        </g>
      ))}
    </svg>
  );
}

/** Suelo de 360 × 240 que se llena de baldosas de 120. */
function Suelo({ beat }: { beat: number }) {
  const tiles = Math.round(useTween(beat >= 4 ? 6 : 0, beat, 1800));
  const s = 0.9;
  const x0 = 78,
    y0 = 40;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Suelo de 360 por 240 centímetros">
      {Array.from({ length: tiles }, (_, k) => (
        <rect
          key={k}
          x={x0 + (k % 3) * 120 * s}
          y={y0 + Math.floor(k / 3) * 120 * s}
          width={120 * s}
          height={120 * s}
          fill={`${C.secant}33`}
          stroke={C.secant}
          strokeWidth={2}
        />
      ))}
      <rect x={x0} y={y0} width={360 * s} height={240 * s} fill="none" stroke={C.ink} strokeWidth={2.4} />
      <text x={x0 + 180 * s} y={y0 - 12} textAnchor="middle" fontSize={17} fill={C.ink}>
        360 cm
      </text>
      <text x={x0 - 12} y={y0 + 120 * s} textAnchor="end" fontSize={17} fill={C.ink}>
        240 cm
      </text>
      <Show at={4} beat={beat}>
        <text x={x0 + 60 * s} y={y0 + 60 * s + 6} textAnchor="middle" fontSize={16} fill={C.secant}>
          120
        </text>
      </Show>
    </svg>
  );
}

/** Cuadrado de 12 × 12 casillas: 144. */
function Cuadrado({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const u = 18,
    x0 = 132,
    y0 = 30;
  const rows = Math.round(k * 12);
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Cuadrado de 12 por 12">
      {Array.from({ length: rows * 12 }, (_, i) => (
        <rect key={i} x={x0 + (i % 12) * u} y={y0 + Math.floor(i / 12) * u} width={u} height={u} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={0.6} />
      ))}
      <rect x={x0} y={y0} width={12 * u} height={12 * u} fill="none" stroke={C.curve} strokeWidth={2} />
      <Show at={2} beat={beat}>
        <text x={x0 + 6 * u} y={y0 + 12 * u + 24} textAnchor="middle" fontSize={18} fill={C.curve}>
          12
        </text>
        <text x={x0 + 12 * u + 12} y={y0 + 6 * u + 6} fontSize={18} fill={C.curve}>
          12
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Arbol, Saltos, Signos, null, Suelo, Cuadrado];

export default function EnterosEjercicios() {
  return (
    <ExerciseNotebook
      id="e2e-enteros"
      title="Divisibilidad y números enteros"
      level="2.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as ENTEROS2_EJERCICIOS };
