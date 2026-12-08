"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 11 Rectas y ángulos: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "Clasificar ángulos",
    level: "basico",
    lesson: 3,
    statement: <p>Clasifica estos ángulos: 35°, 90°, 120° y 180°.</p>,
    steps: [
      { say: "Buscamos el agudo, el de menos de 90°: 35°.", fig: { from: 0 } },
      { say: "Buscamos el recto, el de 90° justos." },
      { say: "Clasificamos los demás: 120° es obtuso y 180° es llano, media vuelta.", fig: { from: 2 } },
    ],
    answer: "35° agudo, 90° recto, 120° obtuso y 180° llano",
  },
  {
    title: "Complementario y suplementario",
    level: "basico",
    lesson: 3,
    statement: <p>Halla el complementario y el suplementario de un ángulo de 35°.</p>,
    steps: [
      { tex: String.raw`90^\circ - 35^\circ = 55^\circ`, say: "Calculamos el complementario: lo que le falta para 90°." },
      { tex: String.raw`180^\circ - 35^\circ = 145^\circ`, say: "Calculamos el suplementario: lo que le falta para 180°.", fig: { from: 0 } },
    ],
    answer: "Complementario 55° y suplementario 145°",
  },
  {
    title: "Sumar grados y minutos",
    level: "medio",
    lesson: 5,
    statement: String.raw`Calcula: $$35^\circ\,48' + 20^\circ\,25'$$`,
    steps: [
      { tex: String.raw`35^\circ 48' + 20^\circ 25' = 55^\circ 73'`, say: "Sumamos grados con grados y minutos con minutos." },
      { tex: String.raw`73' = 60' + 13' = 1^\circ 13'`, say: "Pasamos 60 de los 73 minutos a un grado.", fig: { from: 0 } },
      { tex: String.raw`55^\circ 73' = 56^\circ 13'`, say: "Lo juntamos con los grados." },
    ],
    answer: "35° 48′ + 20° 25′ = 56° 13′",
    answerTex: String.raw`35^\circ 48' + 20^\circ 25' = 56^\circ 13'`,
  },
  {
    title: "Dos rectas que se cortan",
    level: "medio",
    lesson: 3,
    statement: <p>Dos rectas se cortan y uno de los ángulos mide 65°. ¿Cuánto miden los otros tres?</p>,
    datos: true,
    steps: [
      { tex: String.raw`65^\circ`, say: "Copiamos el opuesto por el vértice, que es igual.", fig: { from: 0 } },
      { tex: String.raw`180^\circ - 65^\circ = 115^\circ`, say: "Calculamos los de al lado, que son suplementarios.", fig: { from: 1 } },
    ],
    answer: "65°, 115° y 115°",
  },
  {
    title: "Paralelas y secante",
    level: "reto",
    lesson: 4,
    statement: <p>Una recta corta a dos paralelas y forma con la de arriba un ángulo de 70°. ¿Cuánto miden los ocho ángulos?</p>,
    datos: true,
    steps: [
      { say: "Completamos el primer cruce: el opuesto, 70°, y los de al lado, 180° − 70° = 110°.", fig: { from: 0 } },
      { say: "Copiamos el primer cruce en el segundo.", note: "Las paralelas tienen la misma inclinación, así que la secante las corta con los mismos ángulos.", fig: { from: 1 } },
    ],
    answer: "Cuatro ángulos de 70° y cuatro de 110°",
  },
  {
    title: "La bisectriz",
    level: "reto",
    lesson: 2,
    statement: <p>Traza la bisectriz de un ángulo de 85° 30′. ¿Cuánto mide cada mitad?</p>,
    steps: [
      { tex: String.raw`85^\circ 30' = 84^\circ 90'`, say: "Pasamos un grado a minutos, porque 85 no es par." },
      { tex: String.raw`84^\circ 90' : 2 = 42^\circ 45'`, say: "Dividimos grados y minutos entre 2.", fig: { from: 0 } },
    ],
    answer: "Cada mitad mide 42° 45′",
    answerTex: String.raw`42^\circ 45'`,
  },
];

const rad = (d: number) => (d * Math.PI) / 180;
const pt = (cx: number, cy: number, r: number, d: number) => [cx + r * Math.cos(rad(d)), cy - r * Math.sin(rad(d))] as const;

/** Ángulo de `from` a `to` grados (sentido antihorario) con su arco y rótulo. */
function Angle({
  cx,
  cy,
  from,
  to,
  r = 70,
  arc = 26,
  color,
  label,
  rays = true,
}: {
  cx: number;
  cy: number;
  from: number;
  to: number;
  r?: number;
  arc?: number;
  color: string;
  label?: string;
  rays?: boolean;
}) {
  const [ax, ay] = pt(cx, cy, arc, from);
  const [bx, by] = pt(cx, cy, arc, to);
  const [lx, ly] = pt(cx, cy, arc + 22, (from + to) / 2);
  const large = to - from > 180 ? 1 : 0;
  const right = Math.abs(to - from - 90) < 0.5;
  return (
    <g>
      {rays && (
        <>
          <line x1={cx} y1={cy} x2={pt(cx, cy, r, from)[0]} y2={pt(cx, cy, r, from)[1]} stroke={C.ink} strokeWidth={2} />
          <line x1={cx} y1={cy} x2={pt(cx, cy, r, to)[0]} y2={pt(cx, cy, r, to)[1]} stroke={C.ink} strokeWidth={2} />
        </>
      )}
      {right ? (
        <path
          d={`M${pt(cx, cy, 16, from).join(",")} L${pt(cx, cy, 16 * Math.SQRT2, from + 45).join(",")} L${pt(cx, cy, 16, to).join(",")}`}
          fill="none"
          stroke={color}
          strokeWidth={2}
        />
      ) : (
        <path d={`M${ax},${ay} A${arc},${arc} 0 ${large} 0 ${bx},${by}`} fill="none" stroke={color} strokeWidth={2.2} />
      )}
      {label && (
        <text x={lx} y={ly + 6} textAnchor="middle" fontSize={17} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Los cuatro ángulos, que aparecen según se clasifican. */
function Tipos({ beat }: { beat: number }) {
  const list: [number, string, string, number][] = [
    [35, "35°", C.curve, 1],
    [90, "90°", C.tangent, 2],
    [120, "120°", C.secant, 3],
    [180, "180°", C.point, 3],
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Ángulos agudo, recto, obtuso y llano">
      {list.map(([d, label, color, at], i) => {
        const cx = i % 2 === 0 ? 70 : 300,
          cy = i < 2 ? 120 : 260;
        return (
          <Show key={label} at={at} beat={beat}>
            <Angle cx={cx} cy={cy} from={0} to={d} r={90} color={color} label={label} />
            <text x={cx + 50} y={cy + 24} textAnchor="middle" fontSize={16} fill={color}>
              {["agudo", "recto", "obtuso", "llano"][i]}
            </text>
          </Show>
        );
      })}
    </svg>
  );
}

/** 35° con su complementario y su suplementario. */
function Comple({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : 0, beat, 1200);
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Complementario y suplementario de 35 grados">
      <line x1={40} x2={440} y1={210} y2={210} stroke={C.ink} strokeWidth={2} />
      <line x1={240} x2={240} y1={210} y2={30} stroke={C.muted} strokeWidth={1.4} strokeDasharray="5 4" />
      <Angle cx={240} cy={210} from={0} to={35} r={190} arc={60} color={C.curve} label="35°" />
      <Angle cx={240} cy={210} from={35} to={90} r={190} arc={90} color={C.tangent} label="55°" rays={false} />
      <g opacity={t}>
        <Angle cx={240} cy={210} from={35} to={180} r={190} arc={130} color={C.secant} label="145°" rays={false} />
      </g>
    </svg>
  );
}

/** 73 minutos = 1 grado y 13 minutos (reloj de 60). */
function Minutos({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 73 : 0, beat, 1600);
  const cx = 160,
    cy = 140,
    r = 90;
  const lap = Math.min(60, t);
  const extra = Math.max(0, t - 60);
  const arcPath = (m: number, rr: number) => {
    if (m <= 0) return "";
    const a = 90 - (m / 60) * 360;
    const [x, y] = pt(cx, cy, rr, a);
    return m >= 60 ? `M${cx},${cy - rr} A${rr},${rr} 0 1 1 ${cx - 0.01},${cy - rr}` : `M${cx},${cy - rr} A${rr},${rr} 0 ${m > 30 ? 1 : 0} 1 ${x},${y}`;
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="73 minutos son un grado y 13 minutos">
      <circle cx={cx} cy={cy} r={r} fill="#fffef7" stroke={C.muted} strokeWidth={1.2} />
      <path d={arcPath(lap, r)} fill="none" stroke={C.curve} strokeWidth={6} strokeLinecap="round" />
      <path d={arcPath(extra, r - 16)} fill="none" stroke={C.secant} strokeWidth={6} strokeLinecap="round" />
      <Show at={2} beat={beat}>
        <text x={300} y={110} fontSize={20} fill={C.curve}>
          {"60' = 1°"}
        </text>
        <text x={300} y={150} fontSize={20} fill={C.secant}>
          {"+ 13'"}
        </text>
      </Show>
    </svg>
  );
}

/** Dos rectas que se cortan: 65°, su opuesto y los dos de al lado. */
function Corte({ beat }: { beat: number }) {
  const cx = 240,
    cy = 140,
    a = 65;
  const line = (d: number) => {
    const [x1, y1] = pt(cx, cy, 200, d);
    const [x2, y2] = pt(cx, cy, 200, d + 180);
    return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={C.ink} strokeWidth={2} />;
  };
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Dos rectas que se cortan">
      {line(0)}
      {line(a)}
      <Angle cx={cx} cy={cy} from={0} to={a} arc={40} color={C.curve} label="65°" rays={false} />
      <Show at={1} beat={beat}>
        <Angle cx={cx} cy={cy} from={180} to={180 + a} arc={40} color={C.curve} label="65°" rays={false} />
      </Show>
      <Show at={2} beat={beat}>
        <Angle cx={cx} cy={cy} from={a} to={180} arc={52} color={C.secant} label="115°" rays={false} />
        <Angle cx={cx} cy={cy} from={180 + a} to={360} arc={52} color={C.secant} label="115°" rays={false} />
      </Show>
    </svg>
  );
}

/** Dos paralelas cortadas por una secante: el segundo cruce copia el primero. */
function Paralelas({ beat }: { beat: number }) {
  const a = 70;
  const k = 1 / Math.tan(rad(a));
  const p1 = { x: 240 + 50 * k, y: 90 },
    p2 = { x: 240 - 60 * k, y: 200 };
  const cross = (p: { x: number; y: number }, color: string, at: number) => (
    <Show at={at} beat={beat}>
      <Angle cx={p.x} cy={p.y} from={0} to={a} arc={30} color={color} label="70°" rays={false} />
      <Angle cx={p.x} cy={p.y} from={a} to={180} arc={40} color={C.secant} label="110°" rays={false} />
      <Angle cx={p.x} cy={p.y} from={180} to={180 + a} arc={30} color={color} label="70°" rays={false} />
      <Angle cx={p.x} cy={p.y} from={180 + a} to={360} arc={40} color={C.secant} label="110°" rays={false} />
    </Show>
  );
  const [sx1, sy1] = pt(p1.x, p1.y, 90, a);
  const [sx2, sy2] = pt(p2.x, p2.y, 90, 180 + a);
  return (
    <svg className="nb-graph" viewBox="0 0 480 290" role="img" aria-label="Dos paralelas y una secante">
      <line x1={30} x2={450} y1={90} y2={90} stroke={C.ink} strokeWidth={2} />
      <line x1={30} x2={450} y1={200} y2={200} stroke={C.ink} strokeWidth={2} />
      <line x1={sx1} y1={sy1} x2={sx2} y2={sy2} stroke={C.ink} strokeWidth={2} />
      {beat === 0 && <Angle cx={p1.x} cy={p1.y} from={0} to={a} arc={30} color={C.curve} label="70°" rays={false} />}
      {cross(p1, C.curve, 1)}
      {cross(p2, C.curve, 2)}
    </svg>
  );
}

/** La bisectriz parte 85° 30′ en dos mitades iguales. */
function Bisectriz({ beat }: { beat: number }) {
  const t = useTween(beat >= 2 ? 1 : 0, beat, 1400);
  const cx = 110,
    cy = 230,
    a = 85.5;
  const [bx, by] = pt(cx, cy, 220 * t, a / 2);
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Bisectriz de un ángulo de 85 grados y 30 minutos">
      <Angle cx={cx} cy={cy} from={0} to={a} r={220} arc={50} color={C.curve} label="85° 30'" />
      <line x1={cx} y1={cy} x2={bx} y2={by} stroke={C.derivative} strokeWidth={2.4} strokeDasharray="7 5" />
      <Show at={2} beat={beat}>
        <Angle cx={cx} cy={cy} from={0} to={a / 2} arc={110} color={C.derivative} label="42° 45'" rays={false} />
        <Angle cx={cx} cy={cy} from={a / 2} to={a} arc={150} color={C.derivative} label="42° 45'" rays={false} />
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [Tipos, Comple, Minutos, Corte, Paralelas, Bisectriz];

export default function RectasAngulosEjercicios() {
  return (
    <ExerciseNotebook id="e1e-rectas" title="Rectas y ángulos" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as RECTAS_EJERCICIOS };
