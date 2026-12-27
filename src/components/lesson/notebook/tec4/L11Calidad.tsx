"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, TrayCard, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 02 Materiales y fabricación · 5. Control de calidad. */

/** Tolerancia de ± 100 µm sobre 20 mm. */
export const LIMIT = 100;
export const GOAL = 1.33;
export const BUDGET = 240;
/** Corrección del tope del torno, en µm. */
export const STOPS = [0, -30, -60, -90] as const;
/** Arreglos: precio y dispersión (µm) que quitan. */
export const FIXES = [
  { name: "rodamientos nuevos", cost: 160, sd: 40, fill: "#94a3b8" },
  { name: "temperatura estable", cost: 80, sd: 20, fill: "#fca5a5" },
  { name: "material de un solo lote", cost: 60, sd: 20, fill: "#e7c08a" },
] as const;
const START = 60;
/** Con los rodamientos nuevos, el eje se asienta y las piezas salen 30 µm más finas. */
const SETTLE = -30;
const BASE = 12;
export type Lathe = { stop: number; fixes: readonly boolean[] };
export const meanOf = (l: Lathe) => START + STOPS[l.stop] + (l.fixes[0] ? SETTLE : 0);
export const sdOf = (l: Lathe) => Math.sqrt(BASE ** 2 + FIXES.reduce((s, f, k) => s + (l.fixes[k] ? 0 : f.sd ** 2), 0));
export const costOf = (l: Lathe) => FIXES.reduce((s, f, k) => s + (l.fixes[k] ? f.cost : 0), 0);
export const cpk = (l: Lathe) => (LIMIT - Math.abs(meanOf(l))) / (3 * sdOf(l));
/** Función de distribución normal (aproximación de Abramowitz y Stegun). */
const phi = (z: number) => {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const p = 0.3989423 * Math.exp((-z * z) / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
};
/** Piezas defectuosas de cada 1000. */
export const badOf = (l: Lathe) => 1000 * (phi((-LIMIT - meanOf(l)) / sdOf(l)) + 1 - phi((LIMIT - meanOf(l)) / sdOf(l)));

export function checkLathe(l: Lathe) {
  const m = meanOf(l);
  const c = n(cpk(l));
  const bad = Math.round(badOf(l));
  const waste = bad === 1 ? "Sale mal 1 de cada 1000." : bad > 1 ? `Salen mal ${bad} de cada 1000.` : "Casi todas salen bien, pero falta margen.";
  if (costOf(l) > BUDGET) return { ok: false, message: `Los arreglos cuestan ${costOf(l)} € y hay ${BUDGET}. Con dos bien elegidos puede bastar.` };
  if (cpk(l) >= GOAL) return { ok: true, message: `El Cpk sube a ${c} por ${costOf(l)} €. La campana queda centrada y cabe con margen entre los límites.` };
  if (Math.abs(m) >= 30) return { ok: false, message: `${waste} La media está a ${Math.abs(m)} µm del centro: las piezas salen ${m > 0 ? "gruesas" : "finas"}. Corrige el tope.` };
  return { ok: false, message: `${waste} El proceso está centrado, pero la campana es muy ancha: Cpk de ${c}. Hay que quitar causas de dispersión.` };
}

type State = { stop: number; fixes: boolean[]; checked: boolean };
const INITIAL: State = { stop: 0, fixes: [false, false, false], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { stop: index(s.stop, 4, 0), fixes: FIXES.map((_, k) => Array.isArray(s.fixes) && s.fixes[k] === true), checked: s.checked === true };
};

/** Campana normal con los límites de tolerancia; las colas defectuosas, en rojo. `k` es px por µm y `reach`, hasta dónde llega el eje. */
function Bell({ x, y, k, mean, sd, h, reach, color = TPAL.blueprint, fill = TPAL.blueprintSoft }: { x: number; y: number; k: number; mean: number; sd: number; h: number; reach: number; color?: string; fill?: string }) {
  const at = (u: number) => `${q(x + u * k)},${q(y - h * Math.exp(-(((u - mean) / sd) ** 2) / 2))}`;
  const span = (a: number, b: number) => Array.from({ length: 49 }, (_, i) => at(a + ((b - a) * i) / 48));
  const [lo, hi] = [Math.max(-reach, mean - 3.4 * sd), Math.min(reach, mean + 3.4 * sd)];
  const area = (a: number, b: number) => `M${q(x + a * k)},${y} L${span(a, b).join(" L")} L${q(x + b * k)},${y} Z`;
  return (
    <g pointerEvents="none">
      <path d={area(lo, hi)} fill={fill} />
      {hi > LIMIT && <path d={area(LIMIT, hi)} fill={TPAL.warn} fillOpacity={0.55} />}
      {lo < -LIMIT && <path d={area(lo, -LIMIT)} fill={TPAL.warn} fillOpacity={0.55} />}
      <path d={`M${span(lo, hi).join(" L")}`} fill="none" stroke={color} strokeWidth={2.6} strokeLinejoin="round" />
    </g>
  );
}

const Limits = ({ x, y, k, top, size }: { x: number; y: number; k: number; top: number; size: number }) => (
  <g pointerEvents="none">
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M${q(x + s * LIMIT * k)},${top} V${y}`} stroke={TPAL.warn} strokeWidth={2} strokeDasharray="6 4" />
        <T x={x + s * LIMIT * k} y={y + size + 5} size={size} bold color={TPAL.warn}>
          {s < 0 ? "19,9" : "20,1"}
        </T>
      </g>
    ))}
    <T x={x} y={y + size + 5} size={size}>
      20
    </T>
  </g>
);

function SampleScene({ beat }: { beat: number }) {
  const values = [-20, 20, 10, -10, 0];
  return (
    <Lienzo label={beat === 0 ? "Cinco ejes medidos, repartidos alrededor de 20 milímetros" : "Con muchas piezas, los resultados forman una campana"}>
      {() => (
        <>
          {beat >= 1 && <Bell x={240} y={220} k={1.5} mean={0} sd={34} h={140} reach={126} />}
          <path d="M50,220 H430" stroke={TPAL.ink} strokeWidth={2.2} />
          <Limits x={240} y={220} k={1.5} top={60} size={16} />
          {beat === 0 && values.map((v) => <circle key={v} cx={240 + v * 1.8} cy={206} r={7} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />)}
          {beat >= 1 && (
            <T x={240} y={66} size={17} bold color={TPAL.blueprint}>
              la mayoría, cerca de la media
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function ProblemsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Media desplazada: todas las piezas salen gruesas" : "Dispersión grande: salen piezas malas por los dos lados"}>
      {() => (
        <>
          <Bell x={240} y={220} k={1.3} mean={beat === 0 ? 70 : 0} sd={beat === 0 ? 24 : 58} h={beat === 0 ? 130 : 90} reach={153} />
          <path d="M40,220 H450" stroke={TPAL.ink} strokeWidth={2.2} />
          <Limits x={240} y={220} k={1.3} top={70} size={16} />
          <T x={240} y={48} size={18} bold color={TPAL.warn}>
            {beat === 0 ? "descentrada" : "demasiado ancha"}
          </T>
          <T x={240} y={274} size={16} bold color={TPAL.ok}>
            {beat === 0 ? "se corrige el tope de la máquina" : "se quitan causas: holguras, calor, lotes"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CapableScene({ beat }: { beat: number }) {
  const sd = beat === 0 ? 40 : 25;
  return (
    <Lienzo label={beat === 0 ? "Desviación de 40: tres desviaciones se salen del límite" : "Desviación de 25: tres desviaciones caben con margen"}>
      {() => (
        <>
          <Bell x={240} y={210} k={1.5} mean={0} sd={sd} h={beat === 0 ? 100 : 140} reach={133} color={beat === 0 ? TPAL.warn : TPAL.ok} fill={beat === 0 ? TPAL.warnSoft : TPAL.okSoft} />
          <path d="M40,210 H450" stroke={TPAL.ink} strokeWidth={2.2} />
          <Limits x={240} y={210} k={1.5} top={56} size={16} />
          <path d={`M240,252 H${240 + 3 * sd * 1.5} M240,245 v14 M${240 + 3 * sd * 1.5},245 v14`} stroke={TPAL.accent} strokeWidth={2.6} />
          <T x={240 + 1.5 * sd * 1.5} y={278} size={16} bold color={TPAL.accent}>
            {`3 desviaciones; ${3 * sd} µm`}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function LatheScene({ state, onChange }: { state: State; onChange: (s: { stop: number; fixes: boolean[] }) => void }) {
  const tested = state.checked;
  const l = { stop: state.stop, fixes: state.fixes };
  const res = checkLathe(l);
  const [x, y, k] = [122, 200, 0.62];
  const sd = sdOf(l);
  const bad = badOf(l);
  return (
    <Lienzo label={`Torno con el tope corregido ${STOPS[l.stop]} micras; arreglos: ${FIXES.filter((_, i) => l.fixes[i]).map((f) => f.name).join(", ") || "ninguno"}`}>
      {() => (
        <>
          <Caption x={12} y={20} text="Diámetro de 1000 ejes; mm" />
          {tested && <Bell x={x} y={y} k={k} mean={meanOf(l)} sd={sd} h={Math.min(136, 3200 / sd)} reach={176} />}
          <path d={`M12,${y} H232`} stroke={TPAL.ink} strokeWidth={2} />
          <Limits x={x} y={y} k={k} top={44} size={12} />
          {!tested && (
            <T x={x} y={130} size={13} bold color={TPAL.muted}>
              sin medir
            </T>
          )}
          {tested && (
            <T x={x} y={248} size={13.5} bold color={bad >= 1 ? TPAL.warn : TPAL.ok}>
              {bad >= 1 ? `defectuosas; ${Math.round(bad)} de 1000` : "defectuosas; menos de 1"}
            </T>
          )}
          {tested && <Badge x={122} y={284} text={res.ok ? "proceso capaz" : costOf(l) > BUDGET ? "demasiado caro" : Math.abs(meanOf(l)) >= 30 ? "descentrado" : "disperso"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={26} title="Corregir el tope; micras" options={STOPS.map((v) => (v ? `−${-v}` : "0"))} active={l.stop} name="tope" onPick={(stop) => onChange({ ...l, stop })} />
          <Caption x={256} y={78} text="Arreglos" />
          {FIXES.map((f, i) => (
            <TrayCard key={f.name} x={256} y={84 + i * 33} w={206} h={29} title={f.name} sub={`${f.cost} €`} swatch={f.fill} active={l.fixes[i]} label={`${f.name}: ${l.fixes[i] ? "puesto" : "sin poner"}`} onPress={() => onChange({ ...l, fixes: l.fixes.map((v, j) => (j === i ? !v : v)) })} />
          ))}
          <SpecRow x={256} y={196} w={208} label="media en 20 mm" value={tested ? n(20 + meanOf(l) / 1000) : "sin probar"} status={mark(tested, Math.abs(meanOf(l)) < 30)} />
          <SpecRow x={256} y={222} w={208} label="Cpk ≥ 1,33" value={tested ? n(cpk(l)) : "sin probar"} status={mark(tested, cpk(l) >= GOAL)} />
          <SpecRow x={256} y={248} w={208} label={`gasto ≤ ${BUDGET} €`} value={`${costOf(l)} €`} status={mark(tested, costOf(l) <= BUDGET)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L11Calidad() {
  const [state, setState] = useNotebookState("tec4-11", INITIAL, validate);
  const result = state.checked ? checkLathe(state) : null;
  const pages: NotebookPage[] = [
    { title: "Medir una muestra", beats: 2, tutor: { say: ["No hace falta medir todas las piezas: una muestra bien elegida basta para conocer el proceso."] } },
    { title: "Dos averías distintas", beats: 2, tutor: { say: ["Primero mira dónde está la campana y luego lo ancha que es."], doubts: [{ id: "separar", label: "¿Y si aparto las piezas malas?", message: "Se puede, pero ya has gastado material y tiempo en hacerlas. Sale mejor que el proceso no las produzca." }] } },
    { title: "Un proceso capaz", beats: 2, tutor: { say: ["Si la media no está en el centro, se usa la distancia al límite más cercano."], doubts: [{ id: "tipica", label: "¿Qué es la desviación típica?", message: "Un número que dice cuánto se alejan las piezas de la media. Casi todas quedan a menos de tres desviaciones." }] } },
    { title: "Pon a punto el torno", done: result?.ok === true, tutor: { say: ["Vuelve a medir después de cada arreglo: puede cambiar más de una cosa."], doubts: [{ id: "pista", label: "Dame una pista", message: "Los rodamientos son la mayor causa de dispersión, pero al cambiarlos también se mueve la media. Ajusta el tope al final." }] } },
  ];
  return (
    <Notebook lessonId="tec4-11" title="Control de calidad" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; muestra"
              title="Medir una muestra"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Se miden unas cuantas piezas y se calcula la <strong>media</strong>:</p>
                  <Formula tex={String.raw`\dfrac{19{,}98 + 20{,}02 + 20{,}01 + 19{,}99 + 20}{5} = 20`} />
                </div>,
                <p key="b">Con muchas piezas aparece una campana. Las que caen fuera de los límites son <strong>defectuosas</strong>.</p>,
              ]}
            >
              <SampleScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; causas"
              title="Dos averías distintas"
              beat={beat}
              steps={[
                <p key="a">Si la <strong>media</strong> está desplazada, basta con reajustar la máquina.</p>,
                <p key="b">Si la <strong>dispersión</strong> es grande, reajustar no sirve. Hay que buscar qué hace que cada pieza salga distinta.</p>,
              ]}
            >
              <ProblemsScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; capacidad"
              title="Un proceso capaz"
              beat={beat}
              steps={[
                <div key="a">
                  <p>El <strong>Cpk</strong> compara la distancia de la media al límite con tres desviaciones típicas:</p>
                  <Formula tex={String.raw`\dfrac{100}{3 \cdot 40} \approx 0{,}83`} />
                </div>,
                <div key="b">
                  <p>Al reducir la dispersión, la campana cabe con margen:</p>
                  <Formula tex={String.raw`\dfrac{100}{3 \cdot 25} \approx 1{,}33`} />
                  <Note tone="blue">Se suele pedir 1,33 o más.</Note>
                </div>,
              ]}
            >
              <CapableScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="mejorar un proceso"
            title="Pon a punto el torno"
            lead={<>El torno hace ejes de 20&nbsp;±&nbsp;0,1&nbsp;mm y muchos salen mal. Llega a un Cpk de 1,33 gastando {BUDGET}&nbsp;€ como máximo.</>}
            hint="Corrige el tope y pulsa los arreglos para ponerlos o quitarlos. Después, tornea y mide."
            action="Tornear y medir"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <LatheScene state={state} onChange={(s) => setState({ ...s, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
