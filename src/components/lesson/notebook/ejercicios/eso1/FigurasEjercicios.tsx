"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 12 Figuras geométricas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "El tercer ángulo",
    level: "basico",
    lesson: 1,
    statement: <p>Dos ángulos de un triángulo miden 50° y 75°. ¿Cuánto mide el tercero?</p>,
    datos: true,
    steps: [
      { tex: String.raw`50^\circ + 75^\circ = 125^\circ`, say: "Sumamos los dos ángulos que conocemos." },
      { tex: String.raw`180^\circ - 125^\circ = 55^\circ`, say: "Restamos de 180°, que es lo que suman siempre los tres ángulos de un triángulo.", fig: { from: 0 } },
    ],
    answer: "El tercer ángulo mide 55°",
  },
  {
    title: "Clasificar un triángulo",
    level: "basico",
    lesson: 1,
    statement: <p>Un triángulo tiene lados de 5 cm, 5 cm y 8 cm, y uno de sus ángulos mide 106°. Clasifícalo por sus lados y por sus ángulos.</p>,
    datos: true,
    steps: [
      { say: "Lo clasificamos por los lados: tiene dos iguales, así que es isósceles.", fig: { from: 0 } },
      { say: "Lo clasificamos por los ángulos: uno pasa de 90°, así que es obtusángulo.", fig: { from: 1 } },
    ],
    answer: "Es isósceles y obtusángulo",
  },
  {
    title: "Ángulos del pentágono",
    level: "medio",
    lesson: 3,
    statement: <p>¿Cuánto suman los ángulos de un pentágono? Si es regular, ¿cuánto mide cada uno?</p>,
    datos: true,
    steps: [
      { say: "Trazamos las diagonales desde un vértice: el pentágono queda partido en 3 triángulos.", fig: { from: 0 } },
      { tex: String.raw`3 \cdot 180^\circ = 540^\circ`, say: "Multiplicamos por 180°, lo que aporta cada triángulo." },
      { tex: String.raw`540^\circ : 5 = 108^\circ`, say: "Repartimos entre los cinco ángulos, que son iguales porque es regular." },
    ],
    answer: "Suman 540° y cada uno mide 108°",
  },
  {
    title: "La circunferencia",
    level: "medio",
    lesson: 4,
    statement: String.raw`Una circunferencia tiene 4 cm de radio. ¿Cuánto mide su diámetro? ¿Y su longitud? (Usa $\pi = 3{,}14$).`,
    steps: [
      { tex: String.raw`d = 2 \cdot r = 2 \cdot 4 = 8`, say: "Calculamos el diámetro: dos radios.", fig: { from: 0 } },
      { tex: String.raw`L = 2 \cdot \pi \cdot r = 2 \cdot 3{,}14 \cdot 4 = 25{,}12`, say: "Calculamos la longitud.", note: "La longitud de una circunferencia es un poco más de tres veces su diámetro.", fig: { from: 1 } },
    ],
    answer: "Diámetro 8 cm y longitud 25,12 cm",
  },
  {
    title: "El trapecio isósceles",
    level: "reto",
    lesson: 2,
    statement: <p>En un trapecio isósceles, uno de los ángulos de la base mayor mide 65°. ¿Cuánto miden los otros tres?</p>,
    datos: true,
    steps: [
      { say: "Usamos que es isósceles: el otro ángulo de la base mayor también mide 65°." },
      { tex: String.raw`360^\circ - 65^\circ - 65^\circ = 230^\circ`, say: "Restamos de 360°, lo que suman los cuatro ángulos de un cuadrilátero." },
      { tex: String.raw`230^\circ : 2 = 115^\circ`, say: "Repartimos entre los dos ángulos de arriba, que también son iguales.", fig: { from: 0 } },
    ],
    answer: "65°, 115° y 115°",
  },
  {
    title: "El hexágono regular",
    level: "reto",
    lesson: 3,
    statement: <p>Un hexágono regular tiene 5 cm de lado. ¿Cuánto mide su ángulo central? ¿Y su perímetro?</p>,
    steps: [
      { tex: String.raw`360^\circ : 6 = 60^\circ`, say: "Repartimos la vuelta entera, desde el centro, en 6 partes.", fig: { from: 0 } },
      { say: "Vemos que cada triángulo es equilátero, así que el radio también mide 5 cm.", note: { q: "¿Por qué es equilátero?", a: "Tiene un ángulo de 60° y dos lados iguales, los radios; los otros dos ángulos son iguales y suman 120°, así que también miden 60°." } },
      { tex: String.raw`6 \cdot 5 = 30`, say: "Calculamos el perímetro: seis lados.", fig: { from: 2 } },
    ],
    answer: "Ángulo central 60° y perímetro 30 cm",
  },
];

/** Triángulo con dos ángulos dados; el tercero aparece. */
function Tercero({ beat }: { beat: number }) {
  const A = [70, 240],
    B = [410, 240],
    P = [70 + 340 * 0.42, 60];
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Triángulo con ángulos de 50 y 75 grados">
      <path d={`M${A.join(",")} L${B.join(",")} L${P.join(",")} z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <text x={A[0]! + 46} y={A[1]! - 10} fontSize={18} fill={C.curve}>
        50°
      </text>
      <text x={B[0]! - 70} y={B[1]! - 10} fontSize={18} fill={C.secant}>
        75°
      </text>
      <Show at={2} beat={beat}>
        <text x={P[0]!} y={P[1]! + 40} textAnchor="middle" fontSize={20} fill={C.derivative}>
          55°
        </text>
      </Show>
      {beat < 2 && (
        <text x={P[0]!} y={P[1]! + 40} textAnchor="middle" fontSize={20} fill={C.muted}>
          ?
        </text>
      )}
    </svg>
  );
}

/** Triángulo 5 – 5 – 8: se marcan los lados iguales y luego el ángulo obtuso. */
function Isosceles({ beat }: { beat: number }) {
  const A = [80, 220],
    B = [400, 220],
    P = [240, 100];
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Triángulo isósceles obtusángulo">
      <path d={`M${A.join(",")} L${B.join(",")} L${P.join(",")} z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <text x={128} y={152} fontSize={17} fill={C.ink}>
        5 cm
      </text>
      <text x={310} y={152} fontSize={17} fill={C.ink}>
        5 cm
      </text>
      <text x={240} y={248} textAnchor="middle" fontSize={17} fill={C.ink}>
        8 cm
      </text>
      <Show at={1} beat={beat}>
        <line x1={152} x2={168} y1={168} y2={152} stroke={C.tangent} strokeWidth={3} />
        <line x1={312} x2={328} y1={152} y2={168} stroke={C.tangent} strokeWidth={3} />
      </Show>
      <Show at={2} beat={beat}>
        <path d="M220.8,114.4 A24,24 0 0 0 259.2,114.4" fill="none" stroke={C.derivative} strokeWidth={2.4} />
        <text x={240} y={150} textAnchor="middle" fontSize={18} fill={C.derivative}>
          106°
        </text>
      </Show>
    </svg>
  );
}

const poly = (n: number, cx: number, cy: number, r: number, rot = -90) =>
  Array.from({ length: n }, (_, i) => [cx + r * Math.cos(((rot + (360 * i) / n) * Math.PI) / 180), cy + r * Math.sin(((rot + (360 * i) / n) * Math.PI) / 180)] as const);

/** Pentágono partido en tres triángulos desde un vértice. */
function Pentagono({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1300);
  const v = poly(5, 240, 150, 120);
  const colors = [C.curve, C.secant, C.tangent];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Pentágono partido en tres triángulos">
      {[1, 2, 3].map((k, i) => (
        <path
          key={k}
          d={`M${v[0]!.join(",")} L${v[k]!.join(",")} L${v[k + 1]!.join(",")} z`}
          fill={`${colors[i]}44`}
          opacity={Math.max(0, Math.min(1, t * 3 - i))}
        />
      ))}
      <path d={`M${v.map((p) => p.join(",")).join(" L")} z`} fill="none" stroke={C.ink} strokeWidth={2} />
      {[2, 3].map((k) => (
        <line key={k} x1={v[0]![0]} y1={v[0]![1]} x2={v[k]![0]} y2={v[k]![1]} stroke={C.ink} strokeWidth={1.6} strokeDasharray="6 4" opacity={t} />
      ))}
    </svg>
  );
}

/** Circunferencia: radio, diámetro y su longitud desenrollada. */
function Circulo({ beat }: { beat: number }) {
  const unroll = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  const r = 60,
    cx = 120,
    cy = 110;
  const L = 2 * Math.PI * r;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Circunferencia de radio 4">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.curve} strokeWidth={2.4} strokeDasharray={`${L * (1 - unroll)} ${L}`} />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={C.secant} strokeWidth={2.2} />
      <text x={cx + r / 2} y={cy - 8} textAnchor="middle" fontSize={16} fill={C.secant}>
        r = 4
      </text>
      <Show at={1} beat={beat}>
        <line x1={cx - r} y1={cy + 2} x2={cx + r} y2={cy + 2} stroke={C.tangent} strokeWidth={2.2} strokeDasharray="6 4" />
        <text x={cx} y={cy + 24} textAnchor="middle" fontSize={16} fill={C.tangent}>
          d = 8
        </text>
      </Show>
      <line x1={40} x2={40 + 400 * unroll} y1={240} y2={240} stroke={C.curve} strokeWidth={3} />
      <Show at={2} beat={beat}>
        {[1, 2, 3].map((k) => (
          <line key={k} x1={40 + (400 / Math.PI) * k} x2={40 + (400 / Math.PI) * k} y1={232} y2={248} stroke={C.tangent} strokeWidth={2} />
        ))}
        <text x={240} y={270} textAnchor="middle" fontSize={17} fill={C.curve}>
          L = 25,12 cm: algo más de 3 diámetros
        </text>
      </Show>
    </svg>
  );
}

/** Trapecio isósceles con sus cuatro ángulos. */
function Trapecio({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Trapecio isósceles">
      <path d="M60,220 L420,220 L345,60 L135,60 z" fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <text x={100} y={208} fontSize={18} fill={C.curve}>
        65°
      </text>
      <Show at={1} beat={beat}>
        <text x={350} y={208} fontSize={18} fill={C.curve}>
          65°
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <text x={150} y={90} fontSize={18} fill={C.secant}>
          115°
        </text>
        <text x={290} y={90} fontSize={18} fill={C.secant}>
          115°
        </text>
      </Show>
    </svg>
  );
}

/** Hexágono regular dividido en seis triángulos equiláteros. */
function Hexagono({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 6 : 0, beat, 1800);
  const v = poly(6, 240, 140, 110, 0);
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Hexágono regular con seis triángulos">
      {v.map((p, i) => {
        const q = v[(i + 1) % 6]!;
        const k = Math.max(0, Math.min(1, t - i));
        return <path key={i} d={`M240,140 L${p.join(",")} L${q.join(",")} z`} fill={`${i % 2 ? C.curve : C.secant}33`} stroke={C.ink} strokeWidth={1.2} opacity={k} />;
      })}
      <path d={`M${v.map((p) => p.join(",")).join(" L")} z`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <Show at={1} beat={beat}>
        <path d="M268,140 A28,28 0 0 0 254,116" fill="none" stroke={C.derivative} strokeWidth={2.2} />
        <text x={292} y={126} fontSize={17} fill={C.derivative}>
          60°
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <text x={240} y={272} textAnchor="middle" fontSize={18} fill={C.tangent}>
          6 lados de 5 cm = 30 cm
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Tercero, Isosceles, Pentagono, Circulo, Trapecio, Hexagono];

export default function FigurasEjercicios() {
  return (
    <ExerciseNotebook id="e1e-figuras" title="Figuras geométricas" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as FIGURAS_EJERCICIOS };
