"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { leer } from "./automatica";
import { Ejes, at, type Marco } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Barras, Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 2. Recursos naturales y consumo. */

/** Captura anual en toneladas y años de veda antes de empezar. */
export const QUOTA = [60, 90, 130] as const;
export const WAIT = [0, 2, 5] as const;
export const YEARS = 20;
export const MIN_CATCH = 1500;
export const MIN_STOCK = 500;
export type Bank = { quota: number; wait: number };

/** Banco de peces: crece un 40 % al año si es pequeño y nada al llegar a 1000 t. Empieza en 300 t. */
export function fish(b: Bank) {
  const stock = [300];
  let caught = 0;
  for (let k = 0; k < YEARS; k += 1) {
    const s = stock[k];
    const c = k < WAIT[b.wait] ? 0 : Math.min(QUOTA[b.quota], s);
    caught += c;
    stock.push(Math.max(0, s + 0.4 * s * (1 - s / 1000) - c));
  }
  return { stock, caught, end: stock[YEARS] };
}

export function checkBank(b: Bank) {
  const { caught, end } = fish(b);
  if (end < 1) return { ok: false, message: `El banco desaparece. Con ${WAIT[b.wait] ? "tan pocos años de descanso" : "solo 300 t al empezar"}, los peces no llegan a reponer ${QUOTA[b.quota]} t al año.` };
  if (end < MIN_STOCK) return { ok: false, message: `Has pescado ${n(caught, 0)} t, pero quedan ${n(end, 0)} y bajando. Ningún tamaño del banco repone 130 t al año: el máximo son 100.` };
  if (caught < MIN_CATCH) return { ok: false, message: `El banco está sano, pero en veinte años solo se pescan ${n(caught, 0)} t. ${b.quota === 0 ? "Admite una captura mayor." : "Cinco años parados son demasiados."}` };
  return { ok: true, message: `Con dos años de descanso el banco crece hasta reponer 90 t al año. Se pescan ${n(caught, 0)} t y aún quedan más peces que al empezar.` };
}

type State = Bank & { checked: boolean };
const INITIAL: State = { quota: 2, wait: 0, checked: false };

function Tank({ x, level, name, inflow, color }: { x: number; level: number; name: string; inflow: string; color: string }) {
  return (
    <g pointerEvents="none">
      <rect x={x} y={250 - level} width={130} height={level} fill={color} fillOpacity={0.45} />
      <path d={`M${x},110 V250 H${x + 130} V110`} fill="none" stroke={TPAL.ink} strokeWidth={2.6} />
      <T x={x + 65} y={56} size={21} bold color={color}>
        {name}
      </T>
      <T x={x + 65} y={92} size={17}>
        {inflow}
      </T>
      <path d={`M${x + 130},236 h30 m-9,-6 l9,6 l-9,6`} fill="none" stroke={TPAL.warn} strokeWidth={2.6} />
      <T x={x + 156} y={222} size={15} color={TPAL.warn}>
        gasto
      </T>
    </g>
  );
}

function KindsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un recurso renovable se repone" : "Un recurso no renovable solo se vacía"}>
      {() => (
        <>
          <Tank x={40} level={92} name="renovable" inflow="el bosque crece" color={TPAL.ok} />
          {beat >= 1 && <Tank x={270} level={48} name="no renovable" inflow="no entra nada" color={TPAL.copperDark} />}
        </>
      )}
    </Lienzo>
  );
}

function HiddenScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Agua oculta en una camiseta" : "Agua oculta en una camiseta, comparada con beber y ducharse"}>
      {() => (
        <>
          <path d="M202,52 l-34,16 l12,26 l14,-7 v52 h92 v-52 l14,7 l12,-26 l-34,-16 q-38,24 -76,0 Z" fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2.6} strokeLinejoin="round" pointerEvents="none" />
          <T x={240} y={118} size={22} bold color={TPAL.water}>
            2700 L
          </T>
          {beat === 0 ? (
            <T x={240} y={186} size={20}>
              casi toda, para regar el algodón
            </T>
          ) : (
            <Barras x={174} y={178} w={210} max={2700} h={22} gap={38} size={18} rows={[["camiseta", 2700, "2700 L", TPAL.water], ["beber un año", 730, "730 L", TPAL.blueprint], ["una ducha", 70, "70 L", TPAL.steelStroke]]} />
          )}
        </>
      )}
    </Lienzo>
  );
}

function OreScene({ beat }: { beat: number }) {
  const cell = (x: number, y: number, k: number) => <rect key={k} x={x + (k % 20) * 17} y={y + Math.floor(k / 20) * 17} width={14} height={14} rx={2} fill={k === 0 ? TPAL.copperMid : TPAL.stoneMid} />;
  return (
    <Lienzo label={beat === 0 ? "De cada cien kilos de roca, uno es cobre" : "Con una roca más pobre hay que mover el doble"}>
      {() => (
        <g pointerEvents="none">
          <T x={72} y={56} size={19} bold anchor="start">
            {beat === 0 ? "mineral al 1 %" : "mineral al 0,5 %"}
          </T>
          {Array.from({ length: beat === 0 ? 100 : 200 }, (_, k) => cell(72, 72, k))}
          <T x={240} y={beat === 0 ? 206 : 276} size={21} bold color={TPAL.copperDark}>
            {`1 kg de cobre: ${beat === 0 ? 100 : 200} kg de roca`}
          </T>
        </g>
      )}
    </Lienzo>
  );
}

const M: Marco = { x: 48, y: 268, w: 188, h: 116, xMax: 20, yMax: 1000 };

function SeaScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { quota, wait, checked } = state;
  const { stock, caught, end } = fish(state);
  const ok = checkBank(state).ok;
  const shown = Math.round((checked ? end : 300) / 100);
  return (
    <Lienzo label={`Pesca de ${QUOTA[quota]} toneladas al año tras ${WAIT[wait]} años de veda`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Un banco de pesca" />
          <g pointerEvents="none">
            <rect x={12} y={50} width={232} height={66} rx={4} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={1.8} />
            <path d="M176,50 l7,12 h40 l8,-12 Z" fill={TPAL.warn} stroke={TPAL.ink} strokeWidth={1.8} strokeLinejoin="round" />
            <path d="M196,50 v-16 h15 v16" fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
            {Array.from({ length: shown }, (_, k) => {
              const x = 30 + (k % 5) * 29;
              const y = 76 + Math.floor(k / 5) * 22;
              return <path key={k} d={`M${x},${y} q9,-9 18,0 l6,-5 v10 l-6,-5 q-9,9 -18,0 Z`} fill={TPAL.blueprint} />;
            })}
          </g>
          <Ejes m={M} xs={[0, 10, 20]} ys={[0, 500, 1000]} xName="años" yName="" size={13} />
          <T x={50} y={142} size={14} bold anchor="start">
            toneladas de peces
          </T>
          <g pointerEvents="none">
            <path d={`M${M.x},${at(M, 0, 500)[1]} h${M.w}`} stroke={TPAL.accent} strokeWidth={1.8} strokeDasharray="6 4" />
            {checked ? <path d={stock.map((s, k) => `${k ? "L" : "M"}${at(M, k, s).join(",")}`).join(" ")} fill="none" stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={3} strokeLinejoin="round" /> : <circle cx={q(M.x)} cy={at(M, 0, 300)[1]} r={5} fill={TPAL.blueprint} />}
          </g>
          <Mandos
            filas={[
              ["Toneladas al año", "pescar", QUOTA.map((v) => `${v} t`), quota, (k) => change({ quota: k })],
              ["Años sin pescar al principio", "veda", WAIT.map((v) => (v ? `${v} años` : "ninguno")), wait, (k) => change({ wait: k })],
            ]}
            title="A los veinte años"
            rows={[
              ["pesca total: 1500 t", checked ? `${n(caught, 0)} t` : "sin probar", mark(checked, caught >= MIN_CATCH)],
              ["quedan 500 t o más", checked ? `${n(end, 0)} t` : "sin probar", mark(checked, end >= MIN_STOCK)],
            ]}
            badge={checked ? (ok ? "hay pesca para rato" : end >= MIN_STOCK ? "se puede pescar más" : "así no sirve") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "recursos",
    title: "Depósitos que se llenan o no",
    say: "Todo depende de dos ritmos: lo que entra y lo que sacamos.",
    doubt: ["¿Y los metales?", "La mina no se rellena, pero el metal se puede reciclar muchas veces. Eso alarga el depósito."],
    steps: [
      <p key="a">Un recurso <strong>renovable</strong> se repone mientras lo usamos. Si se gasta más deprisa de lo que crece, también se agota.</p>,
      <p key="b">El petróleo o los minerales tardan millones de años en formarse. Son <strong>no renovables</strong>: solo se vacían.</p>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "huella hídrica",
    title: "El agua que no se ve",
    say: "Es una media: cambia mucho según dónde se cultive el algodón.",
    steps: [
      <p key="a">Una camiseta no lleva agua, pero producirla ha gastado unos 2700&nbsp;L. Eso es su <strong>huella hídrica</strong>.</p>,
      <p key="b">Equivale a lo que bebe una persona en casi cuatro años, o a unas 39 duchas.</p>,
    ],
    scene: (beat) => <HiddenScene beat={beat} />,
  },
  {
    eyebrow: "minerales",
    title: "Cada vez más roca",
    say: "Antes de acabarse, un mineral se vuelve caro de sacar.",
    steps: [
      <div key="a">
        <p>La <strong>ley</strong> de un mineral es la parte aprovechable. Con una ley del 1&nbsp;%:</p>
        <Formula tex={String.raw`\frac{1}{0{,}01} = 100\ \text{kg}`} />
      </div>,
      <div key="b">
        <p>Primero se explotan los mejores yacimientos. Con la mitad de ley hay que mover el doble de roca.</p>
        <Note tone="purple">Si además están en pocos países, dependemos de ellos.</Note>
      </div>,
    ],
    scene: (beat) => <OreScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un banco de pesca",
  title: "Pescar dentro de veinte años",
  say: "Los peces que dejas hoy son los que crían mañana.",
  pista: "Un banco pequeño repone poco. ¿Qué pasa si lo dejas crecer antes de empezar?",
  lead: <>Quedan 300&nbsp;t de peces. Consigue 1500&nbsp;t en veinte años y deja al menos 500 en el mar.</>,
  hint: "Elige cuánto se pesca cada año y si antes se deja descansar el banco.",
  action: "Pasar veinte años",
  scene: (state, change) => <SeaScene state={state} change={change} />,
};

export default function L61Recursos() {
  return <Leccion id="tec1b-61" title="Recursos naturales y consumo" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { quota: 3, wait: 3 })} check={checkBank} hojas={HOJAS} reto={RETO} />;
}
