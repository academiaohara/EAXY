"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Display } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Pliego, leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 3. Sensores y transductores. */

/** Temperatura máxima que aguanta cada sensor (°C). */
export const PROBES = [
  { name: "NTC", max: 125 },
  { name: "Pt100", max: 850 },
  { name: "termopar K", max: 1260 },
] as const;
export const GAINS = [10, 100, 1000] as const;
export const SHIFTS = [-8, 0, 8] as const;
export const KILN = 1200;
/** Tensión del termopar por grado (mV), entrada máxima de la placa (mV) y número de niveles de su conversor. */
export const SLOPE = 0.041;
export const FULL = 5000;
export const LEVELS = 1024;
export type Rig = { probe: number; gain: number; shift: number };

export function measure(r: Rig) {
  const top = SLOPE * KILN * GAINS[r.gain];
  const step = FULL / LEVELS / (SLOPE * GAINS[r.gain]);
  return { top, step, boil: 108 + SHIFTS[r.shift] };
}

export function checkRig(r: Rig) {
  const p = PROBES[r.probe];
  const { top, step, boil } = measure(r);
  if (p.max < KILN) return { ok: false, message: `La sonda ${p.name} solo aguanta ${p.max} °C. En un horno a 1200 °C se funde.` };
  if (top > FULL) return { ok: false, message: `A 1200 °C la señal sería de ${n(top / 1000, 0)} V. La placa solo mide hasta 5 V: marcaría lo mismo desde los 122 °C.` };
  if (step > 2) return { ok: false, message: `La señal llega a ${n(top / 1000, 2)} V y desaprovecha la escala. Cada escalón de la placa son ${n(step, 0)} °C y hay que distinguir 2.` };
  if (boil !== 100) return { ok: false, message: `En agua hirviendo marca ${boil} °C y tenía que marcar 100. El sensor se equivoca siempre en lo mismo: réstale lo que sobra.` };
  return { ok: true, message: `La señal llega a ${n(top / 1000, 1)} V, cada escalón es de ${n(step, 1)} °C y en agua hirviendo marca 100. Ya se puede cocer la cerámica.` };
}

type State = Rig & { checked: boolean };
const INITIAL: State = { probe: 0, gain: 2, shift: 1, checked: false };

function KindsScene({ beat }: { beat: number }) {
  const rows = [
    ["luz", "LDR", "cambia su resistencia"],
    ["temperatura", "termopar", "da unos milivoltios"],
    ["distancia", "ultrasonidos", "mide lo que tarda el eco"],
    ["movimiento", "PIR", "nota el calor que se mueve"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "La LDR responde a la luz y el termopar a la temperatura" : "Cuatro magnitudes, cuatro sensores"}>
      {() =>
        rows.slice(0, beat === 0 ? 2 : 4).map(([m, s, how], k) => (
          <g key={s}>
            <T x={104} y={56 + k * 68} size={18} bold anchor="end">
              {m}
            </T>
            <Via points={[[112, 50 + k * 68], [138, 50 + k * 68]]} />
            <Caja x={144} y={26 + k * 68} w={124} h={48} text={s} size={19} />
            <T x={282} y={56 + k * 68} size={17} anchor="start" color={TPAL.muted}>
              {how}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function SlopeScene({ beat }: { beat: number }) {
  const X = (t: number) => 84 + t * 3.4;
  const Y = (mv: number) => 256 - mv * 0.2;
  return (
    <Lienzo label={beat === 0 ? "Sensor que mide de 0 a 100 grados y entrega de 0 a 1000 milivoltios" : "Por cada 20 grados la señal sube 200 milivoltios"}>
      {() => (
        <g pointerEvents="none">
          <path d="M84,36 V256 H444" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <path d={`M${X(0)},${Y(0)} L${X(100)},${Y(1000)}`} stroke={TPAL.blueprint} strokeWidth={3.4} />
          <T x={84} y={24} size={17}>
            señal
          </T>
          <T x={76} y={62} size={17} anchor="end">
            1000 mV
          </T>
          <T x={84} y={280} size={17}>
            0 °C
          </T>
          <T x={X(100)} y={280} size={17}>
            100 °C
          </T>
          {beat === 0 ? (
            <g>
              <path d="M84,300 H424 M84,293 v14 M424,293 v14" stroke={TPAL.accent} strokeWidth={2.4} />
              <T x={254} y={294} size={19} bold color={TPAL.accent}>
                rango
              </T>
            </g>
          ) : (
            <g>
              <path d={`M${X(40)},${Y(400)} H${X(60)} V${Y(600)}`} fill="none" stroke={TPAL.warn} strokeWidth={2.8} />
              <T x={X(50)} y={Y(400) + 22} size={18} bold color={TPAL.warn}>
                20 °C
              </T>
              <T x={X(60) + 10} y={Y(500) + 6} size={18} bold color={TPAL.warn} anchor="start">
                200 mV
              </T>
            </g>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function CalibrateScene({ beat }: { beat: number }) {
  const rows = [
    ["hielo que se funde", 0],
    ["agua hirviendo", 100],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "El sensor marca 2 y 102 grados donde hay 0 y 100" : "Al restar 2 grados las lecturas coinciden con el patrón"}>
      {() => (
        <>
          <T x={262} y={52} size={18} bold>
            hay
          </T>
          <T x={392} y={52} size={18} bold>
            marca
          </T>
          {rows.map(([t, v], k) => (
            <g key={t}>
              <T x={24} y={104 + k * 78} size={19} anchor="start">
                {t}
              </T>
              <T x={262} y={105 + k * 78} size={22} bold color={TPAL.blueprint}>
                {`${v} °C`}
              </T>
              <Display x={392} y={98 + k * 78} w={104} text={`${v + (beat === 0 ? 2 : 0)} °C`} tone={beat === 0 ? "warn" : "ok"} />
            </g>
          ))}
          <T x={240} y={262} size={21} bold color={beat === 0 ? TPAL.warn : TPAL.ok}>
            {beat === 0 ? "siempre sobran 2 °C" : "lectura − 2 °C"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function KilnScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { probe, gain, shift, checked } = state;
  const p = PROBES[probe];
  const { top, step, boil } = measure(state);
  const melted = p.max < KILN;
  const ok = checkRig(state).ok;
  const alive = checked && !melted;
  return (
    <Lienzo label={`Horno a 1200 grados con sonda ${p.name}, amplificador por ${GAINS[gain]} y corrección de ${SHIFTS[shift]} grados`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Horno de cerámica; 1200 °C" />
          <g pointerEvents="none">
            <rect x={16} y={34} width={150} height={126} rx={6} fill="#e7b08a" stroke="#92400e" strokeWidth={2.4} />
            <path d="M16,66 h20 M16,98 h20 M16,130 h20 M26,34 v32 M26,98 v32" stroke="#92400e" strokeWidth={1.3} />
            <rect x={38} y={52} width={108} height={92} rx={4} fill="#fb923c" stroke="#92400e" strokeWidth={2} />
            <path d="M74,144 q-14,-20 2,-38 q4,-6 0,-14 h28 q-4,8 0,14 q16,18 2,38 Z" fill="#fde68a" stroke="#92400e" strokeWidth={2} strokeLinejoin="round" />
            {checked && melted ? (
              <path d="M172,80 H138 q-5,2 -4,12 q3,8 -2,10" fill="none" stroke={TPAL.warn} strokeWidth={6} strokeLinecap="round" />
            ) : (
              <path d="M172,80 H120" stroke={TPAL.steelStroke} strokeWidth={6} strokeLinecap="round" />
            )}
            <path d="M172,80 H202 V188" fill="none" stroke={TPAL.blueprint} strokeWidth={2.2} />
          </g>
          <Caja x={146} y={190} w={92} h={40} text={`× ${GAINS[gain]}`} tone="accent" size={18} />
          <Via points={[[144, 210], [110, 210]]} color={TPAL.blueprint} />
          <Display x={62} y={210} w={88} text={!checked ? "– °C" : melted ? "error" : top > FULL ? "tope" : `${KILN + 8 + SHIFTS[shift]} °C`} tone={!checked ? "neutral" : ok ? "ok" : "warn"} />
          <T x={192} y={248} size={14} color={TPAL.muted}>
            amplificador
          </T>
          <Fila y={20} title="Sonda" options={PROBES.map((s) => s.name)} active={probe} name="sonda" onPick={(k) => change({ probe: k })} />
          <Fila y={66} title="Amplificar la señal" options={GAINS.map((g) => `× ${g}`)} active={gain} name="amplificar" onPick={(k) => change({ gain: k })} />
          <Fila y={112} title="Corregir la lectura" options={["−8 °C", "nada", "+8 °C"]} active={shift} name="corregir" onPick={(k) => change({ shift: k })} />
          <Caption x={256} y={166} text="Prueba" />
          <Pliego
            x={256}
            y={174}
            w={206}
            rows={[
              ["aguanta 1200 °C", checked ? `${p.max} °C` : "sin probar", mark(checked, !melted)],
              ["cabe en 5 V", alive ? `${n(top / 1000, top < 1000 ? 2 : 1)} V` : "sin probar", mark(alive, top <= FULL)],
              ["distingue 2 °C", alive ? `${n(step, step < 1 ? 2 : 1)} °C` : "sin probar", mark(alive, step <= 2)],
              ["agua a 100 °C", alive ? `${boil} °C` : "sin corregir: 108", mark(alive, boil === 100)],
            ]}
          />
          {checked && <Badge x={118} y={282} text={ok ? "horno a punto" : melted ? "sonda fundida" : "no se puede fiar"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "sensores",
    title: "Del mundo a una señal",
    say: "Todos hacen lo mismo: convierten algo físico en una señal eléctrica.",
    doubt: ["¿Qué es un transductor?", "Cualquier dispositivo que convierte una forma de energía en otra. Un altavoz también lo es, y no mide nada."],
    steps: [
      <p key="a">Un <strong>sensor</strong> responde a una magnitud física con una señal eléctrica: una resistencia que cambia o una tensión.</p>,
      <p key="b">Otros miden un tiempo o detectan calor. Los ultrasonidos dividen entre 2, porque el eco va y vuelve.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "características",
    title: "Lo que dice el catálogo",
    say: "El rango dice hasta dónde llega. La sensibilidad, cuánto cambia la señal.",
    steps: [
      <p key="a">El <strong>rango</strong> son los valores que puede medir. Fuera de él, la lectura no vale o el sensor se rompe.</p>,
      <div key="b">
        <p>La <strong>sensibilidad</strong> es lo que cambia la señal por cada unidad.</p>
        <Formula tex={String.raw`S = \frac{200}{20} = 10\ \frac{\text{mV}}{^\circ\text{C}}`} />
      </div>,
    ],
    scene: (beat) => <SlopeScene beat={beat} />,
  },
  {
    eyebrow: "calibración",
    title: "Compararlo con algo seguro",
    say: "El hielo y el agua hirviendo son dos temperaturas que no hace falta medir: ya se conocen.",
    steps: [
      <p key="a">Este sensor falla siempre lo mismo. Se descubre al compararlo con un <strong>patrón</strong>, un valor conocido.</p>,
      <div key="b">
        <p>El programa resta la diferencia. Eso es <strong>calibrar</strong>.</p>
        <Note tone="red">Si el fallo cambia cada vez, calibrar no lo arregla.</Note>
      </div>,
    ],
    scene: (beat) => <CalibrateScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un horno de cerámica",
  title: "Medir 1200 grados",
  say: "El termopar da 0,041 milivoltios por grado. Hay que agrandar la señal, pero sin pasarse.",
  pista: "Multiplica 0,041 por 1200: son unos 49 mV. ¿Por cuánto hay que multiplicarlos para acercarse a 5 V?",
  lead: <>Mide hasta 1200&nbsp;°C y distingue cambios de 2&nbsp;°C. El termopar da 0,041&nbsp;mV por grado y la placa mide de 0 a 5&nbsp;V.</>,
  hint: "Elige la sonda, el amplificador y la corrección. En agua hirviendo, sin corregir, marca 108 °C.",
  action: "Encender el horno",
  scene: (state, change) => <KilnScene state={state} change={change} />,
};

export default function L52Sensores() {
  return <Leccion id="tec1b-52" title="Sensores y transductores" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { probe: 3, gain: 3, shift: 3 })} check={checkRig} hojas={HOJAS} reto={RETO} />;
}
