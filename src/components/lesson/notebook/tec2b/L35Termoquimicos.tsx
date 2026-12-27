"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, Zona, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2, Ts } from "./piezas";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión · 4. Tratamientos termoquímicos. */

export const STEEL = ["al carbono", "con Al y Cr"] as const;
export const GAS = ["nitrógeno", "amoníaco", "CO"] as const;
export const HEAT = [300, 510, 930] as const;
export const AFTER = ["nada", "temple"] as const;
const HARD = 1000;
const WARP = 10;
export type Cam = { steel: number; gas: number; heat: number; after: number };
/** Dureza de la superficie, en HV, y deformación, en µm. Valores orientativos. */
export function cam(s: Cam) {
  const warp = s.heat === 2 || s.after === 1 ? 40 : 3;
  if (s.gas === 1 && s.heat === 1) return { hv: s.steel ? 1100 : 450, warp };
  if (s.gas === 2 && s.heat === 2 && s.after === 1) return { hv: 750, warp };
  return { hv: 200, warp };
}

export function checkCam(s: Cam) {
  if (s.gas === 0) return { ok: false, message: "La molécula de nitrógeno es muy estable: no se separa en átomos y no entra nada en el acero." };
  if (s.gas === 2) return { ok: false, message: "El CO aporta carbono. Esa capa solo se endurece con un temple desde más de 900 °C, y la leva se deforma." };
  if (s.heat === 0) return { ok: false, message: "A 300 °C el amoníaco apenas se descompone y el nitrógeno casi no avanza por el acero." };
  if (s.heat === 2) return { ok: false, message: "A 930 °C todo el acero pasa a austenita. Al enfriar cambia de volumen y la leva se deforma 40 µm." };
  if (s.after === 1) return { ok: false, message: "La capa ya era dura. El temple vuelve a calentar toda la leva y la deforma 40 µm." };
  if (s.steel === 0) return { ok: false, message: "Entra nitrógeno, pero sin aluminio ni cromo los nitruros no son tan duros: solo se llega a unos 450 HV." };
  return { ok: true, message: "El amoníaco suelta nitrógeno, que forma nitruros muy duros con el aluminio y el cromo. Como no se pasa de 510 °C ni se templa, la leva conserva su medida." };
}

type State = Cam & { checked: boolean };
const INITIAL: State = { steel: 0, gas: 2, heat: 2, after: 1, checked: false };

function TableScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Elemento que añade cada tratamiento" : "Usos de cada tratamiento"}>
      {() => (
        <Tabla
          x={16}
          y={50}
          cols={beat === 0 ? ["tratamiento", "añade", "se usa"] : ["tratamiento", "pieza", "¿temple?"]}
          widths={[158, 146, 144]}
          rowH={52}
          size={19}
          rows={
            beat === 0
              ? [
                  ["cementación", "carbono", "gas CO"],
                  ["nitruración", "nitrógeno", "amoníaco"],
                  ["carbonitruración", "los dos", "cianuro fundido"],
                ]
              : [
                  ["cementación", "engranajes", "sí, después"],
                  ["nitruración", "levas, camisas", "no hace falta"],
                  ["carbonitruración", "tornillería", "sí, después"],
                ]
          }
        />
      )}
    </Lienzo>
  );
}

const G: Plano = { x: 66, y: 248, w: 380, h: 190, x0: 0, x1: 3, y0: 0, y1: 70 };
const HARDNESS: readonly Punto[] = Array.from({ length: 31 }, (_, k) => [k / 10, 30 + 32 / (1 + Math.exp((k / 10 - 1) * 6))] as const);
function CarburizeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El carbono del gas entra por la superficie" : "Dureza según la profundidad tras cementar y templar"}>
      {(id) =>
        beat === 0 ? (
          <>
            <defs>
              <linearGradient id={`${id}-c`} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={TPAL.accent} stopOpacity="0.85" />
                <stop offset="0.45" stopColor={TPAL.accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            <g pointerEvents="none">
              <rect x={60} y={130} width={360} height={136} fill={TPAL.steelMid} />
              <rect x={60} y={130} width={360} height={136} fill={`url(#${id}-c)`} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            </g>
            {[120, 240, 360].map((x) => (
              <g key={x}>
                <ForceArrow x1={x} y1={72} x2={x} y2={122} color={TPAL.ink} width={3.6} />
                <T x={x} y={60} size={22} bold>
                  CO
                </T>
              </g>
            ))}
            <T x={240} y={166} size={21} bold color="#ffffff">
              entra carbono
            </T>
            <T x={240} y={244} size={21} bold>
              núcleo con 0,2 % de C
            </T>
          </>
        ) : (
          <>
            <Zona p={G} pts={[[0, 0], [0, 70], [1, 70], [1, 0]]} fill={TPAL.accentSoft} />
            <EjesPlano p={G} xs={[0, 1, 2, 3]} ys={[30, 60]} xName="profundidad; mm" yName="HRC" />
            <Linea p={G} pts={HARDNESS} color={TPAL.accent} width={4.5} />
            <T x={en(G, 0.5, 0)[0]} y={210} size={21} bold color={TPAL.accent}>
              capa dura
            </T>
            <T x={en(G, 2.1, 0)[0]} y={210} size={21} bold>
              núcleo tenaz
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function NitrideScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El amoníaco se descompone sobre el acero" : "Comparación entre cementar y nitrurar"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none">
              <rect x={60} y={174} width={360} height={104} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <rect x={61} y={175} width={358} height={20} fill={TPAL.water} fillOpacity={0.6} />
            </g>
            <Ts x={110} y={72} size={25} bold color={TPAL.water}>
              NH₃
            </Ts>
            <ForceArrow x1={118} y1={84} x2={158} y2={128} color={TPAL.steelStroke} width={3} />
            <T x={180} y={146} size={24} bold color={TPAL.water}>
              N
            </T>
            <ForceArrow x1={194} y1={148} x2={230} y2={174} color={TPAL.water} width={3.6} />
            <ForceArrow x1={140} y1={66} x2={316} y2={66} color={TPAL.steelStroke} width={3} />
            <Ts x={344} y={74} size={24} bold color={TPAL.muted}>
              H₂
            </Ts>
            <T x={240} y={222} size={21} bold color={TPAL.blueprintDark}>
              nitruros
            </T>
            <T x={240} y={260} size={21} bold>
              510 °C
            </T>
          </>
        ) : (
          <Tabla
            x={16}
            y={50}
            cols={["", "cementar", "nitrurar"]}
            widths={[148, 150, 150]}
            rowH={52}
            size={20}
            rows={[
              ["temperatura", "más de 900 °C", "500 a 525 °C"],
              ["temple", "sí", "no"],
              ["la pieza", "se deforma", "casi no cambia"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

const LOBE = "M-50,24 A50,50 0 1 0 50,24 Q42,-6 20,-62 Q0,-92 -20,-62 Q-42,-6 -50,24 Z";
function CamScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { steel, gas, heat, after, checked } = state;
  const ok = checkCam(state).ok;
  const r = cam(state);
  const bent = checked && r.warp > WARP;
  const skin = !checked || r.hv < 300 ? null : gas === 1 ? TPAL.water : TPAL.accent;
  return (
    <Lienzo label={`Leva de acero ${STEEL[steel]}, en ${GAS[gas]} a ${HEAT[heat]} °C; después, ${AFTER[after]}`}>
      {(id) => (
        <>
          <Caption x={14} y={20} text="Leva, vista de frente" />
          <g transform="translate(124 146) scale(1.15)" strokeLinejoin="round" pointerEvents="none">
            <clipPath id={`${id}-lobe`}>
              <path d={LOBE} />
            </clipPath>
            <g transform={bent ? "rotate(7) scale(1.05 0.97)" : undefined}>
              <path d={LOBE} fill={TPAL.steelMid} />
              {skin && <path d={LOBE} fill="none" stroke={skin} strokeWidth={gas === 1 ? 10 : 22} clipPath={`url(#${id}-lobe)`} />}
              <path d={LOBE} fill="none" stroke={TPAL.steelStroke} strokeWidth={2} />
              <circle cx={0} cy={24} r={18} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
            </g>
            {bent && <path d={LOBE} fill="none" stroke={TPAL.warn} strokeWidth={2} strokeDasharray="6 4" />}
          </g>
          <T x={124} y={266} size={18} bold color={TPAL.muted}>
            {checked ? (bent ? "deformada" : "conserva su forma") : "sin tratar"}
          </T>
          {checked && skin && (
            <T x={124} y={290} size={17} bold color={skin}>
              {gas === 1 ? "capa con nitruros" : "capa con carbono"}
            </T>
          )}
          <Mandos
            filas={[
              ["Acero", "acero", STEEL, steel, (v) => change({ steel: v })],
              ["Gas", "gas", GAS, gas, (v) => change({ gas: v })],
              ["Horno; °C", "horno", HEAT.map(String), heat, (v) => change({ heat: v })],
              ["Después", "después", AFTER, after, (v) => change({ after: v })],
            ]}
            title="Leva"
            rows={[
              ["1000 HV o más", checked ? `${r.hv} HV` : "sin medir", mark(checked, r.hv >= HARD)],
              ["Deformación: hasta 10 µm", checked ? `${r.warp} µm` : "sin medir", mark(checked, r.warp <= WARP)],
            ]}
            badge={checked ? (ok ? "leva aceptada" : "leva rechazada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "la superficie",
    title: "Otro acero, solo por fuera",
    say: "La parte que roza necesita dureza. El resto necesita aguantar golpes.",
    doubt: ["¿Hay más tratamientos?", "Sí. La cianuración es una carbonitruración en baño de cianuro, y la sulfinización añade azufre para que la pieza roce menos."],
    steps: [
      <p key="a">Los tratamientos <strong>termoquímicos</strong> añaden un elemento a la superficie del acero para que sea más dura o resista mejor el desgaste.</p>,
      <p key="b">El <strong>núcleo</strong> casi no cambia. Así, la pieza no se desgasta por fuera ni se rompe por dentro.</p>,
    ],
    scene: (beat) => <TableScene beat={beat} />,
  },
  {
    eyebrow: "cementación",
    title: "Añadir carbono",
    say: "Cementar no endurece: prepara la superficie para el temple.",
    doubt: ["¿Puede perderse el carbono?", "Sí. La reacción es reversible: a alta temperatura, el CO₂ se lleva carbono del acero. Por eso se controla la atmósfera del horno."],
    steps: [
      <div key="a">
        <p>Por encima de A₃, la <strong>austenita</strong> admite carbono. Lo aporta un gas con CO.</p>
        <Formula tex="2\,\text{CO}\to \text{C}+\text{CO}_2" />
      </div>,
      <p key="b">Después se <strong>templa</strong>. Donde hay carbono se forma martensita muy dura; el núcleo, con poco carbono, sigue tenaz.</p>,
    ],
    scene: (beat) => <CarburizeScene beat={beat} />,
  },
  {
    eyebrow: "nitruración",
    title: "Duro sin templar",
    say: "Si la pieza ya tiene su medida exacta, conviene calentarla poco.",
    steps: [
      <div key="a">
        <p>A unos 510&nbsp;°C, el <strong>amoníaco</strong> se descompone. El nitrógeno entra en el acero y forma nitruros.</p>
        <Formula tex="2\,\text{NH}_3\to 2\,\text{N}+3\,\text{H}_2" />
      </div>,
      <div key="b">
        <p>Los nitruros ya son duros: <strong>no hace falta temple</strong> y la pieza apenas se deforma.</p>
        <Note tone="purple">Con aluminio y cromo en el acero se pasa de 1000&nbsp;HV.</Note>
      </div>,
    ],
    scene: (beat) => <NitrideScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "endurecer una leva",
  title: "Dura y con su medida",
  say: "La leva ya está rectificada. Si se deforma, hay que tirarla.",
  pista: "Busca un tratamiento que endurezca sin formar austenita.",
  lead: <>Endurece la superficie de una leva hasta 1000&nbsp;HV sin deformarla más de 10&nbsp;µm.</>,
  hint: "HV es la dureza Vickers. Elige el acero, el gas, la temperatura y lo que se hace después. Valores orientativos.",
  action: "Tratar la leva",
  scene: (state, change) => <CamScene state={state} change={change} />,
};

export default function L35Termoquimicos() {
  return <Leccion2 id="tec2b-35" title="Tratamientos termoquímicos" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { steel: 2, gas: 3, heat: 3, after: 2 })} check={checkCam} hojas={HOJAS} reto={RETO} />;
}
