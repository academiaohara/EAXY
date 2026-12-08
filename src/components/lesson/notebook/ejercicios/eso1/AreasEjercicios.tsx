"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 13 Áreas y perímetros: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "El rectángulo",
    level: "basico",
    lesson: 1,
    statement: <p>Un rectángulo mide 8 cm de base y 5 cm de altura. Calcula su área y su perímetro.</p>,
    steps: [
      { tex: String.raw`A = 8 \cdot 5 = 40`, say: "Contamos los cuadraditos de 1 cm² que caben: 5 filas de 8.", fig: { from: 0 } },
      { tex: String.raw`P = 8 + 5 + 8 + 5 = 26`, say: "Calculamos el perímetro sumando los cuatro lados.", fig: { from: 1 } },
    ],
    answer: "Área 40 cm² y perímetro 26 cm",
  },
  {
    title: "El triángulo",
    level: "basico",
    lesson: 2,
    statement: <p>Calcula el área de un triángulo de 10 cm de base y 6 cm de altura.</p>,
    steps: [
      { say: "Vemos el triángulo como la mitad de un rectángulo con su misma base y su misma altura.", fig: { from: 0 } },
      { tex: String.raw`A = \frac{b \cdot h}{2} = \frac{10 \cdot 6}{2} = 30`, say: "Multiplicamos base por altura y dividimos entre 2." },
    ],
    answer: "El área es 30 cm²",
  },
  {
    title: "El romboide",
    level: "medio",
    lesson: 1,
    statement: <p>Un romboide tiene 9 cm de base y 4 cm de altura. ¿Cuál es su área?</p>,
    steps: [
      { say: "Cortamos el triángulo de un lado y lo pasamos al otro: sale un rectángulo.", fig: { from: 0 } },
      { tex: String.raw`A = b \cdot h = 9 \cdot 4 = 36`, say: "Multiplicamos base por altura, que son las mismas que las del romboide." },
    ],
    answer: "El área es 36 cm²",
  },
  {
    title: "El trapecio",
    level: "medio",
    lesson: 1,
    statement: <p>Un trapecio tiene bases de 12 cm y 6 cm, y 5 cm de altura. Calcula su área.</p>,
    steps: [
      { say: "Colocamos otro trapecio igual dado la vuelta: juntos forman un romboide.", fig: { from: 0 } },
      { tex: String.raw`(12 + 6) \cdot 5 = 90`, say: "Calculamos el área del romboide: su base es la suma de las dos bases." },
      { tex: String.raw`A = \frac{(B + b) \cdot h}{2} = \frac{90}{2} = 45`, say: "Tomamos la mitad, que es el trapecio." },
    ],
    answer: "El área es 45 cm²",
  },
  {
    title: "El círculo",
    level: "reto",
    lesson: 4,
    statement: String.raw`Calcula el área y la longitud de un círculo de 3 cm de radio (usa $\pi = 3{,}14$).`,
    steps: [
      { tex: String.raw`A = \pi \cdot r^2 = 3{,}14 \cdot 9 = 28{,}26`, say: "Calculamos el área: pi por el radio al cuadrado.", fig: { from: 0 } },
      { tex: String.raw`L = 2 \cdot \pi \cdot r = 2 \cdot 3{,}14 \cdot 3 = 18{,}84`, say: "Calculamos la longitud, que es el borde de la figura.", note: "No hay que confundirla con el área: la longitud se mide en cm y el área en cm²." },
    ],
    answer: "Área 28,26 cm² y longitud 18,84 cm",
  },
  {
    title: "Una figura compuesta",
    level: "reto",
    statement: <p>Una habitación tiene forma de L: es un rectángulo de 10 m × 8 m al que le falta una esquina de 4 m × 3 m. ¿Cuál es su superficie?</p>,
    datos: true,
    steps: [
      { tex: String.raw`10 \cdot 8 = 80`, say: "Calculamos el área del rectángulo completo." },
      { tex: String.raw`4 \cdot 3 = 12`, say: "Calculamos la esquina que falta.", fig: { from: 0 } },
      { tex: String.raw`80 - 12 = 68`, say: "Restamos la esquina al rectángulo." },
    ],
    answer: "La habitación tiene 68 m²",
  },
];

/** Rectángulo de 8 × 5: se rellena de cuadraditos y después se recorre el borde. */
function Rectangulo({ beat }: { beat: number }) {
  const cells = Math.round(useTween(beat >= 1 ? 40 : 0, beat, 1600));
  const lap = useTween(beat >= 2 ? 1 : 0, beat, 1500);
  const u = 36,
    x = 96,
    y = 40;
  const per = 2 * (8 + 5) * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Rectángulo de 8 por 5">
      {Array.from({ length: cells }, (_, k) => (
        <rect key={k} x={x + (k % 8) * u + 1} y={y + Math.floor(k / 8) * u + 1} width={u - 2} height={u - 2} fill={`${C.curve}44`} />
      ))}
      <rect x={x} y={y} width={8 * u} height={5 * u} fill="none" stroke={C.ink} strokeWidth={2} />
      <rect x={x} y={y} width={8 * u} height={5 * u} fill="none" stroke={C.derivative} strokeWidth={4} strokeDasharray={`${per * lap} ${per}`} />
      <text x={x + 4 * u} y={y + 5 * u + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        8 cm
      </text>
      <text x={x - 10} y={y + 2.5 * u + 6} textAnchor="end" fontSize={17} fill={C.ink}>
        5 cm
      </text>
    </svg>
  );
}

/** El triángulo y el rectángulo que lo contiene. */
function Triangulo({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1300);
  const x = 90,
    y = 50,
    w = 300,
    h = 180;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Triángulo, mitad de un rectángulo">
      <rect x={x} y={y} width={w} height={h} fill={`${C.muted}11`} stroke={C.muted} strokeDasharray="6 4" opacity={t} />
      <path d={`M${x},${y + h} L${x + w},${y + h} L${x + w * 0.35},${y} z`} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2} />
      <line x1={x + w * 0.35} x2={x + w * 0.35} y1={y} y2={y + h} stroke={C.secant} strokeDasharray="4 4" />
      <text x={x + w / 2} y={y + h + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        b = 10
      </text>
      <text x={x + w * 0.35 + 8} y={y + h / 2} fontSize={17} fill={C.secant}>
        h = 6
      </text>
      <Show at={1} beat={beat}>
        <text x={x + w * 0.85} y={y + h * 0.35} textAnchor="middle" fontSize={16} fill={C.muted}>
          la otra mitad
        </text>
      </Show>
    </svg>
  );
}

/** Romboide: el triángulo de la izquierda se desliza a la derecha. */
function Romboide({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const x = 70,
    y = 70,
    u = 32,
    off = 2.5 * u;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Romboide convertido en rectángulo">
      <path d={`M${x + off},${y + 4 * u} L${x + 9 * u},${y + 4 * u} L${x + 9 * u + off},${y} L${x + off},${y} z`} fill={`${C.curve}44`} />
      <path
        d={`M${x},${y + 4 * u} L${x + off},${y + 4 * u} L${x + off},${y} z`}
        transform={`translate(${9 * u * t},0)`}
        fill={`${C.secant}66`}
        stroke={C.secant}
        strokeWidth={1.6}
      />
      <path d={`M${x},${y + 4 * u} L${x + 9 * u},${y + 4 * u} L${x + 9 * u + off},${y} L${x + off},${y} z`} fill="none" stroke={C.ink} strokeWidth={2} opacity={1 - t * 0.6} />
      <text x={x + off + 4.5 * u} y={y + 4 * u + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        b = 9
      </text>
      <text x={x + off - 8} y={y + 2 * u} textAnchor="end" fontSize={17} fill={C.ink}>
        h = 4
      </text>
    </svg>
  );
}

/** Dos trapecios iguales forman un romboide. */
function Trapecio({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1600);
  const u = 18,
    x = 30,
    y = 60,
    h = 5 * u;
  const B = 12 * u,
    b = 6 * u,
    s = (B - b) / 2;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Dos trapecios forman un romboide">
      <path d={`M${x},${y + h} h${B} l${-(B - b - s)},${-h} h${-b} z`} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2} />
      <path
        d={`M${x + B},${y + h} h${b} l${B - b - s},${-h} h${-B} z`}
        fill={`${C.secant}44`}
        stroke={C.secant}
        strokeWidth={2}
        opacity={t}
        transform={`translate(${40 * (1 - t)},${-30 * (1 - t)})`}
      />
      <text x={x + B / 2} y={y + h + 24} textAnchor="middle" fontSize={16} fill={C.curve}>
        12
      </text>
      <text x={x + s + b / 2} y={y - 8} textAnchor="middle" fontSize={16} fill={C.curve}>
        6
      </text>
      <Show at={1} beat={beat}>
        <text x={x + B + b / 2} y={y + h + 24} textAnchor="middle" fontSize={16} fill={C.secant}>
          6
        </text>
        <text x={x + (B + b) / 2 + 20} y={y + h + 56} textAnchor="middle" fontSize={18} fill={C.derivative}>
          base del romboide: 12 + 6 = 18
        </text>
      </Show>
    </svg>
  );
}

/** Círculo de radio 3: se colorea el área y se marca el borde. */
function Circulo({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const r = 100;
  const L = 2 * Math.PI * r;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Círculo de radio 3">
      <circle cx={180} cy={140} r={r * t} fill={`${C.curve}44`} />
      <circle cx={180} cy={140} r={r} fill="none" stroke={C.derivative} strokeWidth={3} strokeDasharray={`${L * t} ${L}`} />
      <line x1={180} y1={140} x2={180 + r} y2={140} stroke={C.ink} strokeWidth={2} />
      <text x={180 + r / 2} y={132} textAnchor="middle" fontSize={17} fill={C.ink}>
        r = 3
      </text>
      <Show at={1} beat={beat}>
        <text x={310} y={110} fontSize={18} fill={C.curve}>
          área: lo de dentro
        </text>
        <text x={310} y={180} fontSize={18} fill={C.derivative}>
          longitud: el borde
        </text>
      </Show>
    </svg>
  );
}

/** Planta en L: rectángulo completo y la esquina que se quita. */
function PlantaL({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : 0, beat, 1300);
  const u = 22,
    x = 90,
    y = 30;
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Habitación en forma de L">
      <rect x={x} y={y} width={10 * u} height={8 * u} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2} />
      <rect x={x + 6 * u} y={y} width={4 * u} height={3 * u} fill="#fffef7" stroke={C.derivative} strokeWidth={2} strokeDasharray="6 4"  />
      <rect x={x + 6 * u} y={y} width={4 * u} height={3 * u} fill={`${C.derivative}55`} opacity={t} />
      <text x={x + 5 * u} y={y + 8 * u + 24} textAnchor="middle" fontSize={17} fill={C.ink}>
        10 m
      </text>
      <text x={x - 10} y={y + 4 * u + 6} textAnchor="end" fontSize={17} fill={C.ink}>
        8 m
      </text>
      <text x={x + 8 * u} y={y - 8} textAnchor="middle" fontSize={15} fill={C.derivative}>
        4 m
      </text>
      <text x={x + 10 * u + 8} y={y + 1.5 * u + 5} fontSize={15} fill={C.derivative}>
        3 m
      </text>
      <Show at={2} beat={beat}>
        <text x={x + 8 * u} y={y + 1.5 * u + 6} textAnchor="middle" fontSize={16} fill={C.derivative}>
          −12
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Rectangulo, Triangulo, Romboide, Trapecio, Circulo, PlantaL];

export default function AreasEjercicios() {
  return <ExerciseNotebook id="e1e-areas" title="Áreas y perímetros" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as AREAS_EJERCICIOS };
