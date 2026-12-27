"use client";

import { Formula } from "../primitives";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { ControlBoard } from "../tec3/robotica";
import { Fila, mark } from "../tec4/fila";
import { Listing } from "../tec4/programacion";
import { Pliego, leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 5. Controladores y sistemas programables. */

export const EYES = ["A0", "2", "13"] as const;
export const LAMPS = ["A1", "7", "~9"] as const;
export const DUTY = [10, 40, 100] as const;
/** Batería (Wh), potencia del foco (W), alcance a plena potencia (m) y lo que se pide. */
export const BATTERY = 20;
export const WATTS = 10;
export const REACH = 30;
export const MIN_REACH = 15;
export const MIN_HOURS = 4;
export type Light = { eye: number; lamp: number; duty: number };

/** Con un pin digital el foco solo puede ir a plena potencia; el alcance crece con la raíz de la potencia. */
export function beam(l: Light) {
  const duty = l.lamp === 2 ? DUTY[l.duty] : l.lamp === 1 ? 100 : 0;
  return { duty, reach: REACH * Math.sqrt(duty / 100), hours: duty ? BATTERY / ((WATTS * duty) / 100) : 0 };
}

export function checkLight(l: Light) {
  const { reach, hours } = beam(l);
  if (l.eye !== 0) return { ok: false, message: `El pin ${EYES[l.eye]} es digital: solo distingue 0 y 1. Para saber cuánta luz hay hace falta una entrada analógica.` };
  if (l.lamp === 0) return { ok: false, message: "A1 es una entrada: sirve para leer. El foco no recibe ninguna orden y no se enciende." };
  if (l.lamp === 1) return { ok: false, message: "El pin 7 solo sabe encender del todo o apagar. El foco va al 100 % y la batería dura 2 h." };
  if (reach < MIN_REACH) return { ok: false, message: `Al ${DUTY[l.duty]} % la batería dura ${n(hours, 0)} h, pero solo alumbras ${n(reach, 0)} m. No verías el bache a tiempo.` };
  if (hours < MIN_HOURS) return { ok: false, message: `Alumbras ${n(reach, 0)} m, el doble de lo necesario, y la batería se acaba en ${n(hours, 0)} h.` };
  return { ok: true, message: `Con pulsos al 40 % el foco gasta 4 W de media. Alumbra ${n(reach, 0)} m y la batería dura ${n(hours, 0)} h.` };
}

type State = Light & { checked: boolean };
const INITIAL: State = { eye: 1, lamp: 1, duty: 0, checked: false };

function PinsScene({ beat }: { beat: number }) {
  const left = [
    ["pulsador", "digital: 0 o 1", 84],
    ["sensor de luz", "analógica: 0 a 1023", 196],
  ] as const;
  const right = [
    ["zumbador", "digital: sí o no", 84],
    ["brillo", "PWM: 0 a 100 %", 196],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Entradas de una placa: digital y analógica" : "Entradas y salidas de una placa"}>
      {() => (
        <>
          <ControlBoard x={240} y={150} w={96} h={190} />
          <T x={80} y={36} size={20} bold color={TPAL.blueprint}>
            entradas
          </T>
          {left.map(([t, d, y]) => (
            <g key={t}>
              <T x={78} y={y} size={18.5} bold>
                {t}
              </T>
              <T x={78} y={y + 22} size={16} color={TPAL.muted}>
                {d}
              </T>
              <Via points={[[146, y + 2], [184, y + 2]]} color={TPAL.blueprint} />
            </g>
          ))}
          {beat >= 1 && (
            <g>
              <T x={400} y={36} size={20} bold color={TPAL.warn}>
                salidas
              </T>
              {right.map(([t, d, y]) => (
                <g key={t}>
                  <T x={404} y={y} size={18.5} bold>
                    {t}
                  </T>
                  <T x={404} y={y + 22} size={16} color={TPAL.muted}>
                    {d}
                  </T>
                  <Via points={[[296, y + 2], [338, y + 2]]} color={TPAL.warn} />
                </g>
              ))}
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PwmScene({ beat }: { beat: number }) {
  const duty = beat === 0 ? 0.25 : 0.75;
  const Y = (v: number) => 216 - v * 28;
  const w = 84;
  const d = Array.from({ length: 4 }, (_, k) => `H${70 + k * w} V${Y(5)} H${q(70 + (k + duty) * w)} V${Y(0)}`).join(" ");
  return (
    <Lienzo label={`Pulsos encendidos el ${duty * 100} por ciento del tiempo`}>
      {() => (
        <g pointerEvents="none">
          <path d={`M70,44 V${Y(0)} H440`} fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={60} y={Y(5) + 6} size={18} anchor="end">
            5 V
          </T>
          <T x={60} y={Y(0) + 6} size={18} anchor="end">
            0 V
          </T>
          <path d={`M70,${Y(0)} ${d} H440`} fill="none" stroke={TPAL.blueprint} strokeWidth={3} />
          <path d={`M70,${Y(5 * duty)} H420`} stroke={TPAL.warn} strokeWidth={2.8} strokeDasharray="8 6" />
          <T x={240} y={258} size={21} bold color={TPAL.warn}>
            {`media: ${n(5 * duty)} V`}
          </T>
          <T x={240} y={286} size={18} color={TPAL.blueprint}>
            {`encendido el ${duty * 100} % del tiempo`}
          </T>
        </g>
      )}
    </Lienzo>
  );
}

function LoopScene({ beat }: { beat: number }) {
  const t = useLiveClock(beat === 0, 1);
  const now = Math.floor(t) % 3;
  return (
    <Lienzo label={beat === 0 ? "El programa lee, decide y actúa una y otra vez" : "Las mismas tres partes escritas en código"}>
      {() => (
        <>
          {["leer", "decidir", "actuar"].map((s, k) => (
            <g key={s}>
              <Caja x={24 + k * 156} y={36} w={118} h={50} text={s} size={21} tone={beat === 0 && k === now ? "accent" : "blue"} />
              {k < 2 && <Via points={[[146 + k * 156, 61], [176 + k * 156, 61]]} />}
            </g>
          ))}
          <Via points={[[395, 90], [395, 116], [83, 116], [83, 92]]} color={TPAL.accent} />
          {beat === 0 ? (
            <T x={240} y={152} size={20} bold color={TPAL.accent}>
              miles de veces por segundo
            </T>
          ) : (
            <Listing x={54} y={146} w={372} lines={["luz = analogRead(A0);", "if (luz < 300) {", "  digitalWrite(7, HIGH);", "}"]} size={18} row={32} />
          )}
        </>
      )}
    </Lienzo>
  );
}

const PIN_Y = { A0: 74, "2": 98, "13": 122, A1: 74, "7": 98, "~9": 122 } as const;

function BikeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { eye, lamp, duty, checked } = state;
  const { reach, hours } = beam(state);
  const ok = checkLight(state).ok;
  const live = checked && eye === 0;
  const M = 5.6;
  const x0 = 60;
  return (
    <Lienzo label={`Sensor de luz en el pin ${EYES[eye]}, foco en el pin ${LAMPS[lamp]} y potencia del ${DUTY[duty]} por ciento`}>
      {() => (
        <>
          <Caption x={14} y={20} text="El faro de una bici" />
          <g pointerEvents="none">
            <rect x={88} y={48} width={84} height={96} rx={7} fill="#0f766e" stroke={TPAL.ink} strokeWidth={1.8} />
            {EYES.map((p) => (
              <g key={p}>
                <circle cx={96} cy={PIN_Y[p]} r={4} fill="#fde68a" stroke={TPAL.ink} strokeWidth={0.8} />
                <T x={106} y={PIN_Y[p] + 5} size={13} bold anchor="start" color="#ffffff">
                  {p}
                </T>
              </g>
            ))}
            {LAMPS.map((p) => (
              <g key={p}>
                <circle cx={164} cy={PIN_Y[p]} r={4} fill="#fde68a" stroke={TPAL.ink} strokeWidth={0.8} />
                <T x={154} y={PIN_Y[p] + 5} size={13} bold anchor="end" color="#ffffff">
                  {p}
                </T>
              </g>
            ))}
            <path d={`M42,98 H66 V${PIN_Y[EYES[eye]]} H92`} fill="none" stroke={TPAL.blueprint} strokeWidth={2.4} />
            <path d={`M168,${PIN_Y[LAMPS[lamp]]} H188 V98 H208`} fill="none" stroke={TPAL.warn} strokeWidth={2.4} />
            <circle cx={30} cy={98} r={13} fill="#fef3c7" stroke={TPAL.ink} strokeWidth={2} />
            <path d="M23,98 q3.5,-9 7,0 t7,0" fill="none" stroke={TPAL.ink} strokeWidth={1.8} />
            <circle cx={222} cy={98} r={14} fill={live && lamp > 0 ? "#fde047" : "#ffffff"} stroke={TPAL.ink} strokeWidth={2} />
            <path d="M212,88 l20,20 M232,88 l-20,20" stroke={TPAL.ink} strokeWidth={1.6} />
          </g>
          <T x={30} y={130} size={13.5} color={TPAL.muted}>
            sensor
          </T>
          <T x={222} y={130} size={13.5} color={TPAL.muted}>
            foco
          </T>
          <g pointerEvents="none">
            <rect x={12} y={168} width={236} height={92} rx={6} fill="#1e293b" />
            {live && lamp > 0 && <path d={`M${x0},214 L${q(Math.min(248, x0 + reach * M))},190 V246 H${x0 + 30} Z`} fill="#fde047" fillOpacity={0.75} />}
            <path d="M12,246 H248" stroke="#94a3b8" strokeWidth={2.4} />
            <g fill="none" stroke="#e2e8f0" strokeWidth={2.2}>
              <circle cx={24} cy={236} r={9} />
              <circle cx={54} cy={236} r={9} />
              <path d="M24,236 L34,220 H50 L54,236 M34,220 L41,236 H24 M50,220 L48,212 h8" />
            </g>
            <path d={`M${x0 + MIN_REACH * M - 9},246 q9,12 18,0 Z`} fill="#f87171" />
          </g>
          <T x={x0 + MIN_REACH * M} y={182} size={13.5} color="#f8fafc">
            bache a 15 m
          </T>
          <Fila y={20} title="Sensor de luz en el pin" options={EYES} active={eye} name="sensor" onPick={(k) => change({ eye: k })} />
          <Fila y={66} title="Foco en el pin" options={LAMPS} active={lamp} name="foco" onPick={(k) => change({ lamp: k })} />
          <Fila y={112} title="Potencia por la noche" options={DUTY.map((d) => `${d} %`)} active={duty} name="potencia" onPick={(k) => change({ duty: k })} />
          <Caption x={256} y={166} text="Prueba" />
          <Pliego
            x={256}
            y={174}
            w={206}
            rows={[
              ["lee cuánta luz hay", checked ? (eye === 0 ? "sí" : "solo 0 o 1") : "sin probar", mark(checked, eye === 0)],
              ["alumbra 15 m", live ? `${n(reach, 0)} m` : "sin probar", mark(live, reach >= MIN_REACH)],
              ["batería para 4 h", live && hours ? `${n(hours, 0)} h` : "sin probar", mark(live && hours > 0, hours >= MIN_HOURS)],
            ]}
          />
          {checked ? (
            <Badge x={130} y={284} text={ok ? "buen viaje" : "todavía no"} tone={ok ? "ok" : "warn"} />
          ) : (
            <T x={130} y={286} size={13.5} color={TPAL.muted}>
              batería de 20 Wh; foco de 10 W
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "microcontrolador",
    title: "Patillas que leen y mandan",
    say: "Antes de conectar algo, pregúntate si entra o sale, y si es sí o no o un valor intermedio.",
    doubt: ["¿Qué diferencia hay con un ordenador?", "El microcontrolador lleva procesador, memoria y pines en un solo chip barato. Hace una sola tarea, siempre la misma."],
    steps: [
      <p key="a">Un <strong>microcontrolador</strong> lee por sus entradas. La digital distingue dos valores; la analógica convierte una tensión en un número.</p>,
      <p key="b">Por las salidas da órdenes: encender y apagar, o regular con <strong>PWM</strong>.</p>,
    ],
    scene: (beat) => <PinsScene beat={beat} />,
  },
  {
    eyebrow: "PWM",
    title: "Regular a base de pulsos",
    say: "Los pulsos van tan rápido que la lámpara y el motor solo notan la media.",
    steps: [
      <div key="a">
        <p>El pin solo sabe dar 0 o 5&nbsp;V. Si alterna muy deprisa, lo que cuenta es la media.</p>
        <Formula tex={String.raw`V = 0{,}25 \cdot 5 = 1{,}25\ \text{V}`} />
      </div>,
      <p key="b">El <strong>ciclo de trabajo</strong> es la parte del tiempo que está encendido. Al 75&nbsp;% la media sube a 3,75&nbsp;V.</p>,
    ],
    scene: (beat) => <PwmScene beat={beat} />,
  },
  {
    eyebrow: "programa",
    title: "Leer, decidir y actuar",
    say: "Aquí ya no se programa en Python, sino en el lenguaje de Arduino. La idea es la misma.",
    steps: [
      <p key="a">El programa de control no termina. Repite el mismo <strong>bucle</strong> mientras tenga corriente.</p>,
      <p key="b">El 300 es el <strong>umbral</strong>. Al cambiar ese número, la luz se enciende antes o después sin tocar un cable.</p>,
    ],
    scene: (beat) => <LoopScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "el faro de una bici",
  title: "Ver el bache y volver a casa",
  say: "La tilde delante del 9 indica que ese pin puede hacer PWM.",
  pista: "Los pines con una A son entradas analógicas. Divide la energía de la batería entre la potencia media.",
  lead: <>El faro debe alumbrar 15&nbsp;m y la batería, durar 4&nbsp;h.</>,
  hint: "Conecta el sensor y el foco, y elige la potencia. Entre el pin y el foco hay un transistor que ya está montado.",
  action: "Salir de noche",
  scene: (state, change) => <BikeScene state={state} change={change} />,
};

export default function L54Controladores() {
  return <Leccion id="tec1b-54" title="Controladores y sistemas programables" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { eye: 3, lamp: 3, duty: 3 })} check={checkLight} hojas={HOJAS} reto={RETO} />;
}
