"use client";

import { C, curvedArrow } from "../../kit";
import { useTween } from "../../tween";
import { UnitTable } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

import { hsub } from "../../svg-sub";
/** 1.º ESO · 06 El sistema métrico decimal: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "De kilómetros a metros",
    level: "basico",
    lesson: 2,
    statement: <p>Pasa 3,5 km a metros.</p>,
    steps: [
      { tex: String.raw`1 \text{ km} = 1\,000 \text{ m}`, say: "Bajamos tres escalones de km a m: multiplicamos por 1 000." },
      { tex: String.raw`3{,}5 \cdot 1\,000 = 3\,500`, say: "Movemos la coma tres lugares a la derecha.", fig: { from: 0 } },
    ],
    answer: "3,5 km = 3 500 m",
  },
  {
    title: "De gramos a kilos",
    level: "basico",
    lesson: 4,
    statement: <p>Pasa 2 450 g a kilogramos.</p>,
    steps: [
      { tex: String.raw`1 \text{ kg} = 1\,000 \text{ g}`, say: "Subimos tres escalones de g a kg: dividimos entre 1 000." },
      { tex: String.raw`2\,450 : 1\,000 = 2{,}45`, say: "Movemos la coma tres lugares a la izquierda.", fig: { from: 0 } },
    ],
    answer: "2 450 g = 2,45 kg",
  },
  {
    title: "Vasos de una botella",
    level: "medio",
    lesson: 3,
    statement: <p>Una botella tiene 1,5 L de agua. ¿Cuántos vasos de 250 mL se pueden llenar?</p>,
    steps: [
      { tex: String.raw`1{,}5 \text{ L} = 1\,500 \text{ mL}`, say: "Pasamos todo a la misma unidad." },
      { tex: String.raw`1\,500 : 250 = 6`, say: "Repartimos la botella en vasos.", fig: { from: 0 } },
    ],
    answer: "Se llenan 6 vasos",
  },
  {
    title: "Unidades de superficie",
    level: "medio",
    lesson: 5,
    statement: <p>Pasa 3 m² a cm².</p>,
    steps: [
      {
        tex: String.raw`1 \text{ m}^2 = 100 \text{ dm}^2 = 10\,000 \text{ cm}^2`,
        say: "Multiplicamos por 100 en cada escalón, porque es superficie.",
        note: "Cada escalón de superficie es un cuadrado de 10 × 10 de la unidad siguiente.",
        fig: { from: 0 },
      },
      { tex: String.raw`3 \cdot 10\,000 = 30\,000`, say: "Lo aplicamos a los tres metros cuadrados." },
    ],
    answer: "3 m² = 30 000 cm²",
  },
  {
    title: "Sumar longitudes",
    level: "reto",
    lesson: 2,
    statement: <p>Calcula 2 km + 350 m + 4 hm y da el resultado en metros.</p>,
    steps: [
      { tex: String.raw`2 \text{ km} = 2\,000 \text{ m} \qquad 4 \text{ hm} = 400 \text{ m}`, say: "Pasamos todo a metros, porque solo se suman cantidades en la misma unidad." },
      { tex: String.raw`2\,000 + 350 + 400 = 2\,750`, say: "Sumamos.", fig: { from: 0 } },
    ],
    answer: "2 750 m",
  },
  {
    title: "El acuario",
    level: "reto",
    lesson: 3,
    statement: <p>Un acuario mide 50 cm de largo, 30 cm de ancho y 40 cm de alto. ¿Cuántos litros de agua caben?</p>,
    steps: [
      { tex: String.raw`50 \cdot 30 \cdot 40 = 60\,000 \text{ cm}^3`, say: "Calculamos el volumen de la caja: largo por ancho por alto." },
      { tex: String.raw`1 \text{ L} = 1 \text{ dm}^3 = 1\,000 \text{ cm}^3`, say: "Recordamos la equivalencia: un litro es un decímetro cúbico." },
      { tex: String.raw`60\,000 : 1\,000 = 60`, say: "Contamos cuántos litros caben.", fig: { from: 0 } },
    ],
    answer: "Caben 60 L",
  },
];

/** La coma salta tres columnas a la derecha en la tabla de longitud. */
function Km({ beat }: { beat: number }) {
  const { arc, head } = curvedArrow(150, 170, 260, 210, 370, 170, { size: 10 });
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="3,5 km en la tabla de longitud">
      <UnitTable units={["km", "hm", "dam", "m"]} digits={["3", "5", null, null]} comma={beat >= 2 ? 3 : 0} y={40} lit={beat >= 2 ? [3] : [0]} />
      <Show at={2} beat={beat}>
        <path d={arc} fill="none" stroke={C.derivative} strokeWidth={2} />
        <path d={head} fill={C.derivative} />
        <text x={260} y={215} textAnchor="middle" fontSize={18} fill={C.derivative}>
          · 1 000
        </text>
      </Show>
    </svg>
  );
}

/** La coma salta tres columnas a la izquierda en la tabla de masa. */
function Kg({ beat }: { beat: number }) {
  const { arc, head } = curvedArrow(370, 170, 260, 210, 150, 170, { size: 10 });
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="2 450 g en la tabla de masa">
      <UnitTable units={["kg", "hg", "dag", "g"]} digits={["2", "4", "5", "0"]} comma={beat >= 2 ? 0 : 3} y={40} lit={beat >= 2 ? [0] : [3]} />
      <Show at={2} beat={beat}>
        <path d={arc} fill="none" stroke={C.derivative} strokeWidth={2} />
        <path d={head} fill={C.derivative} />
        <text x={260} y={215} textAnchor="middle" fontSize={18} fill={C.derivative}>
          : 1 000
        </text>
      </Show>
    </svg>
  );
}

/** La botella se vacía en seis vasos. */
function Botella({ beat }: { beat: number }) {
  const poured = useTween(beat >= 2 ? 6 : 0, beat, 2000);
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Botella de 1,5 litros y seis vasos">
      <path d="M60,40 h30 v30 q20,10 20,40 v150 h-70 v-150 q0,-30 20,-40 z" fill="#fffef7" stroke={C.curve} strokeWidth={2} />
      <rect x={42} y={260 - 150 * (1 - poured / 6)} width={66} height={150 * (1 - poured / 6)} fill={`${C.curve}55`} />
      <text x={75} y={290} textAnchor="middle" fontSize={17} fill={C.curve}>
        1 500 mL
      </text>
      {Array.from({ length: 6 }, (_, i) => {
        const level = Math.max(0, Math.min(1, poured - i));
        const x = 150 + (i % 3) * 100,
          y = i < 3 ? 60 : 170;
        return (
          <g key={i}>
            <rect x={x + 8} y={y + 70 - 64 * level} width={44} height={64 * level} fill={`${C.curve}55`} />
            <path d={`M${x},${y} l8,70 h44 l8,-70`} fill="none" stroke={C.ink} strokeWidth={1.6} />
            <text x={x + 30} y={y + 92} textAnchor="middle" fontSize={14} fill={C.muted}>
              250 mL
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Un metro cuadrado partido en 100 dm², y un dm² en 100 cm². */
function Superficie({ beat }: { beat: number }) {
  const split = useTween(beat >= 1 ? 1 : 0, beat, 1300);
  const x = 40,
    y = 30,
    s = 220;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Un metro cuadrado tiene 100 decímetros cuadrados">
      <rect x={x} y={y} width={s} height={s} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} stroke={C.curve} strokeOpacity={0.5 * split}>
          <line x1={x + ((i + 1) * s) / 10} x2={x + ((i + 1) * s) / 10} y1={y} y2={y + s} />
          <line x1={x} x2={x + s} y1={y + ((i + 1) * s) / 10} y2={y + ((i + 1) * s) / 10} />
        </g>
      ))}
      <text x={x + s / 2} y={y + s + 28} textAnchor="middle" fontSize={17} fill={C.curve}>
        {hsub("1 m² = 100 dm²")}
      </text>
      <Show at={1} beat={beat}>
        <rect x={x} y={y} width={s / 10} height={s / 10} fill={`${C.secant}88`} />
        <path d={`M${x + s / 10},${y + s / 20} L320,${y + 40}`} stroke={C.secant} strokeDasharray="4 4" />
        <rect x={320} y={y + 40} width={130} height={130} fill={`${C.secant}22`} stroke={C.secant} strokeWidth={2} />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i} stroke={C.secant} strokeOpacity={0.5}>
            <line x1={320 + (i + 1) * 13} x2={320 + (i + 1) * 13} y1={y + 40} y2={y + 170} />
            <line x1={320} x2={450} y1={y + 40 + (i + 1) * 13} y2={y + 40 + (i + 1) * 13} />
          </g>
        ))}
        <text x={385} y={y + 198} textAnchor="middle" fontSize={17} fill={C.secant}>
          {hsub("1 dm² = 100 cm²")}
        </text>
      </Show>
    </svg>
  );
}

/** Los tres tramos en metros, uno detrás de otro. */
function Tramos({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 3 : 0, beat, 1600);
  const u = 400 / 2750;
  const parts = [
    { v: 2000, label: "2 000 m", color: C.curve },
    { v: 350, label: "350", color: C.secant },
    { v: 400, label: "400", color: C.tangent },
  ];
  let acc = 0;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="2 000 más 350 más 400 metros">
      {parts.map((p, i) => {
        const left = 40 + acc * u;
        acc += p.v;
        const k = Math.max(0, Math.min(1, t - i));
        return (
          <g key={p.label}>
            <rect x={left} y={90} width={p.v * u * k} height={44} fill={`${p.color}66`} stroke={p.color} strokeWidth={k > 0 ? 1.4 : 0} />
            {k > 0.95 && (
              <text x={left + (p.v * u) / 2} y={i === 0 ? 120 : 80} textAnchor="middle" fontSize={17} fill={p.color}>
                {p.label}
              </text>
            )}
          </g>
        );
      })}
      <Show at={2} beat={beat}>
        <text x={240} y={180} textAnchor="middle" fontSize={20} fill={C.ink}>
          2 750 m
        </text>
      </Show>
    </svg>
  );
}

/** El acuario se llena: 60 litros. */
function Acuario({ beat }: { beat: number }) {
  const level = useTween(beat >= 3 ? 1 : 0, beat, 1800);
  const x = 90,
    y = 80,
    w = 250,
    h = 170,
    d = 60;
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Acuario de 50 por 30 por 40 centímetros">
      <rect x={x} y={y + h * (1 - level)} width={w} height={h * level} fill={`${C.curve}44`} />
      <path d={`M${x},${y + h * (1 - level)} l${d},${-d * 0.6} h${w} l${-d},${d * 0.6} z`} fill={`${C.curve}33`} opacity={level > 0.02 ? 1 : 0} />
      <path d={`M${x + w},${y + h * (1 - level)} l${d},${-d * 0.6} v${h * level} l${-d},${d * 0.6} z`} fill={`${C.curve}2a`} />
      <g fill="none" stroke={C.ink} strokeWidth={1.6}>
        <rect x={x} y={y} width={w} height={h} />
        <path d={`M${x},${y} l${d},${-d * 0.6} h${w} l${-d},${d * 0.6}`} />
        <path d={`M${x + w + d},${y - d * 0.6} v${h} l${-d},${d * 0.6}`} />
      </g>
      <text x={x + w / 2} y={y + h + 26} textAnchor="middle" fontSize={17} fill={C.ink}>
        50 cm
      </text>
      <text x={x - 10} y={y + h / 2} textAnchor="end" fontSize={17} fill={C.ink}>
        40 cm
      </text>
      <text x={x + w + d / 2 + 14} y={y + h + 2} fontSize={17} fill={C.ink}>
        30 cm
      </text>
      <Show at={3} beat={beat}>
        <text x={x + w / 2} y={y + h / 2 + 8} textAnchor="middle" fontSize={24} fill={C.curve}>
          60 L
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Km, Kg, Botella, Superficie, Tramos, Acuario];

export default function MetricoEjercicios() {
  return (
    <ExerciseNotebook id="e1e-metrico" title="El sistema métrico decimal" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as METRICO_EJERCICIOS };
