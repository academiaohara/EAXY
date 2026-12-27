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
    title: "El salmón",
    level: "basico",
    lesson: 4,
    statement: "Compramos $1{,}083$ kg de salmón a $9{,}75$ €/kg. ¿Cuánto pagamos?",
    steps: [
      { tex: String.raw`1{,}083 \cdot 9{,}75`, say: "El precio total es el peso por el precio de cada kilo." },
      { tex: String.raw`1\,083 \cdot 975 = 1\,055\,925`, say: "Multiplicamos sin comas, como si fueran números naturales." },
      { tex: String.raw`10{,}559\,25`, say: "Ponemos la coma: entre los dos factores hay 3 + 2 = 5 cifras decimales." },
      { tex: String.raw`10{,}559\,25 \approx 10{,}56`, say: "Redondeamos a los céntimos: la cifra siguiente es un 9, así que subimos uno." },
    ],
    answer: "Pagamos 10,56 €",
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
    title: "Las dosis del medicamento",
    level: "medio",
    lesson: 4,
    statement: "Para fabricar 3 500 dosis de un medicamento se necesitan $1{,}96$ kg de principio activo. ¿Cuántos gramos lleva cada dosis?",
    steps: [
      { tex: String.raw`1{,}96 \text{ kg} = 1\,960 \text{ g}`, say: "Pasamos los kilos a gramos, porque nos piden gramos: multiplicamos por 1 000." },
      { tex: String.raw`1\,960 : 3\,500`, say: "Repartimos los gramos entre todas las dosis." },
      { tex: String.raw`1\,960 : 3\,500 = 0{,}56`, say: "Como 1 960 es menor que 3 500, el cociente empieza por 0, coma." },
    ],
    answer: "Cada dosis lleva 0,56 g",
  },
  {
    title: "Vueltas del autobús",
    level: "medio",
    lesson: 7,
    statement: "Un autobús tarda 1 h 12 min en dar una vuelta a su recorrido. ¿Cuántas vueltas da en las 12 horas de servicio?",
    steps: [
      { tex: String.raw`1 \text{ h } 12 \text{ min} = 60 + 12 = 72 \text{ min}`, say: "Pasamos el tiempo de una vuelta a minutos, para tener una sola unidad." },
      { tex: String.raw`12 \text{ h} = 12 \cdot 60 = 720 \text{ min}`, say: "Pasamos también las 12 horas a minutos." },
      { tex: String.raw`720 : 72 = 10`, say: "Dividimos el tiempo total entre lo que dura una vuelta." },
    ],
    answer: "Da 10 vueltas",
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
  {
    title: "El camión en la autopista",
    level: "reto",
    lesson: 7,
    statement: "Un camión va por la autopista a 90 km/h. ¿Cuánto tarda en recorrer 300 km? Da el tiempo en horas y minutos.",
    steps: [
      { tex: String.raw`300 : 90 = 3 \text{ h y sobran } 30 \text{ km}`, say: "Dividimos: cada hora recorre 90 km. Hacemos 3 horas enteras y nos quedan 30 km." },
      { tex: String.raw`\frac{30}{90} = \frac{1}{3} \text{ de hora}`, say: "Los 30 km que faltan son un tercio de lo que hace en una hora." },
      { tex: String.raw`\frac{1}{3} \cdot 60 = 20 \text{ min}`, say: "Pasamos ese tercio de hora a minutos." },
      { say: "Ojo: 300 : 90 = 3,33… horas no son 3 h 33 min. Las 0,33 horas son 20 minutos." },
    ],
    answer: "Tarda 3 h 20 min",
  },
  {
    title: "La fiesta de los trece amigos",
    level: "reto",
    lesson: 4,
    statement: (
      <p>
        Trece amigos compran para una fiesta 6 botellas de refresco a 1,65 € cada una, 1,120 kg de jamón a 27,75 €/kg, 5
        barras de pan a 0,85 €, 350 g de cacahuetes a 9,60 €/kg y 0,8 kg de patatas fritas a 5,80 €/kg. ¿Cuánto pone cada
        uno?
      </p>
    ),
    steps: [
      { tex: String.raw`6 \cdot 1{,}65 = 9{,}90 \qquad 5 \cdot 0{,}85 = 4{,}25`, say: "Calculamos lo que cuestan las botellas y el pan." },
      { tex: String.raw`1{,}12 \cdot 27{,}75 = 31{,}08`, say: "Calculamos el jamón: kilos por precio del kilo." },
      { tex: String.raw`0{,}35 \cdot 9{,}60 = 3{,}36 \qquad 0{,}8 \cdot 5{,}80 = 4{,}64`, say: "Pasamos 350 g a 0,35 kg y calculamos cacahuetes y patatas." },
      { tex: String.raw`9{,}90 + 4{,}25 + 31{,}08 + 3{,}36 + 4{,}64 = 53{,}23`, say: "Sumamos todo." },
      { tex: String.raw`53{,}23 : 13 \approx 4{,}09`, say: "Repartimos entre los 13 amigos y redondeamos a los céntimos." },
    ],
    answer: "Unos 4,09 € cada uno (53,23 € en total)",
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

const FIGURES: (ExerciseFigure | null)[] = [
  Zoom,
  null,
  null,
  null,
  Reloj,
  null,
  null,
  Angulos,
  null,
  null,
  null,
];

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
