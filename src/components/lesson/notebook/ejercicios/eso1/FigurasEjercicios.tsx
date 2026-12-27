"use client";

import { C } from "../../kit";
import { useTween } from "../../tween";
import { ExerciseNotebook, Show, type ExerciseFigure, type ExerciseSpec } from "../ExerciseSheet";

/** 1.º ESO · 12 Figuras geométricas: ejercicios resueltos en pizarra. */
const EXERCISES: ExerciseSpec[] = [
  {
    title: "El tercer ángulo",
    level: "basico",
    lesson: 1,
    statement: <p>Dos ángulos de un triángulo miden 50° y 75°. ¿Cuánto mide el tercero?</p>,
    datos: true,
    steps: [
      { tex: String.raw`50^\circ + 75^\circ = 125^\circ`, say: "Sumamos los dos ángulos que conocemos." },
      { tex: String.raw`180^\circ - 125^\circ = 55^\circ`, say: "Restamos de 180°, que es lo que suman siempre los tres ángulos de un triángulo.", fig: { from: 0 } },
    ],
    answer: "El tercer ángulo mide 55°",
  },
  {
    title: "Clasificar un triángulo",
    level: "basico",
    lesson: 1,
    statement: <p>Un triángulo tiene lados de 5 cm, 5 cm y 8 cm, y uno de sus ángulos mide 106°. Clasifícalo por sus lados y por sus ángulos.</p>,
    datos: true,
    steps: [
      { say: "Lo clasificamos por los lados: tiene dos iguales, así que es isósceles.", fig: { from: 0 } },
      { say: "Lo clasificamos por los ángulos: uno pasa de 90°, así que es obtusángulo.", fig: { from: 1 } },
    ],
    answer: "Es isósceles y obtusángulo",
  },
  {
    title: "El cuarto ángulo",
    level: "basico",
    lesson: 2,
    statement: <p>Tres ángulos de un cuadrilátero miden 110°, 80° y 95°. ¿Cuánto mide el cuarto?</p>,
    datos: true,
    steps: [
      { tex: String.raw`110^\circ + 80^\circ + 95^\circ = 285^\circ`, say: "Sumamos los tres ángulos que conocemos." },
      { tex: String.raw`360^\circ - 285^\circ = 75^\circ`, say: "Restamos de 360°, que es lo que suman siempre los cuatro ángulos de un cuadrilátero.", fig: { from: 0 } },
    ],
    answer: "El cuarto ángulo mide 75°",
  },
  {
    title: "Caras, vértices y aristas",
    level: "basico",
    statement: <p>Un prisma tiene por base un pentágono. ¿Cuántas caras, vértices y aristas tiene? Comprueba el resultado con la fórmula de Euler.</p>,
    steps: [
      { tex: String.raw`C = 5 + 2 = 7`, say: "Contamos las caras: cinco rectángulos laterales y las dos bases.", fig: { from: 0 } },
      { tex: String.raw`V = 2 \cdot 5 = 10`, say: "Contamos los vértices: cinco en cada base." },
      { tex: String.raw`A = 3 \cdot 5 = 15`, say: "Contamos las aristas: cinco en cada base y cinco laterales." },
      { tex: String.raw`C + V = 7 + 10 = 17 = 15 + 2 = A + 2`, say: "Comprobamos con la fórmula de Euler.", note: "En todo poliedro convexo, caras más vértices es igual a aristas más 2." },
    ],
    answer: "7 caras, 10 vértices y 15 aristas",
  },
  {
    title: "Ángulos del pentágono",
    level: "medio",
    lesson: 3,
    statement: <p>¿Cuánto suman los ángulos de un pentágono? Si es regular, ¿cuánto mide cada uno?</p>,
    datos: true,
    steps: [
      { say: "Trazamos las diagonales desde un vértice: el pentágono queda partido en 3 triángulos.", fig: { from: 0 } },
      { tex: String.raw`3 \cdot 180^\circ = 540^\circ`, say: "Multiplicamos por 180°, lo que aporta cada triángulo." },
      { tex: String.raw`540^\circ : 5 = 108^\circ`, say: "Repartimos entre los cinco ángulos, que son iguales porque es regular." },
    ],
    answer: "Suman 540° y cada uno mide 108°",
  },
  {
    title: "La circunferencia",
    level: "medio",
    lesson: 4,
    statement: String.raw`Una circunferencia tiene 4 cm de radio. ¿Cuánto mide su diámetro? ¿Y su longitud? (Usa $\pi = 3{,}14$).`,
    steps: [
      { tex: String.raw`d = 2 \cdot r = 2 \cdot 4 = 8`, say: "Calculamos el diámetro: dos radios.", fig: { from: 0 } },
      { tex: String.raw`L = 2 \cdot \pi \cdot r = 2 \cdot 3{,}14 \cdot 4 = 25{,}12`, say: "Calculamos la longitud.", note: "La longitud de una circunferencia es un poco más de tres veces su diámetro.", fig: { from: 1 } },
    ],
    answer: "Diámetro 8 cm y longitud 25,12 cm",
  },
  {
    title: "Ángulos del octógono",
    level: "medio",
    lesson: 3,
    statement: <p>¿Cuánto suman los ángulos de un octógono? Si es regular, ¿cuánto mide cada uno?</p>,
    steps: [
      { tex: String.raw`8 - 2 = 6`, say: "Trazamos las diagonales desde un vértice: el octógono queda partido en 6 triángulos.", fig: { from: 0 } },
      { tex: String.raw`6 \cdot 180^\circ = 1080^\circ`, say: "Multiplicamos por 180°, lo que aporta cada triángulo." },
      { tex: String.raw`1080^\circ : 8 = 135^\circ`, say: "Repartimos entre los ocho ángulos, que son iguales porque es regular." },
    ],
    answer: "Suman 1080° y cada uno mide 135°",
  },
  {
    title: "Vueltas de una rueda",
    level: "medio",
    lesson: 4,
    statement: String.raw`Una rueda de bicicleta tiene 35 cm de radio. ¿Cuántas vueltas da al recorrer 21,98 m? (Usa $\pi = 3{,}14$).`,
    steps: [
      { tex: String.raw`L = 2 \cdot 3{,}14 \cdot 35 = 219{,}8`, say: "Calculamos lo que avanza la rueda en una vuelta: la longitud de su circunferencia, en centímetros.", fig: { from: 0 } },
      { tex: String.raw`21{,}98 \cdot 100 = 2198`, say: "Pasamos el recorrido a centímetros." },
      { tex: String.raw`2198 : 219{,}8 = 10`, say: "Dividimos el recorrido entre lo que avanza cada vuelta.", fig: { from: 2 } },
    ],
    answer: "La rueda da 10 vueltas",
  },
  {
    title: "El trapecio isósceles",
    level: "reto",
    lesson: 2,
    statement: <p>En un trapecio isósceles, uno de los ángulos de la base mayor mide 65°. ¿Cuánto miden los otros tres?</p>,
    datos: true,
    steps: [
      { say: "Usamos que es isósceles: el otro ángulo de la base mayor también mide 65°." },
      { tex: String.raw`360^\circ - 65^\circ - 65^\circ = 230^\circ`, say: "Restamos de 360°, lo que suman los cuatro ángulos de un cuadrilátero." },
      { tex: String.raw`230^\circ : 2 = 115^\circ`, say: "Repartimos entre los dos ángulos de arriba, que también son iguales.", fig: { from: 0 } },
    ],
    answer: "65°, 115° y 115°",
  },
  {
    title: "El hexágono regular",
    level: "reto",
    lesson: 3,
    statement: <p>Un hexágono regular tiene 5 cm de lado. ¿Cuánto mide su ángulo central? ¿Y su perímetro?</p>,
    steps: [
      { tex: String.raw`360^\circ : 6 = 60^\circ`, say: "Repartimos la vuelta entera, desde el centro, en 6 partes.", fig: { from: 0 } },
      { say: "Vemos que cada triángulo es equilátero, así que el radio también mide 5 cm.", note: { q: "¿Por qué es equilátero?", a: "Tiene un ángulo de 60° y dos lados iguales, los radios; los otros dos ángulos son iguales y suman 120°, así que también miden 60°." } },
      { tex: String.raw`6 \cdot 5 = 30`, say: "Calculamos el perímetro: seis lados.", fig: { from: 2 } },
    ],
    answer: "Ángulo central 60° y perímetro 30 cm",
  },
  {
    title: "¿Cuántos lados tiene?",
    level: "reto",
    lesson: 3,
    statement: <p>El ángulo central de un polígono regular mide 40°. ¿Cuántos lados tiene? ¿Cuánto mide cada uno de sus ángulos interiores?</p>,
    steps: [
      { tex: String.raw`360^\circ : 40^\circ = 9`, say: "Calculamos cuántos ángulos centrales caben en una vuelta entera: tantos como lados.", fig: { from: 0 } },
      { tex: String.raw`(9 - 2) \cdot 180^\circ = 1260^\circ`, say: "Calculamos lo que suman los ángulos interiores del eneágono." },
      { tex: String.raw`1260^\circ : 9 = 140^\circ`, say: "Repartimos entre los nueve ángulos, que son iguales.", note: "Otra forma: el ángulo interior es 180° menos el central, 180° - 40° = 140°.", fig: { from: 2 } },
    ],
    answer: "Tiene 9 lados y cada ángulo interior mide 140°",
  },
  {
    title: "¿Qué poliedro es?",
    level: "reto",
    statement: <p>Un poliedro tiene 12 vértices y 18 aristas. ¿Cuántas caras tiene? Si es un prisma, ¿cuál es su base?</p>,
    steps: [
      { tex: String.raw`C + V = A + 2`, say: "Escribimos la fórmula de Euler." },
      { tex: String.raw`C = 18 + 2 - 12 = 8`, say: "Sustituimos los datos y despejamos las caras." },
      { tex: String.raw`12 : 2 = 6`, say: "Si es un prisma, los vértices se reparten entre sus dos bases: cada base tiene 6 vértices, así que es un hexágono.", fig: { from: 2 } },
    ],
    answer: "Tiene 8 caras; sería un prisma hexagonal",
  },
];

/** Triángulo con dos ángulos dados; el tercero aparece. */
function Tercero({ beat }: { beat: number }) {
  const A = [70, 240],
    B = [410, 240],
    P = [70 + 340 * 0.42, 60];
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Triángulo con ángulos de 50 y 75 grados">
      <path d={`M${A.join(",")} L${B.join(",")} L${P.join(",")} z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <text x={A[0]! + 46} y={A[1]! - 10} fontSize={18} fill={C.curve}>
        50°
      </text>
      <text x={B[0]! - 70} y={B[1]! - 10} fontSize={18} fill={C.secant}>
        75°
      </text>
      <Show at={2} beat={beat}>
        <text x={P[0]!} y={P[1]! + 40} textAnchor="middle" fontSize={20} fill={C.derivative}>
          55°
        </text>
      </Show>
      {beat < 2 && (
        <text x={P[0]!} y={P[1]! + 40} textAnchor="middle" fontSize={20} fill={C.muted}>
          ?
        </text>
      )}
    </svg>
  );
}

/** Triángulo 5 – 5 – 8: se marcan los lados iguales y luego el ángulo obtuso. */
function Isosceles({ beat }: { beat: number }) {
  const A = [80, 220],
    B = [400, 220],
    P = [240, 100];
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Triángulo isósceles obtusángulo">
      <path d={`M${A.join(",")} L${B.join(",")} L${P.join(",")} z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <text x={128} y={152} fontSize={17} fill={C.ink}>
        5 cm
      </text>
      <text x={310} y={152} fontSize={17} fill={C.ink}>
        5 cm
      </text>
      <text x={240} y={248} textAnchor="middle" fontSize={17} fill={C.ink}>
        8 cm
      </text>
      <Show at={1} beat={beat}>
        <line x1={152} x2={168} y1={168} y2={152} stroke={C.tangent} strokeWidth={3} />
        <line x1={312} x2={328} y1={152} y2={168} stroke={C.tangent} strokeWidth={3} />
      </Show>
      <Show at={2} beat={beat}>
        <path d="M220.8,114.4 A24,24 0 0 0 259.2,114.4" fill="none" stroke={C.derivative} strokeWidth={2.4} />
        <text x={240} y={150} textAnchor="middle" fontSize={18} fill={C.derivative}>
          106°
        </text>
      </Show>
    </svg>
  );
}

const poly = (n: number, cx: number, cy: number, r: number, rot = -90) =>
  Array.from({ length: n }, (_, i) => [cx + r * Math.cos(((rot + (360 * i) / n) * Math.PI) / 180), cy + r * Math.sin(((rot + (360 * i) / n) * Math.PI) / 180)] as const);

/** Cuadrilátero con tres ángulos dados; el cuarto aparece. */
function Cuadrilatero({ beat }: { beat: number }) {
  const A = [154, 225],
    B = [386, 230],
    Cc = [370, 60],
    D = [110, 60];
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Cuadrilátero con tres ángulos conocidos">
      <path d={`M${A.join(",")} L${B.join(",")} L${Cc.join(",")} L${D.join(",")} z`} fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <text x={A[0]! + 14} y={A[1]! - 14} fontSize={18} fill={C.curve}>
        110°
      </text>
      <text x={B[0]! - 56} y={B[1]! - 14} fontSize={18} fill={C.secant}>
        80°
      </text>
      <text x={Cc[0]! - 62} y={Cc[1]! + 32} fontSize={18} fill={C.tangent}>
        95°
      </text>
      <Show at={2} beat={beat}>
        <text x={D[0]! + 24} y={D[1]! + 36} fontSize={20} fill={C.derivative}>
          75°
        </text>
      </Show>
      {beat < 2 && (
        <text x={D[0]! + 24} y={D[1]! + 36} fontSize={20} fill={C.muted}>
          ?
        </text>
      )}
    </svg>
  );
}

/** Prisma de base regular de n lados, en perspectiva caballera. */
function Prisma({ beat, n, showAt }: { beat: number; n: number; showAt: [number, number, number] }) {
  const f = poly(n, 150, 175, 80).map((p) => [p[0], p[1]] as const);
  const b = f.map((p) => [p[0] + 140, p[1] - 70] as const);
  const path = (v: readonly (readonly [number, number])[]) => `M${v.map((p) => p.join(",")).join(" L")} z`;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label={`Prisma de base con ${n} lados`}>
      <path d={path(b)} fill={`${C.secant}22`} stroke={C.ink} strokeWidth={1.6} strokeDasharray="6 4" />
      {f.map((p, i) => (
        <line key={i} x1={p[0]} y1={p[1]} x2={b[i]![0]} y2={b[i]![1]} stroke={C.ink} strokeWidth={1.6} strokeDasharray="6 4" />
      ))}
      <path d={path(f)} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.2} />
      <Show at={showAt[0]} beat={beat}>
        <path d={path(f)} fill={`${C.curve}44`} stroke={C.curve} strokeWidth={3} />
        <path d={path(b)} fill={`${C.secant}44`} stroke={C.secant} strokeWidth={3} />
      </Show>
      <Show at={showAt[1]} beat={beat}>
        {[...f, ...b].map((p, i) => (
          <circle key={i} cx={p[0]} cy={p[1]} r={5} fill={C.derivative} />
        ))}
      </Show>
      <Show at={showAt[2]} beat={beat}>
        {f.map((p, i) => (
          <line key={i} x1={p[0]} y1={p[1]} x2={b[i]![0]} y2={b[i]![1]} stroke={C.tangent} strokeWidth={3} />
        ))}
      </Show>
    </svg>
  );
}

const PrismaPentagonal: ExerciseFigure = ({ beat }) => <Prisma beat={beat} n={5} showAt={[1, 2, 3]} />;
const PrismaHexagonal: ExerciseFigure = ({ beat }) => <Prisma beat={beat} n={6} showAt={[3, 3, 3]} />;

/** Pentágono partido en tres triángulos desde un vértice. */
function Pentagono({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1300);
  const v = poly(5, 240, 150, 120);
  const colors = [C.curve, C.secant, C.tangent];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Pentágono partido en tres triángulos">
      {[1, 2, 3].map((k, i) => (
        <path
          key={k}
          d={`M${v[0]!.join(",")} L${v[k]!.join(",")} L${v[k + 1]!.join(",")} z`}
          fill={`${colors[i]}44`}
          opacity={Math.max(0, Math.min(1, t * 3 - i))}
        />
      ))}
      <path d={`M${v.map((p) => p.join(",")).join(" L")} z`} fill="none" stroke={C.ink} strokeWidth={2} />
      {[2, 3].map((k) => (
        <line key={k} x1={v[0]![0]} y1={v[0]![1]} x2={v[k]![0]} y2={v[k]![1]} stroke={C.ink} strokeWidth={1.6} strokeDasharray="6 4" opacity={t} />
      ))}
    </svg>
  );
}

/** Octógono partido en seis triángulos desde un vértice. */
function Octogono({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 1 : 0, beat, 1800);
  const v = poly(8, 240, 150, 120, -112.5);
  const colors = [C.curve, C.secant, C.tangent];
  return (
    <svg className="nb-graph" viewBox="0 0 480 300" role="img" aria-label="Octógono partido en seis triángulos">
      {[1, 2, 3, 4, 5, 6].map((k, i) => (
        <path
          key={k}
          d={`M${v[0]!.join(",")} L${v[k]!.join(",")} L${v[k + 1]!.join(",")} z`}
          fill={`${colors[i % 3]}44`}
          opacity={Math.max(0, Math.min(1, t * 6 - i))}
        />
      ))}
      <path d={`M${v.map((p) => p.join(",")).join(" L")} z`} fill="none" stroke={C.ink} strokeWidth={2} />
      {[2, 3, 4, 5, 6].map((k) => (
        <line key={k} x1={v[0]![0]} y1={v[0]![1]} x2={v[k]![0]} y2={v[k]![1]} stroke={C.ink} strokeWidth={1.6} strokeDasharray="6 4" opacity={t} />
      ))}
    </svg>
  );
}

/** Circunferencia: radio, diámetro y su longitud desenrollada. */
function Circulo({ beat }: { beat: number }) {
  const unroll = useTween(beat >= 2 ? 1 : 0, beat, 1800);
  const r = 60,
    cx = 120,
    cy = 110;
  const L = 2 * Math.PI * r;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Circunferencia de radio 4">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.curve} strokeWidth={2.4} strokeDasharray={`${L * (1 - unroll)} ${L}`} />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={C.secant} strokeWidth={2.2} />
      <text x={cx + r / 2} y={cy - 8} textAnchor="middle" fontSize={16} fill={C.secant}>
        r = 4
      </text>
      <Show at={1} beat={beat}>
        <line x1={cx - r} y1={cy + 2} x2={cx + r} y2={cy + 2} stroke={C.tangent} strokeWidth={2.2} strokeDasharray="6 4" />
        <text x={cx} y={cy + 24} textAnchor="middle" fontSize={16} fill={C.tangent}>
          d = 8
        </text>
      </Show>
      <line x1={40} x2={40 + 400 * unroll} y1={240} y2={240} stroke={C.curve} strokeWidth={3} />
      <Show at={2} beat={beat}>
        {[1, 2, 3].map((k) => (
          <line key={k} x1={40 + (400 / Math.PI) * k} x2={40 + (400 / Math.PI) * k} y1={232} y2={248} stroke={C.tangent} strokeWidth={2} />
        ))}
        <text x={240} y={270} textAnchor="middle" fontSize={17} fill={C.curve}>
          L = 25,12 cm: algo más de 3 diámetros
        </text>
      </Show>
    </svg>
  );
}

/** Rueda que avanza una vuelta tras otra sobre el suelo. */
function Rueda({ beat }: { beat: number }) {
  const t = useTween(beat >= 3 ? 1 : 0, beat, 2200);
  const r = 40,
    y = 160,
    x0 = 70,
    run = 340;
  const cx = x0 + run * t;
  const ang = (run * t * 360) / (run / 10);
  const a = (ang * Math.PI) / 180;
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Rueda que avanza sobre el suelo">
      <line x1={x0 - 20} x2={x0 + run + 40} y1={y + r} y2={y + r} stroke={C.ink} strokeWidth={2} />
      <circle cx={cx} cy={y} r={r} fill={`${C.curve}18`} stroke={C.curve} strokeWidth={2.6} />
      <line x1={cx} y1={y} x2={cx + r * Math.cos(a)} y2={y + r * Math.sin(a)} stroke={C.secant} strokeWidth={2.4} />
      <Show at={1} beat={beat}>
        <path d={`M${x0 - r},${y + r + 18} L${x0 - r + 2 * Math.PI * r * 0.5},${y + r + 18}`} stroke={C.tangent} strokeWidth={3} />
        <text x={x0 - r + Math.PI * r * 0.5} y={y + r + 40} textAnchor="middle" fontSize={16} fill={C.tangent}>
          1 vuelta
        </text>
      </Show>
      <Show at={3} beat={beat}>
        {Array.from({ length: 11 }, (_, k) => (
          <line key={k} x1={x0 + (run / 10) * k} x2={x0 + (run / 10) * k} y1={y + r + 8} y2={y + r + 22} stroke={C.derivative} strokeWidth={2} />
        ))}
        <text x={240} y={250} textAnchor="middle" fontSize={18} fill={C.derivative}>
          10 vueltas
        </text>
      </Show>
    </svg>
  );
}

/** Trapecio isósceles con sus cuatro ángulos. */
function Trapecio({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 260" role="img" aria-label="Trapecio isósceles">
      <path d="M60,220 L420,220 L345,60 L135,60 z" fill={`${C.curve}18`} stroke={C.ink} strokeWidth={2} />
      <text x={100} y={208} fontSize={18} fill={C.curve}>
        65°
      </text>
      <Show at={1} beat={beat}>
        <text x={350} y={208} fontSize={18} fill={C.curve}>
          65°
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <text x={150} y={90} fontSize={18} fill={C.secant}>
          115°
        </text>
        <text x={290} y={90} fontSize={18} fill={C.secant}>
          115°
        </text>
      </Show>
    </svg>
  );
}

/** Hexágono regular dividido en seis triángulos equiláteros. */
function Hexagono({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 6 : 0, beat, 1800);
  const v = poly(6, 240, 140, 110, 0);
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Hexágono regular con seis triángulos">
      {v.map((p, i) => {
        const q = v[(i + 1) % 6]!;
        const k = Math.max(0, Math.min(1, t - i));
        return <path key={i} d={`M240,140 L${p.join(",")} L${q.join(",")} z`} fill={`${i % 2 ? C.curve : C.secant}33`} stroke={C.ink} strokeWidth={1.2} opacity={k} />;
      })}
      <path d={`M${v.map((p) => p.join(",")).join(" L")} z`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <Show at={1} beat={beat}>
        <path d="M268,140 A28,28 0 0 0 254,116" fill="none" stroke={C.derivative} strokeWidth={2.2} />
        <text x={292} y={126} fontSize={17} fill={C.derivative}>
          60°
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <text x={240} y={272} textAnchor="middle" fontSize={18} fill={C.tangent}>
          6 lados de 5 cm = 30 cm
        </text>
      </Show>
    </svg>
  );
}

/** Polígono de 9 lados: ángulo central de 40° y ángulo interior de 140°. */
function Eneagono({ beat }: { beat: number }) {
  const t = useTween(beat >= 1 ? 9 : 0, beat, 2000);
  const v = poly(9, 240, 140, 115);
  const [c0, c1] = [v[0]!, v[1]!];
  const mid = [(c0[0] + c1[0]) / 2, (c0[1] + c1[1]) / 2];
  const toC = (p: readonly [number, number] | readonly number[], k: number) => [p[0]! + (240 - p[0]!) * k, p[1]! + (140 - p[1]!) * k];
  const i0 = toC(v[0]!, 0.3);
  return (
    <svg className="nb-graph" viewBox="0 0 480 280" role="img" aria-label="Polígono regular de nueve lados">
      {v.map((p, i) => {
        const q = v[(i + 1) % 9]!;
        const k = Math.max(0, Math.min(1, t - i));
        return <path key={i} d={`M240,140 L${p.join(",")} L${q.join(",")} z`} fill={`${i % 2 ? C.curve : C.secant}33`} stroke={C.ink} strokeWidth={1.2} opacity={k} />;
      })}
      <path d={`M${v.map((p) => p.join(",")).join(" L")} z`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <Show at={1} beat={beat}>
        <text x={mid[0]! + 6} y={mid[1]! + 52} textAnchor="middle" fontSize={17} fill={C.derivative}>
          40°
        </text>
      </Show>
      <Show at={3} beat={beat}>
        <text x={i0[0]!} y={i0[1]! + 6} textAnchor="middle" fontSize={17} fill={C.tangent}>
          140°
        </text>
      </Show>
    </svg>
  );
}

const FIGURES: (ExerciseFigure | null)[] = [
  Tercero,
  Isosceles,
  Cuadrilatero,
  PrismaPentagonal,
  Pentagono,
  Circulo,
  Octogono,
  Rueda,
  Trapecio,
  Hexagono,
  Eneagono,
  PrismaHexagonal,
];

export default function FigurasEjercicios() {
  return (
    <ExerciseNotebook id="e1e-figuras" title="Figuras geométricas" level="1.º de ESO" exercises={EXERCISES} figures={FIGURES} />
  );
}

export { EXERCISES as FIGURAS_EJERCICIOS };
