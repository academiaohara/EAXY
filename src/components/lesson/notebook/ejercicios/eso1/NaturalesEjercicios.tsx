"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Jump, Mark, NumberLine, StairJump, nat } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 01 Los números naturales: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Redondear a las centenas",
    level: "basico",
    lesson: 1,
    statement: <p>Redondea 4 768 a las centenas.</p>,
    steps: [
      {
        tex: String.raw`4\,\underline{7}68`,
        say: "Miramos la cifra a la derecha de las centenas: un 6.",
      },
      {
        tex: String.raw`6 \geq 5 \Rightarrow 4\,800`,
        say: "Subimos la centena, porque esa cifra es 5 o más: de 47 centenas a 48.",
        fig: { from: 0 },
      },
      {
        say: "Lo comprobamos en la recta: 4 768 está más cerca de 4 800 que de 4 700.",
      },
    ],
    answer: "4 768 se redondea a 4 800",
  },
  {
    title: "El tren",
    level: "basico",
    lesson: 2,
    statement: <p>Un tren lleva 386 pasajeros. En una estación bajan 129 y suben 57. ¿Cuántos pasajeros lleva ahora?</p>,
    steps: [
      { tex: String.raw`386 - 129 = 257`, say: "Restamos los que bajan." },
      { tex: String.raw`257 + 57 = 314`, say: "Sumamos los que suben.", fig: { from: 0 } },
      { tex: String.raw`314 - 57 + 129 = 386`, say: "Comprobamos deshaciendo las operaciones hasta los 386 del principio." },
    ],
    answer: "Lleva 314 pasajeros",
  },
  {
    title: "Bolsas de caramelos",
    level: "medio",
    lesson: 3,
    statement: <p>Se reparten 1 350 caramelos en bolsas de 24. ¿Cuántas bolsas se llenan y cuántos caramelos sobran?</p>,
    steps: [
      { tex: String.raw`1\,350 : 24`, say: "Dividimos para hacer bolsas iguales." },
      {
        tex: String.raw`24 \cdot 56 = 1\,344 \qquad 24 \cdot 57 = 1\,368`,
        say: "Buscamos cuántas bolsas caben: 56; con 57 ya nos pasamos de 1 350.",
      },
      { tex: String.raw`1\,350 - 1\,344 = 6`, say: "Calculamos el resto: sobran 6.", note: "El resto siempre tiene que ser menor que el divisor, 24.", fig: { from: 1 } },
      { tex: String.raw`1\,350 = 24 \cdot 56 + 6`, say: "Hacemos la prueba: dividendo = divisor · cociente + resto." },
    ],
    answer: "56 bolsas y sobran 6 caramelos",
  },
  {
    title: "Orden de las operaciones",
    level: "medio",
    lesson: 4,
    statement: String.raw`Calcula: $$18 - 3 \cdot (7 - 2) + 12 : 4$$`,
    steps: [
      { tex: String.raw`18 - 3 \cdot (7 - 2) + 12 : 4 = 18 - 3 \cdot 5 + 12 : 4`, say: "Calculamos primero el paréntesis." },
      { tex: String.raw`= 18 - 15 + 3`, say: "Hacemos las multiplicaciones y divisiones." },
      { tex: String.raw`= 3 + 3 = 6`, say: "Hacemos las sumas y restas, de izquierda a derecha." },
    ],
    answer: "El resultado es 6",
  },
  {
    title: "La vuelta del billete",
    level: "reto",
    statement: (
      <p>Marta compra 3 camisetas de 12 € y 2 pantalones de 25 €. Paga con un billete de 100 €. ¿Cuánto le devuelven?</p>
    ),
    steps: [
      { tex: String.raw`3 \cdot 12 = 36`, say: "Calculamos lo que cuestan las camisetas." },
      { tex: String.raw`2 \cdot 25 = 50`, say: "Calculamos lo que cuestan los pantalones." },
      {
        tex: String.raw`100 - (36 + 50) = 100 - 86 = 14`,
        say: "Restamos el total al billete para obtener la vuelta.",
        fig: { from: 0 },
      },
    ],
    answer: "Le devuelven 14 €",
  },
  {
    title: "Estimar y calcular",
    level: "reto",
    lesson: 1,
    statement: String.raw`Estima $47 \cdot 21$ redondeando a las decenas. Después, calcúlalo exacto.`,
    steps: [
      { tex: String.raw`47 \approx 50 \qquad 21 \approx 20`, say: "Redondeamos cada factor a las decenas." },
      { tex: String.raw`50 \cdot 20 = 1\,000`, say: "Multiplicamos los redondeos: más o menos 1 000." },
      {
        tex: String.raw`47 \cdot 21 = 47 \cdot 20 + 47 \cdot 1 = 940 + 47 = 987`,
        say: "Calculamos el resultado exacto partiendo el 21 en 20 y 1.",
        fig: { from: 0 },
      },
    ],
    answer: "47 · 21 = 987 (unos 1 000)",
  },
];

/** 4 768 en la recta de 4 700 a 4 800: el punto llega y se ve a qué centena está más cerca. */
function Redondeo({ beat }: { beat: number }) {
  const at = useTween(beat >= 1 ? 4768 : 4700, beat, 1000);
  return (
    <NumberLine label="4 768 entre 4 700 y 4 800" min={4700} max={4800} tick={10} every={5} height={220} y={150}>
      {(line) => (
        <>
          <Mark line={line} at={at} label={beat >= 1 ? "4 768" : undefined} color={C.point} above={false} />
          <Show at={2} beat={beat}>
            <Jump line={line} from={4768} to={4800} label="+32" color={C.tangent} />
            <Jump line={line} from={4768} to={4700} label="−68" color={C.muted} dashed lift={1.4} />
          </Show>
        </>
      )}
    </NumberLine>
  );
}

/** Saltos en la recta: −129 y +57. */
function Tren({ beat }: { beat: number }) {
  const end = useTween(beat >= 2 ? 314 : beat >= 1 ? 257 : 386, beat, 1100);
  return (
    <NumberLine label="Pasajeros del tren" min={200} max={400} tick={10} every={5} height={220} y={170}>
      {(line) => (
        <>
          <Mark line={line} at={386} label="386" color={C.curve} above={false} />
          <Show at={1} beat={beat}>
            <StairJump line={line} from={386} to={257} level={2} label="−129" color={C.derivative} />
          </Show>
          <Show at={2} beat={beat}>
            <StairJump line={line} from={257} to={314} level={0} label="+57" color={C.tangent} />
          </Show>
          <Mark line={line} at={end} label={nat(Math.round(end))} color={C.point} />
        </>
      )}
    </NumberLine>
  );
}

/** 56 bolsas (7 × 8) que se llenan y 6 caramelos sueltos. */
function Bolsas({ beat }: { beat: number }) {
  const bags = Math.round(useTween(beat >= 2 ? 56 : 0, beat, 1400));
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="56 bolsas llenas y 6 caramelos sueltos">
      {Array.from({ length: 56 }, (_, i) => {
        const x = 40 + (i % 8) * 38,
          y = 30 + Math.floor(i / 8) * 36;
        const on = i < bags;
        return (
          <path
            key={i}
            d={`M${x},${y + 8} q0,-8 6,-8 h16 q6,0 6,8 v16 q0,6 -6,6 h-16 q-6,0 -6,-6 z`}
            fill={on ? `${C.curve}55` : "#fffef7"}
            stroke={on ? C.curve : C.muted}
            strokeWidth={1.3}
          />
        );
      })}
      <text x={190} y={300} textAnchor="middle" fontSize={17} fill={C.curve}>
        {bags} bolsas de 24
      </text>
      <Show at={3} beat={beat}>
        {Array.from({ length: 6 }, (_, k) => (
          <circle key={k} cx={378 + (k % 3) * 22} cy={140 + Math.floor(k / 3) * 22} r={8} fill={`${C.secant}aa`} stroke={C.secant} />
        ))}
        <text x={400} y={210} textAnchor="middle" fontSize={17} fill={C.secant}>
          sobran 6
        </text>
      </Show>
    </svg>
  );
}

/** El billete de 100 € repartido: camisetas, pantalones y vuelta. */
function Billete({ beat }: { beat: number }) {
  const x = 40,
    w = 400,
    u = w / 100;
  const t = useTween(beat >= 3 ? 1 : 0, beat, 1300);
  const parts = [
    { v: 36, label: "36 €", color: C.curve },
    { v: 50, label: "50 €", color: C.secant },
    { v: 14, label: "14 €", color: C.tangent },
  ];
  let acc = 0;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Billete de 100 euros repartido">
      <text x={240} y={90} textAnchor="middle" fontSize={18} fill={C.ink}>
        100 €
      </text>
      <rect x={x} y={110} width={w} height={60} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
      {parts.map((p, i) => {
        const left = x + acc * u;
        acc += p.v;
        const k = Math.max(0, Math.min(1, t * 3 - i));
        return (
          <g key={p.label}>
            <rect x={left} y={110} width={p.v * u * k} height={60} fill={`${p.color}66`} />
            {k > 0.95 && (
              <text x={left + (p.v * u) / 2} y={147} textAnchor="middle" fontSize={18} fill={p.color}>
                {p.label}
              </text>
            )}
          </g>
        );
      })}
      <Show at={3} beat={beat}>
        <text x={x + 93 * u} y={210} textAnchor="middle" fontSize={18} fill={C.tangent}>
          vuelta
        </text>
      </Show>
    </svg>
  );
}

/** Rectángulo de 47 × 21 partido en 47 × 20 y 47 × 1. */
function Area({ beat }: { beat: number }) {
  const split = useTween(beat >= 3 ? 1 : 0, beat, 1000);
  const x = 60,
    y = 40,
    w = 47 * 7,
    h = 21 * 10;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="47 por 21 partido en 47 por 20 más 47 por 1">
      <rect x={x} y={y} width={w} height={200} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={1.6} />
      <rect x={x} y={y + 200 + 10 * split} width={w} height={h - 200} fill={`${C.secant}66`} stroke={C.secant} strokeWidth={1.6} />
      <text x={x + w / 2} y={y - 10} textAnchor="middle" fontSize={17} fill={C.ink}>
        47
      </text>
      <text x={x - 12} y={y + 105} textAnchor="end" fontSize={17} fill={C.curve}>
        20
      </text>
      <text x={x - 12} y={y + 210 + 10 * split} textAnchor="end" fontSize={17} fill={C.secant}>
        1
      </text>
      <Show at={3} beat={beat}>
        <text x={x + w / 2} y={y + 108} textAnchor="middle" fontSize={22} fill={C.curve}>
          940
        </text>
        <text x={x + w + 14} y={y + 216} fontSize={18} fill={C.secant}>
          47
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Redondeo, Tren, Bolsas, null, Billete, Area];

export default function NaturalesEjercicios() {
  return (
    <ExerciseNotebook id="e1e-naturales" title="Los números naturales" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as NATURALES_EJERCICIOS };
