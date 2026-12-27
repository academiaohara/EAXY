"use client";

import { Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Casa } from "../tec4/sostenible";
import { leer } from "./automatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Barras, Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 1. Tecnología, sociedad y sostenibilidad. */

export type Water = { pipe: number; garden: number; price: number };
/** Agua que entra cada día en el acuífero (m³). */
export const RECHARGE = 560;
/** Ingresos en miles de € al año y recibo mínimo de una casa en € al mes, según la tarifa. */
const INCOME = [150, 230, 210] as const;
const BILL = [8, 22, 9] as const;
export const MAX_BILL = 12;

export const town = (w: Water) => ({
  taken: 700 - (w.pipe ? 150 : 0) - (w.garden ? 100 : 0),
  cost: 140 + (w.pipe ? 60 : 0) + (w.garden ? 50 : 0),
  income: INCOME[w.price],
  bill: BILL[w.price],
});

export function checkTown(w: Water) {
  const t = town(w);
  if (t.taken > RECHARGE) return { ok: false, message: `Se sacan ${t.taken} m³ al día y al acuífero solo le entran ${RECHARGE}. Cada año el nivel baja un poco más.${w.pipe ? "" : " Mira cuánta agua se pierde por el camino."}` };
  if (t.bill > MAX_BILL) return { ok: false, message: `El acuífero se recupera, pero el recibo más bajo sube a ${t.bill} €. Hay familias que no pueden pagarlo.` };
  if (t.income < t.cost) return { ok: false, message: `El servicio cuesta ${t.cost} 000 € al año y se cobran ${t.income} 000. En unos años no habrá dinero para mantenerlo.${w.garden && w.pipe ? " Quizá sobre una de las dos obras." : ""}` };
  return { ok: true, message: "El acuífero se mantiene, el agua básica sigue siendo barata y las cuentas salen. Cumple en las tres dimensiones a la vez." };
}

type State = Water & { checked: boolean };
const INITIAL: State = { pipe: 0, garden: 1, price: 1, checked: false };

function ThreeScene({ beat }: { beat: number }) {
  const c = [
    [170, 118, TPAL.ok, "ambiental", 142, 92],
    [310, 118, TPAL.blueprint, "social", 344, 92],
    [240, 212, TPAL.copperMid, "económica", 240, 270],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Las tres dimensiones de la sostenibilidad" : "Lo sostenible está donde coinciden las tres dimensiones"}>
      {() => (
        <g pointerEvents="none">
          {c.map(([x, y, color, t, tx, ty]) => (
            <g key={t}>
              <circle cx={x} cy={y} r={98} fill={color} fillOpacity={0.12} stroke={color} strokeWidth={2.4} />
              <T x={tx} y={ty} size={21} bold color={color}>
                {t}
              </T>
            </g>
          ))}
          {beat >= 1 && (
            <T x={240} y={154} size={20} bold>
              sostenible
            </T>
          )}
        </g>
      )}
    </Lienzo>
  );
}

function ReboundScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El coche nuevo gasta un tercio menos por kilómetro" : "Si se conduce el doble, se acaba gastando más"}>
      {() => (
        <>
          <T x={240} y={56} size={20} bold>
            gasolina al año
          </T>
          <Barras x={150} y={86} w={230} max={800} h={30} gap={58} size={19} rows={[["antes", 600, "600 L", TPAL.steelStroke], ["coche nuevo", 400, "400 L", TPAL.ok], ...(beat >= 1 ? ([["y más viajes", 800, "800 L", TPAL.warn]] as const) : [])]} />
          <T x={240} y={284} size={18} color={TPAL.muted}>
            {beat === 0 ? "10 000 km: de 6 a 4 L cada 100 km" : "20 000 km con 4 L cada 100 km"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function AskScene({ beat }: { beat: number }) {
  const ask = ["¿Hace falta?", "¿Quién gana y quién pierde?", "¿Y dentro de 20 años?"];
  return (
    <Lienzo label={beat === 0 ? "Primera pregunta antes de innovar" : "Tres preguntas antes de innovar"}>
      {() =>
        ask.slice(0, beat === 0 ? 1 : 3).map((s, k) => (
          <g key={s} pointerEvents="none">
            <circle cx={72} cy={82 + k * 78} r={23} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} />
            <T x={72} y={90 + k * 78} size={22} bold color={TPAL.accent}>
              {String(k + 1)}
            </T>
            <T x={114} y={90 + k * 78} size={24} bold anchor="start">
              {s}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function TownScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { pipe, garden, price, checked } = state;
  const t = town(state);
  const ok = checkTown(state).ok;
  const level = !checked ? 206 : t.taken > RECHARGE ? 238 : 200;
  return (
    <Lienzo label={`Un pueblo que saca agua de un acuífero, con la tubería ${pipe ? "reparada" : "rota"}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="El agua de un pueblo" />
          <g pointerEvents="none">
            <rect x={12} y={128} width={232} height={140} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={2} />
            <rect x={14} y={level} width={228} height={266 - level} fill={TPAL.water} fillOpacity={0.55} />
            <Casa x={126} y={128} w={36} h={26} roof={18} />
            <Casa x={184} y={128} w={36} h={26} roof={18} />
            <rect x={28} y={92} width={24} height={36} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            <path d="M40,128 V254" stroke={TPAL.steelStroke} strokeWidth={6} />
            <path d="M52,146 H202 V130 M144,146 V130" fill="none" stroke={TPAL.blueprint} strokeWidth={5} />
            {!pipe && [84, 98, 112].map((x) => <path key={x} d={`M${x},152 q-6,9 0,12 q6,-3 0,-12 Z`} fill={TPAL.water} stroke={TPAL.blueprintDark} strokeWidth={1} />)}
            <path d="M66,128 q4,-14 8,0 q4,-18 8,0 q4,-14 8,0 q4,-18 8,0 Z" fill={garden ? TPAL.ok : "#86c79b"} stroke={TPAL.ok} strokeWidth={1.4} />
          </g>
          <T x={40} y={82} size={15}>
            bomba
          </T>
          <T x={128} y={184} size={15} bold color={pipe ? TPAL.ok : TPAL.warn}>
            {pipe ? "sin fugas" : "fugas: 150 m³ al día"}
          </T>
          <T x={140} y={258} size={16} bold color="#ffffff">
            {`acuífero: entran ${RECHARGE}`}
          </T>
          <T x={128} y={292} size={14.5} color={TPAL.muted}>
            ahora se sacan 700 m³ al día
          </T>
          <Mandos
            filas={[
              ["Tuberías", "tuberías", ["dejarlas", "repararlas"], pipe, (k) => change({ pipe: k })],
              ["Riego de los parques", "riego", ["del grifo", "depurada"], garden, (k) => change({ garden: k })],
              ["Tarifa", "tarifa", ["como hoy", "sube igual", "por tramos"], price, (k) => change({ price: k })],
            ]}
            title="Un año después"
            rows={[
              ["saca 560 m³ o menos", checked ? n(t.taken) : "sin probar", mark(checked, t.taken <= RECHARGE)],
              ["básico: 12 € o menos", checked ? `${t.bill} €` : "sin probar", mark(checked, t.bill <= MAX_BILL)],
              ["cobra lo que cuesta", checked ? `${t.income} de ${t.cost}` : "sin probar", mark(checked, t.income >= t.cost)],
            ]}
            badge={checked ? (ok ? "se puede mantener" : "falla una dimensión") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "sostenibilidad",
    title: "Tres condiciones a la vez",
    say: "Una fábrica limpia que se arruina en dos años no es sostenible.",
    doubt: ["¿Cuál pesa más?", "Depende del caso, pero ninguna puede quedar por los suelos. Un gran resultado en una no compensa el desastre en otra."],
    steps: [
      <p key="a">El <strong>desarrollo sostenible</strong> cubre las necesidades de hoy sin impedir que otros cubran las suyas mañana.</p>,
      <p key="b">Una solución tiene que cuidar el entorno, tratar bien a las personas y poder pagarse. Si falla una, no se mantiene.</p>,
    ],
    scene: (beat) => <ThreeScene beat={beat} />,
  },
  {
    eyebrow: "efecto rebote",
    title: "Cuando ahorrar gasta más",
    say: "No basta con mirar el gasto por kilómetro. Cuenta el total.",
    steps: [
      <p key="a">Un coche más eficiente gasta un tercio menos en el mismo recorrido.</p>,
      <div key="b">
        <p>Como cada viaje sale más barato, se viaja más. Es el <strong>efecto rebote</strong>.</p>
        <Note tone="red">Puede comerse el ahorro, o incluso superarlo.</Note>
      </div>,
    ],
    scene: (beat) => <ReboundScene beat={beat} />,
  },
  {
    eyebrow: "responsabilidad",
    title: "Preguntar antes de inventar",
    say: "La segunda pregunta suele olvidarse: casi siempre hay alguien que pierde.",
    steps: [
      <p key="a">Innovar con responsabilidad empieza por la necesidad. El producto con menos impacto es el que no hace falta fabricar.</p>,
      <p key="b">Después hay que mirar a quién beneficia, a quién perjudica y qué efectos tendrá cuando nadie se acuerde del proyecto.</p>,
    ],
    scene: (beat) => <AskScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un pueblo",
  title: "Que no se seque el pozo",
  say: "Las dos obras ahorran agua y las dos cuestan dinero.",
  pista: "Reparar ahorra 150 m³ al día y depurar, 100. Hay que bajar de 700 a 560. ¿Hacen falta las dos?",
  lead: <>Decide cómo gestionar el agua sin agotar el acuífero, sin recibos imposibles y sin perder dinero.</>,
  hint: "Elige las obras y la tarifa. Las cuentas del servicio están en miles de euros al año.",
  action: "Dejar pasar un año",
  scene: (state, change) => <TownScene state={state} change={change} />,
};

export default function L60Sociedad() {
  return <Leccion id="tec1b-60" title="Tecnología, sociedad y sostenibilidad" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { pipe: 2, garden: 2, price: 3 })} check={checkTown} hojas={HOJAS} reto={RETO} />;
}
