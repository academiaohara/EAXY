"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Pliego, leer } from "../tec1b/automatica";
import { Ejes, at, type Marco } from "../tec1b/electrico";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 11. El diagrama de tracción. */

/** Dos barras de 100 mm. Tensiones en MPa, módulo en MPa y alargamientos en mm. Curvas simplificadas en dos rectas. */
export const BARS = [
  { name: "acero", e: 210000, limit: 252, slope: 61, stops: [0.08, 1, 1.15, 1.5] },
  { name: "aluminio", e: 70000, limit: 140, slope: 63.6, stops: [0.15, 1, 1.3, 1.6] },
] as const;
export const GOAL = 1;
/** Tensión (MPa) al estirar la barra `dl` milímetros. */
export function pull(bar: number, dl: number) {
  const { e, limit, slope } = BARS[bar];
  const elastic = (limit / e) * 100;
  return dl <= elastic ? (e * dl) / 100 : limit + slope * (dl - elastic);
}
/** Alargamiento que queda al soltarla: se descarga con la pendiente elástica. */
export const left = (bar: number, dl: number) => Math.max(0, dl - (100 * pull(bar, dl)) / BARS[bar].e);
export type Stops = { steel: number; alu: number };
const chosen = (s: Stops) => [BARS[0].stops[s.steel], BARS[1].stops[s.alu]];

export function checkStretch(s: Stops) {
  const dl = chosen(s);
  const end = dl.map((v, k) => left(k, v));
  const bad = end.findIndex((v) => Math.abs(v - GOAL) > 0.02);
  if (bad < 0) return { ok: true, message: "Las dos quedan en 101 mm. El acero recupera 0,15 mm y el aluminio 0,3 mm: es menos rígido y por eso vuelve más." };
  const name = BARS[bad].name;
  if (end[bad] < 0.01) return { ok: false, message: `La barra de ${name} no ha pasado el límite elástico: al soltarla vuelve a medir 100 mm.` };
  if (dl[bad] === GOAL) return { ok: false, message: `Has estirado 1 mm la barra de ${name}, pero al soltarla recupera ${n(dl[bad] - end[bad])} mm. Queda corta.` };
  return { ok: false, message: `La barra de ${name} queda ${n(end[bad])} mm más larga. ${end[bad] > GOAL ? "Te has pasado" : "Falta"}: el objetivo es 1 mm.` };
}

type State = Stops & { checked: boolean };
const INITIAL: State = { steel: 1, alu: 1, checked: false };

function MachineCurve({ beat }: { beat: number }) {
  const curve = "M70,240 L112,96 C150,70 210,52 270,52 C320,52 350,62 380,82";
  const thin = "M70,240 L112,168 C150,155 210,146 270,146 C320,146 350,151 380,161";
  return (
    <Lienzo label={beat === 0 ? "Fuerza y alargamiento de dos probetas de distinto grosor" : "Una sola curva de tensión y deformación para las dos"}>
      {() => (
        <>
          <path d="M70,24 V240 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          <path d={curve} fill="none" stroke={beat ? TPAL.accent : TPAL.blueprint} strokeWidth={4} pointerEvents="none" />
          {beat === 0 && <path d={thin} fill="none" stroke={TPAL.ok} strokeWidth={4} pointerEvents="none" />}
          <T x={440} y={268} size={19} bold anchor="end">
            {beat ? "deformación ε" : "alargamiento Δl"}
          </T>
          <T x={80} y={34} size={19} bold anchor="start">
            {beat ? "tensión σ" : "fuerza F"}
          </T>
          {beat ? (
            <T x={270} y={92} size={20} bold color={TPAL.accent}>
              la del material
            </T>
          ) : (
            <g>
              <T x={270} y={88} size={20} bold color={TPAL.blueprint}>
                probeta gruesa
              </T>
              <T x={270} y={184} size={20} bold color={TPAL.ok}>
                probeta fina
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const MARKS = [
  ["P", 96, 128, -16, 8],
  ["E", 104, 108, 0, -12],
  ["F", 126, 116, 6, 28],
  ["R", 296, 54, 0, -12],
  ["S", 404, 96, 16, 4],
] as const;
function ZonesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Zona elástica y zona plástica del diagrama" : "Puntos P, E, F, R y S del diagrama de un acero"}>
      {() => (
        <>
          <g pointerEvents="none">
            <rect x={60} y={40} width={44} height={200} fill={TPAL.okSoft} />
            <rect x={104} y={40} width={300} height={200} fill={TPAL.accentSoft} />
            <path d="M60,24 V240 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
            <path d="M60,240 L96,128 Q100,114 104,108 C110,104 114,116 126,116 q8,-6 16,0 t16,0 C196,84 246,54 296,54 C346,54 382,72 404,96" fill="none" stroke={TPAL.blueprint} strokeWidth={4} strokeLinejoin="round" />
          </g>
          {beat === 0 ? (
            <g>
              <T x={64} y={268} size={20} bold color={TPAL.ok} anchor="start">
                elástica
              </T>
              <T x={254} y={190} size={20} bold color={TPAL.accent}>
                plástica
              </T>
            </g>
          ) : (
            MARKS.map(([s, x, y, dx, dy]) => (
              <g key={s}>
                <circle cx={x} cy={y} r={5} fill={TPAL.warn} pointerEvents="none" />
                <T x={x + dx} y={y + dy} size={21} bold color={TPAL.warn}>
                  {s}
                </T>
              </g>
            ))
          )}
          <T x={440} y={268} size={18} bold anchor="end">
            deformación
          </T>
          <T x={70} y={24} size={18} bold anchor="start">
            tensión
          </T>
        </>
      )}
    </Lienzo>
  );
}

function ReleaseScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Se estira la probeta más allá del límite elástico" : "Al soltarla baja por una recta paralela y queda más larga"}>
      {() => (
        <>
          <g pointerEvents="none">
            <path d="M60,30 V240 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
            <path d="M60,240 L130,110 C180,86 220,74 280,68" fill="none" stroke={TPAL.blueprint} strokeWidth={4} />
            <circle cx={280} cy={68} r={7} fill={TPAL.warn} />
            {beat >= 1 && (
              <g>
                <path d="M280,68 L187.4,240" stroke={TPAL.warn} strokeWidth={3.4} strokeDasharray="8 5" />
                <path d="M60,240 H187.4" stroke={TPAL.accent} strokeWidth={6} />
                <path d="M187.4,240 H280" stroke={TPAL.ok} strokeWidth={6} />
                <path d="M280,76 V240" stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="4 4" />
              </g>
            )}
          </g>
          <T x={294} y={62} size={20} bold color={TPAL.warn} anchor="start">
            se suelta aquí
          </T>
          {beat >= 1 && (
            <g>
              <T x={122} y={268} size={20} bold color={TPAL.accent}>
                queda
              </T>
              <T x={238} y={268} size={20} bold color={TPAL.ok}>
                vuelve
              </T>
            </g>
          )}
          <T x={440} y={268} size={18} bold anchor="end">
            alargamiento
          </T>
        </>
      )}
    </Lienzo>
  );
}

const M: Marco = { x: 56, y: 248, w: 204, h: 196, xMax: 1.7, yMax: 350 };
function StretchScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const dl = chosen(state);
  const ok = checkStretch(state).ok;
  const COLORS = [TPAL.blueprint, TPAL.copperDark];
  return (
    <Lienzo label={`Acero estirado ${n(dl[0])} mm y aluminio ${n(dl[1])} mm`}>
      {() => (
        <>
          <Ejes m={M} xs={[0.5, 1, 1.5]} ys={[100, 200, 300]} xName="alargamiento, en mm" yName="tensión, en MPa" size={13} />
          {BARS.map((b, k) => {
            const knee = (b.limit / b.e) * 100;
            const end = left(k, dl[k]);
            const key = k ? "alu" : "steel";
            return (
              <g key={b.name}>
                <path d={`M${at(M, 0, 0)} L${at(M, knee, b.limit)} L${at(M, 1.68, pull(k, 1.68))}`} fill="none" stroke={COLORS[k]} strokeWidth={3} strokeLinejoin="round" pointerEvents="none" />
                {checked && <path d={`M${at(M, dl[k], pull(k, dl[k]))} L${at(M, end, 0)}`} stroke={COLORS[k]} strokeWidth={2.2} strokeDasharray="6 4" pointerEvents="none" />}
                {b.stops.map((v, i) => {
                  const [x, y] = at(M, v, pull(k, v));
                  const on = i === state[key];
                  return (
                    <Press key={v} label={`${b.name}: estirar ${n(v)} mm`} pressed={on} onPress={() => change({ [key]: i })}>
                      <circle cx={x} cy={y} r={9.5} fill="#ffffff" fillOpacity={0.01} />
                      <circle cx={x} cy={y} r={on ? 8 : 6} fill={on ? COLORS[k] : "#ffffff"} stroke={COLORS[k]} strokeWidth={2.4} />
                    </Press>
                  );
                })}
              </g>
            );
          })}
          <T x={at(M, 0.55, 0)[0]} y={at(M, 0, 318)[1]} size={16} bold color={COLORS[0]}>
            acero
          </T>
          <T x={at(M, 0.55, 0)[0]} y={at(M, 0, 118)[1]} size={16} bold color={COLORS[1]}>
            aluminio
          </T>
          <Caption x={282} y={40} text="Estiras" />
          {BARS.map((b, k) => (
            <T key={b.name} x={282} y={64 + k * 24} size={17} bold color={COLORS[k]} anchor="start">
              {`${b.name}: ${n(dl[k])} mm`}
            </T>
          ))}
          <Caption x={282} y={122} text="Al soltar, quedan" />
          <Pliego x={282} y={130} w={184} rows={BARS.map((b, k) => [`${b.name}: 1 mm`, checked ? `${n(left(k, dl[k]))} mm` : "sin probar", mark(checked, Math.abs(left(k, dl[k]) - GOAL) < 0.02)] as const)} />
          {checked && <Badge x={374} y={208} text={ok ? "las dos, 101 mm" : "no miden 101 mm"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "cambio de escala",
    title: "De la probeta al material",
    say: "Es la misma curva con los ejes divididos por dos números fijos.",
    steps: [
      <p key="a">La máquina dibuja la fuerza y el alargamiento. Una probeta más gruesa da una curva más alta, aunque sea del mismo material.</p>,
      <p key="b">Si se divide la fuerza entre <em>A</em><sub>0</sub> y el alargamiento entre <em>l</em><sub>0</sub>, las dos curvas coinciden. Ese es el diagrama del <strong>material</strong>.</p>,
    ],
    scene: (beat) => <MachineCurve beat={beat} />,
  },
  {
    eyebrow: "zonas",
    title: "Lo que cuenta la curva",
    say: "P y E están tan juntos que cuesta separarlos en una gráfica real.",
    doubt: ["¿Qué es la fluencia?", "En algunos aceros la probeta se alarga de golpe sin que suba la tensión. En la curva se ve como un escalón con pequeñas ondas."],
    steps: [
      <p key="a">Al principio la probeta recupera su longitud: es la zona <strong>elástica</strong>. Después viene la <strong>plástica</strong>, con grandes alargamientos.</p>,
      <p key="b">P: fin de la recta. E: límite elástico. F: fluencia. R: tensión máxima, o de <strong>rotura</strong>. S: la probeta se parte tras estrecharse por un punto (<strong>estricción</strong>).</p>,
    ],
    scene: (beat) => <ZonesScene beat={beat} />,
  },
  {
    eyebrow: "descarga",
    title: "Soltar no es volver",
    say: "Al doblar una chapa pasa lo mismo: hay que pasarse un poco, porque al soltarla se abre.",
    steps: [
      <p key="a">Se estira una probeta más allá del límite elástico y se suelta.</p>,
      <div key="b">
        <p>La descarga sigue una recta <strong>paralela</strong> a la del principio. Una parte del alargamiento vuelve y otra queda.</p>
        <Note tone="purple">Cuanto más empinada es la recta, menos vuelve.</Note>
      </div>,
    ],
    scene: (beat) => <ReleaseScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "recuperación elástica",
  title: "Dos barras de 101 mm",
  say: "Si estiras 1 mm justo, al soltar no queda 1 mm.",
  pista: "Desde cada punto, baja en paralelo al tramo recto de su curva y mira dónde llegas al eje.",
  lead: <>Las dos barras miden 100&nbsp;mm. Estíralas para que, después de soltarlas, midan 101&nbsp;mm.</>,
  hint: "Pulsa en cada curva el punto donde dejas de tirar. Las curvas están simplificadas.",
  action: "Soltar las barras",
  scene: (state, change) => <StretchScene state={state} change={change} />,
};

export default function L11Diagrama() {
  return <Leccion2 id="tec2b-11" title="El diagrama de tracción" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { steel: 4, alu: 4 })} check={checkStretch} hojas={HOJAS} reto={RETO} />;
}
