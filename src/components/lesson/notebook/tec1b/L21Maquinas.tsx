"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, Turn, index } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Fila } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Apoyo, Barra, Nudo } from "./maquinas";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 1. Máquinas, mecanismos y grados de libertad. */

/** Cada unión quita movimientos relativos: soldar quita 3; dejar girar o deslizar quita 2. */
export const JOINTS = ["soldar", "girar", "deslizar"] as const;
const REMOVES = [3, 2, 2] as const;
export const PLACES = ["eje y manivela", "manivela y biela", "biela y émbolo", "émbolo y bastidor"] as const;
/** Movilidad de cuatro piezas en el plano, una de ellas fija. */
export const mobility = (j: readonly number[]) => 3 * 3 - j.reduce((s, k) => s + REMOVES[k], 0);

export function checkPress(j: readonly number[]) {
  const m = mobility(j);
  if (m < 1) return { ok: false, message: `Con ${j.filter((k) => k === 0).length === 1 ? "una unión soldada" : "tantas uniones soldadas"} no queda ningún movimiento libre. El motor empuja y la prensa no se mueve.` };
  if (j[0] !== 1) return { ok: false, message: "El motor gira, así que la manivela tiene que poder girar en su eje." };
  if (j[3] !== 2) return { ok: false, message: "Se mueve, pero el émbolo se balancea alrededor de un punto. Para prensar tiene que ir recto por su guía." };
  if (j[1] !== 1 || j[2] !== 1) return { ok: false, message: "La biela cambia de inclinación en cada vuelta. Sus dos extremos tienen que poder girar." };
  return { ok: true, message: "Queda un solo movimiento libre: el motor gira y el émbolo sube y baja recto." };
}

type State = { joints: number[]; checked: boolean };
const INITIAL: State = { joints: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { joints: PLACES.map((_, k) => index(s.joints?.[k], 3, 0)), checked: s.checked === true };
};

function ChainScene({ beat }: { beat: number }) {
  const rows = [
    ["entrada", "el motor aporta el giro", "ok"],
    ["transmisión", "la correa lo lleva a otro eje", "blue"],
    ["transformación", "la biela lo hace vaivén", "accent"],
    ["salida", "el émbolo prensa", "warn"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Entrada y transmisión de una prensa" : "Entrada, transmisión, transformación y salida de una prensa"}>
      {() =>
        rows.slice(0, beat === 0 ? 2 : 4).map(([a, b, tone], k) => (
          <g key={a}>
            {k > 0 && <Flecha x1={94} y1={3 + k * 78} x2={94} y2={17 + k * 78} width={2.6} />}
            <Caja x={14} y={20 + k * 78} w={160} h={48} text={a} tone={tone} size={19} />
            <T x={192} y={50 + k * 78} size={18} bold anchor="start">
              {b}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function FreeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una barra suelta en el plano tiene tres movimientos" : "Una barra articulada en un punto solo puede girar"}>
      {() => (
        <>
          <Barra from={[60, 200]} to={[170, 140]} w={14} />
          <Flecha x1={115} y1={170} x2={196} y2={170} color={TPAL.warn} width={3} head={8} />
          <Flecha x1={115} y1={170} x2={115} y2={88} color={TPAL.warn} width={3} head={8} />
          <Turn cx={115} cy={170} r={56} from={-75} to={-35} color={TPAL.warn} width={3} />
          <T x={115} y={258} size={20} bold>
            suelta: 3
          </T>
          {beat >= 1 && (
            <g>
              <Barra from={[300, 200]} to={[410, 140]} w={14} />
              <Apoyo x={300} y={200} k={1.2} />
              <Nudo x={300} y={200} r={6} />
              <Turn cx={300} cy={200} r={144} from={-20} to={-50} color={TPAL.warn} width={3} />
              <T x={360} y={258} size={20} bold color={TPAL.ok}>
                articulada: 1
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CountScene({ beat }: { beat: number }) {
  const O = [90, 160] as const;
  const A = [132, 104] as const;
  const B = [330, 160] as const;
  return (
    <Lienzo label={beat === 0 ? "Mecanismo de biela y manivela con sus tres piezas móviles" : "Las cuatro uniones del mecanismo"}>
      {() => (
        <>
          <path d="M280,132 H440 M280,188 H440" stroke={TPAL.steelStroke} strokeWidth={5} />
          <rect x={300} y={136} width={66} height={48} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <Apoyo x={O[0]} y={O[1]} k={1.3} />
          <Barra from={O} to={A} w={13} color={TPAL.warn} />
          <Barra from={A} to={B} w={11} />
          {[O, A, B].map(([x, y]) => (
            <Nudo key={x} x={x} y={y} r={6} />
          ))}
          <T x={76} y={106} size={18} bold color={TPAL.warn}>
            manivela
          </T>
          <T x={226} y={106} size={18} bold color={TPAL.blueprint}>
            biela
          </T>
          <T x={404} y={166} size={18} bold>
            émbolo
          </T>
          {beat >= 1 &&
            (
              [
                [90, 226, "1"],
                [138, 84, "2"],
                [330, 214, "3"],
                [404, 214, "4"],
              ] as const
            ).map(([x, y, t]) => (
              <g key={t}>
                <circle cx={x} cy={y} r={13} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} />
                <T x={x} y={y + 6} size={17} bold color={TPAL.accent}>
                  {t}
                </T>
              </g>
            ))}
        </>
      )}
    </Lienzo>
  );
}

function PressScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { joints, checked } = state;
  const ok = checked && checkPress(joints).ok;
  const t = useLiveClock(ok, 1);
  const ang = -0.6 + t * 1.6;
  const O = [118, 84] as const;
  const A = [118 + 30 * Math.cos(ang), 84 + 30 * Math.sin(ang)] as const;
  const B = [118, A[1] + Math.sqrt(100 ** 2 - (A[0] - 118) ** 2)] as const;
  const m = mobility(joints);
  const at = [O, A, B, [118, B[1] + 26]] as const;
  return (
    <Lienzo label={`Prensa con las uniones: ${joints.map((k, i) => `${PLACES[i]}, ${JOINTS[k]}`).join("; ")}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="La prensa" />
          <path d="M60,150 V264 M176,150 V264" stroke={TPAL.steelStroke} strokeWidth={6} />
          <circle cx={118} cy={84} r={38} fill={TPAL.steelLight} stroke={TPAL.steelDark} strokeWidth={2} />
          <rect x={78} y={q(B[1] - 4)} width={80} height={40} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          {joints[3] === 1 ? <Barra from={[118, B[1] + 26]} to={[63, B[1] + 26]} w={6} color={TPAL.steelStroke} /> : <path d={`M66,${q(B[1] + 16)} H78 M158,${q(B[1] + 16)} H170`} stroke={TPAL.steelStroke} strokeWidth={joints[3] === 0 ? 10 : 3} />}
          <Barra from={O} to={A} color={TPAL.warn} />
          <Barra from={A} to={B} />
          {at.map(([x, y], i) => {
            if (i === 3 && joints[3] !== 1) return null;
            return joints[i] === 1 ? (
              <Nudo key={i} x={x} y={y} />
            ) : joints[i] === 0 ? (
              <rect key={i} x={q(x - 6)} y={q(y - 6)} width={12} height={12} fill={TPAL.ink} />
            ) : (
              <rect key={i} x={q(x - 10)} y={q(y - 5)} width={20} height={10} rx={2} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2} />
            );
          })}
          {checked && <Badge x={118} y={290} text={ok ? "prensa" : m < 1 ? "bloqueada" : "no prensa bien"} tone={ok ? "ok" : "warn"} />}
          {PLACES.map((name, i) => (
            <Fila key={name} y={26 + i * 52} title={name} name={name} options={JOINTS} active={joints[i]} onPick={(k) => change({ joints: joints.map((v, j) => (j === i ? k : v)) })} />
          ))}
          <Caption x={256} y={244} text="Movimientos libres" />
          <T x={256} y={272} size={20} bold anchor="start" color={!checked ? TPAL.muted : m === 1 ? TPAL.ok : TPAL.warn}>
            {checked ? `${Math.max(0, m)}` : "sin probar"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "máquinas",
    title: "El camino del movimiento",
    say: "En cualquier máquina puedes seguir el movimiento desde donde entra hasta donde trabaja.",
    doubt: ["¿Y el bastidor?", "Es estructura: sujeta los ejes y aguanta las fuerzas, pero no se mueve. Sin él no habría mecanismo."],
    steps: [
      <p key="a">Un <strong>mecanismo</strong> transmite o cambia el movimiento. Una <strong>máquina</strong> añade una fuente de energía y una tarea útil.</p>,
      <p key="b"><strong>Transmitir</strong> es llevar el mismo tipo de movimiento a otro sitio. <strong>Transformar</strong> es cambiarlo de tipo.</p>,
    ],
    scene: (beat) => <ChainScene beat={beat} />,
  },
  {
    eyebrow: "grados de libertad",
    title: "Quitar movimientos",
    say: "Diseñar un mecanismo consiste en quitar movimientos hasta que solo quede el que interesa.",
    steps: [
      <p key="a">Una pieza suelta en el plano tiene tres <strong>grados de libertad</strong>: dos para desplazarse y uno para girar.</p>,
      <p key="b">Una <strong>articulación</strong> le quita dos y solo la deja girar. Una guía también quita dos y solo la deja deslizar.</p>,
    ],
    scene: (beat) => <FreeScene beat={beat} />,
  },
  {
    eyebrow: "movilidad",
    title: "Contar antes de montar",
    say: "Si la cuenta da 1, basta un motor para mover todo el conjunto.",
    doubt: ["¿Y si sale 0?", "El conjunto no se mueve: es una estructura. Si sale 2, harían falta dos motores para controlarlo."],
    steps: [
      <p key="a">Este mecanismo tiene tres piezas móviles. Sueltas, sumarían 3&nbsp;·&nbsp;3&nbsp;=&nbsp;9 movimientos.</p>,
      <div key="b">
        <p>Sus cuatro uniones quitan dos cada una.</p>
        <Formula tex={String.raw`3 \cdot 3 - 2 \cdot 4 = 1`} />
        <Note tone="blue">Queda uno: al girar la manivela, todo lo demás la sigue.</Note>
      </div>,
    ],
    scene: (beat) => <CountScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una prensa",
  title: "Une las cuatro piezas",
  say: "Piensa en cada unión por separado: qué movimiento necesitan esas dos piezas entre sí.",
  pista: "La manivela gira en su eje y la biela cambia de inclinación por sus dos extremos. El émbolo es el único que no gira.",
  lead: "El motor hace girar la manivela. Elige cada unión para que el émbolo suba y baje recto.",
  hint: "Soldar deja las dos piezas fijas entre sí. Un cuadrado negro es una soldadura y un círculo, una articulación.",
  action: "Arrancar el motor",
  scene: (state, change) => <PressScene state={state} change={change} />,
};

export default function L21Maquinas() {
  return <Leccion id="tec1b-21" title="Máquinas y mecanismos" initial={INITIAL} validate={validate} check={(s) => checkPress(s.joints)} hojas={HOJAS} reto={RETO} />;
}
