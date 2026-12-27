"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { leer } from "./automatica";
import { Via } from "./informatica";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Caja } from "./proyecto";
import { Barras, Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 5. Economía circular y gestión de residuos. */

export const JOINTS = ["pegamento", "clips", "tornillos"] as const;
export const SHELLS = ["mezcla", "un plástico", "acero"] as const;
/** Masa del aparato (kg), parte recuperable si se desmonta y precio (€) según la carcasa. */
export const MASS = [10, 10, 16] as const;
export const RECOVER = [0.4, 0.7, 0.9] as const;
export const PRICE = [85, 95, 140] as const;
export const MAX_NEW = 0.3;
export const MAX_PRICE = 100;
export type Coffee = { joint: number; parts: number; shell: number };

export function coffee(c: Coffee) {
  const life = c.joint === 0 ? 5 : !c.parts ? 6 : c.joint === 1 ? 8 : 12;
  const back = c.joint === 0 ? 0.2 : RECOVER[c.shell];
  return { life, back, fresh: (MASS[c.shell] * (1 - back)) / life, price: PRICE[c.shell] };
}

export function checkCoffee(c: Coffee) {
  const r = coffee(c);
  if (c.joint === 0) return { ok: false, message: "Está pegada: no se puede abrir sin romperla. A los 5 años se avería y casi todo acaba en la basura." };
  if (r.price > MAX_PRICE) return { ok: false, message: `El acero se recicla muy bien, pero la cafetera cuesta ${r.price} €. La gente compraría otra más barata y peor.` };
  if (!c.parts) return { ok: false, message: "Se puede abrir, pero solo hay repuestos dos años. Cuando falla la junta, a los 6 años, ya no se encuentra otra." };
  if (c.joint === 1) return { ok: false, message: "Los clips se rompen al abrirla por segunda vez. Aguanta una reparación y llega a 8 años." };
  if (r.fresh > MAX_NEW) return { ok: false, message: `Dura 12 años, pero los plásticos mezclados no se pueden separar. Solo se recupera el 40 % y hacen falta ${n(r.fresh)} kg nuevos por año.` };
  return { ok: true, message: `Se abre, se repara y al final se separa. Dura 12 años y solo necesita ${n(r.fresh)} kg de material nuevo por año.` };
}

type State = Coffee & { checked: boolean };
const INITIAL: State = { joint: 0, parts: 0, shell: 2, checked: false };

function LoopScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Economía lineal: extraer, fabricar, usar y tirar" : "Economía circular: el material vuelve a usarse"}>
      {() =>
        beat === 0 ? (
          <>
            {["extraer", "fabricar", "usar", "tirar"].map((t, k) => (
              <g key={t}>
                <Caja x={14 + k * 118} y={124} w={94} h={56} text={t} size={20} tone={k === 3 ? "warn" : "blue"} />
                {k < 3 && <Via points={[[111 + k * 118, 152], [128 + k * 118, 152]]} />}
              </g>
            ))}
          </>
        ) : (
          <>
            <Caja x={178} y={30} w={124} h={52} text="fabricar" size={21} tone="ok" />
            <Caja x={322} y={134} w={124} h={52} text="usar" size={21} tone="ok" />
            <Caja x={178} y={238} w={124} h={52} text="reparar" size={21} tone="ok" />
            <Caja x={34} y={134} w={124} h={52} text="reciclar" size={21} tone="ok" />
            <Via points={[[306, 56], [384, 56], [384, 128]]} color={TPAL.ok} width={2.8} />
            <Via points={[[400, 190], [400, 264], [308, 264]]} color={TPAL.ok} width={2.8} />
            <Via points={[[240, 234], [240, 160], [316, 160]]} color={TPAL.ok} width={2.8} />
            <Via points={[[174, 264], [96, 264], [96, 192]]} color={TPAL.ok} width={2.8} />
            <Via points={[[96, 130], [96, 56], [172, 56]]} color={TPAL.ok} width={2.8} />
          </>
        )
      }
    </Lienzo>
  );
}

function StairsScene({ beat }: { beat: number }) {
  const steps = [
    ["reducir", TPAL.ok],
    ["reutilizar y reparar", TPAL.ok],
    ["reciclar", TPAL.blueprint],
    ["quemar con provecho", TPAL.copperMid],
    ["vertedero", TPAL.warn],
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Primeros escalones: reducir, reutilizar y reparar" : "Los cinco escalones de la gestión de residuos"}>
      {() =>
        steps.slice(0, beat === 0 ? 2 : 5).map(([t, c], k) => (
          <g key={t} pointerEvents="none">
            <rect x={50 + k * 26} y={34 + k * 52} width={380 - k * 52} height={42} rx={6} fill={c} fillOpacity={0.14} stroke={c} strokeWidth={2.2} />
            <T x={240} y={62 + k * 52} size={21} bold color={c}>
              {t}
            </T>
          </g>
        ))
      }
    </Lienzo>
  );
}

function YearScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Durar el doble reduce a la mitad el material por año" : "Durar el doble y recuperar el 70 % deja 0,3 kilos por año"}>
      {() => (
        <>
          <T x={240} y={58} size={20} bold>
            material nuevo por año
          </T>
          <Barras x={172} y={88} w={220} max={2} h={30} gap={58} size={19} rows={[["dura 5 años", 2, "2 kg", TPAL.warn], ["dura 10 años", 1, "1 kg", TPAL.copperMid], ...(beat >= 1 ? ([["y se recicla", 0.3, "0,3 kg", TPAL.ok]] as const) : [])]} />
          <T x={240} y={284} size={18} color={TPAL.muted}>
            un aparato de 10 kg
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CoffeeScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { joint, parts, shell, checked } = state;
  const r = coffee(state);
  const ok = checkCoffee(state).ok;
  const skin = ["#e9d5ff", TPAL.blueprintSoft, TPAL.steelMid][shell];
  return (
    <Lienzo label={`Cafetera unida con ${JOINTS[joint]}, con repuestos durante ${parts ? 10 : 2} años y carcasa de ${SHELLS[shell]}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Una cafetera por dentro" />
          <g pointerEvents="none">
            <path d="M34,176 V48 H126 V78 H72 V148 H134 V176 Z" fill={skin} stroke={TPAL.steelStroke} strokeWidth={2.6} strokeLinejoin="round" />
            {shell === 0 && <path d="M36,92 H70 M36,120 H70" stroke={TPAL.accent} strokeWidth={5} />}
            <path d="M84,104 H122 L116,146 H90 Z" fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.2} strokeLinejoin="round" />
            <path d="M88,122 H119 L116,146 H90 Z" fill={TPAL.copperDark} />
            {[[42, 58], [118, 58], [42, 166], [124, 166]].map(([x, y]) =>
              joint === 0 ? (
                <path key={`${x}${y}`} d={`M${x - 6},${y} q6,-7 12,0 q-6,7 -12,0 Z`} fill="#fde047" stroke={TPAL.copperMid} strokeWidth={1.4} />
              ) : joint === 1 ? (
                <path key={`${x}${y}`} d={`M${x - 5},${y - 4} h8 v8 h-4`} fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
              ) : (
                <g key={`${x}${y}`}>
                  <circle cx={x} cy={y} r={5.5} fill="#ffffff" stroke={TPAL.ink} strokeWidth={1.8} />
                  <path d={`M${x - 3.5},${y} h7`} stroke={TPAL.ink} strokeWidth={1.8} />
                </g>
              ),
            )}
          </g>
          <T x={150} y={70} size={16} anchor="start">
            {`${MASS[shell]} kg`}
          </T>
          <T x={150} y={98} size={16} anchor="start">
            {checked ? `dura ${r.life} años` : "dura: ?"}
          </T>
          <T x={150} y={126} size={16} anchor="start">
            {checked ? `vuelve el ${n(r.back * 100, 0)} %` : "vuelve: ?"}
          </T>
          <T x={14} y={208} size={14.5} bold anchor="start">
            kilos nuevos por año
          </T>
          <Barras x={72} y={222} w={120} max={2.8} h={20} gap={30} size={15} limit={MAX_NEW} rows={[["ahora", 1.6, "1,6", TPAL.steelStroke], ["la tuya", checked ? r.fresh : 0, checked ? n(r.fresh) : "?", r.fresh <= MAX_NEW ? TPAL.ok : TPAL.warn]]} />
          <Mandos
            filas={[
              ["Las piezas se unen con", "unión", JOINTS, joint, (k) => change({ joint: k })],
              ["Repuestos a la venta", "repuestos", ["2 años", "10 años"], parts, (k) => change({ parts: k })],
              ["Carcasa", "carcasa", SHELLS, shell, (k) => change({ shell: k })],
            ]}
            title="Toda su vida"
            rows={[
              ["0,3 kg nuevos por año", checked ? `${n(r.fresh)} kg` : "sin probar", mark(checked, r.fresh <= MAX_NEW)],
              ["hasta 100 €", checked ? `${r.price} €` : "sin probar", mark(checked, r.price <= MAX_PRICE)],
            ]}
            badge={checked ? (ok ? "el círculo se cierra" : "acaba en la basura") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "economía circular",
    title: "De la línea al círculo",
    say: "En la naturaleza no hay vertederos: lo que sobra a uno lo aprovecha otro.",
    steps: [
      <p key="a">En la economía <strong>lineal</strong>, los materiales entran por un lado y salen como basura por el otro.</p>,
      <p key="b">En la <strong>circular</strong> siguen en uso. Cuanto más corta es la vuelta, menos se gasta: reparar gana a reciclar.</p>,
    ],
    scene: (beat) => <LoopScene beat={beat} />,
  },
  {
    eyebrow: "jerarquía",
    title: "Reciclar no es lo primero",
    say: "Cada escalón que bajas pierde algo: primero el objeto, luego el material y al final todo.",
    doubt: ["¿Por qué se pierde calidad?", "Al reciclar plástico o papel, las cadenas y las fibras se acortan. El vidrio y los metales aguantan muchas más vueltas."],
    steps: [
      <p key="a">Lo mejor es el residuo que no se produce. Después, que el objeto siga sirviendo.</p>,
      <p key="b"><strong>Reciclar</strong> deshace el objeto para salvar el material, y eso cuesta energía. El vertedero es el último recurso.</p>,
    ],
    scene: (beat) => <StairsScene beat={beat} />,
  },
  {
    eyebrow: "cálculo",
    title: "Kilos nuevos por año",
    say: "Alargar la vida y recuperar el material se multiplican.",
    steps: [
      <div key="a">
        <p>Para comparar, reparte la masa entre los años de uso.</p>
        <Formula tex={String.raw`\frac{10\ \text{kg}}{10\ \text{años}} = 1\ \tfrac{\text{kg}}{\text{año}}`} />
      </div>,
      <div key="b">
        <p>Si al final se recupera el 70&nbsp;%, solo hay que reponer el 30&nbsp;%.</p>
        <Formula tex={String.raw`\frac{10 \cdot 0{,}3}{10} = 0{,}3\ \tfrac{\text{kg}}{\text{año}}`} />
        <Note tone="purple">Para recuperarlo, antes hay que poder desmontarlo.</Note>
      </div>,
    ],
    scene: (beat) => <YearScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una cafetera",
  title: "Fácil de abrir",
  say: "Piensa en dos momentos: el día que se avería y el día que se recicla.",
  pista: "Para durar tiene que poder abrirse varias veces y encontrar repuestos. Para reciclarse, no mezclar materiales.",
  lead: <>Diseña una cafetera que necesite 0,3&nbsp;kg de material nuevo por año, o menos, y cueste hasta 100&nbsp;€.</>,
  hint: "Elige las uniones, los años con repuestos y la carcasa.",
  action: "Seguir toda su vida",
  scene: (state, change) => <CoffeeScene state={state} change={change} />,
};

export default function L64Circular() {
  return <Leccion id="tec1b-64" title="Economía circular y residuos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { joint: 3, parts: 2, shell: 3 })} check={checkCoffee} hojas={HOJAS} reto={RETO} />;
}
