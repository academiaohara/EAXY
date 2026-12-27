"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Pantalla, wavePath } from "../tec4/electronica";
import { mark } from "../tec4/fila";
import { Alterna, Conden, Devanado, Hilos, Resis } from "./electricas";
import { Leccion2 } from "./piezas";
import { Cota } from "./principios";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 10. La señal alterna senoidal, el valor eficaz y el desfase. */

export const PEAKS = [163, 230, 325] as const;
export const PERIODS = [10, 20, 40] as const;
export const SHIFTS = ["antes", "a la vez", "después"] as const;
export type Signal = { peak: number; period: number; shift: number };
export const rms = (peak: number) => Math.round(peak / Math.SQRT2);
export const hertz = (ms: number) => 1000 / ms;

export function checkSignal(s: Signal) {
  const [p, t] = [PEAKS[s.peak], PERIODS[s.period]];
  if (hertz(t) !== 50) return { ok: false, message: `Un periodo de ${t} ms son ${hertz(t)} ciclos por segundo. La red va a 50 Hz.` };
  if (rms(p) !== 230) return { ok: false, message: p === 230 ? "Has puesto 230 V de pico, pero los 230 V de la red son el valor eficaz. Con ese pico serían 163 V eficaces." : `Con un pico de ${p} V, el valor eficaz es de ${rms(p)} V. La red da 230 V eficaces.` };
  if (s.shift !== 2) return { ok: false, message: s.shift ? "Con la corriente y la tensión a la vez, el aparato sería una resistencia." : "Si la corriente se adelanta a la tensión, el aparato es un condensador." };
  return { ok: true, message: "325 V de pico son 230 V eficaces, y 20 ms son 50 Hz. En la bobina, la corriente llega un cuarto de periodo después: 5 ms." };
}

type State = Signal & { checked: boolean };
const INITIAL: State = { peak: 1, period: 0, shift: 1, checked: false };
const sin = (turns: number) => Math.sin(2 * Math.PI * turns);
const [VOLT, AMP] = [TPAL.blueprint, TPAL.warn];

function WaveScene({ beat }: { beat: number }) {
  const [x, w, zero] = [84, 320, 164];
  return (
    <Lienzo label={beat === 0 ? "Una señal de 20 milisegundos de periodo" : "Pico de 325 voltios y valor eficaz de 230"}>
      {() => (
        <>
          <Hilos d={`M${x},58 V270 M${x},${zero} H${x + w + 18}`} width={2.2} />
          {beat === 1 && <path d={`M${x},${zero - 62} H${x + w}`} stroke={TPAL.ok} strokeWidth={3.4} strokeDasharray="9 6" pointerEvents="none" />}
          <path d={wavePath((u) => 88 * sin(u * 1.5), x, zero, w)} fill="none" stroke={VOLT} strokeWidth={4.4} strokeLinejoin="round" pointerEvents="none" />
          {beat === 0 ? (
            <>
              <Cota x1={x} y1={276} x2={x + (w * 2) / 3} y2={276} text="T = 20 ms" tx={x + w / 3} ty={302} size={21} color={TPAL.accent} />
              <T x={x + 4} y={44} size={18} bold>
                tensión
              </T>
              <T x={x + w + 20} y={zero + 26} size={18} bold anchor="end">
                tiempo
              </T>
            </>
          ) : (
            <>
              <T x={x - 8} y={82} size={20} bold color={VOLT} anchor="end">
                325 V
              </T>
              <T x={x - 8} y={zero - 56} size={20} bold color={TPAL.ok} anchor="end">
                230 V
              </T>
              <T x={214} y={92} size={21} bold color={TPAL.ok}>
                valor eficaz
              </T>
              <T x={156} y={62} size={21} bold color={VOLT}>
                pico
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const LOADS = [
  { name: "resistencia", Part: Resis, lag: 0, text: "van a la vez" },
  { name: "bobina", Part: Devanado, lag: 0.25, text: "la corriente llega después" },
  { name: "condensador", Part: Conden, lag: -0.25, text: "la corriente llega antes" },
] as const;
/** Circuito con un solo elemento y sus dos ondas. */
function Load({ k }: { k: number }) {
  const { name, Part, lag, text } = LOADS[k];
  return (
    <>
      <Hilos d="M80,130 V76 H92 M156,76 H168 V240 H80 V184" />
      <Alterna x={80} y={158} r={25} />
      <Part x={124} y={76} len={66} />
      <T x={124} y={44} size={20} bold>
        {name}
      </T>
      <Hilos d="M212,60 V252 M212,156 H440" width={2.2} />
      <path d={wavePath((u) => 74 * sin(u * 1.5), 212, 156, 216)} fill="none" stroke={VOLT} strokeWidth={4.2} pointerEvents="none" />
      <path d={wavePath((u) => 46 * sin(u * 1.5 - lag), 212, 156, 216)} fill="none" stroke={AMP} strokeWidth={4.2} pointerEvents="none" />
      <T x={232} y={62} size={20} bold color={VOLT} anchor="start">
        tensión
      </T>
      <T x={330} y={62} size={20} bold color={AMP} anchor="start">
        corriente
      </T>
      <T x={320} y={286} size={21} bold color={AMP}>
        {text}
      </T>
    </>
  );
}

function ShiftScene({ beat }: { beat: number }) {
  return <Lienzo label={`Tensión y corriente en una ${LOADS[beat].name}`}>{() => <Load k={beat} />}</Lienzo>;
}

function PhasorScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Tensión y corriente en un condensador" : "Fasores de tensión y corriente en una bobina"}>
      {() =>
        beat === 0 ? (
          <Load k={2} />
        ) : (
          <>
            <circle cx={150} cy={160} r={96} fill="none" stroke={TPAL.steelMid} strokeWidth={2.4} pointerEvents="none" />
            <ForceArrow x1={150} y1={160} x2={246} y2={160} color={VOLT} width={6} />
            <ForceArrow x1={150} y1={160} x2={150} y2={222} color={AMP} width={6} />
            <path d="M174,160 V184 H150" fill="none" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
            <Turn cx={150} cy={160} r={114} from={-20} to={-70} width={3.4} />
            <T x={258} y={167} size={22} bold color={VOLT} anchor="start">
              V
            </T>
            <T x={118} y={216} size={22} bold color={AMP}>
              I
            </T>
            <T x={192} y={204} size={20} bold>
              90°
            </T>
            <T x={316} y={114} size={21} bold color={TPAL.accent} anchor="start">
              dan una vuelta
            </T>
            <T x={316} y={140} size={21} bold color={TPAL.accent} anchor="start">
              cada 20 ms
            </T>
            <T x={316} y={206} size={21} color={AMP} bold anchor="start">
              la corriente
            </T>
            <T x={316} y={232} size={21} color={AMP} bold anchor="start">
              va detrás
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function ScopeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { peak, period, shift, checked } = state;
  const ok = checkSignal(state).ok;
  const [p, t] = [PEAKS[peak], PERIODS[period]];
  const lag = [-0.25, 0, 0.25][shift];
  const turns = 40 / t;
  return (
    <Lienzo label={`Onda de ${p} voltios de pico y ${t} milisegundos; la corriente va ${SHIFTS[shift]}`}>
      {(id) => (
        <>
          <Caption x={14} y={20} text="Osciloscopio; 10 ms por cuadro" />
          <Pantalla id={`${id}-osc`} x={20} y={40} w={216} h={196} zero={138} cols={4}>
            <path d={wavePath((u) => (p / 325) * 84 * sin(u * turns), 20, 138, 216, 240)} fill="none" stroke={VOLT} strokeWidth={3.6} />
            <path d={wavePath((u) => 40 * sin(u * turns - lag), 20, 138, 216, 240)} fill="none" stroke={AMP} strokeWidth={3.6} />
          </Pantalla>
          <T x={76} y={262} size={18} bold color={VOLT}>
            tensión
          </T>
          <T x={176} y={262} size={18} bold color={AMP}>
            corriente
          </T>
          <T x={128} y={296} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "sin comparar" : ok ? "es la red con una bobina" : "no coincide"}
          </T>
          <Mandos
            filas={[
              ["Pico de tensión; V", "pico", PEAKS.map(String), peak, (i) => change({ peak: i })],
              ["Periodo; milisegundos", "periodo", PERIODS.map(String), period, (i) => change({ period: i })],
              ["La corriente llega", "corriente", SHIFTS, shift, (i) => change({ shift: i })],
            ]}
            title="Red de casa con una bobina"
            rows={[
              ["230 V eficaces", checked ? `${rms(p)} V` : "sin probar", mark(checked, rms(p) === 230)],
              ["Frecuencia: 50 Hz", checked ? `${n(hertz(t))} Hz` : "sin probar", mark(checked, hertz(t) === 50)],
              ["Se comporta como", checked ? ["condensador", "resistencia", "bobina"][shift] : "sin probar", mark(checked, shift === 2)],
            ]}
            badge={null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "corriente alterna",
    title: "Una tensión que va y viene",
    say: "En cada ciclo, la corriente va en un sentido y luego en el contrario.",
    doubt: ["¿Qué es la pulsación?", "La frecuencia contada en radianes por segundo: ω = 2π · f. Con 50 Hz son unos 314 rad/s."],
    steps: [
      <div key="a">
        <p>El <strong>periodo</strong> es lo que dura un ciclo. La <strong>frecuencia</strong>, los ciclos que hay en un segundo.</p>
        <Formula tex="f=\frac{1}{T}=\frac{1}{0{,}02}=50\ \text{Hz}" />
      </div>,
      <div key="b">
        <p>El <strong>valor eficaz</strong> es la tensión continua que calentaría lo mismo una resistencia. Es lo que marca un polímetro.</p>
        <Formula tex="V=\frac{V_p}{\sqrt{2}}=\frac{325}{\sqrt{2}}\approx 230\ \text{V}" />
      </div>,
    ],
    scene: (beat) => <WaveScene beat={beat} />,
  },
  {
    eyebrow: "desfase",
    title: "Resistencia y bobina",
    say: "Un periodo entero son 360 grados. Noventa grados son la cuarta parte.",
    steps: [
      <p key="a">En una <strong>resistencia</strong>, la corriente y la tensión suben y bajan <strong>a la vez</strong>. No hay desfase.</p>,
      <div key="b">
        <p>Una <strong>bobina</strong> se opone a los cambios: su corriente se <strong>retrasa 90°</strong>.</p>
        <Note tone="purple">A 50&nbsp;Hz, 90° son 5&nbsp;ms y 30° son 1,7&nbsp;ms.</Note>
      </div>,
    ],
    scene: (beat) => <ShiftScene beat={beat} />,
  },
  {
    eyebrow: "fasores",
    title: "El condensador y los fasores",
    say: "Un fasor es una flecha que da vueltas al revés que el reloj.",
    doubt: ["¿Para qué sirven los fasores?", "Para sumar ondas de la misma frecuencia. En lugar de sumar senos, se suman flechas."],
    steps: [
      <p key="a">El <strong>condensador</strong> necesita cargarse para tener tensión. Su corriente se <strong>adelanta 90°</strong>.</p>,
      <p key="b">Cada onda se puede dibujar como un <strong>fasor</strong>. Su longitud es el valor eficaz, y el ángulo entre dos fasores es el <strong>desfase</strong>.</p>,
    ],
    scene: (beat) => <PhasorScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "osciloscopio",
  title: "Dibuja lo que saldría",
  say: "El polímetro marca 230 voltios, pero el osciloscopio enseña el pico.",
  pista: "El pico es 1,41 veces el valor eficaz, y 50 ciclos por segundo son 20 ms cada uno.",
  lead: <>Ajusta la pantalla para que muestre un enchufe de casa con una bobina conectada.</>,
  hint: "La red da 230 V eficaces a 50 Hz. Supón que la bobina no tiene resistencia.",
  action: "Comparar la pantalla",
  scene: (state, change) => <ScopeScene state={state} change={change} />,
};

export default function L71Alterna() {
  return <Leccion2 id="tec2b-71" title="La señal alterna senoidal, el valor eficaz y el desfase" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { peak: 3, period: 3, shift: 3 })} check={checkSignal} hojas={HOJAS} reto={RETO} />;
}
