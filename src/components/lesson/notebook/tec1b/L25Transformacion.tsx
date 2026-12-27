"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Gear } from "../tec1/mecanismos";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Barra, Nudo } from "./maquinas";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 5. Transformación del movimiento. */

export const MECHS = [
  { chip: "biela", name: "biela-manivela", lead: 0, holds: false },
  { chip: "cremall.", name: "piñón-cremallera", lead: 40, holds: false },
  { chip: "paso 10", name: "husillo de paso 10", lead: 10, holds: false },
  { chip: "paso 2", name: "husillo de paso 2", lead: 2, holds: true },
] as const;
/** El motor da como mucho 5 vueltas por segundo y divide cada vuelta en 200 pasos. */
export const TURNS = 5;
export const STEPS = 200;
export const MOVES = ["avance", "altura", "cuchilla"] as const;

export function checkCutter(pick: readonly number[]) {
  const [run, lift, blade] = pick.map((k) => MECHS[k]);
  if (run.lead === 0) return { ok: false, message: "La biela lleva el cabezal adelante y atrás unos milímetros. No puede recorrer toda la mesa." };
  if (run.lead * TURNS < 150) return { ok: false, message: `Con ${run.name}, el cabezal avanza a ${run.lead * TURNS} mm/s como mucho. Se piden 150 mm/s.` };
  if (lift.lead === 0) return { ok: false, message: "Con una biela la altura sube y baja sin parar. Hay que poder dejarla fija en cualquier punto." };
  if (lift.lead / STEPS > 0.02) return { ok: false, message: `Con ${lift.name}, cada paso del motor mueve la altura ${n(lift.lead / STEPS)} mm. Es poco preciso y, además, el cabezal se cae al apagar.` };
  if (blade.lead !== 0) return { ok: false, message: `Con ${blade.name}, el motor tendría que frenar e invertir el giro en cada corte. No llega a un vaivén rápido.` };
  return { ok: true, message: "La cremallera corre, el husillo fino coloca y sujeta, y la biela da el vaivén sin invertir el motor." };
}

type State = { pick: number[]; checked: boolean };
const INITIAL: State = { pick: [2, 2, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { pick: MOVES.map((_, k) => index(s.pick?.[k], 4, 2)), checked: s.checked === true };
};

function CrankScene({ beat }: { beat: number }) {
  const O = [96, 150] as const;
  const draw = (deg: number) => {
    const A = [96 + 50 * Math.cos((deg * Math.PI) / 180), 150 + 50 * Math.sin((deg * Math.PI) / 180)] as const;
    return { A, B: [A[0] + Math.sqrt(170 ** 2 - (A[1] - 150) ** 2), 150] as const };
  };
  const { A, B } = draw(beat === 0 ? -60 : 0);
  return (
    <Lienzo label={beat === 0 ? "Biela-manivela" : "La carrera es el doble de la manivela"}>
      {() => (
        <>
          <circle cx={96} cy={150} r={50} fill="none" stroke={TPAL.steelDark} strokeWidth={2} strokeDasharray="6 5" />
          <path d="M180,122 H420 M180,178 H420" stroke={TPAL.steelStroke} strokeWidth={5} />
          {beat >= 1 && <rect x={194} y={126} width={44} height={48} fill="none" stroke={TPAL.steelDark} strokeWidth={2} strokeDasharray="6 5" />}
          <rect x={q(B[0] - 22)} y={126} width={44} height={48} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          <Barra from={O} to={A} color={TPAL.warn} w={12} />
          <Barra from={A} to={B} w={10} />
          {[O, A, B].map(([x, y]) => (
            <Nudo key={x} x={x} y={y} r={6} />
          ))}
          <T x={96} y={86} size={19} bold color={TPAL.warn}>
            R = 40 mm
          </T>
          {beat >= 1 && (
            <g>
              <path d="M216,196 V226 M316,196 V226 M216,216 H316" stroke={TPAL.accent} strokeWidth={2} />
              <T x={266} y={252} size={20} bold color={TPAL.accent}>
                carrera: 80 mm
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CamScene({ beat }: { beat: number }) {
  const cam = "M-34,0 A34,34 0 1 0 34,0 C34,-22 14,-64 0,-64 C-14,-64 -34,-22 -34,0 Z";
  const items = [
    { x: 120, rot: 180, top: 150 - 34, name: "cerrada" },
    { x: 340, rot: 0, top: 150 - 64, name: "abierta" },
  ];
  return (
    <Lienzo label={beat === 0 ? "Leva con la punta hacia abajo: el seguidor está bajo" : "Al girar la leva, la punta levanta el seguidor"}>
      {() =>
        items.slice(0, beat + 1).map((c) => (
          <g key={c.name}>
            <path d={cam} transform={`translate(${c.x} 150) rotate(${c.rot})`} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.6} />
            <circle cx={c.x} cy={150} r={6} fill={TPAL.ink} />
            <rect x={c.x - 24} y={c.top - 12} width={48} height={12} rx={3} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            <rect x={c.x - 6} y={c.top - 70} width={12} height={58} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            <Turn cx={c.x} cy={150} r={80} from={-10} to={35} color={TPAL.warn} width={3} />
            <T x={c.x} y={272} size={19} bold>
              {`válvula ${c.name}`}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function LeadScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Piñón-cremallera: 63 milímetros por vuelta" : "Tornillo de paso 2: dos milímetros por vuelta"}>
      {() => (
        <>
          <Gear cx={90} cy={70} z={14} m={5} color={TPAL.warn} />
          <path d={`M30,132 V108 ${Array.from({ length: 13 }, () => "h4 l3,9 h5 l3,-9").join(" ")} h4 V132 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
          <T x={360} y={76} size={19} bold color={TPAL.warn}>
            piñón de 10 mm
          </T>
          <T x={360} y={104} size={19} bold>
            63 mm por vuelta
          </T>
          {beat >= 1 && (
            <g>
              <rect x={24} y={222} width={214} height={24} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2} />
              <path d={Array.from({ length: 21 }, (_, k) => `M${28 + k * 10},222 l6,24`).join(" ")} stroke={TPAL.steelStroke} strokeWidth={2} />
              <rect x={106} y={208} width={50} height={52} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
              <T x={360} y={228} size={19} bold color={TPAL.blueprint}>
                paso de 2 mm
              </T>
              <T x={360} y={256} size={19} bold>
                2 mm por vuelta
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CutterScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { pick, checked } = state;
  const [run, lift, blade] = pick.map((k) => MECHS[k]);
  const runOk = run.lead * TURNS >= 150;
  const liftOk = lift.lead > 0 && lift.lead / STEPS <= 0.02;
  const ok = checked && checkCutter(pick).ok;
  return (
    <Lienzo label={`Cortadora: avance con ${run.name}, altura con ${lift.name} y cuchilla con ${blade.name}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Cortadora de tela" />
          <rect x={10} y={70} width={226} height={14} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          <path d="M20,84 V236 M226,84 V236" stroke={TPAL.steelStroke} strokeWidth={6} />
          <path d="M10,226 H236" stroke={TPAL.accent} strokeWidth={6} />
          <rect x={92} y={60} width={56} height={34} rx={4} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
          <rect x={112} y={94} width={16} height={44} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          <rect x={100} y={134} width={40} height={36} rx={4} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />
          <path d="M114,170 h12 v44 l-6,12 l-6,-12 Z" fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.8} strokeLinejoin="round" />
          <Flecha x1={156} y1={52} x2={206} y2={52} color={TPAL.blueprint} width={2.4} head={7} />
          <T x={180} y={42} size={13} bold color={TPAL.blueprint}>
            avance
          </T>
          <Flecha x1={88} y1={104} x2={88} y2={142} color={TPAL.ink} width={2.4} head={7} />
          <T x={56} y={128} size={13} bold>
            altura
          </T>
          <Flecha x1={150} y1={194} x2={150} y2={174} color={TPAL.warn} width={2.4} head={7} />
          <Flecha x1={150} y1={190} x2={150} y2={212} color={TPAL.warn} width={2.4} head={7} />
          <T x={188} y={198} size={13} bold color={TPAL.warn}>
            cuchilla
          </T>
          {checked && <Badge x={122} y={270} text={ok ? "corta el patrón" : "no corta bien"} tone={ok ? "ok" : "warn"} />}
          {MOVES.map((name, i) => (
            <Fila key={name} y={26 + i * 48} title={name} name={name} options={MECHS.map((m) => m.chip)} active={pick[i]} onPick={(k) => change({ pick: pick.map((v, j) => (j === i ? k : v)) })} />
          ))}
          <Caption x={256} y={176} text="Prueba" />
          <SpecRow x={256} y={184} w={206} label="avance: 150 mm/s o más" value={checked ? `${run.lead * TURNS}` : "sin medir"} status={mark(checked, runOk)} />
          <SpecRow x={256} y={212} w={206} label="altura: pasos de 0,02 mm" value={checked ? (lift.lead ? n(lift.lead / STEPS) : "no") : ""} status={mark(checked, liftOk)} />
          <SpecRow x={256} y={240} w={206} label="altura: no cae al apagar" status={mark(checked, lift.holds)} />
          <SpecRow x={256} y={268} w={206} label="cuchilla: vaivén continuo" status={mark(checked, blade.lead === 0)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "biela-manivela",
    title: "Del giro al vaivén",
    say: "El motor gira siempre hacia el mismo lado y el émbolo va y viene. No hay que invertir nada.",
    doubt: ["¿Funciona al revés?", "Sí. En un motor de gasolina el émbolo empuja y la manivela, que allí se llama cigüeñal, gira."],
    steps: [
      <p key="a">La <strong>manivela</strong> gira y la <strong>biela</strong> empuja el émbolo, que solo puede ir recto.</p>,
      <div key="b">
        <p>El recorrido entre los dos extremos es la <strong>carrera</strong>.</p>
        <Formula tex={String.raw`C = 2R = 2 \cdot 40 = 80\ \text{mm}`} />
      </div>,
    ],
    scene: (beat) => <CrankScene beat={beat} />,
  },
  {
    eyebrow: "leva y seguidor",
    title: "Un movimiento a medida",
    say: "Lo que hace la leva está escrito en su contorno. Cambia la forma y cambias el movimiento.",
    steps: [
      <p key="a">La <strong>leva</strong> tiene una parte redonda. Mientras el seguidor se apoya en ella, no se mueve.</p>,
      <p key="b">Al llegar la punta, lo levanta. Así se abren las válvulas de un motor en el momento exacto.</p>,
    ],
    scene: (beat) => <CamScene beat={beat} />,
  },
  {
    eyebrow: "avance recto",
    title: "Rápido o preciso",
    say: "Fíjate en lo que avanza cada vuelta: ahí está la diferencia entre correr y afinar.",
    doubt: ["¿Por qué el tornillo sujeta la carga?", "Porque su filete es una rampa muy suave, como la del sinfín. El rozamiento impide que la carga lo haga girar."],
    steps: [
      <div key="a">
        <p>En el <strong>piñón-cremallera</strong>, una vuelta avanza el perímetro del piñón.</p>
        <Formula tex={String.raw`2\pi \cdot 10 \approx 63\ \text{mm}`} />
      </div>,
      <div key="b">
        <p>En el <strong>tornillo-tuerca</strong>, una vuelta avanza un paso.</p>
        <Note tone="blue">Va más de treinta veces más lento, pero coloca con precisión y sujeta la carga.</Note>
      </div>,
    ],
    scene: (beat) => <LeadScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una cortadora de tela",
  title: "Tres movimientos distintos",
  say: "Cada movimiento pide una cosa: correr, colocar con precisión o ir y venir sin parar.",
  pista: "El motor da 5 vueltas por segundo y 200 pasos por vuelta. Multiplica o divide lo que avanza cada mecanismo en una vuelta.",
  lead: "Elige qué mecanismo mueve el avance del cabezal, su altura y la cuchilla.",
  hint: "La cremallera avanza 40 mm por vuelta; los husillos de paso 10 y paso 2, eso mismo en milímetros. El motor da 5 vueltas por segundo, de 200 pasos cada una.",
  action: "Cortar una pieza",
  scene: (state, change) => <CutterScene state={state} change={change} />,
};

export default function L25Transformacion() {
  return <Leccion id="tec1b-25" title="Transformar el movimiento" initial={INITIAL} validate={validate} check={(s) => checkCutter(s.pick)} hojas={HOJAS} reto={RETO} />;
}
