"use client";

import { Formula } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Display } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Pliego, Rayo, Resta, Signo, leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 2. Estructura de un sistema de control. */

export const PROBES = ["calentador", "agua", "sala"] as const;
export const ERRORS = ["r − y", "y − r"] as const;
export const FEEDS = ["la placa", "el relé"] as const;
/** Consigna y temperatura de la sala (°C). El calentador, siempre encendido, sube el agua `RISE` grados sobre la sala. */
export const GOAL = 25;
export const ROOM = 18;
export const RISE = 14;
export type Tank = { probe: number; error: number; feed: number };

/** Temperatura a la que acaba el agua. */
export function settle(t: Tank) {
  if (t.feed === 0 || t.error === 1) return ROOM;
  if (t.probe === 0) return 19;
  if (t.probe === 2) return ROOM + RISE;
  return GOAL;
}

export function checkTank(t: Tank) {
  const end = settle(t);
  if (t.feed === 0) return { ok: false, message: "La placa entrega 0,1 W y el calentador necesita 100. La orden llega, pero falta la energía." };
  if (t.error === 1) return { ok: false, message: "Con el agua a 18 °C, el error y − r vale −7. La placa entiende que sobra calor y no enciende." };
  if (t.probe === 0) return { ok: false, message: `El sensor se calienta junto a la resistencia y marca 25 enseguida. La placa apaga y el agua se queda a ${end} °C.` };
  if (t.probe === 2) return { ok: false, message: `La sala sigue a 18 °C, así que el error nunca llega a cero. El calentador no se apaga y el agua sube a ${end} °C.` };
  return { ok: true, message: "El sensor mide el agua, el error dice cuánto falta y el relé deja pasar la energía de la red. El agua se queda a 25 °C." };
}

type State = Tank & { checked: boolean };
const INITIAL: State = { probe: 2, error: 1, feed: 0, checked: false };

function BlocksScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La consigna pasa por controlador, actuador y proceso" : "El sensor mide la salida y la devuelve para compararla"}>
      {() => (
        <>
          {beat >= 1 ? <Resta x={78} y={110} /> : null}
          <Via points={beat >= 1 ? [[10, 110], [57, 110]] : [[10, 110], [112, 110]]} />
          {beat >= 1 && <Via points={[[96, 110], [112, 110]]} />}
          <Caja x={116} y={82} w={100} h={56} text="controlador" size={17} />
          <Via points={[[218, 110], [238, 110]]} />
          <Caja x={242} y={82} w={88} h={56} text="actuador" tone="accent" size={17} />
          <Via points={[[332, 110], [352, 110]]} />
          <Caja x={356} y={82} w={80} h={56} text="proceso" tone="ok" size={17} />
          <Via points={[[438, 110], [474, 110]]} />
          <T x={8} y={70} size={17} bold color={TPAL.blueprint} anchor="start">
            consigna
          </T>
          <T x={442} y={70} size={17} bold color={TPAL.ok}>
            resultado
          </T>
          <T x={166} y={162} size={15} color={TPAL.muted}>
            termostato
          </T>
          <T x={286} y={162} size={15} color={TPAL.muted}>
            caldera
          </T>
          <T x={396} y={162} size={15} color={TPAL.muted}>
            casa
          </T>
          {beat >= 1 && (
            <g>
              <Via points={[[456, 110], [456, 230], [304, 230]]} color={TPAL.blueprint} />
              <Caja x={196} y={204} w={104} h={52} text="sensor" tone="blue" size={18} />
              <Via points={[[194, 230], [78, 230], [78, 130]]} color={TPAL.blueprint} />
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PowerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La placa no puede alimentar directamente un calentador" : "La placa manda sobre un relé y la red aporta la energía"}>
      {() => (
        <>
          <Caja x={16} y={70} w={100} h={62} text="placa" sub="0,1 W" size={21} />
          <Caja x={358} y={70} w={108} h={62} text="calentador" sub="100 W" tone="accent" size={19} />
          {beat === 0 ? (
            <g>
              <path d="M122,101 H352" stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="7 6" />
              <Signo x={237} y={101} ok={false} k={1.8} />
            </g>
          ) : (
            <g>
              <Via points={[[122, 101], [184, 101]]} color={TPAL.blueprint} />
              <Caja x={190} y={70} w={100} h={62} text="relé" tone="plain" size={21} />
              <Via points={[[294, 101], [352, 101]]} color={TPAL.warn} width={7} />
              <Via points={[[240, 218], [240, 140]]} color={TPAL.warn} width={7} />
              <Caja x={186} y={222} w={108} h={50} text="red 230 V" tone="warn" size={18} />
              <T x={152} y={56} size={18} bold color={TPAL.blueprint}>
                información
              </T>
              <T x={330} y={56} size={18} bold color={TPAL.warn}>
                energía
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ErrorScene({ beat }: { beat: number }) {
  const y = beat === 0 ? 22 : 19;
  const X = (v: number) => 40 + (v - 15) * 33;
  return (
    <Lienzo label={`Consigna 25 grados, medida ${y} grados y error ${GOAL - y} grados`}>
      {() => (
        <g pointerEvents="none">
          <path d={`M${X(15)},190 H${X(27)}`} stroke={TPAL.ink} strokeWidth={2.4} />
          {Array.from({ length: 13 }, (_, k) => (
            <path key={k} d={`M${X(15 + k)},${k % 5 ? 184 : 178} V196`} stroke={TPAL.ink} strokeWidth={1.8} />
          ))}
          {[15, 20, 25].map((v) => (
            <T key={v} x={X(v)} y={222} size={18}>
              {`${v} °C`}
            </T>
          ))}
          <path d={`M${X(25)},172 l-8,-14 h16 Z`} fill={TPAL.accent} />
          <path d={`M${X(y)},172 l-8,-14 h16 Z`} fill={TPAL.blueprint} />
          <T x={X(25)} y={148} size={18} bold color={TPAL.accent}>
            consigna
          </T>
          <T x={X(y)} y={148} size={18} bold color={TPAL.blueprint}>
            medida
          </T>
          <path d={`M${X(y)},112 H${X(25)} M${X(y)},104 v16 M${X(25)},104 v16`} stroke={TPAL.warn} strokeWidth={3} />
          <T x={(X(y) + X(25)) / 2} y={94} size={22} bold color={TPAL.warn}>
            {`error: ${GOAL - y} °C`}
          </T>
          {beat >= 1 && (
            <T x={240} y={270} size={19} bold>
              alguien abre la ventana
            </T>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function TankScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { probe, error, feed, checked } = state;
  const end = settle(state);
  const ok = checkTank(state).ok;
  const at = [
    [70, 150],
    [176, 176],
    [226, 92],
  ][probe];
  return (
    <Lienzo label={`Acuario con el sensor en ${PROBES[probe]}, error ${ERRORS[error]} y calentador alimentado por ${FEEDS[feed]}`}>
      {(id) => (
        <>
          <Caption x={14} y={20} text="Un acuario tropical" />
          <g pointerEvents="none">
            <rect x={22} y={112} width={184} height={102} fill={`url(#${id}-water)`} />
            <path d="M22,96 V214 H206 V96" fill="none" stroke={TPAL.steelStroke} strokeWidth={3} strokeLinejoin="round" />
            <path d="M36,214 q4,-20 -2,-36 M46,214 q-4,-14 4,-28" fill="none" stroke={TPAL.ok} strokeWidth={3} strokeLinecap="round" />
            <path d="M112,164 q14,-14 32,0 q-18,14 -32,0 Z M114,164 l-12,-8 v16 Z" fill="#f59e0b" stroke={TPAL.ink} strokeWidth={1.4} strokeLinejoin="round" />
            <circle cx={136} cy={162} r={1.8} fill={TPAL.ink} />
            <rect x={54} y={124} width={10} height={64} rx={5} fill={checked && feed === 1 && error === 0 ? "#fb923c" : TPAL.steelLight} stroke={TPAL.ink} strokeWidth={1.6} />
            <Caja x={22} y={34} w={76} h={36} text="placa" size={15} />
            {feed === 1 && (
              <g>
                <Caja x={122} y={34} w={62} h={36} text="relé" tone="plain" size={15} />
                <Via points={[[100, 46], [119, 46]]} color={TPAL.blueprint} />
                <Rayo x={204} y={52} />
              </g>
            )}
            <path d={feed === 1 ? "M134,72 V84 H59 V124" : "M59,72 V124"} fill="none" stroke={feed === 1 ? TPAL.warn : TPAL.ink} strokeWidth={feed === 1 ? 4 : 1.8} />
            <path d={`M${at[0]},${at[1]} V${probe === 2 ? 78 : 92} H36 V72`} fill="none" stroke={TPAL.blueprint} strokeWidth={1.8} strokeDasharray="5 3" />
            <circle cx={at[0]} cy={at[1]} r={6} fill={TPAL.blueprint} stroke="#ffffff" strokeWidth={1.5} />
          </g>
          <Display x={114} y={240} w={92} text={`${n(checked ? end : ROOM, 0)} °C`} tone={!checked ? "neutral" : ok ? "ok" : "warn"} />
          <Fila y={20} title="Dónde va el sensor" options={PROBES} active={probe} name="sensor" onPick={(k) => change({ probe: k })} />
          <Fila y={68} title="Cómo se calcula el error" options={ERRORS} active={error} name="error" onPick={(k) => change({ error: k })} />
          <Fila y={116} title="El calentador se conecta a" options={FEEDS} active={feed} name="calentador" onPick={(k) => change({ feed: k })} />
          <Caption x={256} y={172} text="Un día después" />
          <Pliego
            x={256}
            y={180}
            w={206}
            rows={[
              ["la sala", "18 °C", "pending"],
              ["el agua a 25 °C", checked ? `${end} °C` : "sin probar", mark(checked, ok)],
            ]}
          />
          <T x={359} y={252} size={14} color={TPAL.muted}>
            r: consigna; y: medida
          </T>
          {checked && <Badge x={114} y={282} text={ok ? "peces a gusto" : end > GOAL ? "agua demasiado caliente" : "agua fría"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "bloques",
    title: "Medir, comparar y actuar",
    say: "Sigue las flechas. La azul es la que cierra el círculo.",
    steps: [
      <p key="a">El <strong>controlador</strong> da la orden, el <strong>actuador</strong> la convierte en una acción y el proceso cambia.</p>,
      <p key="b">El <strong>sensor</strong> mide el resultado. El círculo lo resta de la consigna para saber cuánto falta.</p>,
    ],
    scene: (beat) => <BlocksScene beat={beat} />,
  },
  {
    eyebrow: "información y energía",
    title: "Quien manda no hace la fuerza",
    say: "Es como un interruptor: tu dedo no enciende la lámpara, solo deja pasar la corriente.",
    steps: [
      <p key="a">Una placa trabaja con señales muy débiles. No puede alimentar un calentador.</p>,
      <p key="b">Entre los dos va una <strong>etapa de potencia</strong>, como un relé. La placa envía la orden y la red pone la energía.</p>,
    ],
    scene: (beat) => <PowerScene beat={beat} />,
  },
  {
    eyebrow: "error",
    title: "Lo que falta para llegar",
    say: "El signo del error dice hacia dónde hay que corregir.",
    doubt: ["¿Y si el error es negativo?", "La medida ha superado la consigna. Un calentador se apaga y espera; un aire acondicionado enfriaría."],
    steps: [
      <div key="a">
        <p>El <strong>error</strong> es la consigna menos la medida.</p>
        <Formula tex={String.raw`e = r - y = 25 - 22 = 3\ ^\circ\text{C}`} />
      </div>,
      <p key="b">Una <strong>perturbación</strong> aparta la medida desde fuera. El error crece y el sistema reacciona.</p>,
    ],
    scene: (beat) => <ErrorScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un acuario",
  title: "Que el agua no se enfríe",
  say: "Sigue el camino completo: qué se mide, cómo se compara y de dónde sale el calor.",
  pista: "La variable que hay que controlar es la temperatura del agua. ¿Dónde se mide sin engaños?",
  lead: <>La sala está a 18&nbsp;°C. Mantén el agua a 25&nbsp;°C.</>,
  hint: "Elige dónde va el sensor, cómo se calcula el error y a qué se conecta el calentador. La placa enciende cuando el error es positivo.",
  action: "Esperar un día",
  scene: (state, change) => <TankScene state={state} change={change} />,
};

export default function L51Estructura() {
  return <Leccion id="tec1b-51" title="Estructura de un sistema de control" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { probe: 3, error: 2, feed: 2 })} check={checkTank} hojas={HOJAS} reto={RETO} />;
}
