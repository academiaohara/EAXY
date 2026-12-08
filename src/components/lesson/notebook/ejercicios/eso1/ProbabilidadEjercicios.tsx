"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 15 Probabilidad: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Espacio muestral",
    level: "basico",
    lesson: 2,
    statement: <p>Lanzamos un dado. Escribe el espacio muestral y el suceso «sacar par».</p>,
    steps: [
      { tex: String.raw`E = \{1,\ 2,\ 3,\ 4,\ 5,\ 6\}`, say: "Escribimos todos los resultados posibles.", fig: { from: 0 } },
      { tex: String.raw`A = \{2,\ 4,\ 6\}`, say: "Escribimos solo los que cumplen el suceso.", fig: { from: 1 } },
    ],
    answer: "E = {1, 2, 3, 4, 5, 6} y A = {2, 4, 6}",
  },
  {
    title: "Regla de Laplace",
    level: "basico",
    lesson: 5,
    statement: <p>Lanzamos un dado. ¿Qué probabilidad hay de sacar más de 4?</p>,
    steps: [
      { say: "Contamos los casos favorables: el 5 y el 6.", fig: { from: 0 } },
      { say: "Contamos los casos posibles: las 6 caras." },
      { tex: String.raw`P = \frac{2}{6} = \frac{1}{3}`, say: "Dividimos favorables entre posibles y simplificamos." },
    ],
    answer: "P(más de 4) = 1/3",
    answerTex: String.raw`P(\text{más de } 4) = \frac{1}{3}`,
  },
  {
    title: "La urna",
    level: "medio",
    lesson: 5,
    statement: <p>En una urna hay 3 bolas rojas, 5 azules y 2 verdes. Sacamos una al azar. ¿Qué probabilidad hay de que sea azul? ¿Y de que no sea roja?</p>,
    datos: true,
    steps: [
      { tex: String.raw`3 + 5 + 2 = 10`, say: "Contamos los casos posibles: todas las bolas." },
      { tex: String.raw`P(\text{azul}) = \frac{5}{10} = \frac{1}{2}`, say: "Dividimos las 5 azules entre el total.", fig: { from: 0 } },
      { tex: String.raw`P(\text{no roja}) = \frac{5 + 2}{10} = \frac{7}{10}`, say: "Contamos las que no son rojas: azules y verdes.", fig: { from: 2 } },
    ],
    answer: "P(azul) = 1/2 y P(no roja) = 7/10",
    answerTex: String.raw`P(\text{azul}) = \frac{1}{2} \qquad P(\text{no roja}) = \frac{7}{10}`,
  },
  {
    title: "Dos monedas",
    level: "medio",
    lesson: 5,
    statement: <p>Lanzamos dos monedas. ¿Qué probabilidad hay de sacar una cara y una cruz?</p>,
    steps: [
      { say: "Dibujamos un diagrama de árbol: la primera moneda y, de cada rama, la segunda.", fig: { from: 0 } },
      { say: "Contamos los resultados: 4 en total, y 2 con una cara y una cruz.", fig: { from: 1 } },
      { tex: String.raw`P = \frac{2}{4} = \frac{1}{2}`, say: "Dividimos favorables entre posibles." },
    ],
    answer: "P(una cara y una cruz) = 1/2",
    answerTex: String.raw`P = \frac{1}{2}`,
  },
  {
    title: "Suma de dos dados",
    level: "reto",
    lesson: 5,
    statement: <p>Lanzamos dos dados y sumamos los puntos. ¿Qué probabilidad hay de que la suma sea 7?</p>,
    steps: [
      { tex: String.raw`6 \cdot 6 = 36`, say: "Contamos los casos posibles con una tabla de 6 por 6.", fig: { from: 0 } },
      { say: "Buscamos las casillas que suman 7: están en una diagonal y son 6.", fig: { from: 1 } },
      { tex: String.raw`P = \frac{6}{36} = \frac{1}{6}`, say: "Dividimos y simplificamos." },
    ],
    answer: "P(suma 7) = 1/6",
    answerTex: String.raw`P(\text{suma } 7) = \frac{1}{6}`,
  },
  {
    title: "La chincheta",
    level: "reto",
    lesson: 4,
    statement: <p>Lanzamos una chincheta 50 veces y 30 caen con la punta hacia arriba. Estima la probabilidad de que caiga así.</p>,
    steps: [
      { say: "Usamos los resultados del experimento, porque la chincheta no es simétrica.", note: { q: "¿Por qué no sirve la regla de Laplace?", a: "Laplace exige que todos los resultados sean igual de probables, y una chincheta no cae igual de punta que de lado." } },
      { tex: String.raw`f = \frac{30}{50} = \frac{3}{5} = 0{,}6`, say: "Calculamos la frecuencia relativa: veces que ocurre entre veces que lo repetimos.", fig: { from: 0 } },
      { say: "Tomamos la frecuencia relativa como estimación de la probabilidad.", note: "Cuantos más lanzamientos, más se acerca la frecuencia relativa a la probabilidad." },
    ],
    answer: "La probabilidad es aproximadamente 0,6",
  },
];

/** Cara de dado con sus puntos. */
function Die({ x, y, n, s = 56, on = false, color = C.curve }: { x: number; y: number; n: number; s?: number; on?: boolean; color?: string }) {
  const p = s / 4;
  const pips: Record<number, [number, number][]> = {
    1: [[2, 2]],
    2: [[1, 1], [3, 3]],
    3: [[1, 1], [2, 2], [3, 3]],
    4: [[1, 1], [3, 1], [1, 3], [3, 3]],
    5: [[1, 1], [3, 1], [2, 2], [1, 3], [3, 3]],
    6: [[1, 1], [3, 1], [1, 2], [3, 2], [1, 3], [3, 3]],
  };
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={s / 6} fill={on ? `${color}44` : "#fffef7"} stroke={on ? color : C.ink} strokeWidth={on ? 2.6 : 1.6} style={{ transition: "fill 0.5s" }} />
      {pips[n]!.map(([a, b], i) => (
        <circle key={i} cx={x + a * p} cy={y + b * p} r={s / 14} fill={C.ink} />
      ))}
    </g>
  );
}

function Caras({ beat, pick }: { beat: number; pick: (n: number) => boolean }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 200" role="img" aria-label="Las seis caras del dado">
      {[1, 2, 3, 4, 5, 6].map((n, i) => (
        <Die key={n} x={22 + i * 76} y={60} n={n} on={beat >= 2 && pick(n)} color={C.derivative} />
      ))}
      <Show at={1} beat={beat}>
        <path d="M14,46 q-10,46 0,92 M466,46 q10,46 0,92" fill="none" stroke={C.curve} strokeWidth={2.2} />
      </Show>
    </svg>
  );
}

const Muestral = ({ beat }: { beat: number }) => <Caras beat={beat} pick={(n) => n % 2 === 0} />;
const MasDe4 = ({ beat }: { beat: number }) => <Caras beat={beat + 1} pick={(n) => n > 4} />;

/** Urna con diez bolas: se marcan las azules y después las que no son rojas. */
function Urna({ beat }: { beat: number }) {
  const balls = ["r", "a", "v", "a", "r", "a", "a", "v", "r", "a"];
  const color = { r: "#c0392b", a: C.curve, v: C.tangent } as const;
  const lit = (b: string) => (beat === 2 ? b === "a" : beat >= 3 ? b !== "r" : false);
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Urna con 3 rojas, 5 azules y 2 verdes">
      <path d="M120,60 q0,190 60,200 h120 q60,-10 60,-200" fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
      {balls.map((b, i) => {
        const cx = 175 + (i % 4) * 44 - (Math.floor(i / 4) === 2 ? -22 : 0),
          cy = 230 - Math.floor(i / 4) * 44;
        return (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={18}
            fill={`${color[b as "r" | "a" | "v"]}${lit(b) ? "ee" : "66"}`}
            stroke={lit(b) ? C.ink : color[b as "r" | "a" | "v"]}
            strokeWidth={lit(b) ? 3 : 1.4}
            style={{ transition: "all 0.5s" }}
          />
        );
      })}
    </svg>
  );
}

/** Árbol de dos monedas. */
function Arbol({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1200);
  const leaves: [string, number, boolean][] = [
    ["CC", 40, false],
    ["CX", 100, true],
    ["XC", 180, true],
    ["XX", 240, false],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Diagrama de árbol de dos monedas">
      <circle cx={50} cy={140} r={5} fill={C.ink} />
      {[
        ["C", 70],
        ["X", 210],
      ].map(([l, y]) => (
        <g key={l as string} opacity={t}>
          <line x1={50} y1={140} x2={190} y2={y as number} stroke={C.ink} strokeWidth={1.8} />
          <text x={206} y={(y as number) + 6} fontSize={20} fill={C.curve}>
            {l}
          </text>
        </g>
      ))}
      {leaves.map(([l, y, good], i) => (
        <g key={l} opacity={Math.max(0, t * 2 - 1)}>
          <line x1={226} y1={i < 2 ? 70 : 210} x2={350} y2={y} stroke={C.ink} strokeWidth={1.6} />
          <text x={362} y={y + 6} fontSize={20} fill={beat >= 2 && good ? C.derivative : C.ink}>
            {l}
          </text>
        </g>
      ))}
    </svg>
  );
}

/** Tabla de 6 × 6 sumas; se iluminan las que dan 7. */
function Tabla36({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 6 : 0, beat, 1500));
  const u = 34,
    x0 = 150,
    y0 = 40;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Tabla de sumas de dos dados">
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <text x={x0 + i * u + u / 2} y={y0 - 8} textAnchor="middle" fontSize={15} fill={C.curve}>
            {i + 1}
          </text>
          <text x={x0 - 10} y={y0 + i * u + u / 2 + 5} textAnchor="end" fontSize={15} fill={C.secant}>
            {i + 1}
          </text>
        </g>
      ))}
      {Array.from({ length: 36 }, (_, k) => {
        const a = (k % 6) + 1,
          b = Math.floor(k / 6) + 1;
        const seven = a + b === 7 && b <= n;
        return (
          <g key={k}>
            <rect x={x0 + (a - 1) * u} y={y0 + (b - 1) * u} width={u} height={u} fill={seven ? `${C.derivative}55` : "#fffef7"} stroke="#c9cde2" />
            <text x={x0 + (a - 1) * u + u / 2} y={y0 + (b - 1) * u + u / 2 + 5} textAnchor="middle" fontSize={14} fill={seven ? C.derivative : C.muted}>
              {a + b}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Barra de 50 lanzamientos: 30 de punta. */
function Chincheta({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 30 : 0, beat, 1500));
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="30 de 50 lanzamientos">
      {Array.from({ length: 50 }, (_, i) => (
        <rect key={i} x={40 + (i % 10) * 40} y={30 + Math.floor(i / 10) * 34} width={34} height={28} rx={5} fill={i < n ? `${C.curve}66` : "#fffef7"} stroke={i < n ? C.curve : "#c9cde2"} />
      ))}
      <text x={240} y={224} textAnchor="middle" fontSize={18} fill={C.curve}>
        {n} de 50
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Muestral, MasDe4, Urna, Arbol, Tabla36, Chincheta];

export default function ProbabilidadEjercicios() {
  return <ExerciseNotebook id="e1e-probabilidad" title="Probabilidad" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as PROBABILIDAD_EJERCICIOS };
