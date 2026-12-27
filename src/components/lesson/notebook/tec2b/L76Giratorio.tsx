"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Estator, FASES, Jaula } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 15. Motor trifásico: campo giratorio y deslizamiento. */

/** Velocidad del campo, en rpm, con `poles` polos. */
export const sync = (hz: number, poles: number) => (60 * hz) / (poles / 2);
export const POLES = [2, 4, 6, 8] as const;
export const ORDERS = ["1, 2, 3", "1, 3, 2"] as const;
const [SLIP, LOW, HIGH] = [0.05, 900, 1000];
export type Crane = { poles: number; order: number };
export const rotor = (s: Crane) => Math.round(sync(50, POLES[s.poles]) * (1 - SLIP));

export function checkCrane(s: Crane) {
  const [w, f] = [rotor(s), sync(50, POLES[s.poles])];
  if (s.order) return { ok: false, message: "Con las fases en el orden 1, 3, 2, el campo gira a la izquierda y el motor también: la carga baja en vez de subir." };
  if (w > HIGH) return { ok: false, message: `Con ${POLES[s.poles]} polos, el campo gira a ${n(f)} rpm y el rotor a ${n(w)}. La carga sube demasiado deprisa.` };
  if (w < LOW) return { ok: false, message: `Con ${POLES[s.poles]} polos, el campo gira a ${n(f)} rpm y el rotor a ${n(w)}. La carga sube demasiado despacio.` };
  return { ok: true, message: `Seis polos son tres pares: el campo gira a 3000 / 3 = ${n(f)} rpm. Con un 5 % de deslizamiento, el rotor va a ${n(w)}.` };
}

type State = Crane & { checked: boolean };
const INITIAL: State = { poles: 0, order: 1, checked: false };
/** Corrientes de las tres fases en el instante `deg`. */
const at = (deg: number) => [0, 1, 2].map((f) => Math.cos(((deg - 120 * f) * Math.PI) / 180)) as [number, number, number];
/** Flecha del campo que forman las tres corrientes en ese instante. */
function Field({ x, y, deg, len, color = TPAL.accent }: { x: number; y: number; deg: number; len: number; color?: string }) {
  const a = ((deg - 90) * Math.PI) / 180;
  return <ForceArrow x1={x - len * Math.cos(a)} y1={y - len * Math.sin(a)} x2={x + len * Math.cos(a)} y2={y + len * Math.sin(a)} color={color} width={6} />;
}

function PartsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Estator con tres devanados" : "Rotor en jaula de ardilla"}>
      {() =>
        beat === 0 ? (
          <>
            <Estator x={170} y={160} r={116} />
            <Jaula x={170} y={160} r={62} />
            {FASES.map((c, f) => (
              <g key={c}>
                <circle cx={326} cy={92 + f * 34} r={9} fill="#ffffff" stroke={c} strokeWidth={4} pointerEvents="none" />
                <T x={346} y={99 + f * 34} size={21} bold color={c} anchor="start">
                  {`fase ${f + 1}`}
                </T>
              </g>
            ))}
            <T x={316} y={226} size={21} bold color={TPAL.blueprint} anchor="start">
              en el centro,
            </T>
            <T x={316} y={252} size={21} bold color={TPAL.blueprint} anchor="start">
              el rotor
            </T>
          </>
        ) : (
          <>
            <g pointerEvents="none" strokeLinejoin="round">
              <path d="M62,160 H418" stroke={TPAL.steelStroke} strokeWidth={14} strokeLinecap="round" />
              <path d="M132,96 H340 A22,64 0 0 1 340,224 H132 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
              {[-56, -34, -11, 11, 34, 56].map((d) => (
                <path key={d} d={`M132,${160 + d * 0.92} H${q(340 + 21 * Math.sqrt(1 - (d / 66) ** 2))}`} stroke={TPAL.copperMid} strokeWidth={7} strokeLinecap="round" />
              ))}
              <ellipse cx={132} cy={160} rx={22} ry={64} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={5} />
              <ellipse cx={132} cy={160} rx={13} ry={42} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
              <path d="M340,96 A22,64 0 0 1 340,224" fill="none" stroke={TPAL.copperDark} strokeWidth={7} />
              <path d="M62,160 H130" stroke={TPAL.steelStroke} strokeWidth={14} strokeLinecap="round" />
            </g>
            <T x={236} y={72} size={21} bold color={TPAL.copperDark}>
              barras de cobre o aluminio
            </T>
            <T x={236} y={264} size={21} bold color={TPAL.copperDark}>
              dos anillos las unen por los extremos
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function FieldScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El campo gira al cambiar las tres corrientes" : "Velocidad del campo según los polos"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 130 + k * 220;
            return (
              <g key={k}>
                <Estator x={x} y={156} r={92} cur={at(k * 60)}>
                  <Field x={x} y={156} deg={k * 60} len={42} />
                </Estator>
                <T x={x} y={42} size={21} bold>
                  {k ? "3,3 ms después" : "un instante"}
                </T>
                <T x={x} y={284} size={21} bold color={TPAL.accent}>
                  {k ? "ha girado 60°" : "campo hacia arriba"}
                </T>
              </g>
            );
          })
        ) : (
          <Tabla
            x={58}
            y={56}
            cols={["polos", "pares", "campo a 50 Hz"]}
            widths={[100, 100, 164]}
            rowH={50}
            size={21}
            rows={[
              ["2", "1", "3000 rpm"],
              ["4", "2", "1500 rpm"],
              ["6", "3", "1000 rpm"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function SlipScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El rotor gira detrás del campo" : "Deslizamiento de dos motores"}>
      {() =>
        beat === 0 ? (
          <>
            <circle cx={160} cy={160} r={112} fill="none" stroke={TPAL.steelMid} strokeWidth={22} pointerEvents="none" />
            <Jaula x={160} y={160} r={60} />
            <Turn cx={160} cy={160} r={86} from={-170} to={-20} width={6} color={TPAL.accent} />
            <Turn cx={160} cy={160} r={34} from={-160} to={-50} width={5} color={TPAL.blueprint} />
            <T x={296} y={104} size={22} bold color={TPAL.accent} anchor="start">
              campo: 1500 rpm
            </T>
            <T x={296} y={160} size={22} bold color={TPAL.blueprint} anchor="start">
              rotor: 1440 rpm
            </T>
            <T x={296} y={216} size={22} bold color={TPAL.warn} anchor="start">
              se retrasa 60 rpm
            </T>
          </>
        ) : (
          <Tabla
            x={34}
            y={56}
            cols={["motor a 50 Hz", "4 polos", "8 polos"]}
            widths={[172, 120, 120]}
            rowH={50}
            size={21}
            hot={2}
            rows={[
              ["campo; rpm", "1500", "750"],
              ["rotor; rpm", "1440", "700"],
              ["deslizamiento", "4 %", "6,67 %"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function CraneScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { poles, order, checked } = state;
  const ok = checkCrane(state).ok;
  const w = rotor(state);
  const right = order === 0;
  const good = w >= LOW && w <= HIGH;
  const load = !checked ? 246 : right ? 210 : 272;
  return (
    <Lienzo label={`Motor de ${POLES[poles]} polos con las fases en orden ${ORDERS[order]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Motor de una grúa; 50 Hz" />
          <circle cx={92} cy={112} r={70} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} pointerEvents="none" />
          {Array.from({ length: POLES[poles] }, (_, i) => {
            const p = POLES[poles];
            const [a, b] = [i - 0.42, i + 0.42].map((v) => ((v * 360) / p - 90) * (Math.PI / 180));
            const pt = (r: number, t: number) => `${q(92 + r * Math.cos(t))},${q(112 + r * Math.sin(t))}`;
            return <path key={i} d={`M${pt(64, a)} A64,64 0 0 1 ${pt(64, b)} L${pt(48, b)} A48,48 0 0 0 ${pt(48, a)} Z`} fill={i % 2 ? "#2563eb" : "#dc2626"} pointerEvents="none" />;
          })}
          <Jaula x={92} y={112} r={42} />
          {checked && <Turn cx={92} cy={112} r={24} from={right ? -160 : -20} to={right ? -20 : -160} width={4} color={ok ? TPAL.ok : TPAL.warn} />}
          <g pointerEvents="none">
            <path d="M162,112 H196" stroke={TPAL.steelStroke} strokeWidth={8} />
            <circle cx={208} cy={112} r={16} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={3} />
            <path d={`M224,112 V${load - 26}`} stroke={TPAL.ink} strokeWidth={2.6} />
            <rect x={206} y={load - 26} width={36} height={28} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2.2} />
          </g>
          <T x={92} y={212} size={18} bold color={TPAL.accent}>
            {checked ? `campo: ${n(sync(50, POLES[poles]))} rpm` : "campo: ¿rpm?"}
          </T>
          <T x={92} y={238} size={18} bold color={TPAL.blueprint}>
            {checked ? `rotor: ${n(w)} rpm` : "rotor: ¿rpm?"}
          </T>
          <T x={104} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : !right ? "la carga baja" : ok ? "la carga sube bien" : w > HIGH ? "sube muy deprisa" : "sube muy despacio"}
          </T>
          <Mandos
            filas={[
              ["Polos", "polos", POLES.map(String), poles, (i) => change({ poles: i })],
              ["Orden de las fases", "fases", ORDERS, order, (i) => change({ order: i })],
            ]}
            title="Grúa"
            rows={[
              ["Gira a la derecha", checked ? (right ? "sí" : "no") : "sin probar", mark(checked, right)],
              ["De 900 a 1000 rpm", checked ? `${w}` : "sin probar", mark(checked, good)],
            ]}
            badge={checked ? (ok ? "grúa lista" : "grúa parada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "partes del motor",
    title: "Un rotor sin cables",
    say: "Como no hay contactos que rocen, casi no necesita mantenimiento.",
    doubt: ["¿Todos los rotores son así?", "No. El rotor bobinado lleva devanados unidos a unos anillos. Permite meter resistencias en el arranque."],
    steps: [
      <p key="a">El <strong>estator</strong> es fijo. Lleva tres devanados iguales, uno por fase, <strong>girados 120°</strong> entre sí.</p>,
      <p key="b">El <strong>rotor</strong> más común es la <strong>jaula de ardilla</strong>: barras unidas por dos anillos. No recibe corriente de fuera ni tiene escobillas.</p>,
    ],
    scene: (beat) => <PartsScene beat={beat} />,
  },
  {
    eyebrow: "campo giratorio",
    title: "Girar sin mover nada",
    say: "El estator está quieto. Lo que gira es el campo que forman las tres corrientes juntas.",
    doubt: ["¿Cómo se invierte el giro?", "Cambiando entre sí dos cables de fase. El campo recorre los devanados en el orden contrario."],
    steps: [
      <p key="a">Las tres corrientes llegan a su máximo <strong>por turno</strong>. Juntas forman un campo de valor constante que <strong>da vueltas</strong>.</p>,
      <div key="b">
        <p>La <strong>velocidad de sincronismo</strong> depende de la frecuencia y de los <strong>pares de polos</strong>.</p>
        <Formula tex="n_1=\frac{60\,f}{p}" />
      </div>,
    ],
    scene: (beat) => <FieldScene beat={beat} />,
  },
  {
    eyebrow: "deslizamiento",
    title: "Siempre un poco por detrás",
    say: "En un motor síncrono, el rotor es un imán y sí gira a la misma velocidad que el campo.",
    steps: [
      <div key="a">
        <p>El campo corta las barras e <strong>induce</strong> corrientes. Esas corrientes reciben la fuerza que arrastra el rotor.</p>
        <Note tone="purple">Si lo alcanzara, no cortaría líneas y no habría par. Por eso se llama asíncrono.</Note>
      </div>,
      <div key="b">
        <p>El <strong>deslizamiento</strong> es ese retraso, en tanto por ciento. Suele estar entre el 2 y el 5&nbsp;%.</p>
        <Formula tex="S=\frac{n_1-n_2}{n_1}" />
      </div>,
    ],
    scene: (beat) => <SlipScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "motor de una grúa",
  title: "Que suba y a su ritmo",
  say: "Cuantos más polos, más despacio gira el campo.",
  pista: "Con 2 polos el campo va a 3000 rpm. Divide entre los pares de polos y quita un 5 %.",
  lead: <>Elige los polos y el orden de las fases para que la grúa suba la carga entre 900 y 1000&nbsp;rpm.</>,
  hint: "La carga sube si el motor gira a la derecha. El deslizamiento es del 5 %.",
  action: "Conectar la grúa",
  scene: (state, change) => <CraneScene state={state} change={change} />,
};

export default function L76Giratorio() {
  return <Leccion2 id="tec2b-76" title="Motor trifásico: campo giratorio y deslizamiento" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { poles: 4, order: 2 })} check={checkCrane} hojas={HOJAS} reto={RETO} />;
}
