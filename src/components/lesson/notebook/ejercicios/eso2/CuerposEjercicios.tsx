"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";
import { HandSvgGlyph } from "../hand-math";

/** 2.º ESO · 09 Cuerpos geométricos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Fórmula de Euler",
    level: "basico",
    lesson: 5,
    statement: <p>Cuenta las caras, los vértices y las aristas de un cubo y comprueba la fórmula de Euler.</p>,
    steps: [
      { tex: String.raw`C = 6`, say: "Contamos las caras: arriba, abajo y cuatro alrededor." },
      { tex: String.raw`V = 8`, say: "Contamos los vértices: cuatro arriba y cuatro abajo." },
      { tex: String.raw`A = 12`, say: "Contamos las aristas: cuatro arriba, cuatro abajo y cuatro verticales.", fig: { from: 0 } },
      { tex: String.raw`C + V = A + 2 \qquad 6 + 8 = 12 + 2`, say: "Comprobamos la fórmula: las dos partes dan 14." },
    ],
    answer: "6 caras, 8 vértices y 12 aristas; 6 + 8 = 12 + 2",
  },
  {
    title: "Área de un polígono regular",
    level: "basico",
    lesson: 3,
    statement: <p>Un hexágono regular tiene 4 cm de lado y 3,46 cm de apotema. Calcula su área.</p>,
    datos: true,
    steps: [
      { tex: String.raw`P = 6 \cdot 4 = 24\ \text{cm}`, say: "Calculamos el perímetro." },
      { tex: String.raw`A = \frac{P \cdot a}{2}`, say: "Escribimos la fórmula del área.", note: { q: "¿De dónde sale?", a: "El hexágono se parte en seis triángulos de base el lado y altura la apotema." }, fig: { from: 0 } },
      { tex: String.raw`A = \frac{24 \cdot 3{,}46}{2} = 41{,}52\ \text{cm}^2`, say: "Sustituimos y operamos." },
    ],
    answer: "El área es 41,52 cm²",
  },
  {
    title: "Área de un ortoedro",
    level: "medio",
    lesson: 6,
    statement: <p>Calcula el área total de una caja con forma de ortoedro de 5 cm × 3 cm × 4 cm.</p>,
    datos: true,
    steps: [
      { say: "Observamos que tiene seis caras, iguales de dos en dos." },
      { tex: String.raw`5 \cdot 3 = 15 \qquad 5 \cdot 4 = 20 \qquad 3 \cdot 4 = 12`, say: "Calculamos el área de cada pareja de caras.", fig: { from: 0 } },
      { tex: String.raw`A = 2\,(15 + 20 + 12) = 2 \cdot 47 = 94\ \text{cm}^2`, say: "Sumamos y multiplicamos por dos." },
    ],
    answer: "El área total es 94 cm²",
  },
  {
    title: "Área de una pirámide",
    level: "medio",
    lesson: 7,
    statement: (
      <p>Una pirámide de base cuadrada tiene 6 cm de lado de la base y 5 cm de apotema. Calcula su área total.</p>
    ),
    datos: true,
    steps: [
      { tex: String.raw`\frac{6 \cdot 5}{2} = 15\ \text{cm}^2`, say: "Calculamos una cara lateral: un triángulo de base 6 y altura la apotema." },
      { tex: String.raw`A_L = 4 \cdot 15 = 60\ \text{cm}^2`, say: "Multiplicamos por las cuatro caras laterales.", fig: { from: 0 } },
      { tex: String.raw`A_B = 6^2 = 36\ \text{cm}^2`, say: "Calculamos la base, que es un cuadrado." },
      { tex: String.raw`A_T = 60 + 36 = 96\ \text{cm}^2`, say: "Sumamos el área lateral y la base." },
    ],
    answer: "El área total es 96 cm²",
  },
  {
    title: "Área de un cilindro",
    level: "reto",
    lesson: 8,
    statement: <p>Calcula el área total de un cilindro de 3 cm de radio y 10 cm de altura.</p>,
    steps: [
      { say: "Desenrollamos la parte lateral: es un rectángulo cuya base es la longitud de la circunferencia." },
      { tex: String.raw`A_L = 2\pi \cdot 3 \cdot 10 = 60\pi\ \text{cm}^2`, say: "Multiplicamos la base del rectángulo por la altura.", fig: { from: 0 } },
      { tex: String.raw`A_B = 2 \cdot \pi \cdot 3^2 = 18\pi\ \text{cm}^2`, say: "Calculamos las dos tapas, que son círculos." },
      { tex: String.raw`A_T = 78\pi \approx 245{,}04\ \text{cm}^2`, say: "Sumamos y, solo al final, sustituimos pi y redondeamos." },
    ],
    answer: "El área total es 78π cm², unos 245,04 cm²",
    answerTex: String.raw`A_T = 78\pi \approx 245{,}04\ \text{cm}^2`,
  },
  {
    title: "Área de un cono",
    level: "reto",
    lesson: 9,
    statement: <p>Un cono tiene 3 cm de radio y 4 cm de altura. Calcula su área total.</p>,
    datos: true,
    steps: [
      { say: "Buscamos la generatriz, que hace falta para el área lateral y no nos la dan." },
      { tex: String.raw`g^2 = 3^2 + 4^2 = 25 \paso{Raíz cuadrada: una longitud es positiva} g = 5\ \text{cm}`, say: "Aplicamos Pitágoras: radio, altura y generatriz forman un triángulo rectángulo.", fig: { from: 0 } },
      { tex: String.raw`A_L = \pi \cdot 3 \cdot 5 = 15\pi \qquad A_B = \pi \cdot 3^2 = 9\pi`, say: "Calculamos el área lateral, pi por radio por generatriz, y la base, un círculo." },
      { tex: String.raw`A_T = 24\pi \approx 75{,}40\ \text{cm}^2`, say: "Sumamos y redondeamos a las centésimas." },
    ],
    answer: "El área total es 24π cm², unos 75,40 cm²",
    answerTex: String.raw`A_T = 24\pi \approx 75{,}40\ \text{cm}^2`,
  },
];

/** Cubo en perspectiva caballera: primero caras, luego vértices y aristas. */
function Cubo({ beat }: { beat: number }) {
  const s = 140,
    d = 60,
    x0 = 150,
    y0 = 110;
  const F = [
    [x0, y0],
    [x0 + s, y0],
    [x0 + s, y0 + s],
    [x0, y0 + s],
  ];
  const B = F.map(([x, y]) => [x! + d, y! - d]);
  const all = [...F, ...B];
  const edges: [number[], number[], boolean][] = [
    ...F.map((p, i) => [p, F[(i + 1) % 4]!, false] as [number[], number[], boolean]),
    ...B.map((p, i) => [p, B[(i + 1) % 4]!, i === 2 || i === 3] as [number[], number[], boolean]),
    ...F.map((p, i) => [p, B[i]!, i === 3] as [number[], number[], boolean]),
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Cubo con sus vértices y aristas">
      <path d={`M${F.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.curve}22`} />
      <path d={`M${F[0]!.join(",")} L${B[0]!.join(",")} L${B[1]!.join(",")} L${F[1]!.join(",")} Z`} fill={`${C.curve}33`} />
      <path d={`M${F[1]!.join(",")} L${B[1]!.join(",")} L${B[2]!.join(",")} L${F[2]!.join(",")} Z`} fill={`${C.curve}44`} />
      {edges.map(([p, q, hidden], i) => (
        <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={beat >= 3 ? C.tangent : C.ink} strokeWidth={beat >= 3 ? 2.6 : 1.8} strokeDasharray={hidden ? "5 4" : undefined} />
      ))}
      <Show at={2} beat={beat}>
        {all.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={6} fill={C.derivative} stroke="#fffef7" strokeWidth={2} />
        ))}
      </Show>
    </svg>
  );
}

/** Hexágono regular con un triángulo y su apotema. */
function Hexagono({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1600);
  const cx = 240,
    cy = 150,
    R = 110;
  const v = Array.from({ length: 6 }, (_, i) => [cx + R * Math.cos((i * Math.PI) / 3), cy + R * Math.sin((i * Math.PI) / 3)]);
  const a = R * Math.cos(Math.PI / 6);
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Hexágono regular con su apotema">
      <path d={`M${v.map((p) => p.join(",")).join(" L")} Z`} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2.4} />
      {v.map(([x, y], i) => (
        <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={C.curve} strokeOpacity={0.5 * k} />
      ))}
      <path d={`M${cx},${cy} L${v[1]!.join(",")} L${v[2]!.join(",")} Z`} fill={`${C.secant}44`} opacity={k} />
      <line x1={cx} y1={cy} x2={cx} y2={cy + a} stroke={C.derivative} strokeWidth={2.4} />
      <text x={cx + 8} y={cy + a / 2 + 6} fontSize={16} fill={C.derivative}>
        3,46
      </text>
      <text x={cx} y={cy + a + 22} textAnchor="middle" fontSize={16} fill={C.curve}>
        4
      </text>
    </svg>
  );
}

/** Ortoedro 5 × 3 × 4 con las tres caras distintas coloreadas. */
function Caja({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 34,
    x0 = 110,
    y0 = 120;
  const w = 5 * u,
    h = 4 * u,
    dx = 3 * u * 0.6,
    dy = -3 * u * 0.6;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Ortoedro de 5 por 3 por 4">
      <path d={`M${x0},${y0} h${w} v${h} h${-w} Z`} fill={`${C.tangent}${k > 0 ? "55" : "18"}`} stroke={C.ink} strokeWidth={2} />
      <path d={`M${x0},${y0} l${dx},${dy} h${w} l${-dx},${-dy} Z`} fill={`${C.curve}${k > 0 ? "55" : "18"}`} stroke={C.ink} strokeWidth={2} />
      <path d={`M${x0 + w},${y0} l${dx},${dy} v${h} l${-dx},${-dy} Z`} fill={`${C.secant}${k > 0 ? "55" : "18"}`} stroke={C.ink} strokeWidth={2} />
      <text x={x0 + w / 2} y={y0 + h + 22} textAnchor="middle" fontSize={16} fill={C.ink}>
        5
      </text>
      <text x={x0 - 10} y={y0 + h / 2 + 6} textAnchor="end" fontSize={16} fill={C.ink}>
        4
      </text>
      <text x={x0 + w + dx / 2 + 14} y={y0 + h + dy / 2 + 14} fontSize={16} fill={C.ink}>
        3
      </text>
      <g opacity={k}>
        <text x={x0 + w / 2} y={y0 + h / 2 + 6} textAnchor="middle" fontSize={18} fill={C.tangent}>
          20
        </text>
        <text x={x0 + w / 2 + dx / 2} y={y0 + dy / 2 + 6} textAnchor="middle" fontSize={16} fill={C.curve}>
          15
        </text>
        <text x={x0 + w + dx / 2} y={y0 + h / 2 + dy / 2 + 6} textAnchor="middle" fontSize={16} fill={C.secant}>
          12
        </text>
      </g>
    </svg>
  );
}

/** Pirámide cuadrangular con la apotema de una cara. */
function Piramide({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const A = [130, 240],
    B = [310, 240],
    Cc = [370, 190],
    D = [190, 190],
    T = [250, 50];
  const p = (...pts: number[][]) => `M${pts.map((q) => q.join(",")).join(" L")} Z`;
  const M = [(A[0]! + B[0]!) / 2, A[1]!];
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Pirámide de base cuadrada">
      <path d={p(A, B, T)} fill={`${C.curve}${k > 0 ? "55" : "22"}`} stroke={C.ink} strokeWidth={2} />
      <path d={p(B, Cc, T)} fill={`${C.curve}${k > 0 ? "44" : "18"}`} stroke={C.ink} strokeWidth={2} />
      <path d={p(A, B, Cc, D)} fill="none" stroke={C.ink} strokeWidth={1.4} strokeDasharray="5 4" />
      <line x1={T[0]} y1={T[1]} x2={D[0]} y2={D[1]} stroke={C.ink} strokeDasharray="5 4" />
      <line x1={T[0]} y1={T[1]} x2={M[0]} y2={M[1]} stroke={C.derivative} strokeWidth={2.4} />
      <text x={M[0]! + 8} y={150} fontSize={16} fill={C.derivative}>
        5
      </text>
      <text x={M[0]} y={M[1]! + 22} textAnchor="middle" fontSize={16} fill={C.ink}>
        6
      </text>
    </svg>
  );
}

/** Cilindro que se desenrolla en un rectángulo de 6π × 10 y dos círculos. */
function Cilindro({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  const r = 30,
    h = 150,
    x0 = 70,
    y0 = 60;
  const W = 2 * Math.PI * r;
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Cilindro desenrollado">
      <g>
        <ellipse cx={x0 + r} cy={y0} rx={r} ry={10} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={1.8} />
        <path d={`M${x0},${y0} v${h} a${r},10 0 0 0 ${2 * r},0 v${-h}`} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.8} />
      </g>
      <g opacity={k}>
        <rect x={x0 + 120} y={y0} width={W} height={h} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
        <circle cx={x0 + 170 + W} cy={y0 + 35} r={r} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
        <circle cx={x0 + 170 + W} cy={y0 + h - 35} r={r} fill={`${C.tangent}33`} stroke={C.tangent} strokeWidth={2} />
        <g aria-label="2π · 3">
          <text x={x0 + 120 + W / 2 - 14} y={y0 + h + 24} textAnchor="end" fontSize={16} fill={C.curve}>
            2
          </text>
          <HandSvgGlyph glyph="pi" x={x0 + 120 + W / 2 - 6} y={y0 + h + 24} size={16} color={C.curve} anchor="middle" />
          <text x={x0 + 120 + W / 2 + 2} y={y0 + h + 24} textAnchor="start" fontSize={16} fill={C.curve}>
            · 3
          </text>
        </g>
        <text x={x0 + 112} y={y0 + h / 2 + 6} textAnchor="end" fontSize={16} fill={C.curve}>
          10
        </text>
      </g>
    </svg>
  );
}

/** Cono con el triángulo radio-altura-generatriz. */
function Cono({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const u = 45,
    cx = 240,
    by = 240;
  const top = by - 4 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Cono de radio 3 y altura 4">
      <ellipse cx={cx} cy={by} rx={3 * u} ry={22} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${cx - 3 * u},${by} L${cx},${top} L${cx + 3 * u},${by}`} fill="none" stroke={C.ink} strokeWidth={2} />
      <line x1={cx} y1={by} x2={cx} y2={top} stroke={C.muted} strokeDasharray="5 4" />
      <line x1={cx} y1={by} x2={cx + 3 * u} y2={by} stroke={C.muted} strokeDasharray="5 4" />
      <text x={cx - 8} y={(by + top) / 2} textAnchor="end" fontSize={16} fill={C.muted}>
        4
      </text>
      <text x={cx + 1.5 * u} y={by + 18} textAnchor="middle" fontSize={16} fill={C.muted}>
        3
      </text>
      <path d={`M${cx},${by} L${cx},${top} L${cx + 3 * u},${by} Z`} fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={2.4} opacity={k} />
      <text x={cx + 1.5 * u + 16} y={(by + top) / 2 - 8} fontSize={18} fill={C.derivative} opacity={k}>
        g = 5
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Cubo, Hexagono, Caja, Piramide, Cilindro, Cono];

export default function CuerposEjercicios() {
  return (
    <ExerciseNotebook id="e2e-cuerpos" title="Cuerpos geométricos" level="2.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as CUERPOS2_EJERCICIOS };
