"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 10 Álgebra: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Lenguaje algebraico",
    level: "basico",
    lesson: 1,
    statement: <p>Escribe en lenguaje algebraico: «el doble de un número, más 5».</p>,
    steps: [
      { tex: String.raw`x`, say: "Llamamos x al número que no conocemos." },
      { tex: String.raw`2x`, say: "Escribimos el doble: dos veces x." },
      { tex: String.raw`2x + 5`, say: "Le sumamos 5." },
    ],
    answer: "2x + 5",
    answerTex: String.raw`2x + 5`,
  },
  {
    title: "Valor numérico",
    level: "basico",
    lesson: 2,
    statement: "Calcula el valor de la expresión $3x - 2$ cuando $x = 4$.",
    steps: [
      { tex: String.raw`3 \cdot 4 - 2`, say: "Cambiamos la x por 4.", fig: { from: 0 } },
      { tex: String.raw`= 12 - 2 = 10`, say: "Hacemos primero la multiplicación y después la resta." },
    ],
    answer: "Para x = 4, vale 10",
  },
  {
    title: "Ecuación con una suma",
    level: "medio",
    lesson: 4,
    statement: "Resuelve: $$x + 7 = 15$$",
    datos: true,
    steps: [
      { tex: String.raw`x + 7 - 7 = 15 - 7`, say: "Quitamos 7 bolitas de cada plato.", note: "Si quitamos lo mismo de los dos platos, la balanza sigue equilibrada.", fig: { from: 0 } },
      { tex: String.raw`x = 8`, say: "Leemos lo que pesa la caja sola: 8." },
      { tex: String.raw`8 + 7 = 15`, say: "Comprobamos el resultado en la ecuación." },
    ],
    answer: "x = 8",
    answerTex: String.raw`x = 8`,
  },
  {
    title: "Ecuación con un producto",
    level: "medio",
    lesson: 4,
    statement: "Resuelve: $$3x = 21$$",
    datos: true,
    steps: [
      { tex: String.raw`\frac{3x}{3} = \frac{21}{3}`, say: "Repartimos los dos platos en 3 partes iguales, una por caja.", fig: { from: 0 } },
      { tex: String.raw`x = 7`, say: "Vemos que a cada caja le tocan 7." },
      { tex: String.raw`3 \cdot 7 = 21`, say: "Comprobamos el resultado." },
    ],
    answer: "x = 7",
    answerTex: String.raw`x = 7`,
  },
  {
    title: "Dos pasos",
    level: "reto",
    lesson: 5,
    statement: "Resuelve: $$2x + 5 = 17$$",
    datos: true,
    steps: [
      { tex: String.raw`2x + 5 - 5 = 17 - 5 \;\Rightarrow\; 2x = 12`, say: "Quitamos las 5 bolitas sueltas de cada lado.", fig: { from: 0 } },
      { tex: String.raw`x = 12 : 2 = 6`, say: "Repartimos entre las 2 cajas.", fig: { from: 1 } },
      { tex: String.raw`2 \cdot 6 + 5 = 17`, say: "Comprobamos en la ecuación del principio." },
    ],
    answer: "x = 6",
    answerTex: String.raw`x = 6`,
  },
  {
    title: "Un número y su triple",
    level: "reto",
    lesson: 6,
    statement: <p>La suma de un número y su triple es 48. ¿Qué número es?</p>,
    steps: [
      { tex: String.raw`x + 3x = 48`, say: "Escribimos el número, x, y su triple, 3x." },
      { tex: String.raw`4x = 48`, say: "Juntamos las x: una más tres, cuatro.", fig: { from: 0 } },
      { tex: String.raw`x = 48 : 4 = 12`, say: "Repartimos entre 4." },
      { tex: String.raw`12 + 36 = 48`, say: "Comprobamos: el número más su triple da 48." },
    ],
    answer: "El número es 12",
  },
];

/** Máquina: entra 4, sale 3 · 4 − 2. */
function Maquina({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1500);
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Máquina que calcula 3x menos 2">
      <rect x={160} y={70} width={160} height={90} rx={12} fill={`${C.point}22`} stroke={C.point} strokeWidth={2} />
      <text x={240} y={124} textAnchor="middle" fontSize={26} fill={C.point}>
        3x − 2
      </text>
      <circle cx={40 + 100 * Math.min(1, t * 2)} cy={115} r={22} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={2} opacity={t < 0.5 ? 1 : 0} />
      <text x={40 + 100 * Math.min(1, t * 2)} y={123} textAnchor="middle" fontSize={22} fill={C.curve} opacity={t < 0.5 ? 1 : 0}>
        4
      </text>
      <circle cx={340 + 100 * Math.max(0, t * 2 - 1)} cy={115} r={24} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={2} opacity={t > 0.5 ? 1 : 0} />
      <text x={340 + 100 * Math.max(0, t * 2 - 1)} y={123} textAnchor="middle" fontSize={22} fill={C.tangent} opacity={t > 0.5 ? 1 : 0}>
        10
      </text>
      <text x={60} y={190} fontSize={16} fill={C.curve}>
        entra x = 4
      </text>
      <Show at={1} beat={beat}>
        <text x={350} y={190} fontSize={16} fill={C.tangent}>
          sale 10
        </text>
      </Show>
    </svg>
  );
}

type Plate = { boxes: number; balls: number };

/**
 * Balanza en equilibrio. `gone` es la parte (0 a 1) de las bolitas `remove`
 * que se van de cada plato; `groups` reparte cada plato en grupos iguales.
 */
function Balanza({
  left,
  right,
  remove = 0,
  gone = 0,
  groups = 1,
  show = 0,
}: {
  left: Plate;
  right: Plate;
  remove?: number;
  gone?: number;
  groups?: number;
  show?: number;
}) {
  const plate = (cx: number, p: Plate) => {
    const items: { kind: "box" | "ball"; i: number }[] = [
      ...Array.from({ length: p.boxes }, (_, i) => ({ kind: "box" as const, i })),
      ...Array.from({ length: p.balls }, (_, i) => ({ kind: "ball" as const, i })),
    ];
    const perRow = 7;
    return (
      <g>
        <line x1={cx} x2={cx} y1={92} y2={136} stroke={C.ink} strokeWidth={1.4} />
        <path d={`M${cx - 92},236 q92,22 184,0`} fill="none" stroke={C.ink} strokeWidth={2.2} />
        <line x1={cx - 88} x2={cx} y1={236} y2={136} stroke={C.muted} strokeWidth={1} />
        <line x1={cx + 88} x2={cx} y1={236} y2={136} stroke={C.muted} strokeWidth={1} />
        {items.map((it, k) => {
          const col = k % perRow,
            row = Math.floor(k / perRow);
          const x = cx - 80 + col * 23,
            y = 214 - row * 24;
          const leaving = it.kind === "ball" && it.i >= p.balls - remove;
          const opacity = leaving ? 1 - gone : 1;
          const group = groups > 1 ? Math.floor((it.kind === "ball" ? it.i : it.i) / Math.ceil((it.kind === "ball" ? p.balls : p.boxes) / groups)) : 0;
          const tint = groups > 1 && show > 0.5 ? [C.curve, C.secant, C.tangent][group % 3]! : null;
          return it.kind === "box" ? (
            <g key={k}>
              <rect x={x - 10} y={y - 10} width={20} height={20} rx={3} fill={tint ? `${tint}66` : `${C.point}55`} stroke={C.point} strokeWidth={1.4} />
              <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
                x
              </text>
            </g>
          ) : (
            <circle key={k} cx={x} cy={y} r={9} fill={tint ? `${tint}aa` : `${C.secant}99`} stroke={C.secant} strokeWidth={1.2} opacity={opacity} />
          );
        })}
      </g>
    );
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Balanza en equilibrio">
      <path d="M240,92 L225,262 h30 z" fill={`${C.ink}22`} stroke={C.ink} strokeWidth={1.4} />
      <line x1={120} x2={360} y1={92} y2={92} stroke={C.ink} strokeWidth={3} />
      <circle cx={240} cy={92} r={5} fill={C.ink} />
      {plate(120, left)}
      {plate(360, right)}
    </svg>
  );
}

/** x + 7 = 15: se van 7 bolitas de cada plato. */
function Suma7({ beat }: { beat: number }) {
  const gone = useTween(beat >= 1 ? 1 : 0, beat, 1500);
  return <Balanza left={{ boxes: 1, balls: 7 }} right={{ boxes: 0, balls: 15 }} remove={7} gone={gone} />;
}

/** 3x = 21: cada plato en 3 grupos. */
function Tres({ beat }: { beat: number }) {
  const show = useTween(beat >= 1 ? 1 : 0, beat, 1000);
  return <Balanza left={{ boxes: 3, balls: 0 }} right={{ boxes: 0, balls: 21 }} groups={3} show={show} />;
}

/** 2x + 5 = 17: primero se quitan 5 y después se reparte en 2. */
function DosPasos({ beat }: { beat: number }) {
  const gone = useTween(beat >= 1 ? 1 : 0, beat, 1500);
  const show = useTween(beat >= 2 ? 1 : 0, beat, 1000);
  if (beat >= 2)
    return <Balanza left={{ boxes: 2, balls: 0 }} right={{ boxes: 0, balls: 12 }} groups={2} show={show} />;
  return <Balanza left={{ boxes: 2, balls: 5 }} right={{ boxes: 0, balls: 17 }} remove={5} gone={gone} />;
}

/** x y 3x como barras: juntas son 4 trozos iguales de 48. */
function Triple({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : 0, beat, 1300);
  const x = 60,
    pw = 90;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Un número y su triple suman 48">
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={x + k * pw + (k > 0 ? 14 * (1 - t) : 0)} y={80} width={pw} height={56} fill={k === 0 ? `${C.curve}55` : `${C.secant}55`} stroke={k === 0 ? C.curve : C.secant} strokeWidth={1.6} />
          <text x={x + k * pw + pw / 2 + (k > 0 ? 14 * (1 - t) : 0)} y={116} textAnchor="middle" fontSize={20} fill={C.ink}>
            x
          </text>
        </g>
      ))}
      <text x={x + pw / 2} y={66} textAnchor="middle" fontSize={16} fill={C.curve}>
        el número
      </text>
      <text x={x + 2.5 * pw + 14} y={66} textAnchor="middle" fontSize={16} fill={C.secant}>
        su triple
      </text>
      <Show at={2} beat={beat}>
        <text x={x + 2 * pw} y={180} textAnchor="middle" fontSize={20} fill={C.derivative}>
          4 trozos iguales = 48
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [null, Maquina, Suma7, Tres, DosPasos, Triple];

export default function AlgebraEjercicios() {
  return <ExerciseNotebook id="e1e-algebra" title="Álgebra" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as ALGEBRA_EJERCICIOS };
