"use client";

import { Formula, Note } from "../primitives";
import { CurrentFlow, TechBattery, TechLamp } from "../tec1/circuitos";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 04 Sistemas eléctricos · 1. Magnitudes eléctricas fundamentales. */

export const CELL = [
  { mah: 600, g: 14 },
  { mah: 1200, g: 28 },
  { mah: 3000, g: 70 },
] as const;
/** Consumo en espera, escrito como en las hojas de datos, y su valor en mA. */
export const IDLE = [
  { text: "0,002 A", ma: 2 },
  { text: "800 µA", ma: 0.8 },
  { text: "0,05 mA", ma: 0.05 },
] as const;
export const SENDS = [2, 4, 12] as const;
export const DAYS = 200;
export const GRAMS = 30;
/** Cada envío: 100 mA durante 36 s, es decir, 1 mAh. */
export const PER_SEND = (100 * 36) / 3600;
export type Collar = { cell: number; idle: number; sends: number };
export const daily = (c: Collar) => IDLE[c.idle].ma * 24 + SENDS[c.sends] * PER_SEND;
export const life = (c: Collar) => CELL[c.cell].mah / daily(c);

export function checkCollar(c: Collar) {
  const { g, mah } = CELL[c.cell];
  const d = n(Math.floor(life(c)), 0);
  if (g > GRAMS) return { ok: false, message: `La batería pesa ${g} g y el zorro solo puede llevar 30. Hay que ahorrar corriente, no añadir carga.` };
  if (SENDS[c.sends] < 4) return { ok: false, message: "Con 2 posiciones al día se pierde el rastro: hacen falta 4 o más." };
  if (life(c) < DAYS) {
    if (c.idle !== 2) return { ok: false, message: `Dura ${d} días. En espera gasta ${n(IDLE[c.idle].ma * 24, 1)} mAh cada día, y eso es más que los envíos. Compara los tres chips en la misma unidad.` };
    return { ok: false, message: `Dura ${d} días y hacen falta 200. Gasta ${n(daily(c), 1)} mAh al día y la batería guarda ${mah}.` };
  }
  return { ok: true, message: `Gasta ${n(daily(c), 1)} mAh al día y dura ${d} días. El chip que menos consume era el de 0,05 mA, aunque su número no fuera el más pequeño.` };
}

type State = Collar & { checked: boolean };
const INITIAL: State = { cell: 0, idle: 0, sends: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { cell: index(s.cell, 3, 0), idle: index(s.idle, 3, 0), sends: index(s.sends, 3, 0), checked: s.checked === true };
};

function ChargeScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Cargas que cruzan la sección de un cable" : "Los electrones van al revés que la corriente"}>
      {() => (
        <>
          <rect x={30} y={110} width={420} height={80} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.4} />
          {Array.from({ length: 9 }, (_, k) => {
            const x = 420 - ((k * 45 + t * 26) % 405) + 15;
            return (
              <g key={k}>
                <circle cx={q(x)} cy={k % 2 ? 132 : 166} r={10} fill={TPAL.blueprint} />
                <path d={`M${q(x - 5)},${k % 2 ? 132 : 166} h10`} stroke="#ffffff" strokeWidth={2.4} />
              </g>
            );
          })}
          <path d="M240,96 V204" stroke={TPAL.warn} strokeWidth={3} strokeDasharray="7 5" />
          <T x={240} y={84} size={19} bold color={TPAL.warn}>
            60 C en 30 s
          </T>
          {beat >= 1 && (
            <g>
              <Flecha x1={160} y1={228} x2={320} y2={228} color={TPAL.warn} width={4} head={9} />
              <T x={240} y={252} size={18} bold color={TPAL.warn}>
                corriente, de + a −
              </T>
              <Flecha x1={320} y1={276} x2={160} y2={276} color={TPAL.blueprint} width={4} head={9} />
              <T x={240} y={300} size={18} bold color={TPAL.blueprint}>
                electrones
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function VoltScene({ beat }: { beat: number }) {
  const t = useLiveClock(true, 1);
  return (
    <Lienzo label={beat === 0 ? "Una pila de 9 voltios da 9 julios a cada culombio" : "La lámpara recibe esos 9 julios"}>
      {() => (
        <>
          <CurrentFlow points={[[130, 160], [130, 60], [350, 60], [350, 260], [130, 260], [130, 160]]} active phase={t} width={3} />
          <TechBattery x={130} y={160} />
          <TechLamp x={350} y={160} glow={beat >= 1 ? 0.8 : 0} />
          <T x={98} y={155} size={20} bold anchor="end">
            9 V
          </T>
          <T x={98} y={180} size={16} anchor="end" color={TPAL.muted}>
            pila
          </T>
          <circle cx={240} cy={60} r={17} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.4} />
          <T x={240} y={66} size={16} bold color={TPAL.warn}>
            1 C
          </T>
          <T x={240} y={102} size={19} bold color={TPAL.warn}>
            lleva 9 J
          </T>
          {beat >= 1 && (
            <T x={240} y={244} size={19} bold color={TPAL.blueprint}>
              ya los ha dado
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function UnitScene({ beat }: { beat: number }) {
  const rows = [
    ["1 A", "un cargador", "warn"],
    ["1 mA", "un sensor", "accent"],
    ["1 µA", "un reloj dormido", "blue"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Un amperio son mil miliamperios y un millón de microamperios" : "Un miliamperio hora son 3,6 culombios"}>
      {() => (
        <>
          {rows.map(([u, ex, tone], k) => (
            <g key={u}>
              <Caja x={40} y={20 + k * 78} w={110} h={44} text={u} tone={tone} size={21} />
              <T x={170} y={48 + k * 78} size={18} anchor="start" color={TPAL.muted}>
                {ex}
              </T>
              {k < 2 && (
                <g>
                  <Flecha x1={95} y1={66 + k * 78} x2={95} y2={95 + k * 78} width={3} head={6} />
                  <T x={108} y={86 + k * 78} size={16} bold anchor="start">
                    ÷ 1000
                  </T>
                </g>
              )}
            </g>
          ))}
          {beat >= 1 && <Caja x={40} y={252} w={400} h={46} text="1 mAh; 1 mA durante una hora" tone="ok" size={20} />}
        </>
      )}
    </Lienzo>
  );
}

function CollarScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cell, idle, sends, checked } = state;
  const days = life(state);
  const res = checkCollar(state);
  const heavy = CELL[cell].g > GRAMS;
  const w = [44, 62, 92][cell];
  const bar = Math.min(1, days / 260);
  return (
    <Lienzo label={`Collar con batería de ${CELL[cell].mah} miliamperios hora, espera de ${IDLE[idle].text} y ${SENDS[sends]} envíos al día`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El collar del zorro" />
          <ellipse cx={124} cy={92} rx={82} ry={42} fill="none" stroke={TPAL.copperDark} strokeWidth={13} />
          <ellipse cx={124} cy={92} rx={82} ry={42} fill="none" stroke={TPAL.copperMid} strokeWidth={8} />
          <path d={`M${q(124 + w / 2 - 7)},120 V74`} stroke={TPAL.ink} strokeWidth={3} strokeLinecap="round" />
          <rect x={q(124 - w / 2)} y={118} width={w} height={36} rx={5} fill={TPAL.steelMid} stroke={heavy && checked ? TPAL.warn : TPAL.steelStroke} strokeWidth={2.2} />
          <T x={124} y={141} size={13} bold>
            {`${CELL[cell].g} g`}
          </T>
          <T x={12} y={194} size={13.5} bold anchor="start">
            días con la batería
          </T>
          <rect x={12} y={204} width={222} height={18} rx={4} fill="#ffffff" stroke={TPAL.steelDark} strokeWidth={1.6} />
          {checked && <rect x={12} y={204} width={q(222 * bar)} height={18} rx={4} fill={days >= DAYS ? TPAL.ok : TPAL.warn} fillOpacity={0.75} />}
          <path d={`M${q(12 + (222 * DAYS) / 260)},198 v30`} stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={12 + (222 * DAYS) / 260} y={243} size={13} bold>
            200
          </T>
          {checked && <Badge x={122} y={274} text={res.ok ? "se sigue al zorro" : heavy ? "pesa demasiado" : SENDS[sends] < 4 ? "se pierde el rastro" : "se apaga antes"} tone={res.ok ? "ok" : "warn"} />}
          <Fila y={26} title="Carga de la batería" name="batería" options={CELL.map((c) => `${c.mah} mAh`)} active={cell} onPick={(k) => change({ cell: k })} />
          <Fila y={76} title="Chip; consumo en espera" name="chip" options={IDLE.map((c) => c.text)} active={idle} onPick={(k) => change({ idle: k })} />
          <Fila y={126} title="Posiciones enviadas al día" name="envíos" options={SENDS.map(String)} active={sends} onPick={(k) => change({ sends: k })} />
          <Caption x={256} y={182} text="Prueba" />
          <SpecRow x={256} y={190} w={206} label="peso: hasta 30 g" value={`${CELL[cell].g} g`} status={mark(checked, !heavy)} />
          <SpecRow x={256} y={218} w={206} label="envíos: 4 o más" value={String(SENDS[sends])} status={mark(checked, SENDS[sends] >= 4)} />
          <SpecRow x={256} y={246} w={206} label="dura 200 días o más" value={checked ? n(Math.floor(days), 0) : "sin medir"} status={mark(checked, days >= DAYS)} />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "carga e intensidad",
    title: "Contar lo que pasa",
    say: "Imagina que te pones en un punto del cable y cuentas la carga que cruza cada segundo.",
    doubt: ["¿Por qué se usa el sentido contrario?", "El convenio se fijó antes de conocer el electrón. Se mantiene porque los cálculos salen igual con cualquiera de los dos sentidos."],
    steps: [
      <div key="a">
        <p>La <strong>carga</strong> se mide en culombios (C). La <strong>intensidad</strong> es la carga que cruza el cable en cada segundo.</p>
        <Formula tex={String.raw`I = \frac{Q}{t} = \frac{60}{30} = 2\ \text{A}`} />
      </div>,
      <p key="b">En los esquemas, la corriente va de + a − por fuera de la pila. En un metal, los electrones se mueven al revés.</p>,
    ],
    scene: (beat) => <ChargeScene beat={beat} />,
  },
  {
    eyebrow: "tensión",
    title: "Energía por culombio",
    say: "La pila no fabrica cargas: les da energía para que recorran el circuito.",
    steps: [
      <p key="a">La <strong>tensión</strong> es la energía que recibe cada culombio. Una pila de 9&nbsp;V da 9 julios a cada uno.</p>,
      <div key="b">
        <p>Esa energía se entrega en la lámpara. Si pasan 2&nbsp;C:</p>
        <Formula tex={String.raw`E = Q \, V = 2 \cdot 9 = 18\ \text{J}`} />
        <Note tone="blue">La carga vuelve entera a la pila; la energía, no.</Note>
      </div>,
    ],
    scene: (beat) => <VoltScene beat={beat} />,
  },
  {
    eyebrow: "prefijos",
    title: "De mil en mil",
    say: "Antes de comparar dos corrientes, escríbelas en la misma unidad.",
    doubt: ["¿Los mAh son energía?", "No, son carga. Para saber la energía hay que multiplicar por la tensión de la batería."],
    steps: [
      <div key="a">
        <p>En electrónica se trabaja con corrientes muy pequeñas. Cada prefijo divide entre 1000.</p>
        <Formula tex={String.raw`0{,}3\ \text{mA} = 300\ \mu\text{A}`} />
      </div>,
      <div key="b">
        <p>La carga de una batería se da en <strong>miliamperios hora</strong>.</p>
        <Formula tex={String.raw`1\ \text{mAh} = 0{,}001 \cdot 3600 = 3{,}6\ \text{C}`} />
      </div>,
    ],
    scene: (beat) => <UnitScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un collar localizador",
  title: "Seguir a un zorro 200 días",
  say: "El collar pasa casi todo el tiempo dormido. Fíjate en lo que gasta entonces.",
  pista: "Pasa los tres consumos a mA y multiplícalos por 24 h. Súmales los envíos y divide la carga de la batería entre el total.",
  lead: <>El collar debe durar 200 días, enviar 4 posiciones diarias o más y llevar una batería de hasta 30&nbsp;g.</>,
  hint: "Elige la batería, el chip y los envíos. Cada envío gasta 100 mA durante 36 s.",
  action: "Soltar al zorro",
  scene: (state, change) => <CollarScene state={state} change={change} />,
};

export default function L31Magnitudes() {
  return <Leccion id="tec1b-31" title="Magnitudes eléctricas" initial={INITIAL} validate={validate} check={checkCollar} hojas={HOJAS} reto={RETO} />;
}
