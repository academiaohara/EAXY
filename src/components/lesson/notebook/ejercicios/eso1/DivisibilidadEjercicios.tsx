"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Jump, Mark, NumberLine } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 03 Divisibilidad: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "¿Múltiplo o no?",
    level: "basico",
    lesson: 1,
    statement: <p>¿Es 84 múltiplo de 7? ¿Y de 5?</p>,
    steps: [
      { tex: String.raw`84 : 7 = 12`, say: "Dividimos entre 7: la división es exacta, así que 84 es múltiplo de 7.", fig: { from: 0 } },
      { tex: String.raw`84 = 5 \cdot 16 + 4`, say: "Dividimos entre 5: sobran 4, así que no es múltiplo de 5." },
    ],
    answer: "Es múltiplo de 7, pero no de 5",
  },
  {
    title: "Criterios de divisibilidad",
    level: "basico",
    lesson: 2,
    statement: <p>Sin hacer la división, ¿es 2 136 divisible entre 2, entre 3 y entre 5?</p>,
    steps: [
      { tex: String.raw`2\,13\underline{6}`, say: "Miramos la última cifra: acaba en 6, par, así que es divisible entre 2." },
      { tex: String.raw`2 + 1 + 3 + 6 = 12`, say: "Sumamos las cifras: 12 es múltiplo de 3, así que es divisible entre 3." },
      { say: "Miramos si acaba en 0 o en 5: acaba en 6, así que no es divisible entre 5." },
    ],
    answer: "Divisible entre 2 y entre 3; entre 5, no",
  },
  {
    title: "Factores primos",
    level: "medio",
    lesson: 3,
    statement: <p>Descompón 360 en factores primos.</p>,
    steps: [
      { tex: String.raw`360 : 2 = 180 \qquad 180 : 2 = 90 \qquad 90 : 2 = 45`, say: "Dividimos entre 2 mientras se pueda." },
      { tex: String.raw`45 : 3 = 15 \qquad 15 : 3 = 5`, say: "Pasamos al 3, porque 45 es impar." },
      { tex: String.raw`5 : 5 = 1`, say: "Dividimos el 5 entre sí mismo, porque es primo, y terminamos.", fig: { from: 0 } },
      { tex: String.raw`360 = 2^3 \cdot 3^2 \cdot 5`, say: "Juntamos los primos de la columna en forma de potencias." },
    ],
    answer: "360 = 2³ · 3² · 5",
    answerTex: String.raw`360 = 2^3 \cdot 3^2 \cdot 5`,
  },
  {
    title: "Los dos autobuses",
    level: "medio",
    lesson: 4,
    statement: (
      <p>Dos autobuses salen a la vez de la parada. Uno pasa cada 12 minutos y el otro cada 18. ¿Cuándo vuelven a coincidir?</p>
    ),
    steps: [
      { say: "Buscamos el primer múltiplo común de 12 y 18: el m.c.m." },
      { tex: String.raw`12 = 2^2 \cdot 3 \qquad 18 = 2 \cdot 3^2`, say: "Descomponemos los dos números." },
      {
        tex: String.raw`\text{m.c.m.}(12,\,18) = 2^2 \cdot 3^2 = 36`,
        say: "Tomamos todos los primos, cada uno con su mayor exponente.",
        fig: { from: 0 },
      },
    ],
    answer: "Coinciden a los 36 minutos",
  },
  {
    title: "Cortar las cintas",
    level: "reto",
    lesson: 5,
    statement: (
      <p>
        Tenemos una cinta de 48 cm y otra de 60 cm. Queremos cortarlas en trozos iguales, lo más largos posible y sin que sobre
        nada. ¿Cuánto mide cada trozo?
      </p>
    ),
    steps: [
      { say: "Buscamos el mayor divisor común de 48 y 60: el m.c.d.", note: "El trozo tiene que caber un número exacto de veces en las dos cintas: por eso es un divisor común, y el mayor." },
      { tex: String.raw`48 = 2^4 \cdot 3 \qquad 60 = 2^2 \cdot 3 \cdot 5`, say: "Descomponemos los dos números." },
      { tex: String.raw`\text{m.c.d.}(48,\,60) = 2^2 \cdot 3 = 12`, say: "Tomamos solo los primos comunes, con el menor exponente." },
      { tex: String.raw`48 : 12 = 4 \qquad 60 : 12 = 5`, say: "Contamos cuántos trozos salen de cada cinta.", fig: { from: 0 } },
    ],
    answer: "Cada trozo mide 12 cm",
  },
  {
    title: "Todos los divisores",
    level: "reto",
    lesson: 3,
    statement: <p>¿Cuántos divisores tiene 36? Escríbelos todos.</p>,
    steps: [
      {
        tex: String.raw`1 \cdot 36 \quad 2 \cdot 18 \quad 3 \cdot 12 \quad 4 \cdot 9 \quad 6 \cdot 6`,
        say: "Buscamos parejas de números que multiplicados den 36.",
        fig: { from: 0 },
      },
      { say: "Paramos al llegar a 6 · 6: a partir de ahí las parejas se repiten." },
      { tex: String.raw`1,\ 2,\ 3,\ 4,\ 6,\ 9,\ 12,\ 18,\ 36`, say: "Ordenamos los divisores y los contamos." },
    ],
    answer: "36 tiene 9 divisores",
  },
];

/** 84 puntos en filas de 7: salen 12 filas justas. */
function Filas({ beat }: { beat: number }) {
  const dots = Math.round(useTween(beat >= 1 ? 84 : 0, beat, 1600));
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="84 puntos en 12 filas de 7">
      {Array.from({ length: dots }, (_, i) => (
        <circle key={i} cx={150 + (i % 7) * 28} cy={22 + Math.floor(i / 7) * 23} r={8} fill={`${C.curve}88`} stroke={C.curve} />
      ))}
      <Show at={1} beat={beat}>
        <text x={360} y={160} fontSize={18} fill={C.curve}>
          12 filas
        </text>
        <text x={360} y={184} fontSize={18} fill={C.curve}>
          de 7
        </text>
      </Show>
    </svg>
  );
}

/** Columna de divisiones de 360 entre primos. */
function Columna({ beat }: { beat: number }) {
  const rows: [string, string, number][] = [
    ["360", "2", 1],
    ["180", "2", 1],
    ["90", "2", 1],
    ["45", "3", 2],
    ["15", "3", 2],
    ["5", "5", 3],
    ["1", "", 3],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Descomposición de 360 en factores primos">
      <line x1={240} x2={240} y1={14} y2={300} stroke={C.ink} strokeWidth={2} />
      {rows.map(([n, p, at], i) => (
        <Show key={i} at={i === 0 ? 0 : at} beat={beat}>
          <text x={226} y={40 + i * 40} textAnchor="end" fontSize={24} fill={C.ink}>
            {n}
          </text>
          {p && (
            <text x={256} y={40 + i * 40} fontSize={24} fill={p === "2" ? C.curve : p === "3" ? C.secant : C.tangent}>
              {p}
            </text>
          )}
        </Show>
      ))}
    </svg>
  );
}

/** Saltos de 12 y de 18 en la recta: se encuentran en 36. */
function Autobuses({ beat }: { beat: number }) {
  return (
    <NumberLine label="Múltiplos de 12 y de 18" min={0} max={72} tick={6} every={1} height={240} y={130} fmt={(v) => (v % 12 === 0 || v % 18 === 0 ? String(v) : "")}>
      {(line) => (
        <>
          {[0, 12, 24, 36, 48, 60].map((a) => (
            <Show key={`a${a}`} at={a <= 24 ? 1 : 3} beat={beat}>
              <Jump line={line} from={a} to={a + 12} color={C.curve} />
            </Show>
          ))}
          {[0, 18, 36, 54].map((a) => (
            <Show key={`b${a}`} at={a <= 18 ? 2 : 3} beat={beat}>
              <Jump line={line} from={a} to={a + 18} color={C.secant} below />
            </Show>
          ))}
          <Show at={3} beat={beat}>
            <Mark line={line} at={36} label="36" color={C.derivative} />
          </Show>
        </>
      )}
    </NumberLine>
  );
}

/** Las dos cintas partidas en trozos de 12 cm. */
function Cintas({ beat }: { beat: number }) {
  const cut = useTween(beat >= 4 ? 1 : 0, beat, 1200);
  const u = 6;
  const tape = (y: number, len: number, color: string) => (
    <g>
      <rect x={60} y={y} width={len * u} height={34} rx={4} fill={`${color}44`} stroke={color} strokeWidth={1.6} />
      {Array.from({ length: len / 12 - 1 }, (_, k) => (
        <line
          key={k}
          x1={60 + (k + 1) * 12 * u}
          x2={60 + (k + 1) * 12 * u}
          y1={y - 6}
          y2={y + 40}
          stroke={C.derivative}
          strokeWidth={2.2}
          strokeDasharray="5 4"
          opacity={cut}
        />
      ))}
      <text x={60 + len * u + 12} y={y + 23} fontSize={17} fill={color}>
        {len} cm
      </text>
    </g>
  );
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cintas de 48 y 60 centímetros en trozos de 12">
      {tape(70, 48, C.curve)}
      {tape(170, 60, C.secant)}
      <Show at={4} beat={beat}>
        <text x={60 + 6 * u} y={60} textAnchor="middle" fontSize={16} fill={C.derivative}>
          12 cm
        </text>
      </Show>
    </svg>
  );
}

/** Rectángulos de 36 cuadraditos: uno por cada pareja de divisores. */
function Rectangulos({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 5 : 0, beat, 1800);
  const pairs: [number, number][] = [
    [1, 36],
    [2, 18],
    [3, 12],
    [4, 9],
    [6, 6],
  ];
  const u = 6;
  let x = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulos de área 36">
      {pairs.map(([a, b], i) => {
        const k = Math.max(0, Math.min(1, t - i));
        const left = x;
        x += a * u * 1.6 + 34;
        return (
          <g key={a} opacity={k}>
            <rect x={left} y={30} width={a * u * 1.6} height={b * u} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.4} />
            <text x={left + (a * u * 1.6) / 2} y={30 + b * u + 22} textAnchor="middle" fontSize={16} fill={C.tangent}>
              {a}·{b}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Filas, null, Columna, Autobuses, Cintas, Rectangulos];

export default function DivisibilidadEjercicios() {
  return (
    <ExerciseNotebook id="e1e-divisibilidad" title="Divisibilidad" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as DIVISIBILIDAD_EJERCICIOS };
