"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL } from "../tec1/dibujo-tec";
import { Flecha } from "./electronica";
import { Bulb, Panel, Sun } from "./energia";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "./hoja";
import { Caption, Press, SpecRow, n } from "./piezas";

/** Tecnología 3.º ESO · 08 Tecnología sostenible · 2. Energía solar fotovoltaica y térmica. */

/** Tejado: dos filas de cuatro huecos al sur y una al norte. */
export const COLS = 4;
export const FACES = ["sur", "sur", "norte"] as const;
/** Hueco al que da sombra la chimenea. */
export const SHADED = 2;
/** Parte del sol que recibe un hueco. */
export const sunOf = (cell: number) => (cell === SHADED ? 0.2 : FACES[Math.floor(cell / COLS)] === "sur" ? 1 : 0.4);
/** Un panel de 400 W con 5 horas de sol y un 80 % de aprovechamiento da 1,6 kWh; un colector, 6 kWh de calor. */
export const PV = { kwh: 1.6, cost: 300 } as const;
export const HOT = { kwh: 6, cost: 900 } as const;
export const NEED = { pv: 8, hot: 6, cost: 2700 } as const;
/** Cada hueco: 0 vacío, 1 panel fotovoltaico, 2 colector térmico. */
export type Roof = readonly number[];

/** Los paneles de una fila van en serie: todos dan lo que da el que menos sol recibe. */
export function rowEnergy(roof: Roof, row: number) {
  const cells = [0, 1, 2, 3].map((c) => row * COLS + c).filter((c) => roof[c] === 1);
  return cells.length * PV.kwh * Math.min(1, ...cells.map(sunOf));
}
export const electricity = (roof: Roof) => Math.round((rowEnergy(roof, 0) + rowEnergy(roof, 1) + rowEnergy(roof, 2)) * 100) / 100;
export const heat = (roof: Roof) => Math.round(roof.reduce<number>((s, v, c) => s + (v === 2 ? HOT.kwh * sunOf(c) : 0), 0) * 100) / 100;
export const price = (roof: Roof) => roof.reduce<number>((s, v) => s + (v === 1 ? PV.cost : v === 2 ? HOT.cost : 0), 0);

export function checkRoof(roof: Roof) {
  const e = electricity(roof);
  const h = heat(roof);
  const p = price(roof);
  const mixed = roof[SHADED] === 1 && [0, 1, 3].some((c) => roof[c] === 1);
  if (e < NEED.pv) {
    if (mixed) return { ok: false, message: `Solo se producen ${n(e, 1)} kWh de electricidad. El panel que está a la sombra frena a toda su fila, porque van en serie.` };
    if (roof.slice(8).some((v) => v === 1)) return { ok: false, message: `Solo se producen ${n(e, 1)} kWh de electricidad. En la cara norte, un panel recibe menos de la mitad del sol.` };
    return { ok: false, message: `Se producen ${n(e, 1)} kWh de electricidad y hacen falta ${NEED.pv}. Faltan paneles fotovoltaicos.` };
  }
  if (h < NEED.hot) return { ok: false, message: h === 0 ? "Hay electricidad, pero el agua de la ducha sale fría: falta un colector térmico." : `El agua no llega a calentarse: el colector da ${n(h)} kWh y hacen falta ${NEED.hot}. Recibe poco sol.` };
  if (p > NEED.cost) return { ok: false, message: `La casa queda abastecida, pero cuesta ${n(p)} € y hay ${n(NEED.cost)}.` };
  return { ok: true, message: `Cada día, el tejado da ${n(e)} kWh de electricidad y ${n(h)} de agua caliente, por ${n(p)} €.` };
}

type State = { roof: number[]; checked: boolean };
const INITIAL: State = { roof: Array(12).fill(0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = Array.isArray(s.roof) ? s.roof : [];
  return { roof: INITIAL.roof.map((_, k) => index(r[k], 3, 0)), checked: s.checked === true };
};

function KindsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un panel fotovoltaico enciende una bombilla" : "El panel fotovoltaico da electricidad y el colector térmico, agua caliente"}>
      {() => (
        <>
          <Sun x={50} y={beat === 0 ? 90 : 160} r={18} />
          <Panel x={150} y={54} w={96} h={68} kind="fv" />
          <T x={198} y={144} size={15.5} bold color={TPAL.blueprint}>
            fotovoltaico
          </T>
          <Flecha x1={258} y1={88} x2={330} y2={88} width={2.6} color={TPAL.blueprint} />
          <Bulb x={372} y={80} r={20} />
          <T x={372} y={138} size={15} bold>
            electricidad
          </T>
          {beat >= 1 && (
            <g>
              <Panel x={150} y={186} w={96} h={68} kind="termico" />
              <T x={198} y={276} size={15.5} bold color={TPAL.warn}>
                térmico
              </T>
              <Flecha x1={258} y1={220} x2={330} y2={220} width={2.6} color={TPAL.warn} />
              <path d="M346,192 V178 Q346,170 354,170 H372 V180 M360,186 L364,180 H380 L384,186 Z" fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
              <path d="M362,196 V238 M372,196 V244 M382,196 V238" stroke={TPAL.water} strokeWidth={2.4} strokeDasharray="7 6" strokeLinecap="round" />
              <T x={372} y={270} size={15} bold>
                agua caliente
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function EnergyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label="Una instalación de 2 kW produce 8 kWh al día con 5 horas de sol">
      {() => (
        <>
          <Sun x={74} y={64} r={18} />
          <T x={166} y={70} size={16} bold color={TPAL.copperDark}>
            5 h de sol
          </T>
          {[0, 1, 2, 3, 4].map((k) => (
            <Panel key={k} x={46 + k * 42} y={112} w={38} h={62} kind="fv" />
          ))}
          <T x={150} y={202} size={16} bold color={TPAL.blueprint}>
            5 paneles; 2 kW
          </T>
          <Flecha x1={264} y1={143} x2={326} y2={143} width={2.8} />
          <rect x={338} y={112} width={110} height={62} rx={8} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={2.2} />
          <T x={393} y={150} size={19} bold color={TPAL.ok}>
            8 kWh
          </T>
          {beat >= 1 && (
            <T x={240} y={256} size={16} bold color={TPAL.accent}>
              se paga sola en 10 años
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ShadeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Cuatro paneles en serie al sol dan 6,4 kWh" : "Con uno a la sombra, los cuatro bajan a 1,3 kWh"}>
      {() => (
        <>
          {[0, 1].map((r) =>
            beat >= r ? (
              <g key={r}>
                <path d={`M36,${94 + r * 132} H356`} stroke={TPAL.ink} strokeWidth={2.2} />
                {[0, 1, 2, 3].map((k) => (
                  <Panel key={k} x={52 + k * 74} y={62 + r * 132} w={58} h={64} kind="fv" />
                ))}
                {r === 1 && <rect x={196} y={190} width={66} height={72} rx={4} fill={TPAL.ink} fillOpacity={0.45} />}
                <T x={410} y={92 + r * 132} size={19} bold color={r === 0 ? TPAL.ok : TPAL.warn}>
                  {r === 0 ? "6,4 kWh" : "1,3 kWh"}
                </T>
                <T x={410} y={112 + r * 132} size={14} color={TPAL.muted}>
                  al día
                </T>
              </g>
            ) : null,
          )}
        </>
      )}
    </Lienzo>
  );
}

const NAMES = ["vacío", "panel fotovoltaico", "colector térmico"] as const;

function RoofScene({ state, onChange }: { state: State; onChange: (roof: number[]) => void }) {
  const tested = state.checked;
  const res = checkRoof(state.roof);
  const e = electricity(state.roof);
  const h = heat(state.roof);
  const p = price(state.roof);
  const top = (row: number) => 58 + row * 58 + (row === 2 ? 24 : 0);
  const status = (ok: boolean) => (!tested ? "pending" : ok ? "ok" : "fail") as "pending" | "ok" | "fail";
  return (
    <Lienzo label={`Tejado con ${state.roof.filter((v) => v === 1).length} paneles fotovoltaicos y ${state.roof.filter((v) => v === 2).length} colectores térmicos`}>
      {() => (
        <>
          <Caption x={12} y={40} text="Cara sur" />
          <rect x={8} y={48} width={228} height={122} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={2} />
          <rect x={8} y={192} width={228} height={64} fill={TPAL.woodLight} stroke={TPAL.woodStroke} strokeWidth={2} />
          <Caption x={12} y={186} text="Cara norte" />
          {state.roof.map((v, c) => {
            const row = Math.floor(c / COLS);
            const x = 14 + (c % COLS) * 55;
            const y = top(row) - (row === 2 ? 0 : 4);
            return (
              <Press key={c} label={`hueco ${(c % COLS) + 1} de la fila ${row + 1}, cara ${FACES[row]}${c === SHADED ? ", a la sombra" : ""}: ${NAMES[v]}`} onPress={() => onChange(state.roof.map((o, k) => (k === c ? (o + 1) % 3 : o)))}>
                <rect x={x} y={y} width={51} height={52} rx={4} fill="#ffffff" fillOpacity={0.55} stroke={TPAL.woodDark} strokeWidth={1.2} strokeDasharray="4 3" />
                {v > 0 && <Panel x={x + 5} y={y + 5} w={41} h={42} kind={v === 1 ? "fv" : "termico"} />}
                {c === SHADED && <rect x={x} y={y} width={51} height={52} rx={4} fill={TPAL.ink} fillOpacity={0.38} pointerEvents="none" />}
              </Press>
            );
          })}
          <g pointerEvents="none">
            <rect x={136} y={24} width={28} height={28} fill="#e7a58c" stroke="#9a4a2c" strokeWidth={2} />
            <T x={170} y={40} size={12} anchor="start" color={TPAL.muted}>
              chimenea
            </T>
          </g>
          {tested && <Badge x={122} y={282} text={res.ok ? "casa abastecida" : e < NEED.pv ? "falta electricidad" : h < NEED.hot ? "agua fría" : "se pasa del presupuesto"} tone={res.ok ? "ok" : "warn"} />}

          <Caption x={256} y={40} text="Cada pulsación cambia el hueco" />
          <Panel x={258} y={50} w={34} h={34} kind="fv" />
          <T x={302} y={64} size={13} bold anchor="start" color={TPAL.blueprint}>
            fotovoltaico
          </T>
          <T x={302} y={80} size={12} anchor="start" color={TPAL.muted}>
            {`${n(PV.kwh)} kWh al sol; ${PV.cost} €`}
          </T>
          <Panel x={258} y={96} w={34} h={34} kind="termico" />
          <T x={302} y={110} size={13} bold anchor="start" color={TPAL.warn}>
            térmico
          </T>
          <T x={302} y={126} size={12} anchor="start" color={TPAL.muted}>
            {`${HOT.kwh} kWh de calor; ${HOT.cost} €`}
          </T>
          <T x={256} y={154} size={12.5} anchor="start">
            cada fila va conectada en serie
          </T>
          <Caption x={256} y={184} text="Prueba de un día" />
          <SpecRow x={256} y={190} w={208} label={`electricidad ≥ ${NEED.pv} kWh`} value={tested ? n(e, 1) : ""} status={status(e >= NEED.pv)} />
          <SpecRow x={256} y={217} w={208} label={`agua caliente ≥ ${NEED.hot} kWh`} value={tested ? n(h) : ""} status={status(h >= NEED.hot)} />
          <SpecRow x={256} y={244} w={208} label={`coste ≤ ${NEED.cost} €`} value={`${p} €`} status={status(p <= NEED.cost)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L52Solar() {
  const [state, setState] = useNotebookState("tec3-52", INITIAL, validate);
  const result = state.checked ? checkRoof(state.roof) : null;
  const pages: NotebookPage[] = [
    { title: "Dos formas de usar el sol", beats: 2, tutor: { say: ["Se parecen por fuera, pero uno da electricidad y el otro da calor."], doubts: [{ id: "cual", label: "¿Cuál aprovecha mejor el sol?", message: "Para calentar agua, el térmico: aprovecha más de la mitad de la energía que recibe. Un panel fotovoltaico, en torno al 20 %." }] } },
    { title: "Cuánta energía da", beats: 2, tutor: { say: ["Las horas de sol se cuentan como si todas fueran de pleno sol."], doubts: [{ id: "nublado", label: "¿Funciona con nubes?", message: "Sí, pero da bastante menos. Por eso el mismo panel produce más en Almería que en Asturias." }] } },
    { title: "La sombra frena a la fila", beats: 2, tutor: { say: ["En serie, la corriente es la misma en todos los paneles. La fija el que menos da."], doubts: [{ id: "diodo", label: "¿No hay forma de evitarlo?", message: "Los paneles reales llevan diodos que desvían la corriente y reducen la pérdida. Aun así, conviene evitar la sombra." }] } },
    { title: "Equipa el tejado", done: result?.ok === true, tutor: { say: ["Antes de colocar nada, busca dónde cae la sombra."], doubts: [{ id: "pista", label: "Dame una pista", message: "Cinco paneles al sol dan 8 kWh. Deja vacío el hueco de la chimenea y reserva uno soleado para el colector." }] } },
  ];
  return (
    <Notebook lessonId="tec3-52" title="Energía solar" level="Tecnología; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; energía solar"
              title="Dos formas de usar el sol"
              beat={beat}
              steps={[
                <p key="a">Un panel <strong>fotovoltaico</strong> transforma la luz en electricidad con células de silicio.</p>,
                <p key="b">Un colector <strong>térmico</strong> calienta el agua que circula por su interior.</p>,
              ]}
            >
              <KindsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; producción"
              title="Cuánta energía da"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Se multiplica la potencia por las horas de sol. En cables y aparatos se pierde un 20&nbsp;%:</p>
                  <Formula tex={String.raw`2 \cdot 5 \cdot 0{,}8 = 8\ \text{kWh}`} />
                </div>,
                <div key="b">
                  <p>Si costó 6000&nbsp;€ y ahorra 600&nbsp;€ al año, se recupera en:</p>
                  <Formula tex={String.raw`\dfrac{6000}{600} = 10\ \text{años}`} />
                </div>,
              ]}
            >
              <EnergyScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; colocación"
              title="La sombra frena a la fila"
              beat={beat}
              steps={[
                <p key="a">Los paneles de una fila se conectan en serie. Al sol, cada uno da 1,6&nbsp;kWh al día.</p>,
                <div key="b">
                  <p>Si a uno le da la sombra, los demás bajan con él.</p>
                  <Note tone="blue">En España, los paneles rinden más orientados al sur.</Note>
                </div>,
              ]}
            >
              <ShadeScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="instalar paneles"
            title="Equipa el tejado"
            lead={<>La casa necesita {NEED.pv}&nbsp;kWh de electricidad y {NEED.hot}&nbsp;kWh de agua caliente al día.</>}
            hint="Pulsa un hueco para poner un panel fotovoltaico, un colector térmico o dejarlo vacío."
            action="Medir un día de sol"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <RoofScene state={state} onChange={(roof) => setState({ roof, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
