"use client";

import { Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Robot } from "../tec4/control";
import { Fila, mark } from "../tec4/fila";
import { Listing } from "../tec4/programacion";
import { Pliego, leer } from "./automatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Barra, Nudo } from "./maquinas";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 10. Simulación, robótica y aplicaciones. */

export const REPEAT = [2, 3, 4] as const;
export const AHEAD = [1, 2, 3] as const;
export const SIDE = ["izquierda", "derecha"] as const;
export const WHEEL = [1, 1.25, 1.5] as const;
/** La arena hace perder el 20 % de cada vuelta de rueda. */
export const GRIP = 0.8;
export const COLS = 7;
export const ROWS = 5;
export const START = [0, 1] as const;
export const GOAL = [6, 4] as const;
export const ROCKS = [
  [1, 2],
  [3, 1],
  [5, 2],
  [4, 4],
] as const;
export type Trip = { repeat: number; ahead: number; side: number; wheel: number };

/** Recorrido del robot: `repeat` veces avanza, gira, avanza una casilla y deshace el giro. */
export function travel(t: Trip, grip = GRIP) {
  const cell = WHEEL[t.wheel] * grip;
  const pts: [number, number][] = [[...START]];
  const up = t.side === 0 ? 1 : -1;
  let hit: "roca" | "borde" | null = null;
  const go = (dx: number, dy: number, dist: number) => {
    const steps = Math.round(dist * 20);
    for (let k = 0; k < steps && !hit; k += 1) {
      const [x, y] = pts[pts.length - 1];
      const next: [number, number] = [x + (dx * dist) / steps, y + (dy * dist) / steps];
      pts.push(next);
      if (ROCKS.some(([a, b]) => Math.hypot(a - next[0], b - next[1]) < 0.55)) hit = "roca";
      else if (next[0] > COLS - 0.6 || next[1] > ROWS - 0.6 || next[1] < -0.4) hit = "borde";
    }
  };
  for (let k = 0; k < REPEAT[t.repeat]; k += 1) {
    go(1, 0, AHEAD[t.ahead] * cell);
    go(0, up, cell);
  }
  const [x, y] = pts[pts.length - 1];
  return { pts, hit: hit as "roca" | "borde" | null, miss: Math.hypot(x - GOAL[0], y - GOAL[1]) };
}

const isPlan = (t: Trip) => t.repeat === 1 && t.ahead === 1 && t.side === 0;

export function checkTrip(t: Trip) {
  const { hit, miss } = travel(t);
  if (!hit && miss < 0.2) return { ok: true, message: "Llega a la muestra. El programa da el camino, y 1,25 vueltas por casilla compensan lo que la rueda patina en la arena." };
  if (t.side === 1) return { ok: false, message: "Gira hacia el sur y se sale de la zona explorada. La muestra está al noreste." };
  if (isPlan(t) && t.wheel === 0) return { ok: false, message: `El camino es bueno sobre el papel, pero la rueda patina: cada vuelta avanza 0,8 casillas. ${hit ? "Se desvía y choca con una roca." : `Se queda a ${n(miss, 1)} casillas.`}` };
  if (isPlan(t)) return { ok: false, message: "El camino es bueno, pero ahora las ruedas dan vueltas de más: cada casilla se convierte en 1,2 y el robot se pasa." };
  if (hit === "roca") return { ok: false, message: "Choca con una roca. Sigue el camino con el dedo: ¿cuántas casillas hay que avanzar antes de cada giro?" };
  if (hit === "borde") return { ok: false, message: "Se sale de la zona explorada. Revisa cuánto avanza y cuántas veces se repite." };
  return { ok: false, message: `Se detiene a ${n(miss, 1)} casillas de la muestra. Cada repetición sube una casilla, y hay que subir tres.` };
}

type State = Trip & { checked: boolean };
const INITIAL: State = { repeat: 0, ahead: 0, side: 1, wheel: 0, checked: false };

function ModelScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El modelo predice que la bola cae en línea con el cálculo" : "La medida real se queda un poco más corta por el aire"}>
      {() => (
        <g pointerEvents="none">
          <path d="M40,240 H456" stroke={TPAL.ink} strokeWidth={2.6} />
          <path d="M40,240 V92 H70 V240" fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <path d="M70,92 Q270,92 412,240" fill="none" stroke={TPAL.blueprint} strokeWidth={3} strokeDasharray="8 6" />
          <circle cx={412} cy={234} r={7} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2.6} />
          <T x={330} y={118} size={20} bold color={TPAL.blueprint} anchor="start">
            modelo
          </T>
          {beat >= 1 && (
            <g>
              <path d="M70,92 Q240,94 330,240" fill="none" stroke={TPAL.warn} strokeWidth={3} />
              <circle cx={330} cy={234} r={7} fill={TPAL.warn} />
              <T x={176} y={196} size={20} bold color={TPAL.warn}>
                realidad
              </T>
              <path d="M330,258 H412 M330,250 v16 M412,250 v16" stroke={TPAL.accent} strokeWidth={2.4} />
              <T x={371} y={288} size={19} bold color={TPAL.accent}>
                el aire no estaba
              </T>
            </g>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function RobotsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Brazo robótico con tres articulaciones" : "Un brazo robótico y un robot móvil"}>
      {() => (
        <>
          <g pointerEvents="none">
            <path d="M44,236 H150 L132,206 H62 Z" fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} strokeLinejoin="round" />
            <Barra from={[97, 200]} to={[70, 112]} w={16} />
            <Barra from={[70, 112]} to={[158, 72]} w={13} />
            <Barra from={[158, 72]} to={[196, 118]} w={10} />
            <path d="M188,122 l-2,20 M204,114 l10,16" stroke={TPAL.ink} strokeWidth={4} strokeLinecap="round" />
            <Nudo x={97} y={200} r={8} />
            <Nudo x={70} y={112} r={8} />
            <Nudo x={158} y={72} r={8} />
          </g>
          <T x={118} y={266} size={20} bold color={TPAL.blueprint}>
            brazo
          </T>
          <T x={118} y={290} size={17.5} color={TPAL.muted}>
            tres ejes que giran
          </T>
          {beat >= 1 && (
            <g>
              <path d="M258,214 Q300,214 306,166 T372,104" fill="none" stroke={TPAL.ok} strokeWidth={2.6} strokeDasharray="7 6" />
              <Robot x={384} y={92} a={0.75} k={1.9} color={TPAL.ok} />
              <T x={360} y={266} size={20} bold color={TPAL.ok}>
                móvil
              </T>
              <T x={360} y={290} size={17.5} color={TPAL.muted}>
                busca su camino
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PiecesScene({ beat }: { beat: number }) {
  const blocks = [
    ["secuencia", ["avanzar()", "girar()"], TPAL.blueprint],
    ["condición", ["if hay_pared():", "    girar()"], TPAL.accent],
    ["bucle", ["while not en_meta():", "    avanzar()"], TPAL.ok],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Una secuencia de órdenes" : "Secuencia, condición y bucle"}>
      {() =>
        blocks.slice(0, beat === 0 ? 1 : 3).map(([t, lines, c], k) => (
          <g key={t}>
            <T x={132} y={70 + k * 94} size={21} bold color={c} anchor="end">
              {t}
            </T>
            <Listing x={154} y={28 + k * 94} w={300} lines={lines} size={18} row={32} />
          </g>
        ))
      }
    </Lienzo>
  );
}

const C = 31;
const X = (v: number) => 27 + v * C;
const Y = (v: number) => 164 - v * C;

function MarsScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { repeat, ahead, side, wheel, checked } = state;
  const plan = travel({ ...state, wheel: 0 }, 1);
  const real = travel(state);
  const ok = checkTrip(state).ok;
  const [ex, ey] = checked ? real.pts[real.pts.length - 1] : START;
  const line = (pts: readonly (readonly [number, number])[]) => pts.map(([x, y], k) => `${k ? "L" : "M"}${q(X(x))},${q(Y(y))}`).join(" ");
  return (
    <Lienzo label={`Repetir ${REPEAT[repeat]} veces: avanzar ${AHEAD[ahead]}, girar a la ${SIDE[side]}, avanzar 1 y volver a girar`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Un robot en Marte" />
          <g pointerEvents="none">
            <rect x={X(-0.5)} y={Y(4.5)} width={COLS * C} height={ROWS * C} fill="#f6d5b8" stroke="#9a5a2c" strokeWidth={2} />
            {Array.from({ length: COLS - 1 }, (_, k) => (
              <path key={`c${k}`} d={`M${X(k + 0.5)},${Y(4.5)} V${Y(-0.5)}`} stroke="#e0b48f" strokeWidth={1.2} />
            ))}
            {Array.from({ length: ROWS - 1 }, (_, k) => (
              <path key={`f${k}`} d={`M${X(-0.5)},${Y(k + 0.5)} H${X(6.5)}`} stroke="#e0b48f" strokeWidth={1.2} />
            ))}
            {ROCKS.map(([x, y]) => (
              <path key={`${x}${y}`} d={`M${X(x) - 11},${Y(y) + 9} l3,-14 l9,-5 l8,6 l3,13 Z`} fill="#9a5a2c" stroke="#5b3216" strokeWidth={1.6} strokeLinejoin="round" />
            ))}
            <path d={`M${X(GOAL[0])},${Y(GOAL[1]) - 11} l9,11 l-9,11 l-9,-11 Z`} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} />
            <path d={line(plan.pts)} fill="none" stroke={TPAL.blueprint} strokeWidth={2.2} strokeDasharray="5 5" />
            {checked && <path d={line(real.pts)} fill="none" stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={3.2} />}
          </g>
          <Robot x={X(ex)} y={Y(ey)} a={0} k={0.6} />
          <Listing x={12} y={190} w={216} lines={[`for k in range(${REPEAT[repeat]}):`, `    avanzar(${AHEAD[ahead]})`, `    girar("${SIDE[side]}")`, "    avanzar(1)", `    girar("${SIDE[1 - side]}")`]} size={12.5} row={19} />
          <Fila y={20} title="Repetir" options={REPEAT.map((v) => `${v} veces`)} active={repeat} name="repetir" onPick={(k) => change({ repeat: k })} />
          <Fila y={64} title="Avanzar al empezar" options={AHEAD.map((v) => `${v} cas.`)} active={ahead} name="avanzar" onPick={(k) => change({ ahead: k })} />
          <Fila y={108} title="Primer giro a la" options={SIDE} active={side} name="girar" onPick={(k) => change({ side: k })} />
          <Fila y={152} title="Vueltas de rueda por casilla" options={WHEEL.map((v) => n(v))} active={wheel} name="vueltas" onPick={(k) => change({ wheel: k })} />
          <Pliego
            x={256}
            y={196}
            w={206}
            rows={[
              ["no choca", !checked ? "sin probar" : real.hit === "roca" ? "roca" : real.hit ? "se sale" : "sí", mark(checked, !real.hit)],
              ["llega a la muestra", !checked ? "sin probar" : ok ? "sí" : `a ${n(real.miss, 1)} cas.`, mark(checked, ok)],
            ]}
          />
          {checked ? (
            <Badge x={359} y={266} text={ok ? "muestra recogida" : "sin muestra"} tone={ok ? "ok" : "warn"} />
          ) : (
            <T x={359} y={268} size={14} color={TPAL.muted}>
              a trazos: el camino del simulador
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "simulación",
    title: "Probar antes de construir",
    say: "Un modelo no es la realidad: es la realidad sin las partes que hemos decidido quitar.",
    steps: [
      <p key="a">Un <strong>modelo</strong> es una versión sencilla de la realidad. <strong>Simular</strong> es ponerlo en marcha para ver qué pasaría.</p>,
      <p key="b">Es barato y seguro, pero hay que compararlo con medidas. Aquí el modelo no tenía en cuenta el aire.</p>,
    ],
    scene: (beat) => <ModelScene beat={beat} />,
  },
  {
    eyebrow: "robots",
    title: "Brazos y ruedas",
    say: "Un robot reúne todo el tema: sensores, controlador y actuadores.",
    doubt: ["¿Qué es un cobot?", "Un robot preparado para trabajar al lado de personas. Limita su fuerza y se detiene si toca a alguien."],
    steps: [
      <p key="a">Un <strong>robot</strong> es una máquina programable que mide, decide y se mueve. Cada giro independiente de un brazo es un <strong>grado de libertad</strong>.</p>,
      <p key="b">Los móviles se desplazan y esquivan obstáculos. Se usan en almacenes, en casa o para vigilar incendios.</p>,
    ],
    scene: (beat) => <RobotsScene beat={beat} />,
  },
  {
    eyebrow: "programa",
    title: "Tres piezas para moverse",
    say: "Son las mismas tres piezas de cualquier programa. Ahora mueven ruedas.",
    steps: [
      <p key="a">Una <strong>secuencia</strong> son órdenes una detrás de otra.</p>,
      <div key="b">
        <p>La <strong>condición</strong> usa los sensores para elegir. El <strong>bucle</strong> repite hasta que algo se cumple.</p>
        <Note tone="purple">Si un robot puede hacer daño, alguien tiene que responder de ello.</Note>
      </div>,
    ],
    scene: (beat) => <PiecesScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un robot en Marte",
  title: "Un camino sin volante",
  say: "La señal tarda minutos en llegar a Marte. No se puede conducir en directo: hay que enviar el programa entero.",
  pista: "Primero consigue que la línea a trazos llegue al rombo. Después divide 1 entre 0,8.",
  lead: <>Lleva el robot hasta la muestra verde. En la arena, cada vuelta de rueda avanza solo 0,8&nbsp;casillas.</>,
  hint: "Completa el programa y decide cuántas vueltas da la rueda por casilla. El simulador no tiene en cuenta la arena.",
  action: "Enviar el programa",
  scene: (state, change) => <MarsScene state={state} change={change} />,
};

export default function L59Robotica() {
  return <Leccion id="tec1b-59" title="Simulación, robótica y aplicaciones" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { repeat: 3, ahead: 3, side: 2, wheel: 3 })} check={checkTrip} hojas={HOJAS} reto={RETO} />;
}
