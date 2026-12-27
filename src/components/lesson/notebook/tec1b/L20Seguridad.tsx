"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Persona } from "../tec4/sostenible";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 02 Materiales · 12. Seguridad, residuos y sostenibilidad industrial. */

export const MEASURES = [
  { name: "cabina en la prensa", cost: 600, press: 20, comp: 0 },
  { name: "compresor fuera", cost: 300, press: 0, comp: 25 },
  { name: "panel absorbente", cost: 400, press: 5, comp: 5 },
  { name: "tapones", cost: 30, press: 0, comp: 0 },
] as const;
export const LIMIT = 80;
export const BUDGET = 1000;
/** Nivel conjunto (dB) de varias fuentes: se suman las potencias, no los decibelios. */
export const total = (levels: readonly number[]) => 10 * Math.log10(levels.reduce((s, l) => s + 10 ** (l / 10), 0));
export function noise(on: readonly boolean[]) {
  const cut = (key: "press" | "comp") => MEASURES.reduce((s, m, k) => s + (on[k] ? m[key] : 0), 0);
  const press = 96 - cut("press");
  const comp = 90 - cut("comp");
  return { press, comp, room: total([press, comp]) };
}
export const spent = (on: readonly boolean[]) => MEASURES.reduce((s, m, k) => s + (on[k] ? m.cost : 0), 0);

export function checkNoise(on: readonly boolean[]) {
  const r = noise(on);
  const db = n(r.room, 0);
  if (r.room > LIMIT) {
    if (on[3]) return { ok: false, message: `En la nave sigue habiendo ${db} dB. Los tapones protegen a quien los lleva bien puestos, pero no quitan el ruido. Actúa antes sobre las máquinas.` };
    if (on[0] && !on[1]) return { ok: false, message: `Has callado la prensa y quedan ${db} dB. Ahora manda el compresor, que antes quedaba tapado.` };
    if (on[1] && !on[0]) return { ok: false, message: `Sin el compresor quedan ${db} dB. La prensa es la fuente más fuerte y sigue igual.` };
    return { ok: false, message: `En el puesto hay ${db} dB y el objetivo es 80.` };
  }
  if (spent(on) > BUDGET) return { ok: false, message: `Se queda en ${db} dB, pero cuesta ${spent(on)} €. Quita la medida que menos aporta.` };
  return { ok: true, message: `Quedan ${db} dB por ${spent(on)} €. Has actuado sobre las dos fuentes, y todas las personas de la nave están protegidas.` };
}

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: [false, false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { on: MEASURES.map((_, k) => Array.isArray(s.on) && s.on[k] === true), checked: s.checked === true };
};

function RecycleScene({ beat }: { beat: number }) {
  const rows = [
    ["del mineral", 170, TPAL.warn, TPAL.warnSoft],
    ["mitad y mitad", 89.5, TPAL.accent, TPAL.accentSoft],
    ["reciclado", 9, TPAL.ok, TPAL.okSoft],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Energía para obtener un kilo de aluminio, del mineral y reciclado" : "Con la mitad reciclada, 89,5 megajulios por kilo"}>
      {() =>
        rows.map(([name, v, color, soft], k) =>
          beat === 0 && k === 1 ? null : (
            <g key={name}>
              <T x={30} y={48 + k * 96} size={18} bold anchor="start">
                {name}
              </T>
              <rect x={30} y={58 + k * 96} width={q(v * 1.75)} height={40} fill={soft} stroke={color} strokeWidth={2.4} />
              <T x={42 + v * 1.75} y={85 + k * 96} size={20} bold anchor="start" color={color}>
                {`${n(v)} MJ`}
              </T>
            </g>
          ),
        )
      }
    </Lienzo>
  );
}

function OrderScene({ beat }: { beat: number }) {
  const rows = [
    ["1. eliminar", "un disolvente menos tóxico", "ok"],
    ["2. en el origen", "resguardo, extractor, cabina", "blue"],
    ["3. organizar", "formación, turnos, señales", "accent"],
    ["4. EPI", "guantes, gafas, tapones", "warn"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Primero eliminar y después actuar en el origen" : "Las cuatro barreras en orden"}>
      {() =>
        rows.slice(0, beat === 0 ? 2 : 4).map(([a, b, tone], k) => (
          <g key={a}>
            <Caja x={16} y={16 + k * 76} w={166} h={54} text={a} tone={tone} size={19} />
            <T x={204} y={50 + k * 76} size={18} bold anchor="start">
              {b}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function SumScene({ beat }: { beat: number }) {
  const rows = [
    ["90 dB", "90 dB", "93 dB"],
    ["90 dB", "70 dB", "90 dB"],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Dos máquinas de 90 decibelios suman 93" : "Una de 70 decibelios junto a otra de 90 no se nota"}>
      {() =>
        rows.slice(0, beat + 1).map(([a, b, c], k) => (
          <g key={b}>
            <Caja x={24} y={58 + k * 120} w={110} h={66} text={a} tone="blue" size={23} />
            <T x={158} y={99 + k * 120} size={28} bold>
              +
            </T>
            <Caja x={182} y={58 + k * 120} w={110} h={66} text={b} tone={k ? "plain" : "blue"} size={23} />
            <Flecha x1={304} y1={91 + k * 120} x2={338} y2={91 + k * 120} width={3} head={7} />
            <Caja x={348} y={58 + k * 120} w={110} h={66} text={c} tone="warn" size={23} />
          </g>
        ))
      }
    </Lienzo>
  );
}

function PlantScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { on, checked } = state;
  const r = noise(on);
  const ok = checked && checkNoise(on).ok;
  return (
    <Lienzo label={`Nave con ${MEASURES.filter((_, k) => on[k]).map((m) => m.name).join(", ") || "ninguna medida"}`}>
      {() => (
        <>
          <Caption x={12} y={26} text="La nave" />
          <path d="M12,224 V40 H190 V224" fill={TPAL.panel} stroke={TPAL.steelStroke} strokeWidth={3} />
          <path d="M6,224 H244" stroke={TPAL.ink} strokeWidth={2.6} />
          {on[2] && <path d="M20,46 H182" stroke={TPAL.woodDark} strokeWidth={9} strokeDasharray="14 4" />}
          <path d="M26,224 V136 H74 V152 H60 V196 H78 V224 Z" fill={TPAL.blueprint} stroke={TPAL.blueprintDark} strokeWidth={2} strokeLinejoin="round" />
          <rect x={62} y={152} width={12} height={26} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.6} />
          {on[0] && <rect x={18} y={122} width={68} height={102} rx={3} fill={TPAL.accentSoft} fillOpacity={0.55} stroke={TPAL.accent} strokeWidth={3} />}
          <T x={52} y={112} size={13} bold color={TPAL.blueprintDark}>
            {`prensa: ${r.press}`}
          </T>
          <Persona x={106} y={224} />
          {on[3] && <circle cx={113} cy={178} r={4} fill={TPAL.warn} stroke="#ffffff" strokeWidth={1.4} />}
          <g transform={`translate(${on[1] ? 218 : 160} 204)`}>
            <rect x={-20} y={-18} width={40} height={26} rx={10} fill="#e07b39" stroke={TPAL.ink} strokeWidth={2} />
            <path d="M-12,8 v12 M12,8 v12" stroke={TPAL.ink} strokeWidth={4} />
            <rect x={-8} y={-30} width={16} height={12} fill={TPAL.steelDark} stroke={TPAL.ink} strokeWidth={1.6} />
          </g>
          <T x={on[1] ? 218 : 138} y={on[1] ? 246 : 84} size={13} bold color={TPAL.copperDark}>
            {on[1] ? `llegan ${r.comp}` : `compresor: ${r.comp}`}
          </T>
          {checked && <Badge x={118} y={284} text={ok ? "nivel admitido" : r.room > LIMIT ? "demasiado ruido" : "demasiado caro"} tone={ok ? "ok" : "warn"} />}
          <Caption x={256} y={26} text="Medidas" />
          {MEASURES.map((m, k) => (
            <Chip key={m.name} x={256} y={34 + k * 34} w={206} h={28} text={`${m.name}; ${m.cost} €`} label={`medida: ${m.name}`} active={on[k]} onPress={() => change({ on: on.map((v, i) => (i === k ? !v : v)) })} />
          ))}
          <Caption x={256} y={192} text="Sonómetro en el puesto" />
          <SpecRow x={256} y={200} w={206} label="en la nave: hasta 80 dB" value={checked ? `${n(r.room, 0)} dB` : "sin medir"} status={mark(checked, r.room <= LIMIT)} />
          <SpecRow x={256} y={228} w={206} label="coste: hasta 1000 €" value={`${spent(on)} €`} status={mark(checked, spent(on) <= BUDGET)} />
          <T x={359} y={276} size={12.5} color={TPAL.muted}>
            los números de la nave son dB
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "sostenibilidad",
    title: "Reciclar ahorra energía",
    say: "Son valores habituales por kilo. Sacar aluminio del mineral gasta muchísima electricidad.",
    doubt: ["¿Y los residuos peligrosos?", "Los aceites de corte, los disolventes y las baterías se guardan aparte, etiquetados, y los recoge un gestor autorizado. Nunca se mezclan con la viruta."],
    steps: [
      <p key="a">Obtener 1&nbsp;kg de aluminio del mineral gasta unos 170&nbsp;MJ. A partir de chatarra bastan 9&nbsp;MJ.</p>,
      <div key="b">
        <p>Una pieza con la mitad de material reciclado queda en medio.</p>
        <Formula tex={String.raw`0{,}5 \cdot 170 + 0{,}5 \cdot 9 = 89{,}5\ \text{MJ}`} />
      </div>,
    ],
    scene: (beat) => <RecycleScene beat={beat} />,
  },
  {
    eyebrow: "prevención",
    title: "El orden de las barreras",
    say: "Cuanto más arriba en la lista, menos depende de que alguien se acuerde.",
    steps: [
      <p key="a">Lo primero es <strong>eliminar</strong> el peligro. Si no se puede, se actúa <strong>en el origen</strong>, y así protege a todo el mundo.</p>,
      <p key="b">Los <strong>EPI</strong> son la última barrera. No quitan el peligro: solo reducen el daño, y solo a quien los usa bien.</p>,
    ],
    scene: (beat) => <OrderScene beat={beat} />,
  },
  {
    eyebrow: "ruido",
    title: "Los decibelios no se suman",
    say: "Cada 10 dB más, el sonido lleva diez veces más potencia. Por eso manda la fuente más fuerte.",
    steps: [
      <div key="a">
        <p>Dos máquinas iguales dan el doble de potencia sonora, y eso son solo 3&nbsp;dB más.</p>
        <Formula tex={String.raw`10 \cdot \log 2 \approx 3\ \text{dB}`} />
      </div>,
      <div key="b">
        <p>Junto a una de 90&nbsp;dB, otra de 70&nbsp;dB casi no cambia el total.</p>
        <Note tone="blue">Al callar la más fuerte, la siguiente pasa a mandar.</Note>
      </div>,
    ],
    scene: (beat) => <SumScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una nave ruidosa",
  title: "Baja el ruido a 80 dB",
  say: "Mide después de cada cambio. Si callas una máquina, mira cuál manda ahora.",
  pista: "La prensa da 96 dB y el compresor, 90. Los dos superan 80 por separado, así que hay que actuar sobre ambos.",
  lead: <>En este puesto, la prensa y el compresor pasan juntos de 95&nbsp;dB. Bájalo a 80&nbsp;dB con 1000&nbsp;€, sin depender de los tapones.</>,
  hint: "A partir de 80 dB de media en la jornada, la norma española ya obliga a tomar medidas.",
  action: "Medir el ruido",
  scene: (state, change) => <PlantScene state={state} change={change} />,
};

export default function L20Seguridad() {
  return <Leccion id="tec1b-20" title="Seguridad y sostenibilidad" initial={INITIAL} validate={validate} check={(s) => checkNoise(s.on)} hojas={HOJAS} reto={RETO} />;
}
