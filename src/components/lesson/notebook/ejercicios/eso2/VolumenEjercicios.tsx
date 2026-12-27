"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 10 Medida del volumen: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Cambio de unidades",
    level: "basico",
    lesson: 1,
    statement: <p>Expresa 2,5 m³ en dm³ y en litros.</p>,
    steps: [
      { tex: String.raw`1\ \text{m}^3 = 10 \cdot 10 \cdot 10 = 1\,000\ \text{dm}^3`, say: "Contamos los decímetros que caben en cada arista del metro: 10.", fig: { from: 0 } },
      { tex: String.raw`2{,}5 \cdot 1\,000 = 2\,500\ \text{dm}^3`, say: "Multiplicamos por 1 000, que es lo que vale cada escalón en volumen." },
      { tex: String.raw`1\ \text{dm}^3 = 1\ \text{L}`, say: "Recordamos que un decímetro cúbico es justo un litro." },
    ],
    answer: "2,5 m³ son 2 500 dm³, es decir, 2 500 L",
  },
  {
    title: "Volumen de un ortoedro",
    level: "basico",
    lesson: 2,
    statement: <p>Calcula el volumen de una caja de 8 cm de largo, 5 cm de ancho y 3 cm de alto.</p>,
    steps: [
      { tex: String.raw`8 \cdot 5 = 40`, say: "Contamos los cubitos de 1 cm³ que caben en el suelo de la caja." },
      { tex: String.raw`40 \cdot 3 = 120\ \text{cm}^3`, say: "Multiplicamos por los 3 pisos.", fig: { from: 0 } },
    ],
    answer: "El volumen es 120 cm³",
  },
  {
    title: "Botellas de tres cuartos",
    level: "basico",
    lesson: 1,
    statement: String.raw`¿Cuántas botellas de $\frac{3}{4}$ de litro se pueden llenar con $0{,}45$ dam³ de agua?`,
    steps: [
      { tex: String.raw`0{,}45 \text{ dam}^3 = 450 \text{ m}^3`, say: "Pasamos a metros cúbicos: entre unidades de volumen se multiplica por 1 000." },
      { tex: String.raw`450 \text{ m}^3 = 450\,000 \text{ dm}^3 = 450\,000 \text{ L}`, say: "Un decímetro cúbico es un litro." },
      { tex: String.raw`450\,000 : 0{,}75 = 600\,000`, say: "Dividimos los litros entre lo que cabe en cada botella." },
    ],
    answer: "600 000 botellas",
  },
  {
    title: "Prisma de base triangular",
    level: "basico",
    lesson: 2,
    statement: "La base de un prisma recto es un triángulo rectángulo de catetos 12 cm y 15 cm. La altura del prisma es 2 dm. Halla su volumen.",
    steps: [
      { tex: String.raw`A_B = \frac{12 \cdot 15}{2} = 90 \text{ cm}^2`, say: "Calculamos el área de la base: en un triángulo rectángulo, los catetos son base y altura." },
      { tex: String.raw`2 \text{ dm} = 20 \text{ cm}`, say: "Pasamos la altura a centímetros, como los catetos." },
      { tex: String.raw`V = 90 \cdot 20 = 1\,800 \text{ cm}^3`, say: "Volumen del prisma: área de la base por altura." },
    ],
    answer: "El volumen es 1 800 cm³",
    answerTex: String.raw`V = 1\,800 \text{ cm}^3`,
  },
  {
    title: "Volumen de un cilindro",
    level: "medio",
    lesson: 2,
    statement: <p>Un bote cilíndrico tiene 5 cm de radio y 12 cm de altura. ¿Qué volumen tiene? ¿Cabe un litro?</p>,
    steps: [
      { tex: String.raw`A_B = \pi \cdot 5^2 = 25\pi\ \text{cm}^2`, say: "Calculamos el área de la base, como en el prisma." },
      { tex: String.raw`V = 25\pi \cdot 12 = 300\pi \approx 942{,}48\ \text{cm}^3`, say: "Multiplicamos por la altura, sustituimos pi y redondeamos.", fig: { from: 0 } },
      { say: "Comparamos con un litro, 1 000 cm³: no llega." },
    ],
    answer: "Unos 942,48 cm³; no cabe un litro",
    answerTex: String.raw`V = 300\pi \approx 942{,}48\ \text{cm}^3 < 1\,000\ \text{cm}^3`,
  },
  {
    title: "Volumen de una pirámide",
    level: "medio",
    lesson: 3,
    statement: <p>Una pirámide tiene una base cuadrada de 6 cm de lado y 10 cm de altura. Calcula su volumen.</p>,
    steps: [
      { tex: String.raw`A_B = 6^2 = 36\ \text{cm}^2`, say: "Calculamos el área de la base." },
      { tex: String.raw`V = \frac{A_B \cdot h}{3}`, say: "Escribimos la fórmula: un tercio del prisma.", note: "Hacen falta tres pirámides para llenar el prisma con la misma base y la misma altura.", fig: { from: 0 } },
      { tex: String.raw`V = \frac{36 \cdot 10}{3} = 120\ \text{cm}^3`, say: "Sustituimos." },
    ],
    answer: "El volumen es 120 cm³",
  },
  {
    title: "Un cono con dos unidades",
    level: "medio",
    lesson: 3,
    statement: "Halla el volumen de un cono de 6 dm de radio de la base y 15 cm de altura.",
    steps: [
      { tex: String.raw`6 \text{ dm} = 60 \text{ cm}`, say: "Ojo: el radio está en decímetros y la altura en centímetros. Pasamos todo a centímetros." },
      { tex: String.raw`A_B = \pi \cdot 60^2 = 3\,600\pi \text{ cm}^2`, say: "Calculamos el área del círculo de la base." },
      { tex: String.raw`V = \frac{3\,600\pi \cdot 15}{3} = 18\,000\pi \approx 56\,548{,}67 \text{ cm}^3`, say: "El cono es un tercio del cilindro con la misma base y altura." },
    ],
    answer: "Unos 56 548,67 cm³ (unos 56,5 litros)",
    answerTex: String.raw`V = 18\,000\pi \approx 56\,548{,}67 \text{ cm}^3`,
  },
  {
    title: "Volumen de una esfera",
    level: "reto",
    lesson: 4,
    statement: <p>Calcula el volumen de una pelota de 3 cm de radio.</p>,
    steps: [
      { tex: String.raw`V = \frac{4}{3}\pi r^3`, say: "Escribimos la fórmula de la esfera." },
      { tex: String.raw`V = \frac{4}{3}\pi \cdot 27 = 36\pi`, say: "Sustituimos: el radio al cubo es 27, y 4 · 27 : 3 = 36." },
      { tex: String.raw`36\pi \approx 113{,}10\ \text{cm}^3`, say: "Redondeamos a las centésimas." },
    ],
    answer: "El volumen es 36π cm³, unos 113,10 cm³",
    answerTex: String.raw`V = 36\pi \approx 113{,}10\ \text{cm}^3`,
  },
  {
    title: "Llenar la piscina",
    level: "reto",
    lesson: 5,
    statement: (
      <p>Una piscina mide 10 m de largo, 4 m de ancho y 1,5 m de profundidad. Se llena hasta el 80 %. ¿Cuántos litros de agua tiene?</p>
    ),
    datos: true,
    steps: [
      { tex: String.raw`V = 10 \cdot 4 \cdot 1{,}5 = 60\ \text{m}^3`, say: "Calculamos el volumen de la piscina entera." },
      { tex: String.raw`0{,}80 \cdot 60 = 48\ \text{m}^3`, say: "Tomamos el 80 %, que es lo que se llena.", fig: { from: 0 } },
      { tex: String.raw`48\ \text{m}^3 = 48\,000\ \text{dm}^3 = 48\,000\ \text{L}`, say: "Pasamos a decímetros cúbicos, que son litros." },
    ],
    answer: "Tiene 48 000 L de agua",
  },
  {
    title: "Cilindro, esfera y cono",
    level: "reto",
    lesson: 4,
    statement: "Un cilindro de 10 cm de radio y 20 cm de altura contiene justo una esfera. Comprueba que el volumen del cilindro es la suma del de la esfera y el de un cono con la misma base y altura que el cilindro.",
    steps: [
      { tex: String.raw`V_{\text{cil}} = \pi \cdot 10^2 \cdot 20 = 2\,000\pi`, say: "Calculamos el volumen del cilindro." },
      { tex: String.raw`V_{\text{esf}} = \frac{4}{3}\pi \cdot 10^3 = \frac{4\,000\pi}{3}`, say: "La esfera tiene el mismo radio, 10 cm." },
      { tex: String.raw`V_{\text{cono}} = \frac{\pi \cdot 10^2 \cdot 20}{3} = \frac{2\,000\pi}{3}`, say: "El cono es un tercio del cilindro." },
      { tex: String.raw`\frac{4\,000\pi}{3} + \frac{2\,000\pi}{3} = \frac{6\,000\pi}{3} = 2\,000\pi`, say: "Sumamos esfera y cono: coincide con el cilindro." },
    ],
    answer: "Esfera + cono = 2 000π cm³ = cilindro",
    answerTex: String.raw`\frac{4\,000\pi}{3} + \frac{2\,000\pi}{3} = 2\,000\pi`,
  },
  {
    title: "Canicas en el vaso",
    level: "reto",
    lesson: 5,
    statement: "Un vaso mide por dentro 9 cm de diámetro y 10 cm de altura, y está medio lleno de agua. Echamos 50 canicas de 2 cm de diámetro. ¿Se derrama el agua?",
    steps: [
      { tex: String.raw`V_{\text{vaso}} = \pi \cdot 4{,}5^2 \cdot 10 = 202{,}5\pi \approx 636{,}17 \text{ cm}^3`, say: "Calculamos el volumen del vaso, un cilindro de radio 4,5 cm." },
      { tex: String.raw`636{,}17 : 2 \approx 318{,}09 \text{ cm}^3`, say: "Está medio lleno: queda libre la mitad." },
      { tex: String.raw`50 \cdot \frac{4}{3}\pi \cdot 1^3 = \frac{200\pi}{3} \approx 209{,}44 \text{ cm}^3`, say: "Calculamos el volumen de las 50 canicas, esferas de radio 1 cm." },
      { tex: String.raw`209{,}44 < 318{,}09`, say: "Comparamos: las canicas ocupan menos que el hueco libre." },
    ],
    answer: "No se derrama: las canicas ocupan unos 209 cm³ y hay unos 318 cm³ libres",
  },
];

/** Cubo de 1 m³ con su cara partida en 10 × 10 decímetros. */
function MetroCubico({ beat }: { beat: number }) {
  const k = useTween(beat >= 1 ? 1 : 0, beat, 1400);
  const s = 180,
    d = 70,
    x0 = 130,
    y0 = 100;
  const n = Math.round(k * 9);
  return (
    <svg className="nb-graph" viewBox="0 0 480 310" role="img" aria-label="Metro cúbico partido en decímetros">
      <path d={`M${x0},${y0} l${d},${-d} h${s} l${-d},${d} Z`} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${x0 + s},${y0} l${d},${-d} v${s} l${-d},${d} Z`} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={1.8} />
      <rect x={x0} y={y0} width={s} height={s} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.8} />
      {Array.from({ length: n }, (_, i) => (
        <g key={i} stroke={C.curve} strokeOpacity={0.55}>
          <line x1={x0 + ((i + 1) * s) / 10} x2={x0 + ((i + 1) * s) / 10} y1={y0} y2={y0 + s} />
          <line x1={x0} x2={x0 + s} y1={y0 + ((i + 1) * s) / 10} y2={y0 + ((i + 1) * s) / 10} />
          <line x1={x0 + ((i + 1) * s) / 10} x2={x0 + ((i + 1) * s) / 10 + d} y1={y0} y2={y0 - d} />
        </g>
      ))}
      <text x={x0 + s / 2} y={y0 + s + 24} textAnchor="middle" fontSize={16} fill={C.ink}>
        1 m = 10 dm
      </text>
    </svg>
  );
}

/** Caja de 8 × 5 que se llena por pisos de cubitos. */
function Pisos({ beat }: { beat: number }) {
  const floors = useTween(beat >= 2 ? 3 : 1, beat, 1800);
  const u = 26,
    dx = 0.55 * u,
    dy = -0.55 * u,
    x0 = 70,
    y0 = 250;
  const shown = Math.ceil(floors - 0.01);
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Caja de 8 por 5 por 3 llena de cubitos">
      {Array.from({ length: shown }, (_, f) => {
        const y = y0 - f * u;
        const op = Math.min(1, floors - f);
        return (
          <g key={f} opacity={op}>
            <path d={`M${x0},${y} h${8 * u} l${5 * dx},${5 * dy} h${-8 * u} Z`} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={1} />
            <rect x={x0} y={y - u} width={8 * u} height={u} fill={`${C.tangent}44`} stroke={C.tangent} strokeWidth={1.4} />
            {Array.from({ length: 7 }, (_, i) => (
              <line key={i} x1={x0 + (i + 1) * u} x2={x0 + (i + 1) * u} y1={y - u} y2={y} stroke={C.tangent} strokeOpacity={0.6} />
            ))}
            <path d={`M${x0 + 8 * u},${y - u} l${5 * dx},${5 * dy} v${u} l${-5 * dx},${-5 * dy} Z`} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.2} />
          </g>
        );
      })}
      <path
        d={`M${x0},${y0 - shown * u} l${5 * dx},${5 * dy} h${8 * u} l${-5 * dx},${-5 * dy} Z`}
        fill={`${C.tangent}33`}
        stroke={C.tangent}
        strokeWidth={1.4}
      />
      <text x={x0 + 4 * u} y={y0 + 22} textAnchor="middle" fontSize={16} fill={C.ink}>
        8
      </text>
      <text x={x0 + 8 * u + 5 * dx + 10} y={y0 + 5 * dy} fontSize={16} fill={C.ink}>
        5
      </text>
      <Show at={2} beat={beat}>
        <text x={x0 - 10} y={y0 - 1.5 * u} textAnchor="end" fontSize={16} fill={C.ink}>
          3
        </text>
      </Show>
    </svg>
  );
}

/** Bote cilíndrico que se llena. */
function Bote({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  const r = 70,
    h = 170,
    cx = 200,
    top = 60;
  const level = top + h - h * k;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Bote cilíndrico de radio 5 y altura 12">
      <path d={`M${cx - r},${level} V${top + h} a${r},16 0 0 0 ${2 * r},0 V${level}`} fill={`${C.curve}44`} />
      <ellipse cx={cx} cy={level} rx={r} ry={16} fill={`${C.curve}66`} opacity={k > 0.02 ? 1 : 0} />
      <ellipse cx={cx} cy={top} rx={r} ry={16} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${cx - r},${top} V${top + h} a${r},16 0 0 0 ${2 * r},0 V${top}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <line x1={cx} x2={cx + r} y1={top} y2={top} stroke={C.derivative} strokeWidth={2} />
      <text x={cx + r / 2} y={top - 8} textAnchor="middle" fontSize={15} fill={C.derivative}>
        5
      </text>
      <text x={cx + r + 12} y={top + h / 2} fontSize={15} fill={C.ink}>
        12
      </text>
    </svg>
  );
}

/** Prisma y pirámide con la misma base y altura: tres pirámides lo llenan. */
function TresPiramides({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  const fill = Math.round(k * 3);
  const x0 = 70,
    by = 250,
    w = 120,
    d = 50,
    h = 170;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="El prisma se llena con tres pirámides">
      {/* Prisma */}
      <rect x={x0} y={by - h} width={w} height={h} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${x0},${by - h} l${d},${-d * 0.6} h${w} l${-d},${d * 0.6} M${x0 + w + d},${by - h - d * 0.6} v${h} l${-d},${d * 0.6}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <rect x={x0} y={by - (h * fill) / 3} width={w} height={(h * fill) / 3} fill={`${C.secant}44`} />
      {/* Pirámide */}
      <path d={`M${290},${by} h${w} l${d / 2},${-d * 0.4} L${290 + w / 2 + d / 4},${by - h} Z`} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.8} />
      <line x1={290} y1={by} x2={290 + w / 2 + d / 4} y2={by - h} stroke={C.ink} strokeWidth={1.8} />
      <Show at={2} beat={beat}>
        <text x={x0 + w + d + 12} y={by - h / 2} fontSize={18} fill={C.secant}>
          {`${fill} de 3`}
        </text>
      </Show>
    </svg>
  );
}

/** Piscina con el agua hasta el 80 %. */
function Piscina({ beat }: { beat: number }) {
  const k = useTween(beat >= 2 ? 0.8 : 0, beat, 1600);
  const x0 = 50,
    y0 = 110,
    w = 300,
    h = 110,
    dx = 80,
    dy = -60;
  const water = h * k;
  return (
    <svg className="nb-graph" viewBox="0 0 480 270" role="img" aria-label="Piscina llena al 80 por ciento">
      <rect x={x0} y={y0 + h - water} width={w} height={water} fill={`${C.curve}55`} />
      <path d={`M${x0 + w},${y0 + h - water} l${dx},${dy} v${water} l${-dx},${-dy} Z`} fill={`${C.curve}66`} />
      <rect x={x0} y={y0} width={w} height={h} fill="none" stroke={C.ink} strokeWidth={2} />
      <path d={`M${x0},${y0} l${dx},${dy} h${w} l${-dx},${-dy} M${x0 + w + dx},${y0 + dy} v${h} l${-dx},${-dy}`} fill="none" stroke={C.ink} strokeWidth={2} />
      <text x={x0 + w / 2} y={y0 + h + 24} textAnchor="middle" fontSize={16} fill={C.ink}>
        10 m
      </text>
      <text x={x0 - 8} y={y0 + h / 2 + 6} textAnchor="end" fontSize={16} fill={C.ink}>
        1,5 m
      </text>
      <text x={x0 + w + dx / 2 + 12} y={y0 + h + dy / 2 + 14} fontSize={16} fill={C.ink}>
        4 m
      </text>
      <Show at={2} beat={beat}>
        <text x={x0 + w / 2} y={y0 + h - water / 2 + 6} textAnchor="middle" fontSize={18} fill={C.ink}>
          80 %
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  MetroCubico,
  Pisos,
  null,
  null,
  Bote,
  TresPiramides,
  null,
  null,
  Piscina,
  null,
  null,
];

export default function VolumenEjercicios() {
  return <ExerciseNotebook id="e2e-volumen" title="Medida del volumen" level="2.º de ESO" exercises={EXERCISES} figures={FIGURES} />;
}

export { EXERCISES as VOLUMEN2_EJERCICIOS };
