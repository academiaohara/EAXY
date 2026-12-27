"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 03 Materiales no férreos y ciclo de utilización · 8. Economía circular y elección de alternativas tecnológicas. */

export const RECYCLED = [{ v: 0, cost: 0 }, { v: 30, cost: 10 }, { v: 60, cost: 30 }] as const;
export const RECOVERED = [{ v: 0, cost: 0 }, { v: 50, cost: 15 }, { v: 90, cost: 40 }] as const;
export const YEARS = [{ v: 10, cost: 0 }, { v: 15, cost: 20 }, { v: 20, cost: 30 }] as const;
const SECTOR = 10;
const TARGET = 0.78;
const BUDGET = 75;
export type Washer = { inn: number; out: number; life: number };
/** Parte lineal del flujo, de 0 a 1. */
export const linear = (s: Washer) => 1 - (RECYCLED[s.inn].v + RECOVERED[s.out].v) / 200;
/** Índice de circularidad: 1 − LFI · 0,9 / X, con X la vida útil entre la media del sector. */
export const index = (s: Washer) => Math.round((1 - (linear(s) * 0.9 * SECTOR) / YEARS[s.life].v) * 1000) / 1000;
export const cost = (s: Washer) => RECYCLED[s.inn].cost + RECOVERED[s.out].cost + YEARS[s.life].cost;

export function checkWasher(s: Washer) {
  const [i, c] = [index(s), cost(s)];
  if (i < TARGET) return { ok: false, message: `El índice es ${n(i)} y hace falta ${n(TARGET)}. ${YEARS[s.life].v < 20 ? `Con ${YEARS[s.life].v} años de vida, el material se gasta en poco tiempo.` : `El ${n(linear(s) * 100, 0)} % del material sigue yendo en línea recta, de la mina al vertedero.`}` };
  if (c > BUDGET) return { ok: false, message: `El índice llega a ${n(i)}, pero cuesta ${c} € por lavadora y hay ${BUDGET}. Recuperar casi todo es lo más caro.` };
  return { ok: true, message: `Doblar la vida reduce a la mitad el efecto de lo que se pierde. Con un 60 % reciclado y la mitad recuperada, el índice sube a ${n(i)} por ${c} €.` };
}

type State = Washer & { checked: boolean };
const INITIAL: State = { inn: 0, out: 0, life: 0, checked: false };

const LADDER = ["rediseñar", "reducir", "reutilizar", "reparar", "remanufacturar", "reciclar"] as const;
function LoopScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Economía lineal frente a economía circular" : "Seis estrategias, de mayor a menor beneficio"}>
      {() =>
        beat === 0 ? (
          <>
            {["extraer", "usar", "tirar"].map((s, k) => (
              <g key={s}>
                <rect x={30 + k * 152} y={46} width={112} height={42} rx={9} fill={k === 2 ? TPAL.warnSoft : TPAL.panel} stroke={k === 2 ? TPAL.warn : TPAL.steelStroke} strokeWidth={2.2} pointerEvents="none" />
                <T x={86 + k * 152} y={74} size={21} bold color={k === 2 ? TPAL.warn : TPAL.ink}>
                  {s}
                </T>
                {k < 2 && <ForceArrow x1={146 + k * 152} y1={67} x2={178 + k * 152} y2={67} color={TPAL.steelStroke} width={3} />}
              </g>
            ))}
            {(
              [
                ["fabricar", 240, 154],
                ["usar", 372, 212],
                ["reparar", 240, 270],
                ["recuperar", 108, 212],
              ] as const
            ).map(([s, x, y]) => (
              <g key={s}>
                <rect x={x - 58} y={y - 20} width={116} height={40} rx={9} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} pointerEvents="none" />
                <T x={x} y={y + 7} size={20} bold color={TPAL.ok}>
                  {s}
                </T>
              </g>
            ))}
            <ForceArrow x1={304} y1={158} x2={350} y2={187} color={TPAL.ok} width={3} />
            <ForceArrow x1={350} y1={237} x2={304} y2={266} color={TPAL.ok} width={3} />
            <ForceArrow x1={176} y1={266} x2={130} y2={237} color={TPAL.ok} width={3} />
            <ForceArrow x1={130} y1={187} x2={176} y2={158} color={TPAL.ok} width={3} />
          </>
        ) : (
          LADDER.map((s, k) => (
            <g key={s}>
              <rect x={60 + k * 21} y={26 + k * 44} width={360 - k * 42} height={36} rx={7} fill={TPAL.ok} fillOpacity={0.34 - k * 0.05} stroke={TPAL.ok} strokeWidth={1.8} pointerEvents="none" />
              <T x={240} y={51 + k * 44} size={21} bold>
                {s}
              </T>
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

/** Flujo de material de un producto: entra nuevo, se recupera una parte y el resto se pierde. El ancho indica la cantidad. */
function Flujo({ x, y, k, inn, out }: { x: number; y: number; k: number; inn: number; out: number }) {
  const [fresh, lost, back] = [100 - inn, 100 - out, out].map((v) => Math.max(0, v * 0.3 * k));
  const w = 58 * k;
  const arm = 52 * k;
  const head = (x0: number, len: number, t: number, color: string) => t > 0 && <path d={`M${q(x0)},${q(y - t / 2)} H${q(x0 + len - 12)} V${q(y - t / 2 - 6)} L${q(x0 + len)},${y} L${q(x0 + len - 12)},${q(y + t / 2 + 6)} V${q(y + t / 2)} H${q(x0)} Z`} fill={color} />;
  return (
    <g pointerEvents="none">
      {head(x - w / 2 - arm - 4, arm, fresh, TPAL.copperMid)}
      {head(x + w / 2 + 4, arm, lost, TPAL.warn)}
      {back > 0 && (
        <>
          <path d={`M${q(x + w * 0.28)},${q(y + w * 0.62)} V${q(y + w * 1.12)} H${q(x - w * 0.28)} V${q(y + w * 0.94)}`} fill="none" stroke={TPAL.ok} strokeWidth={q(back * 0.45)} strokeLinejoin="round" />
          <path d={`M${q(x - w * 0.28)},${q(y + w * 0.62)} l${q(-back * 0.32 - 5)},${q(w * 0.36)} h${q(back * 0.64 + 10)} Z`} fill={TPAL.ok} />
        </>
      )}
      <rect x={q(x - w / 2)} y={q(y - w * 0.6)} width={q(w)} height={q(w * 1.2)} rx={5} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.4} />
      <path d={`M${q(x - w / 2)},${q(y - w * 0.34)} h${q(w)}`} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      <circle cx={q(x + w * 0.3)} cy={q(y - w * 0.47)} r={q(w * 0.055)} fill={TPAL.accent} />
      <circle cx={x} cy={q(y + w * 0.12)} r={q(w * 0.33)} fill={TPAL.waterSoft} stroke={TPAL.steelStroke} strokeWidth={2.2} />
    </g>
  );
}

function IndexScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Entra un 70 % de material nuevo y se pierde un 50 %" : "El índice pasa de 0,46 a 0,73 al durar el doble"}>
      {() =>
        beat === 0 ? (
          <>
            <Flujo x={240} y={132} k={1.5} inn={30} out={50} />
            <T x={186} y={84} size={20} bold color={TPAL.copperDark} anchor="end">
              nuevo: 70 %
            </T>
            <T x={296} y={84} size={20} bold color={TPAL.warn} anchor="start">
              perdido: 50 %
            </T>
            <T x={240} y={272} size={20} bold color={TPAL.ok}>
              recuperado: 50 %
            </T>
          </>
        ) : (
          (
            [
              ["10 años", 0.46, TPAL.steelStroke],
              ["20 años", 0.73, TPAL.ok],
            ] as const
          ).map(([name, v, color], k) => (
            <g key={name}>
              <T x={60} y={88 + k * 110} size={22} bold anchor="start">
                {name}
              </T>
              <rect x={60} y={100 + k * 110} width={360} height={34} rx={5} fill={TPAL.panel} stroke={TPAL.steelDark} strokeWidth={1.6} pointerEvents="none" />
              <rect x={60} y={100 + k * 110} width={360 * v} height={34} rx={5} fill={color} pointerEvents="none" />
              <T x={60 + 360 * v + 12} y={125 + k * 110} size={24} bold color={color} anchor="start">
                {n(v)}
              </T>
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

function MatrixScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Matriz con el coste al 60 %: gana la bomba A" : "Matriz con el coste al 40 %: gana la bomba B"}>
      {() => (
        <Tabla
          x={20}
          y={34}
          cols={["criterio", "peso", "bomba A", "bomba B"]}
          widths={[136, 88, 108, 108]}
          rowH={46}
          size={21}
          hot={3}
          rows={[
            ["coste", beat ? "40 %" : "60 %", "9", "5"],
            ["impacto", beat ? "30 %" : "20 %", "5", "8"],
            ["reparación", beat ? "30 %" : "20 %", "4", "8"],
            ["total", "", beat ? "6,3" : "7,2", beat ? "6,8" : "6,2"],
          ]}
        />
      )}
    </Lienzo>
  );
}

function WasherScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { inn, out, life, checked } = state;
  const ok = checkWasher(state).ok;
  const [i, c] = [index(state), cost(state)];
  return (
    <Lienzo label={`Lavadora con un ${RECYCLED[inn].v} % reciclado, un ${RECOVERED[out].v} % recuperado y ${YEARS[life].v} años de vida`}>
      {() => (
        <>
          <Flujo x={122} y={126} k={1.1} inn={RECYCLED[inn].v} out={RECOVERED[out].v} />
          <T x={60} y={68} size={17} bold color={TPAL.copperDark}>
            nuevo
          </T>
          <T x={188} y={68} size={17} bold color={TPAL.warn}>
            perdido
          </T>
          {RECOVERED[out].v > 0 && (
            <T x={122} y={222} size={17} bold color={TPAL.ok}>
              recuperado
            </T>
          )}
          <T x={122} y={258} size={19} bold>
            {`dura ${YEARS[life].v} años`}
          </T>
          <T x={122} y={284} size={17} color={TPAL.muted}>
            media del sector: 10
          </T>
          <Mandos
            filas={[
              ["Material reciclado; %", "reciclado", RECYCLED.map((r) => String(r.v)), inn, (v) => change({ inn: v })],
              ["Recuperado al final; %", "recuperado", RECOVERED.map((r) => String(r.v)), out, (v) => change({ out: v })],
              ["Vida útil; años", "vida", YEARS.map((r) => String(r.v)), life, (v) => change({ life: v })],
            ]}
            title="Lavadora"
            rows={[
              ["Índice: 0,78 o más", checked ? n(i) : "sin probar", mark(checked, i >= TARGET)],
              ["Coste extra: hasta 75 €", checked ? `${c} €` : "sin probar", mark(checked, c <= BUDGET)],
            ]}
            badge={checked ? (ok ? "diseño aceptado" : "diseño rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "de la línea al círculo",
    title: "Que el material no se vaya",
    say: "Reciclar está bien, pero es lo último de la lista.",
    doubt: ["¿Por qué reciclar es lo último?", "Porque conserva el material, pero pierde la forma de la pieza y la energía que costó hacerla."],
    steps: [
      <p key="a">La economía <strong>lineal</strong> extrae, usa y tira. La <strong>circular</strong> mantiene los productos en uso y devuelve sus materiales al principio.</p>,
      <p key="b">Cuanto antes se actúa, más se gana. Lo mejor es <strong>rediseñar</strong> para no necesitar tanto; <strong>reciclar</strong> es la última opción.</p>,
    ],
    scene: (beat) => <LoopScene beat={beat} />,
  },
  {
    eyebrow: "medir la circularidad",
    title: "Un índice de 0 a 1",
    say: "La vida útil divide: por eso alargarla tiene tanto efecto.",
    doubt: ["¿Qué es X?", "La vida útil del producto dividida entre la media de su sector. Si dura el doble, X es 2."],
    steps: [
      <div key="a">
        <p>El <strong>flujo lineal</strong>, LFI, es la parte de material que entra nueva o acaba perdida. Con un 30&nbsp;% reciclado y un 50&nbsp;% recuperado:</p>
        <Formula tex="LFI=1-\frac{0{,}3+0{,}5}{2}=0{,}6" />
      </div>,
      <div key="b">
        <p>El <strong>índice de circularidad</strong> tiene en cuenta también cuánto dura.</p>
        <Formula tex="I=1-LFI\cdot\frac{0{,}9}{X}" />
        <Note tone="purple">Si X pasa de 1 a 2, sube de 0,46 a 0,73.</Note>
      </div>,
    ],
    scene: (beat) => <IndexScene beat={beat} />,
  },
  {
    eyebrow: "comparar alternativas",
    title: "¿Es firme el ganador?",
    say: "Si el ganador cambia al mover un poco los pesos, la decisión no está clara.",
    steps: [
      <p key="a">Una <strong>matriz de decisión</strong> puntúa cada opción y multiplica por el peso de cada criterio. Aquí manda el coste y gana la bomba A.</p>,
      <p key="b">Con pesos más repartidos gana la B. Antes de decidir, conviene probar <strong>otros pesos</strong> y explicar por qué se eligen.</p>,
    ],
    scene: (beat) => <MatrixScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "índice de circularidad",
  title: "Una lavadora que vuelve",
  say: "Las flechas muestran por dónde entra el material y por dónde se pierde.",
  pista: "Empieza por la vida útil: divide el efecto de todo lo demás.",
  lead: <>Consigue un índice de circularidad de 0,78 o más con 75&nbsp;€ de coste extra por lavadora, como máximo.</>,
  hint: "Reciclado: 30 %, 10 €; 60 %, 30 €. Recuperado: 50 %, 15 €; 90 %, 40 €. Vida: 15 años, 20 €; 20 años, 30 €.",
  action: "Calcular el índice",
  scene: (state, change) => <WasherScene state={state} change={change} />,
};

export default function L31Circular() {
  return <Leccion2 id="tec2b-31" title="Economía circular y elección de alternativas tecnológicas" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { inn: 3, out: 3, life: 3 })} check={checkWasher} hojas={HOJAS} reto={RETO} />;
}
