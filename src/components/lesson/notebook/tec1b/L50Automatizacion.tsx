"use client";

import { Note } from "../primitives";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Pliego, leer } from "./automatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 06 Sistemas automáticos · 1. Fundamentos de la automatización. */

export const MODES = [
  { name: "manual", fixed: 0, unit: 9 },
  { name: "semi", fixed: 3000, unit: 3 },
  { name: "automática", fixed: 15000, unit: 0.5 },
] as const;
export const ORDERS = [
  { name: "a medida", qty: 40 },
  { name: "de deporte", qty: 2000 },
  { name: "de sol", qty: 60000 },
] as const;
export const BUDGET = 55000;
export type Plan = { a: number; b: number; c: number };

const euros = (v: number) => `${n(v, 0).replace(/\B(?=(\d{3})+(?!\d))/g, v >= 10000 ? "\u202f" : "")} €`;
export const cost = (order: number, mode: number) => MODES[mode].fixed + MODES[mode].unit * ORDERS[order].qty;
export const costs = (p: Plan) => [cost(0, p.a), cost(1, p.b), cost(2, p.c)];

export function checkPlan(p: Plan) {
  const all = costs(p);
  const sum = all.reduce((x, y) => x + y, 0);
  if (sum <= BUDGET) return { ok: true, message: `Las tres suman ${euros(sum)} al mes. Con pocas piezas gana la mano; con muchas, el gasto de la máquina se reparte entre todas.` };
  if (p.c === 0) return { ok: false, message: `Hacer a mano 60 000 gafas de sol cuesta ${euros(all[2])}. Con tantas piezas iguales, lo que pesa es el coste de cada una.` };
  if (p.a > 0) return { ok: false, message: `Las 40 gafas a medida salen a ${euros(all[0] / 40)} cada una. Son pocas para repartir el gasto fijo de la máquina.` };
  if (p.c === 1) return { ok: false, message: `Las gafas de sol cuestan ${euros(all[2])}. Compara los 3 € por pieza con los 0,50 € de la línea automática.` };
  return { ok: false, message: `Las gafas de deporte cuestan ${euros(all[1])}. Prueba las otras formas: 2000 piezas es una cantidad intermedia.` };
}

type State = Plan & { checked: boolean };
const INITIAL: State = { a: 2, b: 0, c: 0, checked: false };

function ModesScene({ beat }: { beat: number }) {
  const rows = [
    ["manual", "mueve y decide la persona", "taladro de mano", "blue"],
    ["semiautomático", "la máquina mueve; tú decides", "lavadora", "accent"],
    ["automático", "la máquina mueve y decide", "termostato", "ok"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "En el trabajo manual la persona mueve y decide" : "Tres niveles: manual, semiautomático y automático"}>
      {() =>
        rows.slice(0, beat === 0 ? 1 : 3).map(([t, d, ex, tone], k) => (
          <g key={t}>
            <Caja x={16} y={38 + k * 88} w={164} h={56} text={t} tone={tone} size={21} />
            <T x={198} y={61 + k * 88} size={19} bold anchor="start">
              {d}
            </T>
            <T x={198} y={85 + k * 88} size={17} anchor="start" color={TPAL.muted}>
              {ex}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function CostScene({ beat }: { beat: number }) {
  const X = (v: number) => 60 + v * 0.09;
  const Y = (v: number) => 268 - v * 0.0135;
  return (
    <Lienzo label={beat === 0 ? "El coste a mano crece deprisa; el de la máquina empieza alto y crece despacio" : "A partir de 2000 piezas la máquina sale más barata"}>
      {() => (
        <g pointerEvents="none">
          <path d="M60,40 V268 H450" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
          <T x={60} y={28} size={17}>
            coste
          </T>
          <T x={450} y={290} size={17} anchor="end">
            piezas
          </T>
          <path d={`M${X(0)},${Y(0)} L${X(4000)},${Y(16000)}`} stroke={TPAL.warn} strokeWidth={3} />
          <path d={`M${X(0)},${Y(6000)} L${X(4000)},${Y(10000)}`} stroke={TPAL.blueprint} strokeWidth={3} />
          <T x={330} y={72} size={18} bold color={TPAL.warn} anchor="end">
            a mano: 4 € cada una
          </T>
          <T x={236} y={204} size={18} bold color={TPAL.blueprint} anchor="start">
            {beat === 0 ? "con máquina: 1 € cada una" : ""}
          </T>
          <T x={72} y={167} size={17} bold color={TPAL.blueprint} anchor="start">
            6000 €
          </T>
          {beat >= 1 && (
            <g>
              <path d={`M${X(2000)},${Y(8000)} V268`} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="6 5" />
              <circle cx={X(2000)} cy={Y(8000)} r={6} fill={TPAL.ok} />
              <T x={X(2000)} y={290} size={19} bold color={TPAL.ok}>
                2000
              </T>
              <T x={252} y={232} size={18} bold color={TPAL.ok} anchor="start">
                compensa la máquina
              </T>
            </g>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function RiskScene({ beat }: { beat: number }) {
  const cols = [
    ["se gana", ["piezas iguales", "trabajo sin descanso", "menos tareas peligrosas"], TPAL.ok],
    ["se arriesga", ["mucho dinero al empezar", "averías que paran todo", "empleos que cambian"], TPAL.warn],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Ventajas de automatizar" : "Ventajas y riesgos de automatizar"}>
      {() =>
        cols.slice(0, beat + 1).map(([t, items, c], k) => (
          <g key={t}>
            <T x={24 + k * 232} y={74} size={23} bold color={c} anchor="start">
              {t}
            </T>
            <path d={`M${24 + k * 232},86 h196`} stroke={c} strokeWidth={2.4} />
            {items.map((s, i) => (
              <T key={s} x={24 + k * 232} y={124 + i * 44} size={18.5} anchor="start">
                {s}
              </T>
            ))}
          </g>
        ))
      }
    </Lienzo>
  );
}

const TINT = ["#ffffff", "#bfdbfe", "#475569"] as const;

function ShopScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const pick = [state.a, state.b, state.c];
  const all = costs(state);
  const sum = all.reduce((x, y) => x + y, 0);
  const ok = checkPlan(state).ok;
  const keys = ["a", "b", "c"] as const;
  return (
    <Lienzo label={`Gafas a medida: ${MODES[pick[0]].name}; de deporte: ${MODES[pick[1]].name}; de sol: ${MODES[pick[2]].name}`}>
      {() => (
        <>
          {ORDERS.map((o, k) => (
            <g key={o.name}>
              <g pointerEvents="none" fill={TINT[k]} stroke={TPAL.ink} strokeWidth={2.2} strokeLinejoin="round">
                <rect x={14} y={24 + k * 58} width={24} height={17} rx={k === 1 ? 8 : 5} />
                <rect x={46} y={24 + k * 58} width={24} height={17} rx={k === 1 ? 8 : 5} />
                <path d={`M38,${30 + k * 58} q4,-4 8,0`} fill="none" />
              </g>
              <T x={82} y={30 + k * 58} size={15} bold anchor="start">
                {o.name}
              </T>
              <T x={82} y={47 + k * 58} size={14} anchor="start" color={TPAL.muted}>
                {`${euros(o.qty).slice(0, -2)} al mes`}
              </T>
              <Fila x={176} w={214} y={20 + k * 58} title="Fabricación" options={MODES.map((m) => m.name)} active={pick[k]} name={o.name} onPick={(m) => change({ [keys[k]]: m })} />
              <T x={468} y={43 + k * 58} size={14} bold anchor="end" color={state.checked ? TPAL.ink : TPAL.muted}>
                {state.checked ? euros(all[k]) : "?"}
              </T>
            </g>
          ))}
          <Caption x={14} y={208} text="Lo que cuesta cada forma" />
          {["manual: 9 € por pieza", "semi: 3000 € y 3 € por pieza", "automática: 15 000 € y 0,50 € por pieza"].map((s, k) => (
            <T key={s} x={14} y={228 + k * 21} size={15} anchor="start">
              {s}
            </T>
          ))}
          <Pliego x={262} y={216} w={206} rows={[["hasta 55 000 € al mes", state.checked ? euros(sum) : "sin probar", mark(state.checked, ok)]]} />
          {state.checked && <Badge x={365} y={262} text={ok ? "taller en marcha" : "sale demasiado caro"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "niveles",
    title: "Quién mueve y quién decide",
    say: "Fíjate en dos cosas: quién hace la fuerza y quién toma la decisión.",
    doubt: ["¿Una lavadora no es automática?", "Lava sola, pero tú eliges el programa, la cargas y la vacías. Por eso se considera semiautomática."],
    steps: [
      <p key="a">Con una herramienta <strong>manual</strong>, la persona pone la fuerza y toma las decisiones.</p>,
      <p key="b">Un sistema <strong>automático</strong> mide, decide y actúa sin que nadie esté pendiente. El semiautomático se queda a medias.</p>,
    ],
    scene: (beat) => <ModesScene beat={beat} />,
  },
  {
    eyebrow: "coste",
    title: "El gasto se reparte",
    say: "La máquina se paga una vez. Cuantas más piezas hace, menos toca a cada una.",
    steps: [
      <p key="a">A mano casi no hay gasto inicial, pero cada pieza cuesta más. La máquina tiene un <strong>coste fijo</strong> y después cada pieza sale barata.</p>,
      <div key="b">
        <p>Se cruzan cuando cuestan lo mismo.</p>
        <Note tone="purple">4 · 2000 = 6000 + 1 · 2000 = 8000 €</Note>
      </div>,
    ],
    scene: (beat) => <CostScene beat={beat} />,
  },
  {
    eyebrow: "decisión",
    title: "No siempre compensa",
    say: "El dinero no es lo único que cuenta. Un trabajo peligroso puede merecer una máquina aunque sea cara.",
    steps: [
      <p key="a">Una máquina repite igual la pieza uno y la diez mil, y puede trabajar donde una persona correría peligro.</p>,
      <p key="b">También falla de forma automática. Hay que prever su mantenimiento y cómo se detiene.</p>,
    ],
    scene: (beat) => <RiskScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un taller de gafas",
  title: "Una forma para cada encargo",
  say: "Multiplica el coste de cada pieza por las que se hacen y suma el gasto fijo.",
  pista: "Empieza por los extremos: 40 piezas y 60 000 piezas. ¿Cuál reparte bien 15 000 €?",
  lead: <>Fabrica los tres modelos sin gastar más de 55&nbsp;000&nbsp;€ al mes.</>,
  hint: "Elige cómo se fabrica cada modelo. El coste de cada uno aparece al probar.",
  action: "Calcular el mes",
  scene: (state, change) => <ShopScene state={state} change={change} />,
};

export default function L50Automatizacion() {
  return <Leccion id="tec1b-50" title="Fundamentos de la automatización" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { a: 3, b: 3, c: 3 })} check={checkPlan} hojas={HOJAS} reto={RETO} />;
}
