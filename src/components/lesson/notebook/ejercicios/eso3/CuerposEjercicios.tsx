"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 3.º ESO · 10 Cuerpos geométricos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "El octaedro",
    level: "basico",
    lesson: 1,
    statement: <p>Cuenta las caras, los vértices y las aristas de un octaedro regular y comprueba la fórmula de Euler.</p>,
    datos: true,
    steps: [
      { tex: String.raw`C = 8`, say: "Contamos las caras: cuatro triángulos arriba y cuatro abajo." },
      { tex: String.raw`V = 6 \qquad A = 12`, say: "Contamos los vértices, uno arriba, uno abajo y cuatro en el ecuador, y las aristas, cuatro arriba, cuatro abajo y cuatro en el ecuador.", fig: { from: 0 } },
      { tex: String.raw`C + V = A + 2 \qquad 8 + 6 = 12 + 2`, say: "Comprobamos la fórmula de Euler: las dos partes valen 14." },
    ],
    answer: "8 caras, 6 vértices y 12 aristas; 8 + 6 = 12 + 2",
  },
  {
    title: "Superficie de un prisma hexagonal",
    level: "basico",
    lesson: 3,
    statement: (
      <p>Un prisma hexagonal regular tiene 4 cm de arista de la base, 3,46 cm de apotema de la base y 10 cm de altura. Calcula su área total.</p>
    ),
    steps: [
      { tex: String.raw`A_L = 6 \cdot 4 \cdot 10 = 240`, say: "Calculamos el área lateral: seis rectángulos de 4 por 10." },
      { tex: String.raw`A_B = \frac{24 \cdot 3{,}46}{2} = 41{,}52`, say: "Calculamos cada base, un hexágono: perímetro por apotema entre dos." },
      { tex: String.raw`A_T = 240 + 2 \cdot 41{,}52 = 323{,}04`, say: "Sumamos el área lateral y las dos bases." },
    ],
    answer: "El área total es 323,04 cm²",
  },
  {
    title: "Tronco de cono",
    level: "medio",
    lesson: 4,
    statement: <p>Un tronco de cono tiene radios de 5 cm y 2 cm y 4 cm de altura. Calcula su área total.</p>,
    datos: true,
    steps: [
      { tex: String.raw`g = \sqrt{4^2 + (5 - 2)^2} = \sqrt{25} = 5`, say: "Calculamos la generatriz con Pitágoras: los catetos son la altura y la diferencia de radios.", fig: { from: 0 } },
      { tex: String.raw`A_L = \pi\,(R + r)\,g = \pi \cdot 7 \cdot 5 = 35\pi`, say: "Calculamos el área lateral del tronco." },
      { tex: String.raw`A_B = \pi \cdot 5^2 + \pi \cdot 2^2 = 29\pi`, say: "Calculamos las dos bases, que son círculos distintos." },
      { tex: String.raw`A_T = 64\pi \approx 201{,}06`, say: "Sumamos y redondeamos." },
    ],
    answer: "El área total es 64π cm², unos 201,06 cm²",
    answerTex: String.raw`A_T = 64\pi \approx 201{,}06\ \text{cm}^2`,
  },
  {
    title: "Volumen de un cono",
    level: "medio",
    lesson: 7,
    statement: <p>Calcula el volumen de un cucurucho con forma de cono de 3 cm de radio y 8 cm de altura.</p>,
    steps: [
      { tex: String.raw`V = \frac{\pi r^2 h}{3}`, say: "Escribimos la fórmula: un tercio del cilindro de la misma base y altura." },
      { tex: String.raw`V = \frac{\pi \cdot 9 \cdot 8}{3} = 24\pi`, say: "Sustituimos y simplificamos." },
      { tex: String.raw`24\pi \approx 75{,}40`, say: "Redondeamos a las centésimas." },
    ],
    answer: "El volumen es 24π cm³, unos 75,40 cm³",
    answerTex: String.raw`V = 24\pi \approx 75{,}40\ \text{cm}^3`,
  },
  {
    title: "La esfera",
    level: "reto",
    statement: <p>Calcula la superficie y el volumen de una esfera de 6 cm de radio.</p>,
    steps: [
      { tex: String.raw`S = 4\pi r^2 = 4\pi \cdot 36 = 144\pi \approx 452{,}39`, say: "Calculamos la superficie: cuatro círculos máximos." },
      { tex: String.raw`V = \frac{4}{3}\pi r^3 = \frac{4}{3}\pi \cdot 216 = 288\pi`, say: "Calculamos el volumen: el radio al cubo es 216, y 4 · 216 : 3 = 288." },
      { tex: String.raw`288\pi \approx 904{,}78`, say: "Redondeamos." },
    ],
    answer: "Superficie 144π cm² y volumen 288π cm³",
    answerTex: String.raw`S = 144\pi \approx 452{,}39\ \text{cm}^2 \qquad V = 288\pi \approx 904{,}78\ \text{cm}^3`,
  },
  {
    title: "Husos horarios",
    level: "reto",
    lesson: 9,
    statement: (
      <p>
        En Madrid (huso +1) son las 12:00. ¿Qué hora es en una ciudad situada a 75° de longitud oeste, si usa la hora de su
        huso?
      </p>
    ),
    steps: [
      { tex: String.raw`360^{\circ} : 24 = 15^{\circ}`, say: "Repartimos los 360 grados entre 24 husos: 15 grados cada uno." },
      { tex: String.raw`75^{\circ} : 15^{\circ} = 5`, say: "Dividimos la longitud entre 15: la ciudad está en el huso −5, al oeste de Greenwich.", fig: { from: 0 } },
      { tex: String.raw`(+1) - (-5) = 6`, say: "Contamos los husos entre Madrid y la ciudad: 6.", note: "Hacia el oeste es más temprano, porque el sol sale antes por el este." },
      { tex: String.raw`12 - 6 = 6`, say: "Restamos 6 horas." },
    ],
    answer: "Son las 6:00",
  },
];

/** Octaedro: pirámide doble sobre un cuadrado en perspectiva. */
function Octaedro({ beat }: { beat: number }) {
  const T = [240, 30],
    B = [240, 270];
  const eq = [
    [150, 160],
    [215, 185],
    [330, 160],
    [265, 135],
  ];
  const hidden = (i: number) => i === 3;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Octaedro regular">
      <path d={`M${T.join(",")} L${eq[0]!.join(",")} L${eq[1]!.join(",")} Z`} fill={`${C.curve}33`} />
      <path d={`M${T.join(",")} L${eq[1]!.join(",")} L${eq[2]!.join(",")} Z`} fill={`${C.curve}44`} />
      <path d={`M${B.join(",")} L${eq[0]!.join(",")} L${eq[1]!.join(",")} Z`} fill={`${C.curve}22`} />
      <path d={`M${B.join(",")} L${eq[1]!.join(",")} L${eq[2]!.join(",")} Z`} fill={`${C.curve}2a`} />
      {eq.map((p, i) => {
        const q = eq[(i + 1) % 4]!;
        const back = hidden(i) || hidden((i + 1) % 4);
        return <line key={`e${i}`} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={C.ink} strokeWidth={beat >= 2 ? 2.6 : 1.8} strokeDasharray={back ? "5 4" : undefined} />;
      })}
      {eq.map((p, i) => (
        <g key={`v${i}`}>
          <line x1={T[0]} y1={T[1]} x2={p[0]} y2={p[1]} stroke={C.ink} strokeWidth={beat >= 2 ? 2.6 : 1.8} strokeDasharray={hidden(i) ? "5 4" : undefined} />
          <line x1={B[0]} y1={B[1]} x2={p[0]} y2={p[1]} stroke={C.ink} strokeWidth={beat >= 2 ? 2.6 : 1.8} strokeDasharray={hidden(i) ? "5 4" : undefined} />
        </g>
      ))}
      <Show at={2} beat={beat}>
        {[T, B, ...eq].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={6} fill={C.derivative} stroke="#fffef7" strokeWidth={2} />
        ))}
      </Show>
    </svg>
  );
}

/** Tronco de cono con el triángulo de la generatriz. */
function Tronco({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const u = 34,
    cx = 220,
    by = 240,
    top = by - 4 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Tronco de cono de radios 5 y 2">
      <ellipse cx={cx} cy={by} rx={5 * u} ry={20} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.8} />
      <ellipse cx={cx} cy={top} rx={2 * u} ry={9} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={1.8} />
      <line x1={cx - 5 * u} y1={by} x2={cx - 2 * u} y2={top} stroke={C.ink} strokeWidth={1.8} />
      <line x1={cx + 5 * u} y1={by} x2={cx + 2 * u} y2={top} stroke={C.ink} strokeWidth={1.8} />
      <line x1={cx} x2={cx + 5 * u} y1={by} y2={by} stroke={C.muted} strokeDasharray="4 4" />
      <line x1={cx} x2={cx + 2 * u} y1={top} y2={top} stroke={C.muted} strokeDasharray="4 4" />
      <text x={cx + 2.5 * u} y={by + 18} textAnchor="middle" fontSize={15} fill={C.muted}>
        5
      </text>
      <text x={cx + u} y={top - 14} textAnchor="middle" fontSize={15} fill={C.muted}>
        2
      </text>
      <g opacity={k}>
        <path d={`M${cx + 2 * u},${top} V${by} H${cx + 5 * u} Z`} fill={`${C.derivative}22`} stroke={C.derivative} strokeWidth={2.2} />
        <text x={cx + 2 * u - 8} y={(by + top) / 2} textAnchor="end" fontSize={15} fill={C.derivative}>
          4
        </text>
        <text x={cx + 3.5 * u} y={by - 8} textAnchor="middle" fontSize={15} fill={C.derivative}>
          3
        </text>
        <text x={cx + 3.5 * u + 18} y={(by + top) / 2 - 6} fontSize={17} fill={C.derivative}>
          g = 5
        </text>
      </g>
    </svg>
  );
}

/** Franja de husos de 15° desde Greenwich hacia el oeste. */
function Husos({ beat }: { beat: number }) {
  const n = Math.round(useTween(beat >= 2 ? 5 : 0, beat, 1600));
  const w = 56,
    x0 = 400,
    y0 = 80;
  return (
    <svg className="nb-graph" viewBox="0 0 480 230" role="img" aria-label="Husos horarios al oeste de Greenwich">
      {Array.from({ length: 7 }, (_, i) => {
        const x = x0 - i * w;
        const on = i >= 1 && i <= n;
        return (
          <g key={i}>
            <rect x={x - w / 2} y={y0} width={w} height={70} fill={i === 0 ? `${C.tangent}33` : on ? `${C.curve}33` : "#fffef7"} stroke={C.ink} strokeWidth={1.2} />
            <text x={x} y={y0 + 42} textAnchor="middle" fontSize={16} fill={i === 0 ? C.tangent : C.curve}>
              {i === 0 ? "0" : `−${i}`}
            </text>
          </g>
        );
      })}
      <text x={x0} y={y0 - 12} textAnchor="middle" fontSize={14} fill={C.tangent}>
        Greenwich
      </text>
      <text x={x0 - 5 * w} y={y0 + 96} textAnchor="middle" fontSize={15} fill={C.derivative} opacity={n >= 5 ? 1 : 0}>
        75° O
      </text>
      <text x={x0 - 3 * w} y={y0 - 12} textAnchor="middle" fontSize={14} fill={C.muted}>
        oeste: más temprano
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Octaedro, null, Tronco, null, null, Husos];

export default function CuerposEjercicios() {
  return (
    <ExerciseNotebook id="e3e-cuerpos" title="Cuerpos geométricos" level="3.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as CUERPOS3_EJERCICIOS };
