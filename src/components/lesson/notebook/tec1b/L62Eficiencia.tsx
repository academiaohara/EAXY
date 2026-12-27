"use client";

import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { leer } from "./automatica";
import { Ejes, at, curve, type Marco } from "./electrico";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Barras, Mandos } from "./sostenible";

/** Tecnología e Ingeniería I · 07 Tecnología sostenible · 3. Eficiencia energética. */

export const SPEEDS = [100, 80, 50] as const;
export const MAX_ENERGY = 100;
export const MAX_COST = 50;
export type Pool = { cover: number; heater: number; speed: number };

/** Piscina cubierta: energía en MWh al año y coste de la reforma en miles de €. */
export function pool(p: Pool) {
  const heat = p.cover ? 240 : 400;
  const heating = heat / (p.heater ? 4 : 0.9);
  const pump = 60 * (SPEEDS[p.speed] / 100) ** 3;
  return { heat, heating, pump, total: heating + pump, cost: (p.cover ? 12 : 0) + (p.heater ? 0.15 * heat : 0) + (p.speed ? 2 : 0) };
}

export function checkPool(p: Pool) {
  const r = pool(p);
  if (p.speed === 2) return { ok: false, message: "A media velocidad la bomba casi no gasta, pero solo filtra la mitad del agua. Sanidad cerraría la piscina." };
  if (r.cost > MAX_COST) return { ok: false, message: `La reforma cuesta ${n(r.cost)} 000 €. Sin manta se pierde tanto calor que hace falta una bomba de calor enorme.` };
  if (r.total > MAX_ENERGY && !p.heater) return { ok: false, message: `Todavía gasta ${n(r.total, 0)} MWh al año. La caldera de gas necesita más energía de la que entrega como calor.` };
  if (r.total > MAX_ENERGY) return { ok: false, message: `Gasta ${n(r.total, 0)} MWh al año. El calor ya está resuelto; ahora pesa la bomba de agua, que va siempre a tope.` };
  return { ok: true, message: `De 504 MWh al año a ${n(r.total, 0)}. Primero se tapan las pérdidas y después basta un equipo más pequeño y eficiente.` };
}

type State = Pool & { checked: boolean };
const INITIAL: State = { cover: 0, heater: 0, speed: 2, checked: false };

function FlowScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "De 100 kWh de gas salen 90 de calor y 10 de pérdidas" : "La bomba de calor entrega 4 kWh por cada uno que consume"}>
      {() =>
        beat === 0 ? (
          <g pointerEvents="none">
            <path d="M40,90 H390 V74 L440,126 L390,178 V162 H40 Z" fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} strokeLinejoin="round" />
            <path d="M40,162 H190 Q214,162 214,186 V214 H204 L222,240 L240,214 H230 V186 Q230,170 190,170 H40 Z" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} strokeLinejoin="round" />
            <T x={92} y={133} size={22} bold>
              gas: 100
            </T>
            <T x={330} y={133} size={22} bold color={TPAL.ok}>
              calor: 90
            </T>
            <T x={254} y={234} size={20} bold color={TPAL.warn} anchor="start">
              humos: 10
            </T>
          </g>
        ) : (
          <g pointerEvents="none">
            <rect x={176} y={96} width={124} height={92} rx={8} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <T x={238} y={138} size={20} bold>
              bomba
            </T>
            <T x={238} y={162} size={20} bold>
              de calor
            </T>
            <path d="M60,112 h104 m-10,-7 l10,7 l-10,7" fill="none" stroke={TPAL.blueprint} strokeWidth={4} />
            <path d="M60,166 h100" stroke={TPAL.water} strokeWidth={12} />
            <path d="M158,152 l16,14 l-16,14 Z" fill={TPAL.water} />
            <path d="M306,142 h90" stroke={TPAL.warn} strokeWidth={18} />
            <path d="M394,120 l26,22 l-26,22 Z" fill={TPAL.warn} />
            <T x={104} y={96} size={18} bold color={TPAL.blueprint}>
              red: 1
            </T>
            <T x={104} y={200} size={18} bold color={TPAL.water}>
              aire: 3
            </T>
            <T x={356} y={106} size={20} bold color={TPAL.warn}>
              calor: 4
            </T>
          </g>
        )
      }
    </Lienzo>
  );
}

function OrderScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Aislar baja el calor necesario de 100 a 60" : "Con un equipo eficiente bastan 15"}>
      {() => (
        <>
          <T x={240} y={58} size={20} bold>
            para calentar una casa
          </T>
          <Barras x={168} y={88} w={230} max={111} h={30} gap={58} size={19} rows={[["como estaba", 111, "111", TPAL.warn], ["aislada", 67, "67", TPAL.copperMid], ...(beat >= 1 ? ([["y bomba de calor", 15, "15", TPAL.ok]] as const) : [])]} />
          <T x={240} y={284} size={18} color={TPAL.muted}>
            energía que se paga
          </T>
        </>
      )}
    </Lienzo>
  );
}

const CUBE: Marco = { x: 90, y: 246, w: 320, h: 180, xMax: 100, yMax: 100 };
function CubeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La potencia de una bomba crece con el cubo de la velocidad" : "Al 80 % de velocidad la potencia es el 51 %"}>
      {() => (
        <>
          <Ejes m={CUBE} xs={[0, 50, 100]} ys={[0, 50, 100]} xName="velocidad (%)" yName="potencia (%)" size={16} />
          <path d={curve(CUBE, (v) => v ** 3 / 10000, 0, 100)} fill="none" stroke={TPAL.blueprint} strokeWidth={3.4} pointerEvents="none" />
          {beat >= 1 && (
            <g pointerEvents="none">
              <path d={`M${at(CUBE, 80, 0).join(",")} V${at(CUBE, 0, 51.2)[1]} H${CUBE.x}`} fill="none" stroke={TPAL.ok} strokeWidth={2.2} strokeDasharray="6 5" />
              <circle cx={at(CUBE, 80, 0)[0]} cy={at(CUBE, 0, 51.2)[1]} r={6} fill={TPAL.ok} />
              <T x={at(CUBE, 80, 0)[0] - 12} y={at(CUBE, 0, 51.2)[1] - 12} size={19} bold color={TPAL.ok} anchor="end">
                80 %: la mitad
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PoolScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { cover, heater, speed, checked } = state;
  const r = pool(state);
  const ok = checkPool(state).ok;
  return (
    <Lienzo label={`Piscina ${cover ? "con" : "sin"} manta, con ${heater ? "bomba de calor" : "caldera de gas"} y la bomba de agua al ${SPEEDS[speed]} %`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Una piscina cubierta" />
          <g pointerEvents="none">
            {!cover && [40, 72, 104, 136].map((x) => <path key={x} d={`M${x},74 q-7,-9 0,-18 q7,-9 0,-18`} fill="none" stroke={TPAL.warn} strokeWidth={2.4} strokeLinecap="round" />)}
            <path d="M16,82 V140 H112 L160,122 V82" fill={TPAL.waterSoft} stroke={TPAL.steelStroke} strokeWidth={2.6} strokeLinejoin="round" />
            <path d={cover ? "M14,81 H162" : "M18,85 q8,-5 16,0 t16,0 t16,0 t16,0 t16,0 t16,0 t16,0 t16,0"} fill="none" stroke={cover ? TPAL.accent : TPAL.water} strokeWidth={cover ? 8 : 2.6} strokeLinecap="round" />
            <path d="M160,112 H184 M112,140 V160 H208 V142" fill="none" stroke={TPAL.water} strokeWidth={3} />
            <rect x={182} y={84} width={60} height={42} rx={5} fill={heater ? TPAL.okSoft : TPAL.copperLight} stroke={heater ? TPAL.ok : TPAL.copperMid} strokeWidth={2.2} />
            <circle cx={208} cy={154} r={13} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={2.4} />
            <path d="M203,147 l12,7 l-12,7 Z" fill={TPAL.blueprint} />
          </g>
          <T x={88} y={112} size={16} bold color={TPAL.blueprint}>
            28 °C
          </T>
          {(heater ? ["bomba", "de calor"] : ["caldera"]).map((s, k) => (
            <T key={s} x={212} y={heater ? 102 + k * 14 : 110} size={14} bold>
              {s}
            </T>
          ))}
          <T x={164} y={184} size={14}>
            filtrado
          </T>
          <T x={14} y={202} size={14.5} bold anchor="start">
            MWh al año
          </T>
          <Barras x={66} y={212} w={136} max={504} h={16} gap={26} size={14.5} rows={[["ahora", 504, "504", TPAL.steelStroke], ["calor", checked ? r.heating : 0, checked ? n(r.heating, 0) : "?", TPAL.warn], ["filtrar", checked ? r.pump : 0, checked ? n(r.pump, 0) : "?", TPAL.blueprint]]} />
          <Mandos
            filas={[
              ["Por la noche", "manta", ["sin tapar", "con manta"], cover, (k) => change({ cover: k })],
              ["El agua se calienta con", "calor", ["gas", "bomba de calor"], heater, (k) => change({ heater: k })],
              ["Velocidad del filtrado", "filtrado", SPEEDS.map((v) => `${v} %`), speed, (k) => change({ speed: k })],
            ]}
            title="Prueba"
            rows={[
              ["gasta 100 MWh o menos", checked ? n(r.total, 0) : "sin probar", mark(checked, r.total <= MAX_ENERGY)],
              ["hasta 50 000 €", checked ? `${n(r.cost)} 000 €` : "sin probar", mark(checked, r.cost <= MAX_COST)],
              ["agua limpia", checked ? (speed === 2 ? "no" : "sí") : "sin probar", mark(checked, speed !== 2)],
            ]}
            badge={checked ? (ok ? "reforma aprobada" : "todavía no") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "rendimiento",
    title: "Cuánto se aprovecha",
    say: "La bomba de calor no crea energía: la coge del aire de la calle.",
    doubt: ["¿Eso es un rendimiento del 400 %?", "Se llama COP y se compara solo con la electricidad que pagas. Si cuentas también el calor del aire, entran 4 y salen 4."],
    steps: [
      <div key="a">
        <p>El <strong>rendimiento</strong> es la parte de la energía que se convierte en lo que querías.</p>
        <Formula tex={String.raw`\eta = \frac{90}{100} = 90\ \%`} />
      </div>,
      <p key="b">Una <strong>bomba de calor</strong> no lo produce, lo traslada. Con 1&nbsp;kWh de la red mete 4 en casa.</p>,
    ],
    scene: (beat) => <FlowScene beat={beat} />,
  },
  {
    eyebrow: "orden",
    title: "Primero, necesitar menos",
    say: "Si aíslas después, habrás comprado un equipo demasiado grande.",
    steps: [
      <p key="a">Lo primero es reducir la <strong>demanda</strong>. Con mejor aislamiento, la casa pierde un 40&nbsp;% menos de calor.</p>,
      <p key="b">Luego se elige un equipo eficiente. Como ya hace falta menos calor, puede ser más pequeño y barato.</p>,
    ],
    scene: (beat) => <OrderScene beat={beat} />,
  },
  {
    eyebrow: "motores",
    title: "Un poco más despacio",
    say: "Vale para bombas y ventiladores, que mueven fluidos.",
    steps: [
      <p key="a">La potencia de una bomba crece con el <strong>cubo</strong> de su velocidad. Ir deprisa sale muy caro.</p>,
      <div key="b">
        <p>Al 80&nbsp;% de velocidad mueve el 80&nbsp;% del agua con la mitad de potencia.</p>
        <Formula tex={String.raw`0{,}8^3 \approx 0{,}51`} />
        <Note tone="purple">Eso hace un variador de frecuencia.</Note>
      </div>,
    ],
    scene: (beat) => <CubeScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "una piscina",
  title: "Dejar de calentar la calle",
  say: "Casi todo el calor se escapa por la superficie del agua.",
  pista: "El precio de la bomba de calor depende del calor que tenga que dar. ¿Cómo haces que necesite dar menos?",
  lead: <>Reforma la piscina para que gaste 100&nbsp;MWh al año o menos, con 50&nbsp;000&nbsp;€.</>,
  hint: "Elige la manta, el equipo de calor y la velocidad de la bomba que filtra el agua.",
  action: "Probar un año",
  scene: (state, change) => <PoolScene state={state} change={change} />,
};

export default function L62Eficiencia() {
  return <Leccion id="tec1b-62" title="Eficiencia energética" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { cover: 2, heater: 2, speed: 3 })} check={checkPool} hojas={HOJAS} reto={RETO} />;
}
