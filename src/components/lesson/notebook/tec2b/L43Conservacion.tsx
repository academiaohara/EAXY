"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";
import { Bloque, Columna, Cota, G, Suelo } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 4. Energía cinética, potencial y conservación. */

/** Altura de salida y longitud del freno, en metros. */
export const START = [14, 16, 20, 26] as const;
export const BRAKE = [16, 24, 32, 40] as const;
const TOP = 14;
/** El rozamiento gasta 2 m de altura hasta la segunda cima y otros 2 hasta abajo. */
const LOSS = 2;
const MAX_V = 65;
const STATION = 36;
export type Coaster = { start: number; brake: number };
/** Velocidad al llegar abajo, en km/h. */
export const speed = (s: Coaster) => Math.round(Math.sqrt(2 * G * (START[s.start] - 2 * LOSS)) * 3.6);
export const passes = (s: Coaster) => START[s.start] - LOSS > TOP;
/** Metros de freno necesarios: frena con la mitad del peso. */
export const stop = (s: Coaster) => 2 * (START[s.start] - 2 * LOSS);

export function checkCoaster(s: Coaster) {
  const h = START[s.start];
  if (!passes(s)) return { ok: false, message: `Al vagón le quedan ${h - LOSS} m de altura y la segunda cima tiene ${TOP} m. ${h - LOSS < TOP ? "No llega y vuelve atrás." : "Llega sin velocidad y se queda parado."}` };
  if (speed(s) > MAX_V) return { ok: false, message: `Desde ${h} m llega abajo a ${speed(s)} km/h. Sobra energía potencial al salir: el límite es de ${MAX_V} km/h.` };
  if (BRAKE[s.brake] < stop(s)) return { ok: false, message: `El freno se acaba antes que la energía. Hacen falta ${stop(s)} m y solo hay ${BRAKE[s.brake]} m: el vagón entra en la estación en marcha.` };
  if (BRAKE[s.brake] > STATION) return { ok: false, message: `El vagón se para, pero un freno de ${BRAKE[s.brake]} m invade la estación. Solo hay ${STATION} m.` };
  return { ok: true, message: `De los 20 m de salida, 4 se van en calor por la vía. Los otros 16 llegan como velocidad, ${speed(s)} km/h, y el freno los convierte en calor en 32 m.` };
}

type State = Coaster & { checked: boolean };
const INITIAL: State = { start: 0, brake: 3, checked: false };

function FormsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un cuerpo en alto tiene energía potencial" : "Un cuerpo en movimiento tiene energía cinética"}>
      {() => (
        <>
          <Suelo x1={24} x2={beat ? 456 : 226} y={236} />
          <path d="M70,138 H176 M160,138 V234" stroke={TPAL.steelStroke} strokeWidth={4} pointerEvents="none" />
          <Bloque x={116} y={136} w={64} h={48} text="m" size={22} />
          <Cota x1={54} y1={138} x2={54} y2={234} text="h" tx={40} ty={192} size={23} color={TPAL.accent} />
          <T x={118} y={286} size={22} bold color={TPAL.accent}>
            por la altura
          </T>
          {beat > 0 && (
            <>
              <Bloque x={322} y={224} w={78} h={48} text="m" size={22} />
              {[300, 344].map((x) => (
                <circle key={x} cx={x} cy={226} r={9} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} pointerEvents="none" />
              ))}
              <ForceArrow x1={368} y1={200} x2={440} y2={200} color={TPAL.blueprint} width={4.6} />
              <T x={402} y={184} size={23} bold color={TPAL.blueprint}>
                v
              </T>
              <T x={340} y={286} size={22} bold color={TPAL.blueprint}>
                por el movimiento
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

/** Tobogán de 5 m con la bola arriba o abajo, y las columnas de energía a la derecha. */
function SlideScene({ low, heat }: { low: boolean; heat: boolean }) {
  return (
    <Lienzo label={!low ? "Arriba, 490 J de energía potencial" : heat ? "Con rozamiento llegan 390 J y 100 J pasan a calor" : "Abajo, 490 J de energía cinética"}>
      {() => (
        <>
          <path d="M30,96 H62 C104,96 108,234 172,234 H250 V252 H30 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" pointerEvents="none" />
          <circle cx={low ? 196 : 48} cy={low ? 218 : 80} r={14} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.4} pointerEvents="none" />
          {low ? (
            <>
              <ForceArrow x1={214} y1={218} x2={258} y2={218} color={TPAL.blueprint} width={4.2} />
              <T x={216} y={188} size={20} bold color={TPAL.blueprint}>
                {heat ? "8,8 m/s" : "9,9 m/s"}
              </T>
            </>
          ) : (
            <Cota x1={194} y1={96} x2={194} y2={232} text="5 m" tx={204} ty={160} anchor="start" />
          )}
          <T x={80} y={282} size={19} color={TPAL.muted}>
            masa: 10 kg
          </T>
          <path d="M288,252 H470" stroke={TPAL.ink} strokeWidth={2.2} pointerEvents="none" />
          <Columna x={318} y={251} value={low ? 0 : 490} max={490} full={170} name="Eₚ" text={low ? "0" : "490 J"} color={TPAL.accent} />
          <Columna x={380} y={251} value={low ? (heat ? 390 : 490) : 0} max={490} full={170} name="E_c" text={low ? (heat ? "390 J" : "490 J") : "0"} color={TPAL.blueprint} />
          {heat && <Columna x={442} y={251} value={100} max={490} full={170} name="calor" text="100 J" color={TPAL.warn} />}
        </>
      )}
    </Lienzo>
  );
}

function ChainScene() {
  return (
    <Lienzo label="Del agua del pantano a la red eléctrica">
      {() =>
        [
          ["agua en el pantano", "potencial", TPAL.accent],
          ["agua que baja", "cinética", TPAL.blueprint],
          ["turbina que gira", "trabajo", TPAL.copperDark],
          ["generador", "eléctrica", TPAL.ok],
        ].map(([name, kind, color], k) => (
          <g key={name}>
            <rect x={40} y={26 + k * 72} width={210} height={44} rx={8} fill="#ffffff" stroke={color} strokeWidth={2.4} pointerEvents="none" />
            <T x={145} y={55 + k * 72} size={21} bold>
              {name}
            </T>
            <T x={276} y={55 + k * 72} size={22} bold color={color} anchor="start">
              {kind}
            </T>
            {k < 3 && <ForceArrow x1={145} y1={74 + k * 72} x2={145} y2={95 + k * 72} color={TPAL.steelStroke} width={3} />}
          </g>
        ))
      }
    </Lienzo>
  );
}

function CoasterScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { start, brake, checked } = state;
  const ok = checkCoaster(state).ok;
  const [ground, k, flat, m] = [226, 6, 166, 1.8];
  const y = (h: number) => q(ground - h * k);
  const h = START[start];
  const through = passes(state);
  const reach = Math.min(STATION + 1, stop(state) > BRAKE[brake] ? STATION + 1 : stop(state));
  const [cx, cy] = !checked ? [22, y(h)] : !through ? (h - LOSS < TOP ? [66, y(2)] : [112, y(TOP)]) : [q(flat + reach * m - (reach > STATION ? 0 : 12)), ground];
  return (
    <Lienzo label={`Montaña rusa: salida a ${h} m y freno de ${BRAKE[brake]} m`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Montaña rusa" />
          <g fill="none" strokeLinejoin="round" pointerEvents="none">
            <path d={`M14,${y(h)} H28 C46,${y(h)} 48,${y(2)} 66,${y(2)} C86,${y(2)} 90,${y(TOP)} 112,${y(TOP)} C134,${y(TOP)} 138,${ground} ${flat},${ground} H240`} stroke={TPAL.steelStroke} strokeWidth={3.6} />
            <path d={`M${flat},${ground + 7} H${q(flat + BRAKE[brake] * m)}`} stroke={BRAKE[brake] > STATION && checked ? TPAL.warn : TPAL.copperMid} strokeWidth={7} />
            <path d={`M${q(flat + STATION * m)},${ground - 44} V${ground + 12}`} stroke={TPAL.ok} strokeWidth={3} />
          </g>
          <g pointerEvents="none">
            <rect x={cx - 11} y={cy - 16} width={22} height={12} rx={3} fill={TPAL.blueprint} />
            <circle cx={cx - 6} cy={cy - 4} r={3.4} fill={TPAL.ink} />
            <circle cx={cx + 6} cy={cy - 4} r={3.4} fill={TPAL.ink} />
          </g>
          <T x={34} y={y(h) - 14} size={17} bold anchor="start">
            {`${h} m`}
          </T>
          <T x={112} y={y(TOP) - 24} size={17} bold>
            14 m
          </T>
          <T x={214} y={ground - 52} size={16} bold color={TPAL.ok}>
            estación
          </T>
          <T x={188} y={254} size={16} bold color={TPAL.copperDark}>
            freno
          </T>
          <T x={124} y={290} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "vagón en la salida" : !through ? "no pasa la cima" : `abajo: ${speed(state)} km/h`}
          </T>
          <Mandos
            filas={[
              ["Altura de salida; m", "salida", START.map(String), start, (i) => change({ start: i })],
              ["Longitud del freno; m", "freno", BRAKE.map(String), brake, (i) => change({ brake: i })],
            ]}
            title="Recorrido"
            rows={[
              ["Pasa la segunda cima", checked ? (through ? "sí" : "no") : "sin probar", mark(checked, through)],
              ["Abajo: hasta 65 km/h", checked ? (through ? `${speed(state)} km/h` : "no llega") : "sin probar", mark(checked, through && speed(state) <= MAX_V)],
              ["Para en el freno", checked ? (!through ? "no llega" : BRAKE[brake] >= stop(state) ? "sí" : "no") : "sin probar", mark(checked, through && BRAKE[brake] >= stop(state))],
              ["Freno: hasta 36 m", checked ? `${BRAKE[brake]} m` : "sin probar", mark(checked, BRAKE[brake] <= STATION)],
            ]}
            badge={checked ? (ok ? "recorrido seguro" : "recorrido rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "energía",
    title: "Capacidad de hacer trabajo",
    say: "Un cuerpo con energía puede mover o deformar otra cosa.",
    doubt: ["¿Hay más energías potenciales?", "Sí: un muelle comprimido también la guarda. Y un combustible o un gas caliente tienen energía interna, en sus enlaces y en el movimiento de sus partículas."],
    steps: [
      <div key="a">
        <p>Subir un cuerpo cuesta trabajo, que queda guardado como <strong>energía potencial</strong>.</p>
        <Formula tex="E_p=m\,g\,h" />
      </div>,
      <div key="b">
        <p>Acelerarlo también cuesta trabajo, que pasa a <strong>energía cinética</strong>.</p>
        <Formula tex="E_c=\frac{1}{2}\,m\,v^2" />
      </div>,
    ],
    scene: (beat) => <FormsScene beat={beat} />,
  },
  {
    eyebrow: "sin rozamiento",
    title: "Una se convierte en otra",
    say: "La masa aparece en las dos energías y se va: todos los cuerpos llegan igual de rápido.",
    steps: [
      <div key="a">
        <p>A 5&nbsp;m de altura, 10&nbsp;kg tienen toda la energía en forma <strong>potencial</strong>.</p>
        <Formula tex="E_p=10\cdot 9{,}8\cdot 5=490\ \text{J}" />
      </div>,
      <div key="b">
        <p>Abajo, toda es <strong>cinética</strong>. La suma no cambia.</p>
        <Formula tex="v=\sqrt{2\,g\,h}=\sqrt{98}\approx 9{,}9\ \text{m/s}" />
      </div>,
    ],
    scene: (beat) => <SlideScene low={beat > 0} heat={false} />,
  },
  {
    eyebrow: "conservación",
    title: "Lo que entra es lo que sale",
    say: "El calor del rozamiento no se pierde del mundo, pero ya no mueve la máquina.",
    doubt: ["¿Y la masa?", "También equivale a energía: E = m c², con la velocidad de la luz al cuadrado. En las máquinas de este tema no se nota."],
    steps: [
      <div key="a">
        <p>Con <strong>rozamiento</strong>, parte de la energía acaba en calor. La cuenta sigue cuadrando.</p>
        <Formula tex="490=390+100\ \text{J}" />
      </div>,
      <div key="b">
        <p>La energía <strong>no se crea ni se destruye</strong>: se transforma. Una central hidroeléctrica es una cadena de cambios.</p>
        <Note tone="purple">Suma lo que entra, suma lo que sale e iguala.</Note>
      </div>,
    ],
    scene: (beat) => (beat === 0 ? <SlideScene low heat /> : <ChainScene />),
  },
];

const RETO: Reto<State> = {
  eyebrow: "montaña rusa",
  title: "Pasar la cima y frenar a tiempo",
  say: "Cuenta la energía en metros de altura: así no hace falta la masa.",
  pista: "Resta a la altura de salida lo que gasta el rozamiento. Abajo, cada metro que queda pide 2 m de freno.",
  lead: <>Elige la altura de salida y el freno para que el vagón pase la cima de 14&nbsp;m y pare antes de la estación.</>,
  hint: "El rozamiento gasta 2 m de altura hasta la cima y otros 2 hasta abajo. El freno empuja con la mitad del peso del vagón.",
  action: "Soltar el vagón",
  scene: (state, change) => <CoasterScene state={state} change={change} />,
};

export default function L43Conservacion() {
  return <Leccion2 id="tec2b-43" title="Energía cinética, potencial y conservación" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { start: 4, brake: 4 })} check={checkCoaster} hojas={HOJAS} reto={RETO} />;
}
