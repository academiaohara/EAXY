"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { SUN, Turbine } from "../tec3/energia";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { leer } from "./automatica";
import { Ejes, at, curve, type Marco } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 6. Energías renovables y sistemas energéticos. */

export const WINDOWS = [
  [0, 6],
  [10, 16],
  [18, 24],
] as const;
/** Volumen del embalse superior en miles de m³. */
export const VOLUMES = [50, 100, 300] as const;
export const HEAD = 200;
export type Hydro = { up: number; down: number; volume: number };

const bell = (a: number, b: number, h: number) => Math.exp(-(((h - a) / b) ** 2));
/** Demanda y producción de una isla en MW a lo largo del día. */
export const demand = (h: number) => 13 + 4 * bell(9, 2.5, h) + 8.5 * bell(21, 1.8, h);
export const supply = (h: number) => 9 + (h > 7 && h < 19 ? 28 * Math.sin((Math.PI * (h - 7)) / 12) : 0);
const total = ([a, b]: readonly [number, number], f: (h: number) => number) => Array.from({ length: (b - a) * 4 }, (_, k) => Math.max(0, f(a + k / 4 + 0.125)) / 4).reduce((s, v) => s + v, 0);

/** Balance en MWh: lo que cabe arriba, lo que se llega a subir y lo que se devuelve a la red. */
export function hydro(p: Hydro) {
  const room = (VOLUMES[p.volume] * 1e6 * 9.8 * HEAD) / 3.6e9;
  const spare = total(WINDOWS[p.up], (h) => supply(h) - demand(h));
  const stored = Math.min(room, spare * 0.85);
  return { room, stored, back: stored * 0.9, need: total([18, 24], (h) => demand(h) - supply(h)) };
}

export function checkHydro(p: Hydro) {
  const r = hydro(p);
  if (p.up === p.down) return { ok: false, message: "Subes agua y la sueltas a la vez. Solo consigues perder energía en las bombas." };
  if (p.up !== 1) return { ok: false, message: "A esas horas no sobra electricidad: falta. Las bombas agravan el problema." };
  if (p.down === 0) return { ok: false, message: "Sueltas el agua de madrugada, cuando la gente duerme. A las nueve de la noche sigue habiendo apagón." };
  if (r.stored < r.room - 0.1) return { ok: false, message: `Lo que sobra al mediodía solo llena ${n((100 * r.stored) / r.room, 0)} % del embalse. Se inunda el triple de terreno para nada.` };
  if (r.back < r.need) return { ok: false, message: `El embalse se queda pequeño: devuelve ${n(r.back, 0)} MWh y por la noche faltan ${n(r.need, 0)}.` };
  return { ok: true, message: `El sol del mediodía sube el agua y el agua enciende las luces por la noche. Devuelve ${n(r.back, 0)} MWh y hacían falta ${n(r.need, 0)}.` };
}

type State = Hydro & { checked: boolean };
const INITIAL: State = { up: 0, down: 0, volume: 2, checked: false };

const W: Marco = { x: 90, y: 246, w: 300, h: 180, xMax: 12, yMax: 8 };
function WindScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un aerogenerador" : "Con el doble de viento, ocho veces más potencia"}>
      {() =>
        beat === 0 ? (
          <>
            <path d="M60,270 H420" stroke={TPAL.ok} strokeWidth={3} pointerEvents="none" />
            <Turbine x={300} y={270} tower={150} blade={82} angle={18} width={4} />
            <g pointerEvents="none" fill="none" stroke={TPAL.blueprint} strokeWidth={3} strokeLinecap="round">
              {[84, 122, 160].map((y) => (
                <path key={y} d={`M64,${y} h96 m-11,-8 l11,8 l-11,8`} />
              ))}
            </g>
            <T x={112} y={202} size={21} bold color={TPAL.blueprint}>
              viento
            </T>
          </>
        ) : (
          <>
            <Ejes m={W} xs={[0, 6, 12]} ys={[0, 1, 8]} xName="viento (m/s)" yName="potencia" size={17} />
            <path d={curve(W, (v) => (v / 6) ** 3, 0, 12)} fill="none" stroke={TPAL.blueprint} strokeWidth={3.4} pointerEvents="none" />
            <circle cx={at(W, 6, 1)[0]} cy={at(W, 6, 1)[1]} r={6.5} fill={TPAL.warn} />
            <circle cx={at(W, 12, 8)[0]} cy={at(W, 12, 8)[1]} r={6.5} fill={TPAL.ok} />
            <T x={at(W, 6, 1)[0] - 4} y={at(W, 6, 1)[1] - 14} size={19} bold color={TPAL.warn}>
              1
            </T>
            <T x={at(W, 12, 8)[0] - 16} y={at(W, 12, 8)[1] + 6} size={19} bold color={TPAL.ok} anchor="end">
              8 veces
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const D: Marco = { x: 74, y: 246, w: 368, h: 184, xMax: 24, yMax: 40 };
const between = (m: Marco, a: number, b: number) => `${curve(m, supply, a, b)} ${curve(m, demand, b, a).replace("M", "L")} Z`;
function DayScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Producción solar y demanda a lo largo del día" : "Al mediodía sobra energía y por la noche falta"}>
      {() => (
        <>
          <Ejes m={D} xs={[0, 6, 12, 18, 24]} ys={[0, 20, 40]} xName="hora" yName="MW" size={16} />
          <g pointerEvents="none">
            {beat >= 1 && <path d={between(D, 8, 18)} fill={TPAL.okSoft} />}
            {beat >= 1 && <path d={between(D, 18, 24)} fill="#fdd9c8" />}
            <path d={curve(D, supply, 0, 24, 96)} fill="none" stroke={SUN} strokeWidth={3.4} />
            <path d={curve(D, demand, 0, 24, 96)} fill="none" stroke={TPAL.blueprint} strokeWidth={3.4} />
          </g>
          <T x={at(D, 6.4, 0)[0]} y={96} size={18} bold color={TPAL.copperMid}>
            se produce
          </T>
          <T x={at(D, 3, 0)[0]} y={174} size={18} bold color={TPAL.blueprint}>
            se gasta
          </T>
          {beat >= 1 && (
            <g>
              <T x={at(D, 13, 0)[0]} y={132} size={21} bold color={TPAL.ok}>
                sobra
              </T>
              <T x={at(D, 21.2, 0)[0]} y={126} size={21} bold color={TPAL.warn}>
                falta
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StoreScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Con la energía que sobra se sube agua" : "Al bajar, el agua mueve una turbina"}>
      {() => (
        <>
          <g pointerEvents="none">
            <path d="M20,270 V96 H176 L330,232 H460 V270 Z" fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={2.4} strokeLinejoin="round" />
            <path d="M40,96 V118 H150 V96 Z" fill={TPAL.water} fillOpacity={0.7} />
            <path d="M344,232 V254 H446 V232 Z" fill={TPAL.water} fillOpacity={0.7} />
            <path d="M150,112 L300,244 H344" fill="none" stroke={TPAL.steelStroke} strokeWidth={9} strokeLinejoin="round" />
            <circle cx={302} cy={242} r={15} fill="#ffffff" stroke={beat ? TPAL.ok : TPAL.blueprint} strokeWidth={3} />
            <path d={beat ? "M196,118 l66,58 m-14,-2 l14,2 l-3,-14" : "M262,176 l-66,-58 m14,2 l-14,-2 l3,14"} fill="none" stroke={beat ? TPAL.ok : TPAL.blueprint} strokeWidth={4} strokeLinecap="round" />
          </g>
          <T x={96} y={76} size={19} bold color={TPAL.water}>
            embalse alto
          </T>
          <T x={350} y={126} size={22} bold color={beat ? TPAL.ok : TPAL.blueprint}>
            {beat ? "noche: turbina" : "mediodía: bombea"}
          </T>
          <T x={350} y={156} size={19} color={TPAL.muted}>
            {beat ? "vuelve el 75 %" : "gasta lo que sobra"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const M: Marco = { x: 38, y: 134, w: 202, h: 88, xMax: 24, yMax: 40 };
const NAMES = ["de noche", "al mediodía", "por la tarde"] as const;
function IslandScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { up, down, volume, checked } = state;
  const r = hydro(state);
  const ok = checkHydro(state).ok;
  const wide = [46, 66, 104][volume];
  const fill = checked ? r.stored / r.room : 0;
  const band = (w: readonly [number, number], color: string) => <rect x={at(M, w[0], 0)[0]} y={M.y - M.h} width={((w[1] - w[0]) / 24) * M.w} height={M.h} fill={color} fillOpacity={0.2} />;
  return (
    <Lienzo label={`Central de bombeo: sube agua ${NAMES[up]}, la baja ${NAMES[down]} y guarda ${VOLUMES[volume]} mil metros cúbicos`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Un día en una isla, en MW" />
          <g pointerEvents="none">
            {band(WINDOWS[up], TPAL.blueprint)}
            {band(WINDOWS[down], TPAL.ok)}
          </g>
          <Ejes m={M} xs={[0, 6, 12, 18, 24]} ys={[0, 20, 40]} xName="" yName="" size={13} />
          <g pointerEvents="none">
            <path d={curve(M, supply, 0, 24, 96)} fill="none" stroke={SUN} strokeWidth={2.6} />
            <path d={curve(M, demand, 0, 24, 96)} fill="none" stroke={TPAL.blueprint} strokeWidth={2.6} />
            <path d="M14,284 V206 H128 L190,262 H244 V284 Z" fill={TPAL.stoneLight} stroke={TPAL.stoneStroke} strokeWidth={2} strokeLinejoin="round" />
            <rect x={122 - wide} y={206} width={wide} height={24} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.8} />
            <rect x={123 - wide} y={229 - 22 * fill} width={wide - 2} height={22 * fill} fill={TPAL.water} fillOpacity={0.75} />
            <path d="M122,226 L182,272 H200" fill="none" stroke={TPAL.steelStroke} strokeWidth={5} />
            <rect x={198} y={264} width={40} height={14} fill={TPAL.water} fillOpacity={0.75} />
          </g>
          <T x={42} y={180} size={14.5} bold color={TPAL.copperMid} anchor="start">
            se produce
          </T>
          <T x={136} y={180} size={14.5} bold color={TPAL.blueprint} anchor="start">
            se gasta
          </T>
          <T x={200} y={222} size={15} bold color={TPAL.water}>
            {checked ? `${n(r.stored, 0)} MWh` : "? MWh"}
          </T>
          <Mandos
            filas={[
              ["Subir agua entre", "subir", WINDOWS.map(([a, b]) => `${a} y ${b} h`), up, (k) => change({ up: k })],
              ["Bajar agua entre", "bajar", WINDOWS.map(([a, b]) => `${a} y ${b} h`), down, (k) => change({ down: k })],
              ["Miles de metros cúbicos", "embalse", VOLUMES.map(String), volume, (k) => change({ volume: k })],
            ]}
            title="Prueba"
            rows={[
              ["sube con lo que sobra", checked ? (up === 1 ? "sí" : "no sobra") : "sin probar", mark(checked, up === 1)],
              ["el embalse se llena", checked ? `${n(100 * fill, 0)} %` : "sin probar", mark(checked, up === 1 && fill > 0.99)],
              [`noche: ${n(r.need, 0)} MWh`, checked ? (down === 2 && up === 1 ? `${n(r.back, 0)} MWh` : "apagón") : "sin probar", mark(checked, down === 2 && up === 1 && r.back >= r.need)],
            ]}
            badge={checked ? (ok ? "luz toda la noche" : "todavía no") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "eólica",
    title: "El cubo del viento",
    say: "Por eso se busca tanto un buen emplazamiento: un poco más de viento se nota mucho.",
    doubt: ["¿Cuánto produce al año?", "Una máquina de 2 MW no da 2 MW siempre. Si produce el 30 % de su máximo, su factor de capacidad es 0,30: unos 5256 MWh al año."],
    steps: [
      <p key="a">Un <strong>aerogenerador</strong> frena el viento y convierte parte de su energía en electricidad.</p>,
      <div key="b">
        <p>La potencia del viento crece con el <strong>cubo</strong> de su velocidad. Con el doble de viento:</p>
        <Formula tex={String.raw`2^3 = 8`} />
      </div>,
    ],
    scene: (beat) => <WindScene beat={beat} />,
  },
  {
    eyebrow: "variabilidad",
    title: "El sol no mira el reloj",
    say: "La red tiene que estar equilibrada en cada momento, no solo en la suma del día.",
    steps: [
      <p key="a">Los paneles producen al mediodía. El mayor consumo de una casa llega al anochecer.</p>,
      <p key="b">A unas horas sobra energía y a otras falta. Es la <strong>variabilidad</strong>, el gran problema de estas fuentes.</p>,
    ],
    scene: (beat) => <DayScene beat={beat} />,
  },
  {
    eyebrow: "almacenar",
    title: "Guardar energía en alto",
    say: "También ayuda mover el consumo: poner la lavadora cuando hay sol.",
    steps: [
      <div key="a">
        <p>Una central de <strong>bombeo</strong> sube agua cuando sobra electricidad. La energía queda guardada en la altura.</p>
        <Formula tex={String.raw`E = m \cdot g \cdot h`} />
      </div>,
      <div key="b">
        <p>Cuando falta, el agua baja y mueve una turbina.</p>
        <Note tone="purple">Se pierde una cuarta parte por el camino.</Note>
      </div>,
    ],
    scene: (beat) => <StoreScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una isla",
  title: "Guardar el mediodía",
  say: "Busca en la gráfica cuándo la curva naranja va por encima de la azul.",
  pista: "Hay que subir el agua cuando sobra y soltarla cuando falta. El embalse más grande quizá no se llene.",
  lead: <>Prepara la central de bombeo para que la isla tenga luz toda la noche sin hacer un embalse de más.</>,
  hint: "Elige a qué horas sube el agua, a cuáles baja y el tamaño del embalse.",
  action: "Pasar un día",
  scene: (state, change) => <IslandScene state={state} change={change} />,
};

export default function L65Renovables() {
  return <Leccion id="tec1b-65" title="Energías renovables" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { up: 3, down: 3, volume: 3 })} check={checkHydro} hojas={HOJAS} reto={RETO} />;
}
