"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { HundredSquare } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 09 Proporcionalidad y porcentajes: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Reducción a la unidad",
    level: "basico",
    lesson: 2,
    statement: <p>3 kg de manzanas cuestan 4,50 €. ¿Cuánto cuestan 5 kg?</p>,
    steps: [
      { tex: String.raw`4{,}50 : 3 = 1{,}50`, say: "Calculamos lo que cuesta 1 kg." },
      { tex: String.raw`5 \cdot 1{,}50 = 7{,}50`, say: "Multiplicamos por 5 kg.", fig: { from: 0 } },
    ],
    answer: "5 kg cuestan 7,50 €",
  },
  {
    title: "Regla de tres",
    level: "basico",
    lesson: 2,
    statement: <p>Un coche gasta 6 L de gasolina cada 100 km. ¿Cuánto gasta en 350 km?</p>,
    steps: [
      { tex: String.raw`\frac{100}{6} = \frac{350}{x}`, say: "Planteamos la proporción: más kilómetros, más gasolina." },
      { tex: String.raw`x = \frac{6 \cdot 350}{100} = \frac{2\,100}{100} = 21`, say: "Multiplicamos en cruz y dividimos.", fig: { from: 0 } },
    ],
    answer: "Gasta 21 L",
  },
  {
    title: "Porcentaje de una cantidad",
    level: "medio",
    lesson: 3,
    statement: <p>Calcula el 15 % de 80.</p>,
    steps: [
      { tex: String.raw`15\,\% = \frac{15}{100}`, say: "Escribimos el porcentaje como fracción de denominador 100.", fig: { from: 0 } },
      { tex: String.raw`\frac{15}{100} \cdot 80 = \frac{1\,200}{100} = 12`, say: "Calculamos la fracción de la cantidad." },
    ],
    answer: "El 15 % de 80 es 12",
  },
  {
    title: "Rebajas",
    level: "medio",
    lesson: 4,
    statement: <p>Una camiseta de 24 € tiene un 25 % de descuento. ¿Cuánto cuesta ahora?</p>,
    steps: [
      { tex: String.raw`25\,\% \text{ de } 24 = \frac{25 \cdot 24}{100} = 6`, say: "Calculamos el descuento: un cuarto del precio." },
      { tex: String.raw`24 - 6 = 18`, say: "Lo restamos del precio.", fig: { from: 0 } },
      { tex: String.raw`0{,}75 \cdot 24 = 18`, say: "Lo comprobamos de otra forma: si nos descuentan el 25 %, pagamos el 75 %." },
    ],
    answer: "Cuesta 18 €",
  },
  {
    title: "Subida de precio",
    level: "reto",
    lesson: 4,
    statement: <p>Un precio de 40 € sube un 10 %. ¿Cuál es el precio nuevo?</p>,
    steps: [
      { tex: String.raw`10\,\% \text{ de } 40 = 4`, say: "Calculamos lo que sube." },
      { tex: String.raw`40 + 4 = 44`, say: "Lo sumamos al precio.", fig: { from: 0 } },
      { tex: String.raw`1{,}10 \cdot 40 = 44`, say: "Lo hacemos en una sola cuenta: el 110 % del precio." },
    ],
    answer: "El precio nuevo es 44 €",
  },
  {
    title: "¿Qué porcentaje es?",
    level: "reto",
    lesson: 3,
    statement: <p>En una clase de 25 alumnos, 9 llevan gafas. ¿Qué porcentaje de la clase lleva gafas?</p>,
    steps: [
      { tex: String.raw`\frac{9}{25}`, say: "Dividimos la parte entre el total." },
      { tex: String.raw`\frac{9}{25} = \frac{9 \cdot 4}{25 \cdot 4} = \frac{36}{100}`, say: "Buscamos una fracción equivalente con denominador 100." },
      { tex: String.raw`\frac{36}{100} = 36\,\%`, say: "Lo leemos como porcentaje: 36 de cada 100.", fig: { from: 0 } },
    ],
    answer: "El 36 % lleva gafas",
  },
];

/** Tabla de proporcionalidad kg → €. */
function Tabla({ beat }: { beat: number }) {
  const rows: [string, string, number][] = [
    ["3", "4,50", 0],
    ["1", "1,50", 1],
    ["5", "7,50", 2],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Tabla de kilos y euros">
      <text x={170} y={40} textAnchor="middle" fontSize={18} fill={C.muted}>
        kg
      </text>
      <text x={310} y={40} textAnchor="middle" fontSize={18} fill={C.muted}>
        €
      </text>
      <line x1={110} x2={370} y1={52} y2={52} stroke={C.ink} />
      <line x1={240} x2={240} y1={22} y2={220} stroke={C.ink} />
      {rows.map(([a, b, at], i) => (
        <Show key={a} at={at} beat={beat}>
          <text x={170} y={92 + i * 56} textAnchor="middle" fontSize={26} fill={i === 2 ? C.derivative : C.ink}>
            {a}
          </text>
          <text x={310} y={92 + i * 56} textAnchor="middle" fontSize={26} fill={i === 2 ? C.derivative : C.ink}>
            {b}
          </text>
        </Show>
      ))}
      <Show at={1} beat={beat}>
        <text x={400} y={120} fontSize={16} fill={C.secant}>
          : 3
        </text>
      </Show>
      <Show at={2} beat={beat}>
        <text x={400} y={176} fontSize={16} fill={C.secant}>
          · 5
        </text>
      </Show>
    </svg>
  );
}

/** Doble recta: kilómetros arriba y litros abajo. */
function DobleRecta({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 350 : 100, beat, 1600);
  const x = (km: number) => 50 + km * 1.1;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="Kilómetros y litros en dos rectas">
      <line x1={40} x2={460} y1={90} y2={90} stroke={C.curve} strokeWidth={1.6} />
      <line x1={40} x2={460} y1={170} y2={170} stroke={C.secant} strokeWidth={1.6} />
      <text x={36} y={95} textAnchor="end" fontSize={15} fill={C.curve}>
        km
      </text>
      <text x={36} y={175} textAnchor="end" fontSize={15} fill={C.secant}>
        L
      </text>
      {[0, 100, 200, 300].map((k) => (
        <g key={k}>
          <line x1={x(k)} x2={x(k)} y1={84} y2={96} stroke={C.curve} />
          <text x={x(k)} y={74} textAnchor="middle" fontSize={15} fill={C.curve}>
            {k}
          </text>
          <line x1={x(k)} x2={x(k)} y1={164} y2={176} stroke={C.secant} />
          <text x={x(k)} y={200} textAnchor="middle" fontSize={15} fill={C.secant}>
            {(k / 100) * 6}
          </text>
        </g>
      ))}
      <rect x={x(0)} y={86} width={x(t) - x(0)} height={8} fill={`${C.curve}66`} />
      <rect x={x(0)} y={166} width={x(t) - x(0)} height={8} fill={`${C.secant}66`} />
      <Show at={2} beat={beat}>
        <line x1={x(350)} x2={x(350)} y1={76} y2={186} stroke={C.derivative} strokeDasharray="5 4" strokeWidth={2} />
        <text x={x(350)} y={66} textAnchor="middle" fontSize={18} fill={C.derivative}>
          350
        </text>
        <text x={x(350)} y={212} textAnchor="middle" fontSize={18} fill={C.derivative}>
          21
        </text>
      </Show>
    </svg>
  );
}

/** 15 de cada 100 cuadraditos. */
function Quince({ beat }: { beat: number }) {
  const cells = Math.round(useTween(beat >= 1 ? 15 : 0, beat, 1200));
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="15 de cada 100">
      <HundredSquare x={130} y={20} size={220} cells={cells} color={C.curve} />
      <text x={240} y={275} textAnchor="middle" fontSize={18} fill={C.curve}>
        {cells} de cada 100
      </text>
    </svg>
  );
}

/** Precio partido en cuartos: un cuarto es el descuento. */
function Rebaja({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : 0, beat, 1200);
  const x = 60,
    w = 360;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="24 euros con un 25 % de descuento">
      <text x={240} y={50} textAnchor="middle" fontSize={18} fill={C.ink}>
        24 €
      </text>
      <rect x={x} y={70} width={(3 * w) / 4} height={56} fill={`${C.tangent}55`} />
      <rect x={x + (3 * w) / 4} y={70} width={w / 4} height={56} fill={`${C.derivative}55`} opacity={1 - 0.7 * t} />
      {[1, 2, 3].map((k) => (
        <line key={k} x1={x + (k * w) / 4} x2={x + (k * w) / 4} y1={70} y2={126} stroke={C.ink} strokeOpacity={0.5} />
      ))}
      <rect x={x} y={70} width={w} height={56} fill="none" stroke={C.ink} strokeWidth={1.6} />
      <text x={x + (7 * w) / 8} y={104} textAnchor="middle" fontSize={17} fill={C.derivative}>
        −6 €
      </text>
      <Show at={2} beat={beat}>
        <text x={x + (3 * w) / 8} y={104} textAnchor="middle" fontSize={20} fill={C.tangent}>
          18 €
        </text>
        <text x={x + (3 * w) / 8} y={160} textAnchor="middle" fontSize={16} fill={C.tangent}>
          75 %
        </text>
        <text x={x + (7 * w) / 8} y={160} textAnchor="middle" fontSize={16} fill={C.derivative}>
          25 %
        </text>
      </Show>
    </svg>
  );
}

/** La barra de 40 € crece un 10 %. */
function Subida({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : 0, beat, 1200);
  const u = 8;
  return (
    <svg className="nb-graph" viewBox="0 0 480 240" role="img" aria-label="40 euros más un 10 %">
      <rect x={40} y={80} width={40 * u} height={56} fill={`${C.curve}55`} stroke={C.curve} strokeWidth={1.6} />
      <text x={40 + 20 * u} y={114} textAnchor="middle" fontSize={20} fill={C.curve}>
        40 €
      </text>
      <rect x={40 + 40 * u} y={80} width={4 * u * t} height={56} fill={`${C.secant}77`} stroke={C.secant} strokeWidth={t > 0.02 ? 1.6 : 0} />
      <Show at={2} beat={beat}>
        <text x={40 + 42 * u} y={70} textAnchor="middle" fontSize={17} fill={C.secant}>
          +4 €
        </text>
        <text x={40 + 22 * u} y={180} textAnchor="middle" fontSize={20} fill={C.derivative}>
          44 €
        </text>
      </Show>
    </svg>
  );
}

/** 9 de 25 alumnos son 36 de cada 100 cuadraditos. */
function Gafas({ beat }: { beat: number }) {
  const cells = Math.round(useTween(beat >= 3 ? 36 : 0, beat, 1500));
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="36 de cada 100">
      <HundredSquare x={130} y={20} size={220} cells={cells} color={C.point} />
      <text x={240} y={275} textAnchor="middle" fontSize={18} fill={C.point}>
        {cells} %
      </text>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Tabla, DobleRecta, Quince, Rebaja, Subida, Gafas];

export default function ProporcionalidadEjercicios() {
  return (
    <ExerciseNotebook
      id="e1e-proporcionalidad"
      title="Proporcionalidad y porcentajes"
      level="1.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as PROPORCIONALIDAD_EJERCICIOS };
