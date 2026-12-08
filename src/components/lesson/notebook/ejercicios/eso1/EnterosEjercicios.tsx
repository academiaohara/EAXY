"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine, StairJump } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 04 Los números enteros: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Ordenar enteros",
    level: "basico",
    lesson: 1,
    statement: <p>Ordena de menor a mayor: −5, 3, 0, −8 y 2.</p>,
    steps: [
      { say: "Colocamos los números en la recta: cuanto más a la izquierda, más pequeño.", fig: { from: 0 } },
      { say: "Comparamos los negativos: es menor el que está más lejos del 0." },
      { tex: String.raw`-8 < -5 < 0 < 2 < 3`, say: "Los leemos de izquierda a derecha." },
    ],
    answer: "−8 < −5 < 0 < 2 < 3",
  },
  {
    title: "El termómetro",
    level: "basico",
    lesson: 2,
    statement: <p>A las 6 h el termómetro marca −4 °C y a las 14 h marca 9 °C. ¿Cuántos grados ha subido?</p>,
    steps: [
      { tex: String.raw`9 - (-4)`, say: "Restamos la temperatura inicial a la final." },
      { tex: String.raw`= 9 + 4 = 13`, say: "Cambiamos la resta de un negativo por una suma.", note: { q: "¿Por qué restar −4 es sumar 4?", a: "Del −4 al 0 la temperatura sube 4 grados, y del 0 al 9 sube otros 9: en total, 13." }, fig: { from: 0 } },
    ],
    answer: "Ha subido 13 °C",
  },
  {
    title: "Sumas y restas seguidas",
    level: "medio",
    lesson: 2,
    statement: "Calcula: $$-7 + 12 - 9 + 3$$",
    steps: [
      { tex: String.raw`-7 - 9 = -16 \qquad 12 + 3 = 15`, say: "Juntamos los negativos por un lado y los positivos por otro." },
      { tex: String.raw`-16 + 15 = -1`, say: "Sumamos los dos resultados: ganan los negativos por 1.", fig: { from: 0 } },
    ],
    answer: "El resultado es −1",
  },
  {
    title: "Quitar paréntesis",
    level: "medio",
    lesson: 3,
    statement: "Calcula: $$8 - (3 - 10) + (-4 + 1)$$",
    steps: [
      { tex: String.raw`3 - 10 = -7 \qquad -4 + 1 = -3`, say: "Calculamos primero lo de dentro de cada paréntesis." },
      { tex: String.raw`8 - (-7) + (-3) = 8 + 7 - 3`, say: "Quitamos los paréntesis: un menos delante cambia el signo y un más lo deja igual." },
      { tex: String.raw`= 15 - 3 = 12`, say: "Operamos de izquierda a derecha." },
    ],
    answer: "El resultado es 12",
  },
  {
    title: "La regla de los signos",
    level: "reto",
    lesson: 4,
    statement: String.raw`Calcula: $$(-6) \cdot 4 : (-3) - (-2) \cdot 5$$`,
    steps: [
      { tex: String.raw`(-6) \cdot 4 = -24`, say: "Multiplicamos: signos distintos dan negativo." },
      { tex: String.raw`-24 : (-3) = 8`, say: "Dividimos: signos iguales dan positivo.", fig: { from: 1 } },
      { tex: String.raw`(-2) \cdot 5 = -10`, say: "Multiplicamos: otra vez signos distintos, negativo." },
      { tex: String.raw`8 - (-10) = 8 + 10 = 18`, say: "Cambiamos restar −10 por sumar 10." },
    ],
    answer: "El resultado es 18",
  },
  {
    title: "El submarino",
    level: "reto",
    lesson: 2,
    statement: (
      <p>Un submarino está a −120 m. Sube 45 m, baja 70 m y vuelve a subir 30 m. ¿A qué profundidad queda?</p>
    ),
    datos: true,
    steps: [
      { tex: String.raw`-120 + 45 = -75`, say: "Sumamos lo que sube." },
      { tex: String.raw`-75 - 70 = -145`, say: "Restamos lo que baja." },
      { tex: String.raw`-145 + 30 = -115`, say: "Sumamos lo que vuelve a subir.", fig: { from: 0 } },
    ],
    answer: "Queda a −115 m: 115 m bajo el nivel del mar",
  },
];

/** Los cinco números van apareciendo en su sitio de la recta. */
function Ordenar({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 5 : 0, beat, 1600);
  const values = [-8, -5, 0, 2, 3];
  return (
    <NumberLine label="Enteros en la recta" min={-10} max={5} tick={1} every={5} height={200} y={120} fmt={(v) => String(v).replace("-", "−")}>
      {(line) =>
        values.map((v, i) =>
          t > i + 0.5 ? <Mark key={v} line={line} at={v} label={String(v).replace("-", "−")} color={v < 0 ? C.derivative : C.curve} /> : null,
        )
      }
    </NumberLine>
  );
}

/** Termómetro vertical de −6 a 10 °C con la subida en dos tramos. */
function Termometro({ beat }: { beat: number }) {
  const level = useTween(beat >= 2 ? 9 : -4, beat, 1500);
  const y = (v: number) => 270 - (v + 6) * 15;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Termómetro de −4 a 9 grados">
      <rect x={200} y={y(10) - 6} width={26} height={y(-6) - y(10) + 12} rx={13} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      <rect x={206} y={y(level)} width={14} height={y(-6) - y(level) + 4} rx={7} fill={`${C.derivative}aa`} />
      {Array.from({ length: 17 }, (_, i) => {
        const v = i - 6;
        return (
          <g key={v}>
            <line x1={228} x2={v % 2 === 0 ? 240 : 234} y1={y(v)} y2={y(v)} stroke={C.ink} strokeWidth={1} />
            {v % 2 === 0 && (
              <text x={246} y={y(v) + 5} fontSize={17} fill={v === 0 ? C.ink : C.muted}>
                {String(v).replace("-", "−")}
              </text>
            )}
          </g>
        );
      })}
      <text x={190} y={y(-4) + 5} textAnchor="end" fontSize={20} fill={C.curve}>
        −4 °C
      </text>
      <Show at={2} beat={beat}>
        <text x={190} y={y(9) + 5} textAnchor="end" fontSize={20} fill={C.derivative}>
          9 °C
        </text>
        <path d={`M300,${y(-4)} q18,${(y(0) - y(-4)) / 2} 0,${y(0) - y(-4)}`} fill="none" stroke={C.tangent} strokeWidth={2} />
        <text x={322} y={(y(-4) + y(0)) / 2 + 5} fontSize={20} fill={C.tangent}>
          +4
        </text>
        <path d={`M300,${y(0)} q22,${(y(9) - y(0)) / 2} 0,${y(9) - y(0)}`} fill="none" stroke={C.tangent} strokeWidth={2} />
        <text x={326} y={(y(0) + y(9)) / 2 + 5} fontSize={20} fill={C.tangent}>
          +9
        </text>
      </Show>
    </svg>
  );
}

/** −7 + 12 − 9 + 3 en saltos encadenados. */
function Saltos({ beat }: { beat: number }) {
  return (
    <NumberLine label="Saltos de −7 + 12 − 9 + 3" min={-10} max={8} tick={1} every={2} height={240} y={190} fmt={(v) => String(v).replace("-", "−")}>
      {(line) => (
        <Show at={2} beat={beat}>
          <StairJump line={line} from={0} to={-7} level={0} label="−7" color={C.derivative} />
          <StairJump line={line} from={-7} to={5} level={1} label="+12" color={C.tangent} />
          <StairJump line={line} from={5} to={-4} level={2} label="−9" color={C.derivative} />
          <StairJump line={line} from={-4} to={-1} level={3} label="+3" color={C.tangent} />
          <Mark line={line} at={-1} label="−1" color={C.point} above={false} />
        </Show>
      )}
    </NumberLine>
  );
}

/** Tabla de signos: se ilumina la casilla de la operación de cada paso. */
function Signos({ beat }: { beat: number }) {
  const cells: [string, string, string][] = [
    ["+", "+", "+"],
    ["+", "−", "−"],
    ["−", "+", "−"],
    ["−", "−", "+"],
  ];
  const lit = beat === 1 || beat === 3 ? 2 : beat === 2 ? 3 : -1;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla de los signos">
      {cells.map(([a, b, r], i) => (
        <g key={i}>
          <rect
            x={90}
            y={30 + i * 64}
            width={300}
            height={54}
            rx={10}
            fill={i === lit ? "#f5d85a66" : "#fffef7"}
            stroke={i === lit ? C.secant : "#d9dcec"}
            strokeWidth={i === lit ? 2.4 : 1.2}
            style={{ transition: "fill 0.5s, stroke 0.5s" }}
          />
          <text x={240} y={66 + i * 64} textAnchor="middle" fontSize={26} fill={r === "+" ? C.tangent : C.derivative}>
            ({a}) · ({b}) = {r}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Profundidad del submarino: recorre los tres movimientos uno detrás de otro. */
function Submarino({ beat }: { beat: number }) {
  const stops = [-120, -75, -145, -115];
  const p = useTween(beat >= 3 ? 3 : 0, beat, 2400);
  const k = Math.min(2, Math.floor(p));
  const f = p - k;
  const now = stops[k]! + (stops[k + 1]! - stops[k]!) * f;
  const y = (v: number) => 40 + (-v / 160) * 250;
  const x = (i: number) => 140 + i * 90;
  const done = stops.slice(0, k + 1).map((v, i) => `${x(i)},${y(v)}`);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Profundidad del submarino">
      <line x1={60} x2={460} y1={y(0)} y2={y(0)} stroke={C.curve} strokeWidth={2} />
      <text x={64} y={y(0) - 8} fontSize={19} fill={C.curve}>
        nivel del mar (0 m)
      </text>
      {[-40, -80, -120, -160].map((v) => (
        <g key={v}>
          <line x1={60} x2={70} y1={y(v)} y2={y(v)} stroke={C.muted} />
          <text x={78} y={y(v) + 5} fontSize={18} fill={C.muted}>
            {String(v).replace("-", "−")}
          </text>
        </g>
      ))}
      <polyline
        points={[...done, `${x(k + f)},${y(now)}`].join(" ")}
        fill="none"
        stroke={C.secant}
        strokeWidth={2}
        strokeDasharray="6 4"
      />
      <ellipse cx={x(k + f)} cy={y(now)} rx={30} ry={13} fill={`${C.point}88`} stroke={C.point} strokeWidth={1.6} />
      <Show at={3} beat={beat}>
        <text x={x(3)} y={y(-115) + 32} textAnchor="middle" fontSize={22} fill={C.point}>
          −115 m
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Ordenar, Termometro, Saltos, null, Signos, Submarino];

export default function EnterosEjercicios() {
  return (
    <ExerciseNotebook id="e1e-enteros" title="Los números enteros" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as ENTEROS_EJERCICIOS };
