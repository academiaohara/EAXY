"use client";

import { Formula, Note } from "../primitives";
import { TechBattery, TechLamp, CurrentFlow } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Ejes, ResIn, at, curve, type Marco } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 2. Ley de Ohm. */

export const SOURCES = [6, 9, 12] as const;
export const SERIES = [5.6, 8.2, 18, 27] as const;
export const BAND: readonly [number, number] = [0.33, 0.37];
/** Curva de la bombilla: 0,35 A a 3 V y 0,5 A a 6 V. */
export const lamp = (v: number) => 0.5 * (Math.max(0, v) / 6) ** (Math.log(0.7) / Math.log(0.5));
export type Dimmer = { source: number; r: number };
/** Reparto entre la resistencia y la bombilla: se busca la tensión en la que las dos llevan la misma corriente. */
export function point(d: Dimmer) {
  let [lo, hi] = [0, SOURCES[d.source] as number];
  for (let k = 0; k < 50; k += 1) {
    const mid = (lo + hi) / 2;
    if (mid + lamp(mid) * SERIES[d.r] > SOURCES[d.source]) hi = mid;
    else lo = mid;
  }
  return { v: lo, i: lamp(lo) };
}
export const inBand = (i: number) => i >= BAND[0] && i <= BAND[1];

export function checkDimmer(d: Dimmer) {
  const { v, i } = point(d);
  const s = SOURCES[d.source];
  const txt = `Pasan ${n(i, 2)} A y a la bombilla le llegan ${n(v, 1)} V.`;
  if (inBand(i)) return { ok: true, message: `${txt} Los otros ${n(s - v, 1)} V caen en la resistencia. A media luz, la bombilla vale unos ${n(v / i, 1)} Ω y no los 12 de siempre.` };
  if (i > BAND[1]) return { ok: false, message: `${txt} ${v > 6.05 ? "Pasa de sus 6 V y se funde." : "Luce demasiado."} ${d.source === 0 && d.r === 0 ? "A 0,35 A no vale 12 Ω: mira su curva." : "Hace falta más resistencia."}` };
  return { ok: false, message: `${txt} Luce muy poco: la resistencia se queda con demasiada tensión.` };
}

type State = Dimmer & { checked: boolean };
const INITIAL: State = { source: 0, r: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { source: index(s.source, 3, 0), r: index(s.r, 4, 0), checked: s.checked === true };
};

const BIG: Marco = { x: 80, y: 250, w: 340, h: 190, xMax: 12, yMax: 0.8 };

function LineScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tres medidas de tensión y corriente" : "Los puntos forman una recta que sale del origen"}>
      {() => (
        <>
          <Ejes m={BIG} xs={[4, 8, 12]} ys={[0.2, 0.4, 0.6, 0.8]} xName="tensión (V)" yName="corriente (A)" size={16} />
          {beat >= 1 && <path d={curve(BIG, (v) => v / 20, 0, 12, 1)} stroke={TPAL.blueprint} strokeWidth={4} fill="none" />}
          {[4, 8, 12].map((v) => (
            <circle key={v} cx={at(BIG, v, v / 20)[0]} cy={at(BIG, v, v / 20)[1]} r={7} fill={TPAL.warn} stroke="#ffffff" strokeWidth={2} />
          ))}
          {beat >= 1 && (
            <T x={at(BIG, 8, 0.4)[0] - 14} y={at(BIG, 8, 0.4)[1] - 24} size={21} bold anchor="end" color={TPAL.blueprint}>
              20 Ω
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SlopeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Recta de una resistencia de 20 ohmios" : "La de 60 ohmios queda más tumbada"}>
      {() => (
        <>
          <Ejes m={BIG} xs={[4, 8, 12]} ys={[0.2, 0.4, 0.6, 0.8]} xName="tensión (V)" yName="corriente (A)" size={16} />
          <path d={curve(BIG, (v) => v / 20, 0, 12, 1)} stroke={TPAL.blueprint} strokeWidth={4} fill="none" />
          <T x={at(BIG, 8, 0.4)[0] - 14} y={at(BIG, 8, 0.4)[1] - 24} size={21} bold anchor="end" color={TPAL.blueprint}>
            20 Ω
          </T>
          <circle cx={at(BIG, 12, 0.6)[0]} cy={at(BIG, 12, 0.6)[1]} r={7} fill={TPAL.blueprint} />
          {beat >= 1 && (
            <g>
              <path d={curve(BIG, (v) => v / 60, 0, 12, 1)} stroke={TPAL.accent} strokeWidth={4} fill="none" />
              <T x={at(BIG, 8, 0.13)[0]} y={at(BIG, 8, 0.13)[1] - 18} size={21} bold color={TPAL.accent}>
                60 Ω
              </T>
              <circle cx={at(BIG, 12, 0.2)[0]} cy={at(BIG, 12, 0.2)[1]} r={7} fill={TPAL.accent} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const HOT: Marco = { x: 56, y: 230, w: 160, h: 150, xMax: 12, yMax: 1.2 };
const DIODE: Marco = { x: 300, y: 230, w: 150, h: 150, xMax: 3, yMax: 24 };

function CurveScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La curva de una bombilla se tumba al calentarse" : "Un LED no conduce hasta cerca de 2 voltios"}>
      {() => (
        <>
          <Ejes m={HOT} xs={[3, 12]} ys={[0.5, 1]} xName="V" yName="A" size={16} />
          <path d={curve(HOT, (v) => Math.sqrt(v / 12), 0, 12)} stroke={TPAL.warn} strokeWidth={4} fill="none" strokeLinejoin="round" />
          {[3, 12].map((v) => (
            <circle key={v} cx={at(HOT, v, 0)[0]} cy={at(HOT, 0, Math.sqrt(v / 12))[1]} r={6} fill={TPAL.warn} />
          ))}
          <T x={136} y={296} size={19} bold color={TPAL.warn}>
            bombilla
          </T>
          {beat >= 1 && (
            <g>
              <Ejes m={DIODE} xs={[1, 2, 3]} ys={[10, 20]} xName="V" yName="mA" size={16} />
              <path d={curve(DIODE, (v) => Math.min(24, 20 * Math.exp((v - 2.1) * 9)), 0, 2.12)} stroke={TPAL.accent} strokeWidth={4} fill="none" strokeLinejoin="round" />
              <T x={375} y={296} size={19} bold color={TPAL.accent}>
                LED
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const SMALL: Marco = { x: 44, y: 262, w: 180, h: 88, xMax: 7, yMax: 0.6 };

function DimScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { source, r, checked } = state;
  const p = point(state);
  const ok = checked && inBand(p.i);
  const burnt = checked && p.v > 6.05;
  const t = useLiveClock(checked && !burnt, 1);
  const [px, py] = at(SMALL, Math.min(7, p.v), Math.min(0.6, p.i));
  return (
    <Lienzo label={`Bombilla con una fuente de ${SOURCES[source]} voltios y una resistencia de ${n(SERIES[r])} ohmios`}>
      {() => (
        <>
          <Caption x={12} y={26} text="La bombilla y su curva" />
          <CurrentFlow points={[[60, 86], [60, 50], [204, 50], [204, 124], [60, 124], [60, 86]]} active={checked && !burnt} phase={t} />
          <TechBattery x={60} y={86} label={`${SOURCES[source]} V`} />
          <ResIn x={132} y={50} text={`${n(SERIES[r])} Ω`} />
          <TechLamp x={204} y={86} glow={checked ? Math.min(1, p.i) : 0} blown={burnt} />
          <Ejes m={SMALL} xs={[1, 2, 3, 4, 5, 6]} ys={[0.1, 0.2, 0.3, 0.4, 0.5]} xName="V" yName="A" size={11} />
          <path d={curve(SMALL, lamp, 0, 7)} stroke={TPAL.warn} strokeWidth={2.8} fill="none" strokeLinejoin="round" />
          {checked && !burnt && <circle cx={px} cy={py} r={5.5} fill={ok ? TPAL.ok : TPAL.accent} stroke="#ffffff" strokeWidth={1.6} />}
          {checked && <Badge x={122} y={305} text={ok ? "media luz" : burnt ? "se funde" : p.i > BAND[1] ? "demasiada luz" : "casi apagada"} tone={ok ? "ok" : "warn"} />}
          <Fila y={26} title="Tensión de la fuente" name="fuente" options={SOURCES.map((v) => `${v} V`)} active={source} onPick={(k) => change({ source: k })} />
          <Fila y={76} title="Resistencia en serie" name="resistencia" options={SERIES.map((v) => `${n(v)} Ω`)} active={r} onPick={(k) => change({ r: k })} />
          <Caption x={256} y={134} text="Prueba" />
          <SpecRow x={256} y={142} w={206} label="de 0,33 a 0,37 A" value={checked ? `${n(p.i, 2)} A` : "sin medir"} status={mark(checked, ok)} />
          <T x={359} y={194} size={13} color={TPAL.muted}>
            a plena luz: 6 V y 0,5 A
          </T>
          {checked && (
            <T x={359} y={q(216)} size={13} color={TPAL.muted}>
              {`en la resistencia: ${n(SOURCES[source] - p.v, 1)} V`}
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ley de Ohm",
    title: "Los puntos en línea recta",
    say: "Mide tres veces cambiando la tensión. Si los puntos se alinean con el origen, la resistencia es siempre la misma.",
    steps: [
      <p key="a">Se aplican 4, 8 y 12&nbsp;V a una resistencia y se mide la corriente: 0,2; 0,4 y 0,6&nbsp;A.</p>,
      <div key="b">
        <p>El cociente es siempre el mismo. Es la <strong>resistencia</strong>.</p>
        <Formula tex={String.raw`R = \frac{V}{I} = \frac{8}{0{,}4} = 20\ \Omega`} />
        <Note tone="blue">El doble de tensión, el doble de corriente.</Note>
      </div>,
    ],
    scene: (beat) => <LineScene beat={beat} />,
  },
  {
    eyebrow: "leer la gráfica",
    title: "Más tumbada, más resistencia",
    say: "Compara las dos rectas a la misma tensión, por ejemplo a 12 V.",
    steps: [
      <div key="a">
        <p>Con 20&nbsp;Ω y 12&nbsp;V:</p>
        <Formula tex={String.raw`I = \frac{V}{R} = \frac{12}{20} = 0{,}6\ \text{A}`} />
      </div>,
      <div key="b">
        <p>Con el triple de resistencia pasa la tercera parte de corriente.</p>
        <Formula tex={String.raw`I = \frac{12}{60} = 0{,}2\ \text{A}`} />
      </div>,
    ],
    scene: (beat) => <SlopeScene beat={beat} />,
  },
  {
    eyebrow: "componentes no óhmicos",
    title: "Cuando sale una curva",
    say: "En una curva también puedes dividir la tensión entre la corriente, pero el resultado cambia en cada punto.",
    doubt: ["¿Por qué cambia la bombilla?", "El filamento pasa de la temperatura ambiente a más de 2000 °C, y el metal caliente opone más resistencia."],
    steps: [
      <div key="a">
        <p>El filamento de una <strong>bombilla</strong> opone más resistencia cuanto más se calienta.</p>
        <Formula tex={String.raw`\frac{3}{0{,}5} = 6\ \Omega \qquad \frac{12}{1} = 12\ \Omega`} />
      </div>,
      <p key="b">Un <strong>LED</strong> apenas conduce hasta su tensión umbral. A partir de ahí la corriente crece de golpe.</p>,
    ],
    scene: (beat) => <CurveScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una bombilla a media luz",
  title: "La resistencia que cambia",
  say: "A plena luz la bombilla vale 12 Ω. A media luz no: lee en la curva qué tensión necesita.",
  pista: "Busca 0,35 A en la curva y mira cuántos voltios son. El resto de la tensión tiene que caer en la resistencia con esos mismos 0,35 A.",
  lead: <>Una bombilla de 6&nbsp;V debe lucir a media luz, con unos 0,35&nbsp;A.</>,
  hint: "Elige la fuente y la resistencia en serie. La gráfica es la curva de la bombilla. Hay más de una solución.",
  action: "Encender",
  scene: (state, change) => <DimScene state={state} change={change} />,
};

export default function L32Ohm() {
  return <Leccion id="tec1b-32" title="Ley de Ohm" initial={INITIAL} validate={validate} check={checkDimmer} hojas={HOJAS} reto={RETO} />;
}
