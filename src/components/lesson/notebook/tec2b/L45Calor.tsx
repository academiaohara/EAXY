"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2, Ts } from "./piezas";
import { Bloque } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 6. Calor y primer principio de la termodinámica. */

/** Calores específicos, en J/kg·°C. */
export const C = { agua: 4186, acero: 460 } as const;
/** Temperatura de equilibrio de acero y agua sin pérdidas. */
export const balance = (steel: number, hot: number, water: number, cold: number) => (steel * C.acero * hot + water * C.agua * cold) / (steel * C.acero + water * C.agua);

export const WATER = [20, 40, 60, 100] as const;
export const COLD = [5, 20, 30] as const;
const [PIECE, OVEN, MAX_T, MAX_KG, MIN_COLD] = [10, 820, 40, 80, 15];
export type Bath = { m: number; t: number };
export const final = (s: Bath) => Math.round(balance(PIECE, OVEN, WATER[s.m], COLD[s.t]));

export function checkBath(s: Bath) {
  if (COLD[s.t] < MIN_COLD) return { ok: false, message: `Con el agua a ${COLD[s.t]} °C el enfriamiento es demasiado brusco y la pieza se agrieta. El agua tiene que estar a ${MIN_COLD} °C o más.` };
  if (WATER[s.m] > MAX_KG) return { ok: false, message: `${WATER[s.m]} kg de agua no caben en la cuba, que admite ${MAX_KG} kg.` };
  if (final(s) > MAX_T) return { ok: false, message: `El baño acaba a ${final(s)} °C. ${s.t === 2 ? "Partiendo de 30 °C queda poco margen para absorber el calor." : "Hay poca agua para repartir el calor que cede el acero."}` };
  return { ok: true, message: `El acero baja casi 800 °C y el agua sube solo unos ${final(s) - COLD[s.t]} °C: hay seis veces más masa y su calor específico es nueve veces mayor.` };
}

type State = Bath & { checked: boolean };
const INITIAL: State = { m: 0, t: 0, checked: false };
const HOT = "#e2683c";

function HeatScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El calor pasa del cuerpo caliente al frío" : "Calentar un kilo de agua cuesta nueve veces más que uno de acero"}>
      {() =>
        beat === 0 ? (
          <>
            <Bloque x={136} y={196} w={132} h={112} text="80 °C" size={27} fill="#f3b49b" stroke={TPAL.warn} />
            <Bloque x={344} y={196} w={132} h={112} text="20 °C" size={27} fill={TPAL.waterSoft} stroke={TPAL.water} />
            <ForceArrow x1={208} y1={140} x2={272} y2={140} color={HOT} width={6} />
            <T x={240} y={66} size={23} bold color={TPAL.warn}>
              calor
            </T>
            <T x={240} y={250} size={22} bold>
              hasta igualar la temperatura
            </T>
          </>
        ) : (
          <>
            <T x={240} y={66} size={21} bold>
              calentar 1 kg un grado
            </T>
            <Barras
              x={92}
              y={104}
              w={290}
              max={4186}
              h={42}
              gap={76}
              size={23}
              rows={[
                ["agua", C.agua, "4186 J", TPAL.water],
                ["acero", C.acero, "460 J", TPAL.steelStroke],
              ]}
            />
          </>
        )
      }
    </Lienzo>
  );
}

function BalanceScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Acero caliente sobre 400 kg de agua a 25 °C" : "Acero y agua acaban a 30 °C"}>
      {() => (
        <>
          <rect x={90} y={150} width={220} height={122} fill={TPAL.waterSoft} pointerEvents="none" />
          <path d="M88,126 V274 H312 V126" fill="none" stroke={TPAL.steelStroke} strokeWidth={3.4} strokeLinejoin="round" pointerEvents="none" />
          <Bloque x={200} y={beat ? 272 : 98} w={86} h={46} text="23 kg" size={21} fill={beat ? TPAL.steelMid : "#f3b49b"} stroke={beat ? TPAL.steelStroke : TPAL.warn} />
          <T x={200} y={186} size={21} bold color={TPAL.water}>
            400 kg de agua
          </T>
          {beat === 0 ? (
            <>
              <T x={260} y={82} size={24} bold color={TPAL.warn} anchor="start">
                ¿? °C
              </T>
              <T x={328} y={214} size={24} bold color={TPAL.water} anchor="start">
                25 °C
              </T>
            </>
          ) : (
            <T x={328} y={214} size={26} bold color={TPAL.ok} anchor="start">
              30 °C
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function GasScene({ beat }: { beat: number }) {
  const engine = beat === 0;
  const px = engine ? 268 : 226;
  return (
    <Lienzo label={engine ? "Entran 100 kJ de calor; salen 35 kJ de trabajo y 65 kJ se quedan en el gas" : "Entran 100 kJ de trabajo; salen 35 kJ de calor y 65 kJ se quedan en el gas"}>
      {() => (
        <>
          <g strokeLinejoin="round" pointerEvents="none">
            <rect x={90} y={104} width={px - 90} height={104} fill={TPAL.copperLight} />
            <path d="M312,102 H90 V210 H312" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
            <rect x={px} y={105} width={18} height={102} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
            <rect x={px + 18} y={149} width={82} height={14} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
          </g>
          <T x={(90 + px) / 2} y={146} size={20} bold color={TPAL.copperDark}>
            gas
          </T>
          <Ts x={(90 + px) / 2} y={180} size={21} bold color={TPAL.copperDark}>
            +65 kJ
          </Ts>
          {engine ? <ForceArrow x1={150} y1={272} x2={150} y2={216} color={HOT} width={6} /> : <ForceArrow x1={150} y1={214} x2={150} y2={258} color={HOT} width={4} />}
          <T x={166} y={258} size={21} bold color={TPAL.warn} anchor="start">
            {engine ? "calor: 100 kJ" : "calor: 35 kJ"}
          </T>
          {engine ? <ForceArrow x1={372} y1={128} x2={436} y2={128} color={TPAL.blueprint} width={4} /> : <ForceArrow x1={440} y1={128} x2={352} y2={128} color={TPAL.blueprint} width={6} />}
          <T x={400} y={90} size={21} bold color={TPAL.blueprint}>
            {engine ? "trabajo: 35 kJ" : "trabajo: 100 kJ"}
          </T>
          <T x={210} y={64} size={23} bold>
            {engine ? "motor" : "compresor"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function BathScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { m, t, checked } = state;
  const ok = checkBath(state).ok;
  const depth = WATER[m] * 1.25;
  const end = final(state);
  const cracked = checked && COLD[t] < MIN_COLD;
  const spill = WATER[m] > MAX_KG;
  const surface = 264 - Math.min(depth, 101);
  return (
    <Lienzo label={`Cuba con ${WATER[m]} kg de agua a ${COLD[t]} °C`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Temple en agua" />
          <g strokeLinejoin="round" pointerEvents="none">
            <rect x={32} y={q(surface)} width={150} height={q(264 - surface)} fill={checked && end > MAX_T ? "#f6d9cd" : TPAL.waterSoft} />
            <path d="M30,164 V266 H184 V164" fill="none" stroke={spill && checked ? TPAL.warn : TPAL.steelStroke} strokeWidth={3.4} />
          </g>
          <Bloque x={107} y={checked ? 263 : 102} w={64} h={checked ? 22 : 30} text={cracked ? undefined : "10 kg"} size={16} fill={checked ? TPAL.steelMid : "#f3b49b"} stroke={checked && !cracked ? TPAL.steelStroke : TPAL.warn} />
          {checked && spill && <path d="M30,163 Q20,164 20,180 V262 M184,163 Q191,164 191,180 V214" fill="none" stroke={TPAL.water} strokeWidth={4} strokeLinecap="round" pointerEvents="none" />}
          {cracked && <path d="M88,241 l6,8 l-5,6 l7,8 M126,241 l-5,9 l7,5 l-5,8" fill="none" stroke={TPAL.warn} strokeWidth={2.4} pointerEvents="none" />}
          {!checked && (
            <T x={146} y={92} size={18} bold color={TPAL.warn} anchor="start">
              820 °C
            </T>
          )}
          <T x={194} y={236} size={18} bold color={checked ? (end > MAX_T ? TPAL.warn : TPAL.ok) : TPAL.water} anchor="start">
            {`${checked ? end : COLD[t]} °C`}
          </T>
          <T x={107} y={296} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "pieza recién sacada" : cracked ? "la pieza se agrieta" : spill ? "el agua rebosa" : `todo queda a ${end} °C`}
          </T>
          <Mandos
            filas={[
              ["Agua; kg", "agua", WATER.map(String), m, (i) => change({ m: i })],
              ["Agua al empezar; °C", "temperatura", COLD.map(String), t, (i) => change({ t: i })],
            ]}
            title="Temple"
            rows={[
              ["Agua al final: hasta 40 °C", checked ? `${end} °C` : "sin probar", mark(checked, end <= MAX_T)],
              ["Al empezar: 15 °C o más", checked ? `${COLD[t]} °C` : "sin probar", mark(checked, COLD[t] >= MIN_COLD)],
              ["Cuba: hasta 80 kg", checked ? `${WATER[m]} kg` : "sin probar", mark(checked, !spill)],
            ]}
            badge={checked ? (ok ? "pieza templada" : "temple rechazado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "calor y temperatura",
    title: "Energía que cambia de cuerpo",
    say: "Un cuerpo no «tiene» calor: el calor es la energía mientras pasa de uno a otro.",
    doubt: ["¿Y las calorías?", "Son otra unidad: 1 cal son unos 4,19 J, lo que calienta un grado un gramo de agua."],
    steps: [
      <p key="a">El <strong>calor</strong> pasa del cuerpo más caliente al más frío. Se detiene cuando los dos tienen la misma <strong>temperatura</strong>.</p>,
      <div key="b">
        <p>Cuánto hace falta depende de la masa, del salto de temperatura y del <strong>calor específico</strong> del material.</p>
        <Formula tex="Q=m\,c\,\Delta T" />
      </div>,
    ],
    scene: (beat) => <HeatScene beat={beat} />,
  },
  {
    eyebrow: "equilibrio térmico",
    title: "Lo que uno cede, el otro lo toma",
    say: "Con una pieza y un cubo de agua se puede averiguar la temperatura de un horno.",
    steps: [
      <p key="a">Una pieza de acero sale del horno y se mete en agua a 25&nbsp;°C. Sin pérdidas, <strong>todo el calor</strong> que cede lo toma el agua.</p>,
      <div key="b">
        <p>El agua sube 5&nbsp;°C. El acero ha bajado hasta esos mismos <strong>30&nbsp;°C</strong>.</p>
        <Formula tex="23\cdot 460\cdot\Delta T=400\cdot 4186\cdot 5" />
        <Formula tex="\Delta T\approx 791\ ^\circ\text{C}" />
        <Note tone="purple">El horno estaba a unos 821&nbsp;°C.</Note>
      </div>,
    ],
    scene: (beat) => <BalanceScene beat={beat} />,
  },
  {
    eyebrow: "primer principio",
    title: "La cuenta de un gas",
    say: "Es la conservación de la energía, contando también el calor.",
    doubt: ["¿Y si la energía interna baja?", "El gas se enfría. Ocurre cuando entrega más trabajo que el calor que recibe."],
    steps: [
      <div key="a">
        <p>En un <strong>motor</strong> entra calor. Una parte empuja el émbolo y el resto calienta el gas: aumenta su <strong>energía interna</strong>, U.</p>
        <Formula tex="Q=\Delta U+W" />
      </div>,
      <div key="b">
        <p>En el compresor de un <strong>frigorífico</strong> es al revés: entra trabajo y sale calor.</p>
        <Formula tex="W=\Delta U+Q" />
      </div>,
    ],
    scene: (beat) => <GasScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "baño de temple",
  title: "Que el agua no se caliente",
  say: "El acero cede el mismo calor de siempre. Lo que cambia es entre cuánta agua se reparte.",
  pista: "Con 40 kg de agua a 20 °C el baño termina a 41 °C.",
  lead: <>Prepara el baño para una pieza de acero de 10&nbsp;kg a 820&nbsp;°C. Al final, el agua no puede pasar de 40&nbsp;°C.</>,
  hint: "La cuba admite 80 kg. Con el agua por debajo de 15 °C, la pieza se agrieta.",
  action: "Sumergir la pieza",
  scene: (state, change) => <BathScene state={state} change={change} />,
};

export default function L45Calor() {
  return <Leccion2 id="tec2b-45" title="Calor y primer principio de la termodinámica" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { m: 4, t: 3 })} check={checkBath} hojas={HOJAS} reto={RETO} />;
}
