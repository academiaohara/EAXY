"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Pliego } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Tabla } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio · 3. Regla de las fases de Gibbs. */

/** Puntos del diagrama del agua: columna 0 a −30 °C y 1 a 20 °C; filas de 100 kPa, 1 kPa y 100 Pa. */
export const STOPS = [
  { t: "20 °C", p: "100 kPa", x: 268, y: 72 },
  { t: "−30 °C", p: "100 kPa", x: 112, y: 72 },
  { t: "20 °C", p: "1 kPa", x: 268, y: 156 },
  { t: "−30 °C", p: "1 kPa", x: 112, y: 156 },
  { t: "20 °C", p: "100 Pa", x: 268, y: 242 },
  { t: "−30 °C", p: "100 Pa", x: 112, y: 242 },
] as const;
export const START = 0;
export const GOAL = 4;
/** Dos puntos son vecinos si comparten fila, o columna en filas seguidas. */
export const near = (a: number, b: number) => (a >> 1 === b >> 1 ? a !== b : a % 2 === b % 2 && Math.abs((a >> 1) - (b >> 1)) === 1);
const seg = (a: number, b: number) => [Math.min(a, b), Math.max(a, b)].join("-");
/** Tramos en los que el agua hierve y tramos en los que el hielo se funde. */
const BOILS = ["0-2"];
const MELTS = ["2-3"];
export type Path = { path: number[] };
const crossing = (path: readonly number[], list: readonly string[]) => path.slice(1).some((v, k) => list.includes(seg(path[k], v)));

export function checkPath({ path }: Path) {
  if (crossing(path, BOILS)) return { ok: false, message: "Al bajar la presión a 20 °C, el café cruza la línea entre líquido y vapor: hierve. Hay que congelarlo antes." };
  if (crossing(path, MELTS)) return { ok: false, message: "A 1 kPa la presión está por encima de la del punto triple, que es de 0,61 kPa. Al calentar, el hielo se funde antes de evaporarse." };
  const end = path[path.length - 1];
  if (end !== GOAL) return { ok: false, message: `El recorrido termina a ${STOPS[end].t} y ${STOPS[end].p}. El café sale seco cuando llega a 20 °C y 100 Pa.` };
  return { ok: true, message: "El hielo pasa a vapor sin fundirse: sublima. Mientras quedan las dos fases, F = 2 y N = 1, así que la presión fija la temperatura." };
}

type State = Path & { checked: boolean };
const INITIAL: State = { path: [START], checked: false };
/** Acepta solo recorridos seguidos que empiezan en el punto de partida. */
export function readPath(raw: unknown): State {
  const s = (raw ?? {}) as Partial<State>;
  const p = Array.isArray(s.path) ? s.path : [];
  const good = p.length > 0 && p.length <= 9 && p[0] === START && p.every((v, k) => Number.isInteger(v) && v >= 0 && v < STOPS.length && (k === 0 || near(p[k - 1], v)));
  return { path: good ? [...p] : [START], checked: good && s.checked === true };
}
/** Avanza a un punto vecino; si es el anterior, deshace el último tramo. */
export function step(path: readonly number[], to: number) {
  const last = path.length - 1;
  if (last > 0 && path[last - 1] === to) return path.slice(0, last);
  return near(path[last], to) && path.length < 9 ? [...path, to] : [...path];
}

/** Diagrama del agua: zonas y líneas de equilibrio (sin escala). */
function Agua() {
  return (
    <g pointerEvents="none">
      <path d="M66,34 H158 L166,196 Q142,224 128,284 H66 Z" fill={TPAL.waterSoft} />
      <path d="M158,34 H322 Q280,140 166,196 Z" fill="#cfe3ff" />
      <path d="M322,34 V284 H128 Q142,224 166,196 Q280,140 322,34 Z" fill={TPAL.panel} />
      <path d="M158,34 L166,196 M166,196 Q142,224 128,284 M166,196 Q280,140 322,34" fill="none" stroke={TPAL.blueprint} strokeWidth={3} strokeLinecap="round" />
      <path d="M66,26 V284 H326" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
    </g>
  );
}
function Nombres() {
  return (
    <>
      <T x={137} y={118} size={17} bold color={TPAL.water}>
        hielo
      </T>
      <T x={206} y={118} size={18} bold color={TPAL.blueprint}>
        líquido
      </T>
      <T x={212} y={222} size={18} bold color={TPAL.muted}>
        vapor
      </T>
    </>
  );
}

function CountScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Agua salada con hielo: dos componentes y dos fases" : "Componentes y fases de tres sistemas"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none">
              <path d="M70,120 H210 V262 H70 Z" fill={TPAL.waterSoft} />
              <g fill="#ffffff" stroke={TPAL.water} strokeWidth={2.2}>
                <rect x={88} y={102} width={40} height={38} rx={5} transform="rotate(-8 108 121)" />
                <rect x={146} y={104} width={42} height={36} rx={5} transform="rotate(9 167 122)" />
              </g>
              <path d="M66,70 V266 H214 V70" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} strokeLinejoin="round" />
            </g>
            <Flecha x1={270} y1={112} x2={178} y2={122} color={TPAL.accent} width={2.4} head={7} />
            <Flecha x1={270} y1={200} x2={196} y2={200} color={TPAL.accent} width={2.4} head={7} />
            <T x={278} y={118} size={20} bold color={TPAL.accent} anchor="start">
              fase 1: hielo
            </T>
            <T x={278} y={206} size={20} bold color={TPAL.accent} anchor="start">
              fase 2: salmuera
            </T>
          </>
        ) : (
          <Tabla
            x={20}
            y={56}
            cols={["sistema", "componentes", "fases"]}
            widths={[210, 130, 100]}
            rowH={50}
            size={20}
            hot={0}
            rows={[
              ["agua salada y hielo", "2", "2"],
              ["agua y hielo", "1", "2"],
              ["cobre y níquel fundidos", "2", "1"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function RuleScene({ beat }: { beat: number }) {
  const spots = beat === 0 ? ([[222, 76, "2"], [248, 142, "1"]] as const) : ([[166, 196, "0"]] as const);
  return (
    <Lienzo label={beat === 0 ? "Grados de libertad dentro de una zona y sobre una línea" : "Punto triple del agua: ningún grado de libertad"}>
      {() => (
        <>
          <Agua />
          <Nombres />
          <T x={66} y={20} size={17} bold>
            presión
          </T>
          <T x={322} y={306} size={17} bold anchor="end">
            temperatura
          </T>
          {spots.map(([x, y, v]) => (
            <circle key={v} cx={x} cy={y} r={8} fill={TPAL.warn} stroke="#ffffff" strokeWidth={2} pointerEvents="none" />
          ))}
          {beat === 0 ? (
            <g>
              <T x={340} y={82} size={18} bold color={TPAL.warn} anchor="start">
                zona: N = 2
              </T>
              <T x={340} y={148} size={18} bold color={TPAL.warn} anchor="start">
                línea: N = 1
              </T>
            </g>
          ) : (
            <g>
              <T x={340} y={174} size={18} bold color={TPAL.warn} anchor="start">
                punto triple:
              </T>
              <T x={340} y={200} size={18} bold color={TPAL.warn} anchor="start">
                N = 0
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function AlloyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Metal puro y aleación mientras solidifican" : "Tabla con los grados de libertad a presión constante"}>
      {() =>
        beat === 0 ? (
          <>
            {[28, 262].map((x) => (
              <path key={x} d={`M${x},70 V230 H${x + 190}`} fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
            ))}
            <path d="M38,84 L76,138 H150 L196,214" fill="none" stroke={TPAL.blueprint} strokeWidth={4} strokeLinejoin="round" pointerEvents="none" />
            <path d="M272,84 L306,130 L388,172 L426,216" fill="none" stroke={TPAL.accent} strokeWidth={4} strokeLinejoin="round" pointerEvents="none" />
            <T x={124} y={120} size={19} bold color={TPAL.blueprint}>
              N = 0
            </T>
            <T x={360} y={134} size={19} bold color={TPAL.accent} anchor="start">
              N = 1
            </T>
            <T x={123} y={262} size={20} bold>
              metal puro
            </T>
            <T x={357} y={262} size={20} bold>
              aleación
            </T>
          </>
        ) : (
          <Tabla
            x={20}
            y={56}
            cols={["solidifica", "C", "F", "N"]}
            widths={[240, 66, 66, 68]}
            rowH={50}
            size={20}
            hot={2}
            rows={[
              ["metal puro", "1", "2", "0"],
              ["aleación corriente", "2", "2", "1"],
              ["aleación eutéctica", "2", "3", "0"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function FreezeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { path, checked } = state;
  const here = path[path.length - 1];
  const ok = checkPath(state).ok;
  const boil = crossing(path, BOILS);
  const melted = crossing(path, MELTS);
  return (
    <Lienzo label={`Café a ${STOPS[here].t} y ${STOPS[here].p}, después de ${path.length - 1} tramos`}>
      {() => (
        <>
          <Agua />
          <Nombres />
          {[0, 2, 4].map((k) => (
            <T key={k} x={60} y={STOPS[k].y + 5} size={14} color={TPAL.muted} anchor="end">
              {STOPS[k].p}
            </T>
          ))}
          {[1, 0].map((k) => (
            <T key={k} x={STOPS[k].x} y={303} size={14} color={TPAL.muted}>
              {STOPS[k].t}
            </T>
          ))}
          {path.slice(1).map((v, k) => {
            const [a, b] = [STOPS[path[k]], STOPS[v]];
            const len = Math.hypot(b.x - a.x, b.y - a.y);
            const [ux, uy] = [(b.x - a.x) / len, (b.y - a.y) / len];
            const s = seg(path[k], v);
            const bad = checked && (BOILS.includes(s) || MELTS.includes(s));
            return <Flecha key={k} x1={a.x + ux * 14} y1={a.y + uy * 14} x2={b.x - ux * 14} y2={b.y - uy * 14} color={bad ? TPAL.warn : TPAL.accent} width={4} head={9} />;
          })}
          {STOPS.map((s, k) => (
            <Press key={k} label={`ir a ${s.t} y ${s.p}`} onPress={() => change({ path: step(path, k) })} pressed={here === k}>
              <circle cx={s.x} cy={s.y} r={20} fill="transparent" />
              <circle cx={s.x} cy={s.y} r={11} fill={here === k ? TPAL.accent : "#ffffff"} stroke={near(here, k) ? TPAL.accent : TPAL.steelDark} strokeWidth={2.6} />
            </Press>
          ))}
          <T x={268} y={52} size={15} bold>
            salida
          </T>
          <T x={284} y={262} size={15} bold color={TPAL.ok} anchor="start">
            meta
          </T>
          <Caption x={344} y={74} text="Café" />
          <Pliego
            x={344}
            y={82}
            w={124}
            rows={[
              ["No hierve", "", mark(checked, !boil)],
              ["No se funde", "", mark(checked, !melted)],
              ["Llega a la meta", "", mark(checked, here === GOAL)],
            ]}
          />
          {checked && <Badge x={406} y={184} text={ok ? "café seco" : "café estropeado"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "contar",
    title: "Componentes y fases",
    say: "La sal no cuenta como fase: está disuelta y no se distingue del agua.",
    doubt: ["¿Una fase es una sustancia?", "No. Es una parte homogénea que se distingue de las demás. Puede contener varias sustancias, como la salmuera."],
    steps: [
      <p key="a">Una <strong>fase</strong> es cada parte homogénea que se distingue del resto. En este vaso hay dos: el hielo y el agua salada.</p>,
      <p key="b">Un <strong>componente</strong> es cada sustancia que forma el sistema. Dos metales fundidos juntos son dos componentes en una sola fase.</p>,
    ],
    scene: (beat) => <CountScene beat={beat} />,
  },
  {
    eyebrow: "regla de Gibbs",
    title: "Cuánto se puede mover",
    say: "Sobre una línea puedes cambiar la temperatura, pero la presión tiene que seguirla.",
    steps: [
      <div key="a">
        <p>Los <strong>grados de libertad</strong>, <em>N</em>, son las variables que se pueden cambiar sin que aparezca o desaparezca una fase.</p>
        <Formula tex="F+N=C+2" />
      </div>,
      <div key="b">
        <p>Para el agua, <em>C</em>&nbsp;=&nbsp;1. En el <strong>punto triple</strong> hay tres fases y no se puede mover nada.</p>
        <Formula tex="3+N=1+2" />
        <Formula tex="N=0" />
      </div>,
    ],
    scene: (beat) => <RuleScene beat={beat} />,
  },
  {
    eyebrow: "aleaciones",
    title: "Por qué hay escalones",
    say: "Esta regla explica las curvas de enfriamiento de la lección anterior.",
    doubt: ["¿Por qué ahora es + 1?", "Las dos variables del 2 son la presión y la temperatura. Si la presión no cambia, queda una menos."],
    steps: [
      <div key="a">
        <p>Los metales se trabajan a la presión atmosférica. Con la presión fija se pierde una variable.</p>
        <Formula tex="F+N=C+1" />
      </div>,
      <div key="b">
        <p>Si <em>N</em>&nbsp;=&nbsp;0, la temperatura no puede cambiar mientras solidifica. Si <em>N</em>&nbsp;=&nbsp;1, sí.</p>
        <Note tone="purple">En la eutéctica aparecen dos sólidos a la vez.</Note>
      </div>,
    ],
    scene: (beat) => <AlloyScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "liofilizar",
  title: "Secar café sin hervirlo",
  say: "El café soluble se seca así para que conserve el aroma. El hielo se va directamente como vapor.",
  pista: "Primero hay que congelar. Después, la presión debe quedar por debajo del punto triple antes de calentar.",
  lead: <>El café líquido está a 20&nbsp;°C y 100&nbsp;kPa. Llévalo hasta 20&nbsp;°C y 100&nbsp;Pa, donde el agua es vapor, sin que hierva ni se funda por el camino.</>,
  hint: "Pulsa el punto vecino al que quieres ir. Si vuelves al anterior, se borra el tramo. Las escalas no son proporcionales.",
  action: "Hacer el recorrido",
  scene: (state, change) => <FreezeScene state={state} change={change} />,
};

export default function L18Gibbs() {
  return <Leccion2 id="tec2b-18" title="Regla de las fases de Gibbs" initial={INITIAL} validate={readPath} check={checkPath} hojas={HOJAS} reto={RETO} />;
}
