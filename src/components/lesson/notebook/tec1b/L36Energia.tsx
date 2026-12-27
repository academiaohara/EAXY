"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 6. Potencia y energía eléctrica. */

export const VOLTS = [230, 1000, 3000] as const;
export const SECTION = [4, 16, 50] as const;
/** Precio (€) de los transformadores para cada tensión y del cable para cada sección. */
export const TRAFO = [0, 1500, 9000] as const;
export const CABLE = [500, 1500, 4500] as const;
export const LOAD = 4600;
/** Ida y vuelta de 1 km en aluminio (0,028 Ω·mm²/m). */
export const ohmsOf = (k: number) => (0.028 * 2000) / SECTION[k];
export const LOSS = 100;
export const BUDGET = 4000;
export type Line = { volts: number; section: number };
export function line(l: Line) {
  const i = LOAD / VOLTS[l.volts];
  return { i, loss: i * i * ohmsOf(l.section), cost: TRAFO[l.volts] + CABLE[l.section] };
}

export function checkLine(l: Line) {
  const { i, loss, cost } = line(l);
  const w = n(loss, 0);
  if (loss > LOSS && cost > BUDGET) return { ok: false, message: `Se pierden ${w} W y cuesta ${cost} €. Engordar el cable sale caro; prueba a bajar la corriente.` };
  if (loss > LOSS) return { ok: false, message: l.volts === 0 ? `A 230 V pasan ${n(i, 0)} A y el cable pierde ${w} W${loss > LOAD ? ", más de lo que llega al refugio" : ""}. Con más tensión hace falta menos corriente.` : `Pasan solo ${n(i, 1)} A, pero el cable es muy fino, ${n(ohmsOf(l.section), 1)} Ω, y pierde ${w} W.` };
  if (cost > BUDGET) return { ok: false, message: `Solo se pierden ${w} W, pero cuesta ${cost} € y hay 4000. No hace falta tanto.` };
  return { ok: true, message: `Con 1000 V bastan ${n(i, 1)} A y el cable pierde ${w} W. Cuesta ${cost} €. Por eso la electricidad viaja lejos a tensiones altas.` };
}

type State = Line & { checked: boolean };
const INITIAL: State = { volts: 0, section: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { volts: index(s.volts, 3, 0), section: index(s.section, 3, 0), checked: s.checked === true };
};

/** Plancha de perfil. */
function Iron({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <path d="M-70,30 H80 Q70,-8 20,-10 H-62 Z" fill={TPAL.blueprint} stroke={TPAL.ink} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M-74,30 H84 V40 H-74 Z" fill={TPAL.steelMid} stroke={TPAL.ink} strokeWidth={2.2} />
      <path d="M-48,-10 Q-52,-42 -14,-42 H26 Q36,-42 30,-10" fill="none" stroke={TPAL.ink} strokeWidth={9} />
      <path d="M-52,-18 Q-96,-26 -104,-70" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
    </g>
  );
}

function PowerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una plancha de 1150 vatios a 230 voltios" : "Consume 5 amperios"}>
      {() => (
        <>
          <Iron x={160} y={150} />
          <T x={160} y={226} size={20} bold>
            1150 W
          </T>
          <T x={60} y={62} size={20} bold color={TPAL.blueprint}>
            230 V
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={266} y1={150} x2={312} y2={150} width={3.4} head={8} />
              <Caja x={322} y={122} w={112} h={56} text="5 A" tone="ok" size={25} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function JouleScene({ beat }: { beat: number }) {
  const bars = [
    { x: 110, i: "5 A", w: 25, y: 40 },
    { x: 290, i: "10 A", w: 100, y: 160 },
  ];
  return (
    <Lienzo label={beat === 0 ? "Un cable de 1 ohmio con 5 amperios pierde 25 vatios" : "Con 10 amperios pierde 100 vatios"}>
      {() => (
        <>
          <path d="M60,250 H440" stroke={TPAL.ink} strokeWidth={2.6} />
          {bars.slice(0, beat + 1).map((b) => (
            <g key={b.i}>
              <rect x={b.x} y={250 - b.y} width={90} height={b.y} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.6} />
              <T x={b.x + 45} y={238 - b.y} size={21} bold color={TPAL.warn}>
                {`${b.w} W`}
              </T>
              <T x={b.x + 45} y={278} size={21} bold color={TPAL.blueprint}>
                {b.i}
              </T>
            </g>
          ))}
          <T x={60} y={40} size={17} anchor="start" color={TPAL.muted}>
            calor en un cable de 1 Ω
          </T>
        </>
      )}
    </Lienzo>
  );
}

function EnergyScene({ beat }: { beat: number }) {
  const rows = [
    { name: "horno; 1,5 h al día", w: 200, v: "3 kWh", tone: TPAL.warn, soft: TPAL.warnSoft },
    { name: "aparato en espera; 24 h", w: 64, v: "0,96 kWh", tone: TPAL.accent, soft: TPAL.accentSoft },
  ];
  return (
    <Lienzo label={beat === 0 ? "Un horno de 2000 vatios gasta 3 kilovatios hora" : "Un aparato de 40 vatios encendido todo el día gasta casi 1"}>
      {() =>
        rows.slice(0, beat + 1).map((r, k) => (
          <g key={r.name}>
            <T x={50} y={74 + k * 120} size={19} bold anchor="start">
              {r.name}
            </T>
            <rect x={50} y={88 + k * 120} width={r.w} height={44} fill={r.soft} stroke={r.tone} strokeWidth={2.6} />
            <T x={64 + r.w} y={117 + k * 120} size={22} bold anchor="start" color={r.tone}>
              {r.v}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function RefugeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { volts, section, checked } = state;
  const { i, loss, cost } = line(state);
  const ok = checked && checkLine(state).ok;
  const w = [1.6, 3, 5.4][section];
  const hot = checked && loss > LOSS;
  return (
    <Lienzo label={`Línea a ${VOLTS[volts]} voltios con cable de ${SECTION[section]} milímetros cuadrados`}>
      {() => (
        <>
          <Caption x={12} y={26} text="Un kilómetro hasta el refugio" />
          <path d="M8,222 L70,206 L140,190 L240,160 V240 H8 Z" fill={TPAL.stoneLight} stroke={TPAL.stoneDark} strokeWidth={1.8} />
          {[
            [26, 217],
            [94, 200],
            [158, 184],
          ].map(([x, y]) => (
            <path key={x} d={`M${x},${y} V${y - 92} M${x - 11},${y - 84} H${x + 11}`} stroke={TPAL.woodStroke} strokeWidth={4.4} strokeLinecap="round" />
          ))}
          <path d="M26,125 Q60,136 94,108 Q126,118 158,92 Q178,108 194,128" fill="none" stroke={hot ? TPAL.warn : TPAL.ink} strokeWidth={w} />
          <path d="M188,172 V130 L212,108 L236,130 V160 Z" fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2.2} strokeLinejoin="round" />
          <rect x={204} y={134} width={16} height={16} fill={checked ? "#fde047" : "#ffffff"} stroke={TPAL.woodStroke} strokeWidth={1.8} />
          {hot && (
            <g>
              {[60, 126].map((x) => (
                <Flecha key={x} x1={x} y1={x === 60 ? 118 : 100} x2={x} y2={x === 60 ? 88 : 70} color={TPAL.warn} width={2.6} head={6} />
              ))}
            </g>
          )}
          <T x={124} y={60} size={14} bold color={hot ? TPAL.warn : TPAL.blueprint}>
            {checked ? `por el cable pasan ${n(i, 1)} A` : `${VOLTS[volts]} V; ${SECTION[section]} mm²`}
          </T>
          {checked && <Badge x={122} y={268} text={ok ? "llega casi todo" : loss > LOSS ? "se pierde en calor" : "demasiado caro"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Tensión de la línea" name="tensión" options={VOLTS.map((v) => `${v} V`)} active={volts} onPick={(k) => change({ volts: k })} />
          <Fila y={76} title="Sección del cable" name="sección" options={SECTION.map((v) => `${v} mm²`)} active={section} onPick={(k) => change({ section: k })} />
          <Caption x={256} y={134} text="Prueba" />
          <SpecRow x={256} y={142} w={206} label="pérdidas: hasta 100 W" value={checked ? `${n(loss, 0)} W` : "sin medir"} status={mark(checked, loss <= LOSS)} />
          <SpecRow x={256} y={170} w={206} label="coste: hasta 4000 €" value={`${cost} €`} status={mark(checked, cost <= BUDGET)} />
          <T x={359} y={q(222)} size={13} color={TPAL.muted}>
            {`cable, ida y vuelta: ${n(ohmsOf(section), 2)} Ω`}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "potencia",
    title: "Energía de cada segundo",
    say: "Con la potencia de la etiqueta y la tensión de la red puedes saber la corriente.",
    steps: [
      <div key="a">
        <p>La <strong>potencia</strong> eléctrica es la tensión por la intensidad.</p>
        <Formula tex={String.raw`P = V \, I`} />
      </div>,
      <div key="b">
        <p>Una plancha de 1150&nbsp;W a 230&nbsp;V consume:</p>
        <Formula tex={String.raw`I = \frac{P}{V} = \frac{1150}{230} = 5\ \text{A}`} />
      </div>,
    ],
    scene: (beat) => <PowerScene beat={beat} />,
  },
  {
    eyebrow: "efecto Joule",
    title: "El doble de corriente, cuatro veces más calor",
    say: "En una estufa ese calor es lo que buscas. En un cable es una pérdida.",
    doubt: ["¿De dónde sale I²R?", "De P = V · I. La tensión que cae en el cable es I · R, así que la potencia es I · R · I."],
    steps: [
      <div key="a">
        <p>La corriente calienta cualquier resistencia, también la de un cable. Con 1&nbsp;Ω y 5&nbsp;A:</p>
        <Formula tex={String.raw`P = I^2 R = 5^2 \cdot 1 = 25\ \text{W}`} />
      </div>,
      <div key="b">
        <p>Con el doble de corriente:</p>
        <Formula tex={String.raw`P = 10^2 \cdot 1 = 100\ \text{W}`} />
      </div>,
    ],
    scene: (beat) => <JouleScene beat={beat} />,
  },
  {
    eyebrow: "energía",
    title: "Lo que cobra la factura",
    say: "Cuenta la potencia, pero también las horas.",
    steps: [
      <div key="a">
        <p>La energía es la potencia por el tiempo. Se cobra en <strong>kilovatios hora</strong>.</p>
        <Formula tex={String.raw`2\ \text{kW} \cdot 1{,}5\ \text{h} = 3\ \text{kWh}`} />
        <p>A 0,15&nbsp;€ el kWh, son 0,45&nbsp;€.</p>
      </div>,
      <div key="b">
        <p>Un aparato de solo 40&nbsp;W que no se apaga nunca:</p>
        <Formula tex={String.raw`0{,}04 \cdot 24 = 0{,}96\ \text{kWh}`} />
        <Note tone="blue">Poca potencia durante muchas horas también se paga.</Note>
      </div>,
    ],
    scene: (beat) => <EnergyScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "luz para un refugio",
  title: "Perder poco por el camino",
  say: "Hay dos formas de perder menos: un cable más grueso o menos corriente. Compara lo que cuestan.",
  pista: "Divide 4600 W entre la tensión para saber la corriente. Las pérdidas son esa corriente al cuadrado por la resistencia del cable.",
  lead: <>Un refugio a 1&nbsp;km necesita 4600&nbsp;W. Pierde como mucho 100&nbsp;W en el cable, con 4000&nbsp;€.</>,
  hint: "Elige la tensión y el cable. Para subir de 230 V hay que pagar transformadores.",
  action: "Dar la luz",
  scene: (state, change) => <RefugeScene state={state} change={change} />,
};

export default function L36Energia() {
  return <Leccion id="tec1b-36" title="Potencia y energía" initial={INITIAL} validate={validate} check={checkLine} hojas={HOJAS} reto={RETO} />;
}
