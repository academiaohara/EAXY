"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";
import { Campo } from "./aleaciones";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio · 8. Aceros y fundiciones. */

export type Iron = "gris" | "esferoidal" | "blanca" | "maleable";
/** Tratamientos de una colada con un 3,5 % de C, como suma: 1 enfriar rápido, 2 añadir magnesio, 4 recocer. */
export const FAST = 1;
export const MG = 2;
export const ANNEAL = 4;
export function iron(bits: number): Iron {
  if (bits & FAST) return bits & ANNEAL ? "maleable" : "blanca";
  return bits & MG ? "esferoidal" : "gris";
}
export const PARTS = [
  { id: "roll", name: "rodillo", need: "duro, sin golpes", iron: "blanca", bits: FAST },
  { id: "crank", name: "cigüeñal", need: "grafito en esferas", iron: "esferoidal", bits: MG },
  { id: "gear", name: "engranaje", need: "grafito en rosetas", iron: "maleable", bits: FAST | ANNEAL },
] as const;
export type Batch = { roll: number; crank: number; gear: number };
const WHY: Record<Iron, string> = {
  gris: "el grafito sale en láminas, que son como grietas dentro del metal",
  esferoidal: "el grafito sale en esferas",
  blanca: "todo el carbono queda como cementita: es muy dura y frágil",
  maleable: "la cementita se descompone y el grafito queda en rosetas",
};

export function checkBatch(s: Batch) {
  for (const p of PARTS) {
    const bits = s[p.id];
    const got = iron(bits);
    if (got !== p.iron) return { ok: false, message: `El ${p.name} es de fundición ${got}: ${WHY[got]}. Tenía que ser ${p.iron}.` };
    if (bits !== p.bits) return { ok: false, message: `El ${p.name} es de fundición ${got}, pero le has hecho una operación que no hace falta. ${bits & MG && got !== "esferoidal" ? "Sin tiempo para que se forme grafito, el magnesio no sirve de nada." : "El grafito ya se ha formado al enfriar: no hay cementita que recocer."}` };
  }
  return { ok: true, message: "La misma colada da tres materiales. El enfriamiento decide si hay cementita o grafito, el magnesio lo redondea y el recocido lo saca de la cementita." };
}

type State = Batch & { checked: boolean };
const INITIAL: State = { roll: 0, crank: 0, gear: 0, checked: false };

const FLAKES = ["M-40,-14 q18,-14 32,2", "M-6,-34 q20,2 28,20", "M8,-4 q16,14 34,4", "M-32,14 q14,4 20,24", "M-2,16 q22,-4 30,18", "M-24,-34 q8,8 6,22"];
const DOTS = [[-26, -20], [4, -32], [28, -12], [-4, 0], [-32, 14], [22, 20], [-8, 32]] as const;
const ROSES = [[-20, -20], [20, -14], [-14, 20], [17, 22]] as const;
const NEEDLES = ["M-46,-20 L10,-36 L-30,-6 Z", "M-4,-20 L44,-24 L8,0 Z", "M-44,8 L2,2 L-26,26 Z", "M6,14 L46,8 L22,34 Z", "M-20,34 L10,28 L0,46 Z"];
/** Fundición al microscopio; las figuras están pensadas para un radio de 48. */
function Grafito({ x, y, r, id, kind }: { x: number; y: number; r: number; id: string; kind: Iron }) {
  return (
    <Campo x={x} y={y} r={r} id={id} fill={kind === "blanca" ? TPAL.steelMid : TPAL.steelLight}>
      <g transform={`translate(${x} ${y}) scale(${q(r / 48)})`}>
        {kind === "gris" && FLAKES.map((d) => <path key={d} d={d} fill="none" stroke={TPAL.ink} strokeWidth={4.4} strokeLinecap="round" />)}
        {kind === "esferoidal" && DOTS.map(([a, b]) => <circle key={`${a},${b}`} cx={a} cy={b} r={6.5} fill={TPAL.ink} />)}
        {kind === "blanca" && NEEDLES.map((d) => <path key={d} d={d} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.4} strokeLinejoin="round" />)}
        {kind === "maleable" && ROSES.map(([a, b]) => <path key={`${a},${b}`} transform={`translate(${a} ${b})`} d="M0,-11 L3,-5 L10,-7 L6,0 L11,6 L3,5 L0,12 L-4,5 L-11,6 L-6,0 L-10,-7 L-3,-5 Z" fill={TPAL.ink} stroke={TPAL.ink} strokeWidth={1.6} strokeLinejoin="round" />)}
      </g>
    </Campo>
  );
}

function CarbonScene({ beat }: { beat: number }) {
  const X = (c: number) => 34 + c * 82;
  return (
    <Lienzo label={beat === 0 ? "Hierro, acero y fundición según el carbono" : "Forjar el acero y moldear la fundición"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none">
              <rect x={X(0)} y={120} width={X(1.76) - X(0)} height={54} fill={TPAL.blueprintSoft} />
              <rect x={X(1.76)} y={120} width={X(5) - X(1.76)} height={54} fill={TPAL.copperLight} />
              <rect x={X(0)} y={120} width={6} height={54} fill={TPAL.steelStroke} />
              <rect x={X(0)} y={120} width={X(5) - X(0)} height={54} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
              <path d={`M${X(1.76)},120 V174`} stroke={TPAL.ink} strokeWidth={2.2} />
            </g>
            <T x={(X(0) + X(1.76)) / 2 + 3} y={154} size={22} bold color={TPAL.blueprint}>
              acero
            </T>
            <T x={(X(1.76) + X(5)) / 2} y={154} size={22} bold color={TPAL.copperDark}>
              fundición
            </T>
            <T x={X(0)} y={104} size={18} bold color={TPAL.steelStroke} anchor="start">
              hierro: menos de 0,03 %
            </T>
            {[0, 1.76, 5].map((c) => (
              <T key={c} x={X(c)} y={198} size={17}>
                {c === 1.76 ? "1,76" : String(c)}
              </T>
            ))}
            <T x={X(5)} y={226} size={18} bold anchor="end">
              % de carbono
            </T>
          </>
        ) : (
          <Tabla
            x={20}
            y={56}
            cols={["", "acero", "fundición"]}
            widths={[120, 156, 164]}
            rowH={50}
            size={20}
            rows={[
              ["carbono", "0,1 a 1,76 %", "1,76 a 5 %"],
              ["se trabaja", "forjando", "moldeando"],
              ["funde", "más de 1350 °C", "1150 a 1300 °C"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function SteelsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Acero al carbono, acero aleado y acero inoxidable" : "Cinco tipos de acero según su constitución"}>
      {() =>
        beat === 0 ? (
          (
            [
              ["al carbono", "hierro + carbono"],
              ["aleado", "+ cromo, níquel, molibdeno…"],
              ["inoxidable", "+ 12 % de cromo o más"],
            ] as const
          ).map(([a, b], k) => (
            <g key={a}>
              <rect x={24} y={46 + k * 78} width={432} height={58} rx={8} fill={TPAL.panel} stroke={TPAL.steelDark} strokeWidth={1.6} pointerEvents="none" />
              <T x={44} y={82 + k * 78} size={22} bold color={TPAL.accent} anchor="start">
                {a}
              </T>
              <T x={176} y={82 + k * 78} size={21} anchor="start">
                {b}
              </T>
            </g>
          ))
        ) : (
          <Tabla
            x={20}
            y={24}
            cols={["acero", "se reconoce porque"]}
            widths={[150, 290]}
            rowH={44}
            size={20}
            hot={2}
            rows={[
              ["perlítico", "es el corriente"],
              ["martensítico", "se templa hasta al aire"],
              ["austenítico", "no lo atrae un imán"],
              ["ferrítico", "no se puede templar"],
              ["con carburos", "corta: acero rápido"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function IronsScene({ beat }: { beat: number }) {
  const pair = beat === 0 ? ([["gris", "láminas", "bancadas"], ["esferoidal", "esferas", "cigüeñales, bombas"]] as const) : ([["blanca", "cementita", "rodillos"], ["maleable", "rosetas", "engranajes"]] as const);
  return (
    <Lienzo label={`Fundición ${pair[0][0]} y fundición ${pair[1][0]} al microscopio`}>
      {(id) =>
        pair.map(([kind, shape, use], k) => (
          <g key={kind}>
            <Grafito x={128 + k * 224} y={106} r={72} id={`${id}-${kind}`} kind={kind} />
            <T x={128 + k * 224} y={212} size={23} bold color={TPAL.accent}>
              {kind}
            </T>
            <T x={128 + k * 224} y={240} size={19}>
              {shape}
            </T>
            <T x={128 + k * 224} y={268} size={19} color={TPAL.muted}>
              {use}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

const STEPS = [
  { bit: FAST, name: "enfriamiento", off: "enfriar lento", on: "enfriar rápido" },
  { bit: MG, name: "magnesio", off: "sin magnesio", on: "con magnesio" },
  { bit: ANNEAL, name: "recocido", off: "sin recocido", on: "con recocido" },
] as const;
function BatchScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkBatch(state).ok;
  return (
    <Lienzo label={`Tres piezas: ${PARTS.map((p) => `${p.name}, fundición ${iron(state[p.id])}`).join("; ")}`}>
      {(id) => (
        <>
          {PARTS.map((p, k) => {
            const x = 12 + k * 154;
            const bits = state[p.id];
            const good = bits === p.bits;
            const edge = !checked ? TPAL.steelDark : good ? TPAL.ok : TPAL.warn;
            return (
              <g key={p.id}>
                <rect x={x} y={8} width={148} height={278} rx={9} fill={!checked ? "#ffffff" : good ? TPAL.okSoft : TPAL.warnSoft} stroke={edge} strokeWidth={2} pointerEvents="none" />
                <T x={x + 74} y={32} size={20} bold>
                  {p.name}
                </T>
                <T x={x + 74} y={54} size={16} color={TPAL.muted}>
                  {p.need}
                </T>
                <Grafito x={x + 74} y={112} r={44} id={`${id}-${p.id}`} kind={iron(bits)} />
                {STEPS.map((s, j) => {
                  const on = (bits & s.bit) > 0;
                  const y = 172 + j * 36;
                  return (
                    <Press key={s.name} label={`${p.name}: ${s.name}`} onPress={() => change({ [p.id]: bits ^ s.bit })} pressed={on}>
                      <rect x={x + 10} y={y} width={128} height={29} rx={7} fill={on ? TPAL.accentSoft : "#ffffff"} stroke={on ? TPAL.accent : TPAL.steelDark} strokeWidth={on ? 2.2 : 1.4} />
                      <T x={x + 74} y={y + 20} size={16} bold color={on ? TPAL.accent : TPAL.ink}>
                        {on ? s.on : s.off}
                      </T>
                    </Press>
                  );
                })}
              </g>
            );
          })}
          {checked && <Badge x={240} y={304} text={ok ? "tres piezas correctas" : "revisa las piezas"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "el carbono manda",
    title: "Hierro, acero o fundición",
    say: "Una fundición tiene poco carbono en masa, pero mucho más que un acero.",
    doubt: ["¿Por qué otros textos dicen 2,1 %?", "Es el mismo límite, el máximo de carbono que admite la austenita, con otra medida. En la práctica, las fundiciones llevan entre un 3 y un 4,5 %."],
    steps: [
      <p key="a">El límite entre acero y fundición es el carbono que cabe en la austenita. El <strong>acero</strong> puede ser todo austenita al calentarlo; la <strong>fundición</strong>, no.</p>,
      <p key="b">Por eso el acero se puede <strong>forjar</strong> en caliente. La fundición no, pero funde a menos temperatura y llena bien los <strong>moldes</strong>.</p>,
    ],
    scene: (beat) => <CarbonScene beat={beat} />,
  },
  {
    eyebrow: "aceros",
    title: "Los aceros por dentro",
    say: "Prueba con un imán en un fregadero de acero inoxidable: muchos no lo atraen.",
    doubt: ["¿Por qué el imán no lo atrae?", "Porque conserva la austenita a temperatura ambiente, y el hierro γ no es magnético."],
    steps: [
      <p key="a">Los aceros <strong>al carbono</strong> solo llevan hierro y carbono. A los <strong>aleados</strong> se les añaden otros elementos a propósito.</p>,
      <p key="b">También se clasifican por lo que queda dentro al calentarlos hasta austenita y enfriarlos <strong>al aire</strong>.</p>,
    ],
    scene: (beat) => <SteelsScene beat={beat} />,
  },
  {
    eyebrow: "fundiciones",
    title: "La forma del grafito",
    say: "Las láminas actúan como grietas. Las esferas, no: por eso la esferoidal aguanta mucho más.",
    steps: [
      <p key="a">Si enfría despacio, el carbono sale como grafito en <strong>láminas</strong>: es barata y amortigua vibraciones. Con un poco de magnesio sale en <strong>esferas</strong>, y resiste casi como un acero.</p>,
      <div key="b">
        <p>Si enfría deprisa, el carbono queda como <strong>cementita</strong>: dura y frágil. Si después se recoce, se forman <strong>rosetas</strong> de grafito y gana ductilidad.</p>
        <Note tone="purple">Gris y blanca son el color de la rotura.</Note>
      </div>,
    ],
    scene: (beat) => <IronsScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una colada, tres piezas",
  title: "Tres piezas del mismo horno",
  say: "Las tres salen del mismo caldero, con un 3,5 % de carbono. Lo que cambia es lo que haces después.",
  pista: "Dos de las piezas necesitan pasar por la cementita. Solo una de ellas se queda así.",
  lead: <>Con una colada del 3,5&nbsp;% de carbono hay que hacer un rodillo de laminar, un cigüeñal y un engranaje. Da a cada pieza el proceso que necesita, sin operaciones de más.</>,
  hint: "Pulsa cada operación para cambiarla. El dibujo muestra el metal al microscopio.",
  action: "Revisar las piezas",
  scene: (state, change) => <BatchScene state={state} change={change} />,
};

export default function L23Fundiciones() {
  return <Leccion2 id="tec2b-23" title="Aceros y fundiciones" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { roll: 8, crank: 8, gear: 8 })} check={checkBatch} hojas={HOJAS} reto={RETO} />;
}
