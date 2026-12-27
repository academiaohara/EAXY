"use client";

import { Formula } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { leer } from "./automatica";
import { Ejes, at, type Marco } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";
import { Barras, Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 4. Impacto ambiental de materiales y productos. */

export const CUPS = ["cartón", "plástico", "acero"] as const;
/** Gramos de CO₂ al fabricar un vaso. */
export const MAKE = [14, 60, 900] as const;
/** Fianza en € y usos medios de cada vaso antes de perderse. */
export const DEPOSIT = [0, 1, 5] as const;
export const USES = [2, 10, 30] as const;
/** Gramos de CO₂ al lavar un vaso: en el recinto o a 200 km. */
export const WASH = [2, 9] as const;
export const LIMIT = 10;
export type Cup = { cup: number; deposit: number; wash: number };

export const uses = (c: Cup) => (c.cup === 0 ? 1 : USES[c.deposit]);
export const perDrink = (c: Cup) => {
  const make = MAKE[c.cup] / uses(c);
  const wash = c.cup === 0 ? 0 : WASH[c.wash];
  return { make, wash, total: make + wash };
};

export function checkCup(c: Cup) {
  const { make, total } = perDrink(c);
  if (c.cup === 0) return { ok: false, message: "Cada vaso de cartón se usa una vez, así que cada bebida carga con los 14 g enteros. Ni la fianza ni el lavado cambian eso." };
  if (c.cup === 2) return { ok: false, message: `Fabricar un vaso de acero emite 900 g. Repartidos entre ${USES[c.deposit]} usos, son ${n(make, 0)} g por bebida: se pierde mucho antes de compensar.` };
  if (c.deposit === 0) return { ok: false, message: `Sin fianza, la mitad no vuelve y cada vaso se usa 2 veces. Fabricarlo pesa 30 g en cada bebida.` };
  if (c.deposit === 2) return { ok: false, message: "Con 5 € vuelven casi todos, pero un grupo de cuatro adelanta 20 € solo en vasos. La gente protesta en la barra." };
  if (total > LIMIT) return { ok: false, message: `Los vasos vuelven, pero viajan 200 km para lavarse. El lavado emite 9 g y el total sube a ${n(total, 0)}.` };
  return { ok: true, message: `Cada vaso se usa 10 veces y se lava allí mismo: ${n(make)} g de fabricarlo y 2 de lavarlo. En total, ${n(total)} g por bebida.` };
}

type State = Cup & { checked: boolean };
const INITIAL: State = { cup: 2, deposit: 0, wash: 1, checked: false };

function PhasesScene({ beat }: { beat: number }) {
  const p = [
    ["extraer", "minería, agua"],
    ["fabricar", "humos, residuos"],
    ["transportar", "gasóleo"],
    ["usar", "electricidad"],
    ["desechar", "vertidos"],
  ];
  return (
    <Lienzo label={beat === 0 ? "Las cinco fases de la vida de un producto" : "Cada fase deja su propio impacto"}>
      {() =>
        p.map(([t, d], k) => (
          <g key={t}>
            <Caja x={70} y={24 + k * 56} w={150} h={40} text={t} size={20} tone={k === 3 ? "ok" : "blue"} />
            {k < 4 && <path d={`M145,${65 + k * 56} v9 m-5,-4 l5,5 l5,-5`} fill="none" stroke={TPAL.ink} strokeWidth={2} pointerEvents="none" />}
            {beat >= 1 && (
              <T x={244} y={51 + k * 56} size={20} color={TPAL.warn} anchor="start">
                {d}
              </T>
            )}
          </g>
        ))
      }
    </Lienzo>
  );
}

function ReachScene({ beat }: { beat: number }) {
  const cols = [
    ["local", ["ruido", "polvo", "vertido a un río"], TPAL.copperMid],
    ["global", ["cambio climático", "menos especies", "recursos agotados"], TPAL.blueprint],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Impactos locales" : "Impactos locales y globales"}>
      {() =>
        cols.slice(0, beat + 1).map(([t, items, c], k) => (
          <g key={t}>
            <T x={34 + k * 226} y={78} size={24} bold color={c} anchor="start">
              {t}
            </T>
            <path d={`M${34 + k * 226},90 h184`} stroke={c} strokeWidth={2.4} />
            {items.map((s, i) => (
              <T key={s} x={34 + k * 226} y={130 + i * 46} size={20} anchor="start">
                {s}
              </T>
            ))}
          </g>
        ))
      }
    </Lienzo>
  );
}

const M: Marco = { x: 90, y: 246, w: 330, h: 180, xMax: 40, yMax: 3 };
function EvenScene({ beat }: { beat: number }) {
  const [x, y] = at(M, 20, 1.6);
  return (
    <Lienzo label={beat === 0 ? "Una botella de acero emite más al principio" : "A los veinte usos la botella de acero compensa"}>
      {() => (
        <>
          <Ejes m={M} xs={[0, 10, 20, 30, 40]} ys={[0, 1, 2, 3]} xName="usos" yName="kg de CO₂" size={16} />
          <g pointerEvents="none">
            <path d={`M${at(M, 0, 0).join(",")} L${at(M, 36, 2.88).join(",")}`} stroke={TPAL.warn} strokeWidth={3.2} />
            <path d={`M${at(M, 0, 1.6).join(",")} H${M.x + M.w}`} stroke={TPAL.blueprint} strokeWidth={3.2} />
            {beat >= 1 && <path d={`M${x},${y} V${M.y}`} stroke={TPAL.ok} strokeWidth={2} strokeDasharray="6 5" />}
            {beat >= 1 && <circle cx={x} cy={y} r={7} fill={TPAL.ok} />}
          </g>
          <T x={104} y={y - 10} size={18} bold color={TPAL.blueprint} anchor="start">
            una de acero
          </T>
          <T x={at(M, 32, 0)[0] - 10} y={at(M, 0, 2.75)[1]} size={18} bold color={TPAL.warn} anchor="end">
            de usar y tirar
          </T>
          {beat >= 1 && (
            <T x={x + 14} y={y + 34} size={18} bold color={TPAL.ok} anchor="start">
              desde 20, compensa
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CupScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cup, deposit, wash, checked } = state;
  const r = perDrink(state);
  const ok = checkCup(state).ok;
  const color = [TPAL.copperLight, TPAL.waterSoft, TPAL.steelMid][cup];
  return (
    <Lienzo label={`Vaso de ${CUPS[cup]} con ${DEPOSIT[deposit]} euros de fianza, lavado ${wash ? "a 200 kilómetros" : "en el recinto"}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Los vasos de un festival" />
          <g pointerEvents="none">
            <path d="M34,52 H98 L88,140 H44 Z" fill={color} stroke={TPAL.steelStroke} strokeWidth={2.6} strokeLinejoin="round" />
            <path d="M37,72 H95" stroke={TPAL.steelStroke} strokeWidth={1.6} />
          </g>
          <T x={66} y={164} size={17} bold>
            {CUPS[cup]}
          </T>
          <T x={118} y={72} size={16} anchor="start">
            {`fabricarlo: ${MAKE[cup]} g`}
          </T>
          <T x={118} y={98} size={16} anchor="start">
            {cup === 0 ? "se usa 1 vez" : `se usa ${uses(state)} veces`}
          </T>
          <T x={118} y={124} size={16} anchor="start">
            {cup === 0 ? "no se lava" : `lavarlo: ${WASH[wash]} g`}
          </T>
          <T x={14} y={200} size={14.5} bold anchor="start">
            gramos de CO₂ por bebida
          </T>
          <Barras x={76} y={214} w={120} max={40} h={18} gap={28} size={15} limit={LIMIT} rows={[["fabricar", checked ? r.make : 0, checked ? n(r.make) : "?", TPAL.blueprint], ["lavar", checked ? r.wash : 0, checked ? n(r.wash) : "?", TPAL.water], ["total", checked ? r.total : 0, checked ? n(r.total) : "?", r.total <= LIMIT ? TPAL.ok : TPAL.warn]]} />
          <Mandos
            filas={[
              ["Material del vaso", "vaso", CUPS, cup, (k) => change({ cup: k })],
              ["Fianza", "fianza", DEPOSIT.map((v) => (v ? `${v} €` : "nada")), deposit, (k) => change({ deposit: k })],
              ["Se lavan", "lavado", ["allí mismo", "a 200 km"], wash, (k) => change({ wash: k })],
            ]}
            title="Al acabar el festival"
            rows={[
              ["10 g o menos", checked ? `${n(r.total)} g` : "sin probar", mark(checked, r.total <= LIMIT)],
              ["fianza asumible", checked ? (deposit === 2 ? "quejas" : "sí") : "sin probar", mark(checked, deposit !== 2)],
            ]}
            badge={checked ? (ok ? "brindis limpio" : "no compensa") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ciclo de vida",
    title: "Antes y después de usarlo",
    say: "Cuando estrenas un aparato, una parte de su impacto ya ha ocurrido.",
    steps: [
      <p key="a">Un producto tiene una vida entera: se extraen materiales, se fabrica, se transporta, se usa y se desecha.</p>,
      <p key="b">Cada fase deja un <strong>impacto</strong>. Mirar solo el uso esconde los demás.</p>,
    ],
    scene: (beat) => <PhasesScene beat={beat} />,
  },
  {
    eyebrow: "alcance",
    title: "Aquí o en todo el planeta",
    say: "El CO₂ se mezcla en el aire: da igual en qué país se emita.",
    steps: [
      <p key="a">Un impacto <strong>local</strong> lo sufren quienes viven cerca. Alejar la fábrica lo traslada a otros.</p>,
      <p key="b">Uno <strong>global</strong> afecta a todos. El caso más claro son los gases de efecto invernadero.</p>,
    ],
    scene: (beat) => <ReachScene beat={beat} />,
  },
  {
    eyebrow: "reutilizar",
    title: "Cuándo compensa",
    say: "Un producto reutilizable que se queda en el cajón es el peor de todos.",
    doubt: ["¿Y si hay que lavarla?", "Cada lavado suma un poco. La recta azul dejaría de ser horizontal y el cruce se iría más a la derecha."],
    steps: [
      <p key="a">Fabricar una botella de acero emite 1,6&nbsp;kg de CO₂. Cada botella de plástico, 0,08.</p>,
      <div key="b">
        <p>Las dos se igualan a los 20 usos. A partir de ahí gana la de acero.</p>
        <Formula tex={String.raw`\frac{1{,}6}{0{,}08} = 20`} />
      </div>,
    ],
    scene: (beat) => <EvenScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un festival",
  title: "El vaso que vuelve",
  say: "El vaso más resistente no siempre es el mejor. Depende de cuántas veces vuelva.",
  pista: "Divide lo que emite fabricar el vaso entre las veces que se usa y suma el lavado.",
  lead: <>Consigue que cada bebida emita 10&nbsp;g de CO₂ o menos por culpa del vaso.</>,
  hint: "Elige el material, la fianza y dónde se lavan. La fianza decide cuántas veces vuelve cada vaso.",
  action: "Celebrar el festival",
  scene: (state, change) => <CupScene state={state} change={change} />,
};

export default function L63Impacto() {
  return <Leccion id="tec1b-63" title="Impacto ambiental de los productos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { cup: 3, deposit: 3, wash: 2 })} check={checkCup} hojas={HOJAS} reto={RETO} />;
}
