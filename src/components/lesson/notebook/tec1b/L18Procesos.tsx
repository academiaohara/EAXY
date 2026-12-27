"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Chip, Lienzo, T, index } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja, type Tone } from "./proyecto";

/** Tecnología e Ingeniería I · 02 Materiales · 10. Procesos de fabricación industrial. */

export const PROCESSES = [
  { name: "CNC", fixed: 100, unit: 40, fine: true },
  { name: "arena", fixed: 600, unit: 15, fine: false },
  { name: "inyección", fixed: 12000, unit: 3, fine: false },
] as const;
export const REWORK = 6;
export const ORDERS = [
  { name: "10 prototipos", count: 10, fine: false },
  { name: "400 soportes, a ±0,05 mm", count: 400, fine: true },
  { name: "5000 tapas", count: 5000, fine: false },
] as const;
export type Plan = { proc: number[]; fine: boolean[] };
export const costOf = (order: number, proc: number, rework: boolean) => PROCESSES[proc].fixed + ORDERS[order].count * (PROCESSES[proc].unit + (rework ? REWORK : 0));
export const euros = (v: number) => (v >= 10000 ? `${Math.floor(v / 1000)}\u202f${String(v % 1000).padStart(3, "0")} €` : `${v} €`);
const precise = (o: number, p: Plan) => !ORDERS[o].fine || PROCESSES[p.proc[o]].fine || p.fine[o];
/** Coste mínimo de un pedido entre las opciones que cumplen su tolerancia. */
export const bestOf = (o: number) =>
  Math.min(...PROCESSES.flatMap((_, k) => [false, true].filter((r) => precise(o, { proc: [k, k, k], fine: [r, r, r] })).map((r) => costOf(o, k, r))));

/** Estado de un pedido: vacío, fuera de tolerancia, caro o bien. */
export const verdict = (o: number, p: Plan) => (p.proc[o] < 0 ? "vacío" : !precise(o, p) ? "tolerancia" : costOf(o, p.proc[o], p.fine[o]) > bestOf(o) ? "caro" : "bien");

export function checkPlan(p: Plan) {
  const v = ORDERS.map((_, o) => verdict(o, p));
  if (v.includes("vacío")) return { ok: false, message: `Falta elegir proceso para el pedido de ${ORDERS[v.indexOf("vacío")].count} piezas.` };
  if (v.includes("tolerancia")) return { ok: false, message: "Los 400 soportes no cumplen ±0,05 mm. La pieza colada sale con menos precisión y hay que repasarla." };
  const o = v.indexOf("caro");
  if (o < 0) return { ok: true, message: "Los tres pedidos salen al menor coste posible. Con pocas piezas manda el coste fijo y con muchas, el de cada pieza." };
  const { count } = ORDERS[o];
  const { fixed } = PROCESSES[p.proc[o]];
  if (p.fine[o] && !ORDERS[o].fine) return { ok: false, message: `El pedido de ${count} piezas no exige precisión. El repaso cuesta ${euros(count * REWORK)} y no hace falta.` };
  if (p.fine[o] && PROCESSES[p.proc[o]].fine) return { ok: false, message: "El CNC ya sale con ±0,05 mm. No hace falta repasar sus piezas." };
  return { ok: false, message: `El pedido de ${count} piezas se puede hacer más barato. Ahora cada una carga con ${String(Math.round((fixed / count) * 100) / 100).replace(".", ",")} € de coste fijo.` };
}

type State = Plan & { checked: boolean };
const INITIAL: State = { proc: [-1, -1, -1], fine: [false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { proc: [0, 1, 2].map((k) => index(s.proc?.[k], 3, -1)), fine: [0, 1, 2].map((k) => s.fine?.[k] === true), checked: s.checked === true };
};

function WaysScene({ beat }: { beat: number }) {
  const rows: [string, string, Tone][] = [
    ["conformado", "colar, forjar, laminar", "blue"],
    ["mecanizado", "tornear, fresar, taladrar", "warn"],
    ["unión", "soldar, atornillar, pegar", "ok"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Conformado y mecanizado" : "Conformado, mecanizado y unión"}>
      {() =>
        rows.slice(0, beat === 0 ? 2 : 3).map(([a, b, tone], k) => (
          <g key={a}>
            <Caja x={20} y={26 + k * 96} w={172} h={66} text={a} tone={tone} size={21} />
            <T x={214} y={65 + k * 96} size={19} bold anchor="start">
              {b}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function ShareScene({ beat }: { beat: number }) {
  const rows = [
    [50, 50, "50 piezas"],
    [500, 5, "500 piezas"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Con 50 piezas, cada una paga 50 euros de molde" : "Con 500 piezas, cada una paga 5 euros de molde"}>
      {() => (
        <>
          <T x={30} y={42} size={18} bold anchor="start" color={TPAL.muted}>
            coste de cada pieza
          </T>
          {rows.slice(0, beat + 1).map(([count, share, text], k) => (
            <g key={count}>
              <T x={30} y={90 + k * 110} size={18} bold anchor="start">
                {text}
              </T>
              <rect x={30} y={102 + k * 110} width={share * 5} height={44} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
              <rect x={30 + share * 5} y={102 + k * 110} width={30} height={44} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
              <T x={74 + share * 5} y={131 + k * 110} size={21} bold anchor="start">
                {`${share + 6} €`}
              </T>
            </g>
          ))}
          <rect x={250} y={286} width={16} height={16} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} />
          <T x={274} y={300} size={16} anchor="start">
            molde
          </T>
          <rect x={346} y={286} width={16} height={16} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2} />
          <T x={370} y={300} size={16} anchor="start">
            material
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CrossScene({ beat }: { beat: number }) {
  const px = (c: number) => q(60 + c * 9.4);
  const py = (e: number) => q(262 - e * 0.13);
  return (
    <Lienzo label={beat === 0 ? "El coste del CNC sube rápido con el número de piezas" : "A partir de 20 piezas la arena sale más barata"}>
      {() => (
        <>
          <path d="M60,24 V262 H450" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
          <T x={72} y={34} size={16} bold anchor="start">
            coste total
          </T>
          <T x={450} y={308} size={16} bold anchor="end">
            piezas
          </T>
          <path d={`M60,${py(100)} L${px(38)},${py(1620)}`} stroke={TPAL.warn} strokeWidth={4.5} />
          <T x={px(36)} y={py(1720)} size={18} bold color={TPAL.warn}>
            CNC
          </T>
          {beat >= 1 && (
            <g>
              <path d={`M60,${py(600)} L${px(38)},${py(1170)}`} stroke={TPAL.blueprint} strokeWidth={4.5} />
              <T x={px(36)} y={py(920)} size={18} bold color={TPAL.blueprint}>
                arena
              </T>
              <path d={`M${px(20)},${py(900)} V262`} stroke={TPAL.muted} strokeWidth={2} strokeDasharray="6 5" />
              <circle cx={px(20)} cy={py(900)} r={8} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
              <T x={px(20)} y={286} size={18} bold>
                20
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function OrdersScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { proc, fine, checked } = state;
  return (
    <Lienzo label={`Procesos elegidos: ${proc.map((p) => (p < 0 ? "ninguno" : PROCESSES[p].name)).join("; ")}`}>
      {() => (
        <>
          <Caption x={14} y={22} text="Tarifas" />
          {[
            ["CNC", "100 € + 40 € por pieza", "±0,05 mm"],
            ["arena", "600 € + 15 € por pieza", "±0,8 mm"],
            ["inyección", "12\u202f000 € + 3 € por pieza", "±0,2 mm"],
            ["repasar", "6 € más por pieza", "±0,05 mm"],
          ].map(([a, b, c], k) => (
            <g key={a}>
              <T x={14} y={42 + k * 19} size={13} bold anchor="start">
                {a}
              </T>
              <T x={110} y={42 + k * 19} size={13} anchor="start">
                {b}
              </T>
              <T x={330} y={42 + k * 19} size={13} anchor="start" color={TPAL.muted}>
                {c}
              </T>
            </g>
          ))}
          {ORDERS.map((o, k) => {
            const y = 116 + k * 66;
            const v = verdict(k, state);
            const good = v === "bien";
            return (
              <g key={o.name}>
                <rect x={10} y={y} width={460} height={60} rx={8} fill={checked ? (good ? TPAL.okSoft : TPAL.warnSoft) : TPAL.panel} stroke={checked ? (good ? TPAL.ok : TPAL.warn) : TPAL.panelBorder} strokeWidth={1.6} />
                <T x={22} y={y + 19} size={13.5} bold anchor="start">
                  {o.name}
                </T>
                {checked && (
                  <T x={458} y={y + 19} size={13.5} bold anchor="end" color={good ? TPAL.ok : TPAL.warn}>
                    {v === "vacío" ? "sin proceso" : `${euros(costOf(k, proc[k], fine[k]))}; ${v === "tolerancia" ? "sin precisión" : v === "caro" ? "se puede bajar" : "mínimo"}`}
                  </T>
                )}
                {PROCESSES.map((p, i) => (
                  <Chip key={p.name} x={22 + i * 100} y={y + 28} w={94} text={p.name} label={`pedido ${k + 1}: ${p.name}`} active={proc[k] === i} onPress={() => change({ proc: proc.map((a, j) => (j === k ? i : a)) })} />
                ))}
                <Chip x={346} y={y + 28} w={112} text="+ repasar" label={`pedido ${k + 1}: repasar`} active={fine[k]} onPress={() => change({ fine: fine.map((a, j) => (j === k ? !a : a)) })} />
              </g>
            );
          })}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "procesos",
    title: "Tres maneras de dar forma",
    say: "Una pieza suele pasar por varias: se cuela, se mecaniza donde hace falta y se atornilla.",
    doubt: ["¿Qué unión conviene?", "Si la pieza se va a reparar o reciclar, mejor una unión que se desmonte, como un tornillo. La soldadura y el pegado son permanentes."],
    steps: [
      <p key="a">El <strong>conformado</strong> da forma sin arrancar material. El <strong>mecanizado</strong> quita viruta de un bloque y sale más preciso.</p>,
      <p key="b">La <strong>unión</strong> junta piezas ya hechas, de forma permanente o desmontable.</p>,
    ],
    scene: (beat) => <WaysScene beat={beat} />,
  },
  {
    eyebrow: "costes",
    title: "El molde se reparte",
    say: "El molde cuesta lo mismo hagas 50 piezas o 500. Cambia entre cuántas lo pagas.",
    steps: [
      <p key="a">Un molde de 2500&nbsp;€ es un <strong>coste fijo</strong>. Con 50 piezas, cada una carga con 50&nbsp;€, más 6&nbsp;€ de material.</p>,
      <div key="b">
        <p>Con 500 piezas la parte del molde baja a 5&nbsp;€.</p>
        <Formula tex={String.raw`\frac{2500}{500} + 6 = 11\ \text{€ por pieza}`} />
      </div>,
    ],
    scene: (beat) => <ShareScene beat={beat} />,
  },
  {
    eyebrow: "tirada",
    title: "Dónde se cruzan",
    say: "Antes del cruce conviene no pagar molde. Después, sí.",
    steps: [
      <p key="a">El <strong>CNC</strong> mecaniza sin molde. Cuesta poco empezar, pero cada pieza sale cara.</p>,
      <div key="b">
        <p>Colar en <strong>arena</strong> pide un modelo de 600&nbsp;€, y luego cada pieza cuesta menos.</p>
        <Formula tex={String.raw`100 + 40N = 600 + 15N \;\rightarrow\; N = 20`} />
        <Note tone="blue">Con más de 20 piezas gana la arena.</Note>
      </div>,
    ],
    scene: (beat) => <CrossScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "tres pedidos",
  title: "Un proceso para cada pedido",
  say: "Multiplica antes de decidir. El más barato por pieza no siempre gana.",
  pista: "En los soportes compara tres cuentas: CNC, arena repasada e inyección repasada. Solo valen las opciones que llegan a ±0,05 mm.",
  lead: <>Elige cómo fabricar cada pedido de piezas de aluminio al menor coste posible. Solo los soportes exigen precisión.</>,
  hint: "«Repasar» es mecanizar las zonas importantes de una pieza ya colada. Las tarifas son un ejemplo.",
  action: "Pedir presupuesto",
  scene: (state, change) => <OrdersScene state={state} change={change} />,
};

export default function L18Procesos() {
  return <Leccion id="tec1b-18" title="Procesos de fabricación" initial={INITIAL} validate={validate} check={checkPlan} hojas={HOJAS} reto={RETO} />;
}
