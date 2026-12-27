"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 02 Materiales y fabricación · 3. Aceros y tratamientos térmicos. */

export const CARBON = [0.1, 0.45, 0.8, 3] as const;
export const HEAT = [600, 850] as const;
export const COOL = ["agua", "aire", "horno"] as const;
/** Temperatura del revenido en °C; 0 es sin revenido. */
export const TEMPER = [0, 200, 400, 600] as const;
export const MIN_HV = 450;
export const MIN_K = 12;
export type Recipe = { carbon: number; heat: number; cool: number; temper: number };
/** Valores orientativos de dureza (HV) y tenacidad (J) según el carbono. */
const SOFT = { hv: [100, 170, 200, 220], k: [170, 60, 20, 4] } as const;
const AIR = { hv: [120, 220, 310, 260], k: [150, 50, 15, 3] } as const;
const QUENCH = [
  { hv: [350, 650, 830, 700], k: [60, 8, 3, 1] },
  { hv: [322, 598, 764, 644], k: [80, 15, 6, 1] },
  { hv: [245, 455, 581, 490], k: [110, 30, 14, 2] },
  { hv: [158, 293, 374, 315], k: [150, 80, 40, 3] },
] as const;
/** Por debajo de unos 800 °C el acero no cambia por dentro, así que el enfriamiento no lo templa. */
export const quenched = (r: Recipe) => HEAT[r.heat] >= 800 && r.cool === 0;
export function steelOf(r: Recipe) {
  const t = quenched(r) ? QUENCH[r.temper] : HEAT[r.heat] >= 800 && r.cool === 1 ? AIR : SOFT;
  return { hv: t.hv[r.carbon], k: t.k[r.carbon] };
}

export function checkSteel(r: Recipe) {
  const { hv, k } = steelOf(r);
  if (CARBON[r.carbon] > 2.1) return { ok: false, message: `Con un 3 % de carbono no es acero, es fundición. Absorbe ${k} J y el filo salta al primer golpe.` };
  if (hv < MIN_HV) {
    if (HEAT[r.heat] < 800) return { ok: false, message: `A 600 °C el acero no llega a transformarse y el enfriamiento no lo templa. Se queda en ${hv} HV y el filo se dobla.` };
    if (r.cool > 0) return { ok: false, message: `Se ha enfriado despacio ${r.cool === 1 ? "al aire" : "dentro del horno"} y queda blando, con ${hv} HV. El filo se dobla.` };
    if (r.carbon === 0) return { ok: false, message: `Con solo un 0,1 % de carbono, el temple apenas endurece: ${hv} HV. El filo se dobla.` };
    return { ok: false, message: `El revenido a ${TEMPER[r.temper]} °C ha quitado demasiada dureza: quedan ${hv} HV y el filo se dobla.` };
  }
  if (k < MIN_K) return { ok: false, message: r.temper === 0 ? `Recién templada es muy dura, ${hv} HV, pero solo absorbe ${k} J y el filo salta. Le falta un revenido.` : `Tiene ${hv} HV, pero solo absorbe ${k} J y el filo salta. Con tanto carbono necesita un revenido más caliente.` };
  return { ok: true, message: `El filo tiene ${hv} HV y absorbe ${k} J: corta y aguanta los golpes.` };
}

type State = Recipe & { checked: boolean };
const INITIAL: State = { carbon: 0, heat: 0, cool: 1, temper: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { carbon: index(s.carbon, 4, 0), heat: index(s.heat, 2, 0), cool: index(s.cool, 3, 1), temper: index(s.temper, 4, 0), checked: s.checked === true };
};

/** Escala de carbono: hierro, acero y fundición. */
function CarbonScene({ beat }: { beat: number }) {
  const X = (c: number) => 50 + c * 90;
  return (
    <Lienzo label={beat === 0 ? "Acero hasta el 2,1 % de carbono; más allá, fundición" : "Más carbono da más dureza y menos ductilidad"}>
      {() => (
        <>
          <rect x={X(0)} y={90} width={X(2.1) - X(0)} height={54} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
          <rect x={X(2.1)} y={90} width={X(4.2) - X(2.1)} height={54} fill="#e2e8f0" stroke={TPAL.steelStroke} strokeWidth={2.4} />
          <T x={X(1.05)} y={123} size={19} bold color={TPAL.blueprint}>
            acero
          </T>
          <T x={X(3.15)} y={123} size={19} bold>
            fundición
          </T>
          <T x={X(0)} y={168} size={15}>
            0 %
          </T>
          <T x={X(2.1)} y={168} size={16} bold color={TPAL.accent}>
            2,1 %
          </T>
          <T x={X(4.2) - 26} y={168} size={15}>
            carbono
          </T>
          {beat >= 1 && (
            <g>
              <path d="M50,244 L239,244 L239,204 Z" fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2} strokeLinejoin="round" />
              <T x={210} y={266} size={16} bold color={TPAL.warn}>
                dureza
              </T>
              <path d="M50,204 L50,244 L239,244 Z" fill={TPAL.okSoft} fillOpacity={0.8} stroke={TPAL.ok} strokeWidth={2} strokeLinejoin="round" />
              <T x={88} y={266} size={16} bold color={TPAL.ok}>
                ductilidad
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

const Axes = ({ x, y, w, h, size }: { x: number; y: number; w: number; h: number; size: number }) => (
  <g>
    <path d={`M${x},${y} V${y + h} H${x + w}`} fill="none" stroke={TPAL.ink} strokeWidth={2} />
    <T x={x + 8} y={y + size * 0.6} size={size} anchor="start">
      °C
    </T>
    <T x={x + w} y={y + h + size + 3} size={size} anchor="end">
      tiempo
    </T>
  </g>
);

function QuenchScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Temple: calentar por encima de 800 grados y enfriar en agua" : "Recocido: enfriar muy despacio dentro del horno"}>
      {() => (
        <>
          <Axes x={70} y={44} w={370} h={206} size={15} />
          <path d="M70,90 H440" stroke={TPAL.muted} strokeWidth={1.4} strokeDasharray="5 4" />
          <T x={60} y={95} size={14} color={TPAL.muted} anchor="end">
            800
          </T>
          <path d="M70,246 L140,76 H190" fill="none" stroke={TPAL.steelStroke} strokeWidth={3.4} strokeLinejoin="round" />
          <path d="M190,76 L206,244" stroke={TPAL.blueprint} strokeWidth={3.8} strokeLinecap="round" />
          <T x={beat === 0 ? 220 : 186} y={beat === 0 ? 180 : 216} size={17} bold color={TPAL.blueprint} anchor={beat === 0 ? "start" : "end"}>
            {beat === 0 ? "en agua; muy duro" : "duro"}
          </T>
          {beat >= 1 && (
            <g>
              <path d="M190,76 C260,96 340,170 420,236" fill="none" stroke={TPAL.ok} strokeWidth={3.8} strokeLinecap="round" />
              <T x={300} y={118} size={17} bold color={TPAL.ok} anchor="start">
                en el horno; blando
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function TemperScene({ beat }: { beat: number }) {
  const bars = beat === 0 ? [[230, TPAL.warn, "650 HV"], [20, TPAL.warn, "8 J"]] as const : [[161, TPAL.ok, "455 HV"], [76, TPAL.ok, "30 J"]] as const;
  return (
    <Lienzo label={beat === 0 ? "Recién templado: 650 HV y solo 8 julios" : "Tras un revenido a 400 grados: 455 HV y 30 julios"}>
      {() => (
        <>
          <T x={240} y={60} size={18} bold color={beat === 0 ? TPAL.warn : TPAL.ok}>
            {beat === 0 ? "solo templado" : "templado y revenido a 400 °C"}
          </T>
          {["dureza", "tenacidad"].map((t, k) => (
            <g key={t}>
              <T x={130} y={123 + k * 80} size={17} bold anchor="end">
                {t}
              </T>
              <rect x={144} y={98 + k * 80} width={bars[k][0]} height={40} rx={4} fill={beat === 0 ? TPAL.warnSoft : TPAL.okSoft} stroke={bars[k][1]} strokeWidth={2.4} />
              <T x={156 + bars[k][0]} y={124 + k * 80} size={17} bold color={bars[k][1]} anchor="start">
                {bars[k][2]}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

/** Hacha con el filo entero, doblado o mellado. */
function Axe({ x, y, edge }: { x: number; y: number; edge: "bien" | "doblado" | "saltado" | "nuevo" }) {
  const c = edge === "doblado" || edge === "saltado" ? TPAL.warn : TPAL.steelStroke;
  const blade = edge === "doblado" ? "M46,-22 Q60,-10 48,2 Q36,12 50,24" : edge === "saltado" ? "M46,-22 L50,-10 L40,-5 L50,2 L38,8 L50,14 L46,24" : "M46,-22 Q56,0 46,24";
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <rect x={-7} y={-26} width={14} height={78} rx={4} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
      <path d={`M-14,-14 H10 ${blade.replace("M46,-22", "L46,-22")} L10,14 H-14 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
      <path d={blade} fill="none" stroke={c} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function ForgeScene({ state, onChange }: { state: State; onChange: (r: Recipe) => void }) {
  const tested = state.checked;
  const r: Recipe = { carbon: state.carbon, heat: state.heat, cool: state.cool, temper: state.temper };
  const { hv, k } = steelOf(r);
  const res = checkSteel(r);
  const Y = (t: number) => q(162 - t * 0.14);
  const hot = Y(HEAT[r.heat]);
  const end = [88, 122, 150][r.cool];
  const back = Y(TEMPER[r.temper]);
  return (
    <Lienzo label={`Acero con ${n(CARBON[r.carbon])} % de carbono, calentado a ${HEAT[r.heat]} °C, enfriado en ${COOL[r.cool]}`}>
      {() => (
        <>
          <Axes x={38} y={26} w={194} h={138} size={11.5} />
          <path d={`M38,${Y(800)} H232`} stroke={TPAL.muted} strokeWidth={1.2} strokeDasharray="4 3" />
          <T x={33} y={Y(800) + 4} size={11} color={TPAL.muted} anchor="end">
            800
          </T>
          <path d={`M38,160 L62,${hot} H80`} fill="none" stroke={TPAL.warn} strokeWidth={2.6} strokeLinejoin="round" />
          <path d={`M80,${hot} L${end},160`} stroke={TPAL.blueprint} strokeWidth={2.6} strokeLinecap="round" />
          {r.temper > 0 && <path d={`M${end},160 L${end + 16},${back} H${end + 46} L${end + 62},160`} fill="none" stroke={TPAL.accent} strokeWidth={2.6} strokeLinejoin="round" />}
          <Axe x={96} y={214} edge={!tested ? "nuevo" : res.ok ? "bien" : hv < MIN_HV && CARBON[r.carbon] < 2.1 ? "doblado" : "saltado"} />
          {tested && <Badge x={122} y={296} text={res.ok ? "hacha lista" : hv < MIN_HV && CARBON[r.carbon] < 2.1 ? "filo doblado" : "filo saltado"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={26} title="Carbono" options={CARBON.map((c) => `${n(c)} %`)} active={r.carbon} name="carbono" onPick={(carbon) => onChange({ ...r, carbon })} />
          <Fila y={72} title="Calentar a" options={HEAT.map((c) => `${c} °C`)} active={r.heat} name="calentar" onPick={(heat) => onChange({ ...r, heat })} />
          <Fila y={118} title="Enfriar en" options={COOL} active={r.cool} name="enfriar" onPick={(cool) => onChange({ ...r, cool })} />
          <Fila y={164} title="Revenido" options={TEMPER.map((c) => (c ? `${c} °C` : "sin él"))} active={r.temper} name="revenido" onPick={(temper) => onChange({ ...r, temper })} />
          <SpecRow x={256} y={222} w={208} label={`dureza ≥ ${MIN_HV} HV`} value={tested ? `${hv} HV` : "sin probar"} status={mark(tested, hv >= MIN_HV)} />
          <SpecRow x={256} y={250} w={208} label={`absorbe ≥ ${MIN_K} J`} value={tested ? `${k} J` : "sin probar"} status={mark(tested, k >= MIN_K)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L09Aceros() {
  const [state, setState] = useNotebookState("tec4-09", INITIAL, validate);
  const result = state.checked ? checkSteel(state) : null;
  const pages: NotebookPage[] = [
    { title: "El carbono decide", beats: 2, tutor: { say: ["Unas décimas de carbono cambian mucho el acero."], doubts: [{ id: "inox", label: "¿Y el acero inoxidable?", message: "Lleva más de un 10,5 % de cromo, que forma una capa muy fina y evita que se oxide." }] } },
    { title: "Enfriar rápido o despacio", beats: 2, tutor: { say: ["Por encima de unos 800 °C el acero cambia por dentro. Lo que venga después decide cómo se queda."], doubts: [{ id: "aire", label: "¿Y si se enfría al aire?", message: "Es el normalizado. Queda entre el temple y el recocido, con el grano más fino." }] } },
    { title: "El revenido", beats: 2, tutor: { say: ["Cuanto más caliente es el revenido, más dureza se pierde y más tenacidad se gana."], doubts: [{ id: "capa", label: "¿Se puede endurecer solo la superficie?", message: "Sí, con tratamientos como la cementación. Fuera queda duro para no desgastarse, y dentro sigue tenaz." }] } },
    { title: "Trata un hacha", done: result?.ok === true, tutor: { say: ["Mira cómo queda el filo: doblado es blando, saltado es frágil."], doubts: [{ id: "pista", label: "Dame una pista", message: "Primero consigue un temple de verdad: carbono suficiente, más de 800 °C y agua. Después ajusta el revenido." }] } },
  ];
  return (
    <Notebook lessonId="tec4-09" title="Aceros y tratamientos térmicos" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; aleaciones"
              title="El carbono decide"
              beat={beat}
              steps={[
                <p key="a">El <strong>acero</strong> es hierro con hasta un 2,1&nbsp;% de carbono. Con más, es <strong>fundición</strong>.</p>,
                <p key="b">Al subir el carbono, el acero gana dureza y pierde ductilidad. También se suelda peor.</p>,
              ]}
            >
              <CarbonScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; tratamientos"
              title="Enfriar rápido o despacio"
              beat={beat}
              steps={[
                <p key="a">El <strong>temple</strong> calienta el acero por encima de unos 800&nbsp;°C y lo enfría de golpe. Queda muy duro.</p>,
                <p key="b">El <strong>recocido</strong> lo enfría muy despacio dentro del horno. Queda blando y sin tensiones.</p>,
              ]}
            >
              <QuenchScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; equilibrio"
              title="El revenido"
              beat={beat}
              steps={[
                <p key="a">Recién templado, un acero del 0,45&nbsp;% es tan duro como frágil.</p>,
                <div key="b">
                  <p>El <strong>revenido</strong> lo vuelve a calentar, a menos temperatura. Pierde algo de dureza y gana mucha tenacidad.</p>
                  <Note tone="blue">Primero temple, después revenido.</Note>
                </div>,
              ]}
            >
              <TemperScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="temple y revenido"
            title="Trata un hacha"
            lead="Consigue un filo que no se doble al cortar ni salte con los golpes."
            hint="Elige el acero y su tratamiento. La gráfica dibuja la temperatura del hacha; el tramo morado es el revenido."
            action="Tratar y cortar"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <ForgeScene state={state} onChange={(r) => setState({ ...r, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
