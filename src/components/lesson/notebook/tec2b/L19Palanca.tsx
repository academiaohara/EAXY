"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";
import { EjesPlano, Huso, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 02 Aleaciones. Diagramas de equilibrio · 4. Diagramas de fases y regla de la palanca. */

/** Colada de 80 kg con un 35 % de B, a dos temperaturas: % de B en el líquido y en el sólido. */
export const MASS = 80;
export const ALLOY = 35;
export const LEVELS = [
  { name: "más caliente", liquid: 30, solid: 50 },
  { name: "más fría", liquid: 20, solid: 40 },
] as const;
export type Loads = { l1: number; s1: number; l2: number; s2: number };
/** kg de líquido y de sólido puestos en cada balanza (pesas de 10 kg). */
export const kg = (s: Loads) => [[s.l1 * 10, s.s1 * 10], [s.l2 * 10, s.s2 * 10]] as const;
/** Momento respecto al apoyo: positivo si cae el lado del sólido. */
export const tilt = (lv: number, [l, s]: readonly [number, number]) => s * (LEVELS[lv].solid - ALLOY) - l * (ALLOY - LEVELS[lv].liquid);

export function checkLoads(state: Loads) {
  const w = kg(state);
  for (const lv of [0, 1]) {
    const [l, s] = w[lv];
    const { name, liquid, solid } = LEVELS[lv];
    if (l + s !== MASS) return { ok: false, message: `En la colada ${name} has repartido ${l + s} kg y hay ${MASS}. Al enfriarse cambia el reparto, no la masa.` };
    const turn = tilt(lv, w[lv]);
    if (turn === 0) continue;
    if (l * (solid - ALLOY) === s * (ALLOY - liquid) && l !== s) return { ok: false, message: `En la colada ${name} están cambiadas: el 35 % queda más cerca del ${ALLOY - liquid < solid - ALLOY ? "líquido" : "sólido"}, así que hay más cantidad de esa fase.` };
    return { ok: false, message: `La balanza de la colada ${name} cae hacia el ${turn > 0 ? "sólido" : "líquido"}: sobra ${turn > 0 ? "sólido" : "líquido"}. Los brazos miden ${ALLOY - liquid} y ${solid - ALLOY}.` };
  }
  return { ok: true, message: "En caliente hay 60 kg de líquido y 20 de sólido; en frío, al revés. Al enfriar, los extremos se mueven y el 35 % queda cada vez más cerca del sólido." };
}

type State = Loads & { checked: boolean };
const INITIAL: State = { l1: 4, s1: 4, l2: 4, s2: 4, checked: false };

const P: Plano = { x: 56, y: 256, w: 370, h: 210, x0: 0, x1: 100, y0: -0.25, y1: 1.15 };
const huso = (k: number): Punto[] => Array.from({ length: 21 }, (_, i) => [i * 5, i / 20 + k * (i / 20) * (1 - i / 20)] as const);
const LIQUID = huso(0.85);
const SOLID = huso(-0.85);

function MapScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Ejes y zonas de un diagrama de fases" : "Líneas de liquidus y de solidus"}>
      {() => (
        <>
          <Huso p={P} liq={LIQUID} sol={SOLID} />
          <EjesPlano p={P} xs={[0, 50, 100]} ys={[]} xName="% de B" yName="temperatura" />
          <T x={106} y={74} size={20} bold color={TPAL.copperDark}>
            líquido
          </T>
          <T x={378} y={238} size={20} bold color={TPAL.blueprint}>
            sólido α
          </T>
          {beat === 0 ? (
            <T x={en(P, 50, 0)[0]} y={en(P, 50, 0.5)[1] + 6} size={18} bold color={TPAL.accent}>
              α + líquido
            </T>
          ) : (
            <g>
              <T x={en(P, 46, 0)[0]} y={en(P, 46, 0.86)[1]} size={18} bold color={TPAL.copperDark} anchor="end">
                liquidus
              </T>
              <T x={en(P, 54, 0)[0]} y={en(P, 54, 0.15)[1]} size={18} bold color={TPAL.blueprint} anchor="start">
                solidus
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const [CL, CS, CC] = [31.6, 68.4, 45];
function TieScene({ beat }: { beat: number }) {
  const y = en(P, 0, 0.5)[1];
  const [a, b, c] = [CL, CS, CC].map((v) => en(P, v, 0)[0]);
  return (
    <Lienzo label={beat === 0 ? "La isoterma corta las dos líneas: composición de cada fase" : "La isoterma como palanca apoyada en la aleación"}>
      {() => (
        <>
          <Huso p={P} liq={LIQUID} sol={SOLID} />
          <EjesPlano p={P} xs={[]} ys={[]} xName="% de B" yName="temperatura" />
          <g pointerEvents="none">
            <path d={`M${c},${P.y - P.h} V${P.y}`} stroke={TPAL.ink} strokeWidth={1.8} strokeDasharray="6 4" />
            {beat === 0 ? (
              <path d={`M${a},${y} V${P.y} M${b},${y} V${P.y}`} stroke={TPAL.accent} strokeWidth={1.8} strokeDasharray="4 4" />
            ) : (
              <path d={`M${a},${y} H${c}`} stroke={TPAL.blueprint} strokeWidth={8} />
            )}
            {beat >= 1 && <path d={`M${c},${y} H${b}`} stroke={TPAL.copperMid} strokeWidth={8} />}
            {beat === 0 && <path d={`M${a},${y} H${b}`} stroke={TPAL.accent} strokeWidth={4} />}
            {[a, b].map((x) => (
              <circle key={x} cx={x} cy={y} r={6} fill={TPAL.accent} />
            ))}
            <circle cx={c} cy={y} r={7} fill={TPAL.ink} />
          </g>
          {beat === 0 ? (
            <g>
              <T x={a - 4} y={274} size={17} bold color={TPAL.copperDark} anchor="end">
                líquido
              </T>
              <T x={c} y={274} size={17} bold>
                C
              </T>
              <T x={b} y={274} size={17} bold color={TPAL.blueprint}>
                α
              </T>
            </g>
          ) : (
            <g>
              <T x={a - 12} y={y - 8} size={18} bold color={TPAL.blueprint} anchor="end">
                mide α
              </T>
              <T x={b + 14} y={y + 18} size={18} bold color={TPAL.copperDark} anchor="start">
                mide líquido
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SumScene({ beat }: { beat: number }) {
  const X = (c: number) => 60 + (c - 25) * 10.2;
  return (
    <Lienzo label={beat === 0 ? "Isoterma entre el 25 y el 60 %, con la aleación en el 40 %" : "Reparto: 57 % de β y 43 % de α"}>
      {() => (
        <>
          <g pointerEvents="none">
            <path d={`M${X(25)},130 H${X(40)}`} stroke={TPAL.blueprint} strokeWidth={9} />
            <path d={`M${X(40)},130 H${X(60)}`} stroke={TPAL.copperMid} strokeWidth={9} />
            <path d={`M${X(40)},138 l-15,28 h30 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
          </g>
          <T x={X(32.5)} y={116} size={21} bold color={TPAL.blueprint}>
            15
          </T>
          <T x={X(50)} y={116} size={21} bold color={TPAL.copperDark}>
            20
          </T>
          {(
            [
              [25, "β; 25 %"],
              [40, "aleación; 40 %"],
              [60, "α; 60 %"],
            ] as const
          ).map(([c, s]) => (
            <T key={s} x={X(c)} y={c === 40 ? 188 : 160} size={18} bold>
              {s}
            </T>
          ))}
          {beat >= 1 && (
            <g>
              <rect x={X(25) - 24} y={64} width={48} height={57} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2} pointerEvents="none" />
              <rect x={X(60) - 24} y={78} width={48} height={43} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} pointerEvents="none" />
              <T x={X(25)} y={54} size={20} bold color={TPAL.copperDark}>
                57 %
              </T>
              <T x={X(60)} y={68} size={20} bold color={TPAL.blueprint}>
                43 %
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const X = (c: number) => 40 + (c - 10) * 8;
const NAMES = ["líquido", "sólido"] as const;
function BalanceScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const loads = kg(state);
  const keys = [["l1", "s1"], ["l2", "s2"]] as const;
  const ok = checkLoads(state).ok;
  return (
    <Lienzo label={`Balanzas: ${loads.map(([l, s], k) => `${LEVELS[k].name}, ${l} kg de líquido y ${s} kg de sólido`).join("; ")}`}>
      {() => (
        <>
          {LEVELS.map((lv, i) => {
            const y = 88 + i * 146;
            const turn = checked ? Math.max(-7, Math.min(7, tilt(i, loads[i]) / 60)) : 0;
            const good = tilt(i, loads[i]) === 0 && loads[i][0] + loads[i][1] === MASS;
            const line = !checked ? TPAL.steelStroke : good ? TPAL.ok : TPAL.warn;
            return (
              <g key={lv.name}>
                <Caption x={14} y={y - 70} text={`Colada ${lv.name}`} />
                <g transform={`rotate(${q(turn)} ${X(ALLOY)} ${y})`} pointerEvents="none">
                  <path d={`M${X(lv.liquid)},${y} H${X(lv.solid)}`} stroke={line} strokeWidth={7} strokeLinecap="round" />
                  {[lv.liquid, lv.solid].map((c, k) =>
                    Array.from({ length: loads[i][k] / 10 }, (_, j) => <rect key={`${k}-${j}`} x={X(c) - 21} y={q(y - 11 - j * 8)} width={42} height={7} rx={1.5} fill={k ? TPAL.blueprint : TPAL.copperMid} />),
                  )}
                </g>
                <path d={`M${X(ALLOY)},${y + 4} l-11,20 h22 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} strokeLinejoin="round" pointerEvents="none" />
                <T x={X(ALLOY) + 16} y={y + 22} size={14} bold anchor="start">
                  35 %
                </T>
                {[lv.liquid, lv.solid].map((c, k) => {
                  const cx = X(c);
                  const id = keys[i][k];
                  const v = state[id];
                  const top = y + 28;
                  return (
                    <g key={id}>
                      <T x={k ? cx + 26 : cx - 26} y={y + 20} size={14} bold color={k ? TPAL.blueprint : TPAL.copperDark} anchor={k ? "start" : "end"}>
                        {`${NAMES[k]}; ${c} %`}
                      </T>
                      {([-1, 1] as const).map((d) => (
                        <Press key={d} label={`${NAMES[k]} en la colada ${lv.name}: ${d < 0 ? "quitar" : "poner"} 10 kg`} onPress={() => change({ [id]: Math.min(8, Math.max(0, v + d)) })}>
                          <rect x={d < 0 ? cx - 60 : cx + 28} y={top} width={32} height={24} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
                          <T x={d < 0 ? cx - 44 : cx + 44} y={top + 18} size={19} bold color={TPAL.accent}>
                            {d < 0 ? "−" : "+"}
                          </T>
                        </Press>
                      ))}
                      <T x={cx} y={top + 17} size={16} bold>
                        {`${n(v * 10)} kg`}
                      </T>
                    </g>
                  );
                })}
              </g>
            );
          })}
          {checked && <Badge x={400} y={306} text={ok ? "en equilibrio" : "sin equilibrio"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "leer un mapa",
    title: "Un mapa de fases",
    say: "Cada punto es una aleación concreta a una temperatura concreta.",
    doubt: ["¿Y la presión?", "No aparece porque casi siempre es la atmosférica. Quedan dos variables: temperatura y composición."],
    steps: [
      <p key="a">Un <strong>diagrama de fases</strong> dice qué fases hay según la composición y la temperatura. A la izquierda todo es A y a la derecha todo es B.</p>,
      <p key="b">Por encima del <strong>liquidus</strong> todo es líquido. Por debajo del <strong>solidus</strong> todo es sólido. En medio conviven los dos.</p>,
    ],
    scene: (beat) => <MapScene beat={beat} />,
  },
  {
    eyebrow: "isoterma",
    title: "Qué hay y cuánto hay",
    say: "Los extremos dicen la composición. Los segmentos dicen la cantidad.",
    doubt: ["¿Por qué el segmento contrario?", "Cuanto más cerca está la aleación de una fase, más cantidad hay de ella. Y si está cerca de una, el segmento largo es el del otro lado."],
    steps: [
      <p key="a">Traza una horizontal por el punto de la aleación, <em>C</em>. Sus cortes con las dos líneas dan la <strong>composición</strong> de cada fase.</p>,
      <p key="b">La <strong>cantidad</strong> se lee como en una palanca apoyada en <em>C</em>: cada fase se mide con el segmento del lado contrario.</p>,
    ],
    scene: (beat) => <TieScene beat={beat} />,
  },
  {
    eyebrow: "calcular",
    title: "La palanca con números",
    say: "Comprueba siempre que los dos porcentajes suman 100.",
    steps: [
      <p key="a">Una aleación con un 40&nbsp;% de B se separa en β, con un 25&nbsp;%, y α, con un 60&nbsp;%. La palanca mide 35.</p>,
      <div key="b">
        <Formula tex="W_\beta=\frac{60-40}{60-25}\approx 0{,}57" />
        <Formula tex="W_\alpha=\frac{40-25}{60-25}\approx 0{,}43" />
        <Note tone="purple">El 40 % está más cerca de β, así que hay más β.</Note>
      </div>,
    ],
    scene: (beat) => <SumScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "enfriamiento",
  title: "La misma colada, dos balanzas",
  say: "La masa total no cambia al enfriar. Solo cambia el reparto.",
  pista: "En la balanza de arriba los brazos miden 5 y 15. Hacen falta tres kilos de líquido por cada kilo de sólido.",
  lead: <>Una colada de 80&nbsp;kg con un 35&nbsp;% de B se enfría. Reparte los 80&nbsp;kg entre líquido y sólido a cada temperatura para que las dos balanzas queden en equilibrio.</>,
  hint: "Cada pesa son 10 kg. Los porcentajes son los de B en cada fase.",
  action: "Soltar las balanzas",
  scene: (state, change) => <BalanceScene state={state} change={change} />,
};

export default function L19Palanca() {
  return <Leccion2 id="tec2b-19" title="Diagramas de fases y regla de la palanca" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { l1: 9, s1: 9, l2: 9, s2: 9 })} check={checkLoads} hojas={HOJAS} reto={RETO} />;
}
