"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { Mark, NumberLine, dec } from "../../naturales-1eso/shared";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 2.º ESO · 02 Sistema decimal y sistema sexagesimal: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Redondear a las centésimas",
    level: "basico",
    lesson: 2,
    statement: <p>Redondea 3,4762 a las centésimas.</p>,
    steps: [
      { tex: String.raw`3{,}47\underline{6}2`, say: "Miramos la cifra que va justo detrás de las centésimas: un 6." },
      { say: "Subimos la centésima una unidad, porque esa cifra es 5 o más.", fig: { from: 0 } },
      { tex: String.raw`3{,}4762 \approx 3{,}48`, say: "Escribimos el resultado con «aproximadamente igual», porque hemos redondeado." },
    ],
    answer: "3,4762 redondeado a las centésimas es 3,48",
  },
  {
    title: "Multiplicar decimales",
    level: "basico",
    lesson: 4,
    statement: String.raw`Calcula: $$2{,}35 \cdot 1{,}4$$`,
    steps: [
      { tex: String.raw`235 \cdot 14 = 3\,290`, say: "Multiplicamos como si no hubiera comas." },
      { say: "Contamos las cifras decimales de los factores: 2 + 1 = 3." },
      { tex: String.raw`2{,}35 \cdot 1{,}4 = 3{,}290 = 3{,}29`, say: "Separamos 3 cifras por la derecha y quitamos el cero del final." },
    ],
    answer: "2,35 · 1,4 = 3,29",
  },
  {
    title: "Dividir entre un decimal",
    level: "medio",
    lesson: 4,
    statement: "Calcula: $$7{,}8 : 0{,}26$$",
    steps: [
      { say: "Multiplicamos los dos números por 100, porque el divisor tiene dos decimales.", note: "Si multiplicamos dividendo y divisor por el mismo número, el cociente no cambia." },
      { tex: String.raw`7{,}8 : 0{,}26 = 780 : 26`, say: "Escribimos la división con el divisor natural." },
      { tex: String.raw`780 : 26 = 30`, say: "Dividimos: como 26 · 3 = 78, 26 · 30 = 780." },
    ],
    answer: "7,8 : 0,26 = 30",
  },
  {
    title: "Todo en segundos",
    level: "medio",
    lesson: 6,
    statement: <p>Expresa 2 h 15 min 30 s en segundos.</p>,
    steps: [
      { tex: String.raw`2 \cdot 3\,600 = 7\,200\ \text{s}`, say: "Pasamos las horas: una hora son 60 · 60 = 3 600 segundos." },
      { tex: String.raw`15 \cdot 60 = 900\ \text{s}`, say: "Pasamos los minutos: un minuto son 60 segundos." },
      { tex: String.raw`7\,200 + 900 + 30 = 8\,130\ \text{s}`, say: "Sumamos todo.", fig: { from: 0 } },
    ],
    answer: "2 h 15 min 30 s son 8 130 segundos",
  },
  {
    title: "Sumar ángulos",
    level: "reto",
    lesson: 7,
    statement: String.raw`Suma los ángulos: $$35^\circ\,48'\,50'' + 24^\circ\,27'\,25''$$`,
    steps: [
      {
        tex: String.raw`35^{\circ}\,48'\,50'' + 24^{\circ}\,27'\,25'' = 59^{\circ}\,75'\,75''`,
        say: "Sumamos grados con grados, minutos con minutos y segundos con segundos.",
      },
      { tex: String.raw`75'' = 1'\,15''`, say: "Pasamos 60 segundos a un minuto." },
      { tex: String.raw`76' = 1^{\circ}\,16'`, say: "Pasamos 60 minutos a un grado." },
      { tex: String.raw`60^{\circ}\,16'\,15''`, say: "Lo juntamos todo.", fig: { from: 0 } },
    ],
    answer: "60° 16′ 15″",
    answerTex: String.raw`35^{\circ}\,48'\,50'' + 24^{\circ}\,27'\,25'' = 60^{\circ}\,16'\,15''`,
  },
  {
    title: "De grados con decimales a grados, minutos y segundos",
    level: "reto",
    lesson: 6,
    statement: <p>Expresa 25,36° en grados, minutos y segundos.</p>,
    steps: [
      { tex: String.raw`25{,}36^{\circ} = 25^{\circ} + 0{,}36^{\circ}`, say: "Separamos la parte entera, que ya son los grados." },
      { tex: String.raw`0{,}36 \cdot 60 = 21{,}6'`, say: "Pasamos la parte decimal de grado a minutos multiplicando por 60." },
      { tex: String.raw`0{,}6 \cdot 60 = 36''`, say: "Pasamos la parte decimal de minuto a segundos." },
      { tex: String.raw`25^{\circ}\,21'\,36''`, say: "Nos quedamos con las partes enteras." },
    ],
    answer: "25° 21′ 36″",
    answerTex: String.raw`25{,}36^{\circ} = 25^{\circ}\,21'\,36''`,
  },
];

/** Zoom de la recta entre 3,47 y 3,48. */
function Zoom({ beat }: { beat: number }) {
  return (
    <NumberLine label="Recta entre 3,47 y 3,48" min={3.47} max={3.48} tick={0.001} every={5} height={200} y={110} fmt={(v) => dec(v, 3)}>
      {(line) => (
        <>
          <Mark line={line} at={3.4762} label="3,4762" color={C.curve} />
          <Show at={2} beat={beat}>
            <line x1={line.x(3.475)} x2={line.x(3.475)} y1={line.y - 40} y2={line.y + 40} stroke={C.muted} strokeDasharray="4 4" />
            <text x={line.x(3.475)} y={line.y + 62} textAnchor="middle" fontSize={13} fill={C.muted}>
              mitad
            </text>
            <Mark line={line} at={3.48} label="3,48" color={C.derivative} above={false} />
          </Show>
        </>
      )}
    </NumberLine>
  );
}

/** Reloj de 2 h 15 min 30 s: las tres agujas con su color. */
function Reloj({ beat }: { beat: number }) {
  const k = useTween(beat >= 3 ? 1 : 0, beat, 1600);
  const cx = 170,
    cy = 150,
    r = 110;
  const hand = (turn: number, len: number, w: number, color: string) => {
    const a = turn * 2 * Math.PI - Math.PI / 2;
    return <line x1={cx} y1={cy} x2={cx + Math.cos(a) * len} y2={cy + Math.sin(a) * len} stroke={color} strokeWidth={w} strokeLinecap="round" />;
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Reloj que marca 2 h 15 min 30 s">
      <circle cx={cx} cy={cy} r={r} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * 2 * Math.PI;
        return (
          <line key={i} x1={cx + Math.sin(a) * (r - 12)} y1={cy - Math.cos(a) * (r - 12)} x2={cx + Math.sin(a) * r} y2={cy - Math.cos(a) * r} stroke={C.ink} strokeWidth={2} />
        );
      })}
      {hand((k * 2.258) / 12, 58, 5, C.curve)}
      {hand((k * 15.5) / 60, 86, 3.4, C.tangent)}
      {hand((k * 30) / 60, 96, 1.6, C.derivative)}
      <circle cx={cx} cy={cy} r={5} fill={C.ink} />
      <text x={320} y={110} fontSize={18} fill={C.curve}>
        7 200 s
      </text>
      <text x={320} y={150} fontSize={18} fill={C.tangent}>
        + 900 s
      </text>
      <text x={320} y={190} fontSize={18} fill={C.derivative}>
        + 30 s
      </text>
      <line x1={316} x2={420} y1={204} y2={204} stroke={C.ink} />
      <text x={320} y={232} fontSize={20} fill={C.ink}>
        8 130 s
      </text>
    </svg>
  );
}

/** Dos ángulos uno junto al otro: juntos casi forman 60°. */
function Angulos({ beat }: { beat: number }) {
  const a1 = 35 + 48 / 60 + 50 / 3600;
  const a2 = 24 + 27 / 60 + 25 / 3600;
  const k = useTween(beat >= 4 ? 1 : 0, beat, 1400);
  const ox = 90,
    oy = 260,
    R = 300;
  const ray = (deg: number, color: string, len = R) => {
    const a = (deg * Math.PI) / 180;
    return <line x1={ox} y1={oy} x2={ox + Math.cos(a) * len} y2={oy - Math.sin(a) * len} stroke={color} strokeWidth={2.4} />;
  };
  const arc = (d0: number, d1: number, rr: number, color: string) => {
    const p = (d: number) => [ox + Math.cos((d * Math.PI) / 180) * rr, oy - Math.sin((d * Math.PI) / 180) * rr];
    const [x0, y0] = p(d0),
      [x1, y1] = p(d1);
    return <path d={`M${x0},${y0} A${rr},${rr} 0 0 0 ${x1},${y1}`} fill="none" stroke={color} strokeWidth={2.2} />;
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Suma de dos ángulos">
      {ray(0, C.ink)}
      {ray(a1, C.curve)}
      {ray(a1 + a2 * k, C.secant)}
      {arc(0, a1, 90, C.curve)}
      {k > 0 && arc(a1, a1 + a2 * k, 110, C.secant)}
      <text x={ox + 100} y={oy - 24} fontSize={16} fill={C.curve}>
        {`35° 48' 50"`}
      </text>
      <Show at={4} beat={beat}>
        <text x={215} y={105} textAnchor="middle" fontSize={15} fill={C.secant}>
          {`24° 27' 25"`}
        </text>
        {arc(0, a1 + a2, 150, C.derivative)}
        <text x={24} y={70} fontSize={18} fill={C.derivative}>
          {`60° 16' 15"`}
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Zoom, null, null, Reloj, Angulos, null];

export default function SexagesimalEjercicios() {
  return (
    <ExerciseNotebook
      id="e2e-sexagesimal"
      title="Sistema decimal y sistema sexagesimal"
      level="2.º de ESO"
      exercises={EXERCISES}
      figures={FIGURES}
    />
  );
}

export { EXERCISES as SEXAGESIMAL_EJERCICIOS };
