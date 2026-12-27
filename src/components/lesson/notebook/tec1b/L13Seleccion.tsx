"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { Caption, Press, n } from "../tec3/piezas";
import { Leccion, type Hoja, type Reto } from "./leccion";

/** Tecnología e Ingeniería I · 02 Materiales · 5. Selección de materiales. */

/** Módulo de Young (GPa) y precio (€/kg) orientativos. */
export const MATERIALS = [
  { name: "aluminio", insul: false, e: 70, cost: 3 },
  { name: "acero", insul: false, e: 210, cost: 1 },
  { name: "fibra de carbono", insul: false, e: 120, cost: 30 },
  { name: "fibra de aramida", insul: true, e: 70, cost: 40 },
  { name: "fibra de vidrio", insul: true, e: 25, cost: 5 },
  { name: "madera de haya", insul: true, e: 12, cost: 2 },
  { name: "PVC", insul: true, e: 3, cost: 1.5 },
] as const;
export const FILTERS = ["aísla la electricidad", "E de 15 GPa o más", "hasta 1 €/kg"] as const;
const PASS = [(m: Mat) => m.insul, (m: Mat) => m.e >= 15, (m: Mat) => m.cost <= 1];
type Mat = (typeof MATERIALS)[number];
export type Choice = { filters: boolean[]; pick: number };
export const passes = (k: number, filters: readonly boolean[]) => PASS.every((f, i) => !filters[i] || f(MATERIALS[k]));

export function checkChoice({ filters, pick }: Choice) {
  if (filters[2]) return { ok: false, message: "El encargo no pone un tope de precio: pide gastar lo menos posible. Eso es un objetivo y se mira al final, entre los que quedan." };
  if (!filters[0]) return { ok: false, message: "Quedan materiales que conducen la electricidad. Si la escalera toca un cable, la corriente pasa a la persona." };
  if (!filters[1]) return { ok: false, message: "Quedan materiales demasiado flexibles. Falta aplicar el límite de rigidez." };
  if (pick < 0) return { ok: false, message: "La criba está bien hecha. Ahora elige uno de los que quedan." };
  if (!passes(pick, filters)) return { ok: false, message: `La criba ha descartado ${MATERIALS[pick].name}. Elige entre los que quedan.` };
  if (pick !== 4) return { ok: false, message: `Cumple, pero cuesta ${n(MATERIALS[pick].cost)} €/kg. Hay otro que también cumple y es más barato.` };
  return { ok: true, message: "Fibra de vidrio: aísla, tiene rigidez suficiente y es la más barata de las que quedan. Por eso muchas escaleras de electricista son de este material." };
}

type State = Choice & { checked: boolean };
const INITIAL: State = { filters: [false, false, false], pick: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    filters: FILTERS.map((_, k) => Array.isArray(s.filters) && s.filters[k] === true),
    pick: typeof s.pick === "number" && Number.isInteger(s.pick) && s.pick >= -1 && s.pick < MATERIALS.length ? s.pick : -1,
    checked: s.checked === true,
  };
};

function FunnelScene({ beat }: { beat: number }) {
  const dots = [70, 110, 150, 190, 230];
  return (
    <Lienzo label={beat === 0 ? "Una restricción descarta candidatos" : "Un objetivo ordena los que quedan"}>
      {() => (
        <>
          {dots.map((x, k) => (
            <circle key={x} cx={x} cy={50} r={13} fill={k % 2 ? TPAL.accentSoft : TPAL.blueprintSoft} stroke={k % 2 ? TPAL.accent : TPAL.blueprint} strokeWidth={2.4} />
          ))}
          <path d="M40,96 H260" stroke={TPAL.warn} strokeWidth={6} strokeDasharray="26 14" />
          <T x={290} y={84} size={19} bold anchor="start" color={TPAL.warn}>
            restricción
          </T>
          <T x={290} y={110} size={16} anchor="start">
            «3 kg como máximo»
          </T>
          {[110, 190].map((x) => (
            <circle key={x} cx={x} cy={150} r={13} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
          ))}
          {beat >= 1 && (
            <g>
              <Flecha x1={150} y1={178} x2={150} y2={222} width={3} head={7} />
              <circle cx={150} cy={250} r={17} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={3} />
              <T x={290} y={240} size={19} bold anchor="start" color={TPAL.ok}>
                objetivo
              </T>
              <T x={290} y={266} size={16} anchor="start">
                «lo más barato»
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SpecificScene({ beat }: { beat: number }) {
  const rows = beat === 0 ? ([["acero", 400, "400 MPa"], ["aluminio", 300, "300 MPa"]] as const) : ([["acero", 153, "51 kJ/kg"], ["aluminio", 333, "111 kJ/kg"]] as const);
  return (
    <Lienzo label={beat === 0 ? "El acero aguanta más tensión" : "Por kilo, el aluminio aguanta más del doble"}>
      {() => (
        <>
          <T x={30} y={44} size={19} bold anchor="start" color={TPAL.muted}>
            {beat === 0 ? "resistencia" : "resistencia por kilo"}
          </T>
          {rows.map(([name, v, text], k) => (
            <g key={name}>
              <T x={30} y={92 + k * 104} size={18} bold anchor="start">
                {name}
              </T>
              <rect x={30} y={102 + k * 104} width={q(v * 0.72)} height={40} rx={4} fill={k ? TPAL.accentSoft : TPAL.steelMid} stroke={k ? TPAL.accent : TPAL.steelStroke} strokeWidth={2.2} />
              <T x={42 + v * 0.72} y={129 + k * 104} size={19} bold anchor="start" color={k ? TPAL.accent : TPAL.steelStroke}>
                {text}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function LifeScene({ beat }: { beat: number }) {
  const total = (paint: number) => 100 + paint * 40;
  return (
    <Lienzo label={beat === 0 ? "Precio de compra de dos barandillas" : "Coste de dos barandillas en veinte años"}>
      {() => (
        <>
          <path d="M40,256 H440" stroke={TPAL.ink} strokeWidth={2.4} />
          <rect x={80} y={196} width={110} height={60} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} />
          <rect x={290} y={106} width={110} height={150} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
          {beat >= 1 &&
            [0, 1, 2, 3, 4].map((k) => <rect key={k} x={80} y={172 - k * 24} width={110} height={24} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={1.8} />)}
          {beat >= 1 && (
            <T x={240} y={130} size={16} bold color={TPAL.warn}>
              5 pinturas
            </T>
          )}
          <T x={135} y={beat === 0 ? 184 : 62} size={20} bold color={beat === 0 ? TPAL.ink : TPAL.warn}>
            {beat === 0 ? "100 €" : `${total(5)} €`}
          </T>
          <T x={345} y={94} size={20} bold color={TPAL.blueprint}>
            250 €
          </T>
          <T x={135} y={284} size={17} bold>
            acero pintado
          </T>
          <T x={345} y={284} size={17} bold>
            inoxidable
          </T>
        </>
      )}
    </Lienzo>
  );
}

function SieveScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  return (
    <Lienzo label={`${MATERIALS.filter((_, k) => passes(k, state.filters)).length} materiales después de la criba`}>
      {() => (
        <>
          <Caption x={12} y={24} text="Material" />
          <T x={158} y={24} size={11} bold color={TPAL.muted}>
            aísla
          </T>
          <T x={204} y={24} size={11} bold color={TPAL.muted}>
            E (GPa)
          </T>
          <T x={254} y={24} size={11} bold color={TPAL.muted}>
            €/kg
          </T>
          {MATERIALS.map((m, k) => {
            const on = passes(k, state.filters);
            const active = state.pick === k;
            const y = 32 + k * 39;
            return (
              <Press key={m.name} label={`material: ${m.name}`} pressed={active} onPress={() => change({ pick: k })}>
                <rect x={10} y={y} width={268} height={34} rx={6} fill={active ? TPAL.accentSoft : on ? "#ffffff" : "#eef1f5"} stroke={active ? TPAL.accent : TPAL.panelBorder} strokeWidth={active ? 2.2 : 1.2} />
                {[
                  [18, m.name, "start"],
                  [158, m.insul ? "sí" : "no", "middle"],
                  [204, n(m.e), "middle"],
                  [254, n(m.cost), "middle"],
                ].map(([x, t, a]) => (
                  <T key={x} x={x as number} y={y + 22} size={13} bold anchor={a as "start" | "middle"} color={on ? TPAL.ink : "#a3aebd"}>
                    {t as string}
                  </T>
                ))}
                {!on && <path d={`M16,${y + 17} H136`} stroke="#a3aebd" strokeWidth={1.6} pointerEvents="none" />}
              </Press>
            );
          })}
          <Caption x={296} y={24} text="Cribas" />
          {FILTERS.map((f, k) => (
            <Chip key={f} x={296} y={34 + k * 42} w={172} h={34} text={f} label={`criba: ${f}`} active={state.filters[k]} onPress={() => change({ filters: state.filters.map((v, i) => (i === k ? !v : v)) })} />
          ))}
          <g fill="none" stroke={TPAL.copperMid} strokeWidth={5} strokeLinecap="round">
            <path d="M352,304 L374,176 M410,304 L388,176" />
            <path d="M357,276 H405 M362,248 H400 M367,220 H395" strokeWidth={4} />
          </g>
          <path d="M296,176 H468" stroke={TPAL.ink} strokeWidth={2.4} />
          <path d="M452,162 l-8,12 h8 l-6,12" fill="none" stroke={TPAL.warn} strokeWidth={2.4} strokeLinejoin="round" />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "selección",
    title: "Cribar y después ordenar",
    say: "Una restricción se cumple o no se cumple. Un objetivo siempre se puede mejorar.",
    doubt: ["¿Qué más se mira?", "También la temperatura y la humedad donde trabajará, si se encuentra en esa medida, si se puede fabricar con tus medios y qué pasa al final de su vida."],
    steps: [
      <p key="a">Una <strong>restricción</strong> es un límite. Quien no lo cumple queda fuera, por muy bueno que sea en lo demás.</p>,
      <p key="b">Un <strong>objetivo</strong> es algo que se quiere mejorar todo lo posible. Sirve para ordenar a los que han pasado.</p>,
    ],
    scene: (beat) => <FunnelScene beat={beat} />,
  },
  {
    eyebrow: "índices",
    title: "Resistencia por kilo",
    say: "En una pieza que se mueve importa lo que aguanta cada kilo, y no solo lo que aguanta.",
    steps: [
      <p key="a">Comparado a igual sección, este acero aguanta más tensión que el aluminio.</p>,
      <div key="b">
        <p>Si la masa importa, se divide entre la densidad. Es la <strong>resistencia específica</strong>.</p>
        <Formula tex={String.raw`\frac{\sigma}{\rho} = \frac{300 \cdot 10^{6}}{2700} \approx 111\,000\ \text{J/kg}`} />
      </div>,
    ],
    scene: (beat) => <SpecificScene beat={beat} />,
  },
  {
    eyebrow: "coste",
    title: "El precio no acaba en la compra",
    say: "Los importes son un ejemplo. Lo que cuenta es sumar también el mantenimiento.",
    steps: [
      <p key="a">Una barandilla de acero pintado cuesta 100&nbsp;€. La de inoxidable, 250&nbsp;€.</p>,
      <div key="b">
        <p>La pintada necesita una mano de 40&nbsp;€ cada 4 años.</p>
        <Formula tex={String.raw`100 + 5 \cdot 40 = 300\ \text{€}`} />
        <Note tone="blue">En 20 años sale más barata la de inoxidable.</Note>
      </div>,
    ],
    scene: (beat) => <LifeScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "escalera de electricista",
  title: "Criba y elige",
  say: "Lee el encargo y separa los límites de lo que solo se quiere mejorar.",
  pista: "La fibra de carbono conduce la electricidad. «Lo más barata posible» no fija ningún número, así que no sirve para cribar.",
  lead: <>La escalera debe aislar de la electricidad y tener un módulo E de 15&nbsp;GPa como mínimo. Además, se quiere lo más barata posible.</>,
  hint: "Activa las cribas que correspondan a restricciones. Después pulsa el material que eliges.",
  action: "Revisar la elección",
  scene: (state, change) => <SieveScene state={state} change={change} />,
};

export default function L13Seleccion() {
  return <Leccion id="tec1b-13" title="Selección de materiales" initial={INITIAL} validate={validate} check={checkChoice} hojas={HOJAS} reto={RETO} />;
}
