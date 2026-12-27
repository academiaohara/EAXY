"use client";

import { Notebook, type NotebookPage } from "../notebook";
import { Formula, Note } from "../primitives";
import { useNotebookState } from "../state";
import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { ChallengeSheet, Lienzo, T, TheorySheet, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "./fila";

/** Tecnología 4.º ESO · 02 Materiales y fabricación · 7. Ciclo de vida, seguridad y prevención. */

/** Hervidor eléctrico: energía (MJ) de cada fase. */
export const METAL = [170, 10] as const;
export const TRIP = [120, 5] as const;
export const YEARS = [3, 8] as const;
const DOUBLE = 30;
const USE = 200;
export const GOAL = 150;
export const MAX_PRICE = 45;
export type Kettle = { recycled: number; ship: number; double: number; level: number; screws: number };
export const makeOf = (k: Kettle) => METAL[k.recycled] + (k.double ? DOUBLE : 0);
/** Energía de uso de un año: la doble pared ahorra un 15 % y el nivel visible, un 30 %. */
export const boilOf = (k: Kettle) => USE * (k.double ? 0.85 : 1) * (k.level ? 0.7 : 1);
/** MJ por cada año de servicio, repartidos por fases. */
export const phases = (k: Kettle) => {
  const y = YEARS[k.screws];
  return { make: makeOf(k) / y, trip: TRIP[k.ship] / y, use: boilOf(k) };
};
export const perYear = (k: Kettle) => phases(k).make + phases(k).trip + phases(k).use;
export const priceOf = (k: Kettle) => 20 + (k.recycled ? 4 : 0) + (k.ship ? 0 : 6) + (k.double ? 15 : 0) + (k.level ? 5 : 0) + (k.screws ? 8 : 0);

export function checkKettle(k: Kettle) {
  const total = perYear(k);
  const p = phases(k);
  if (total > GOAL) {
    if (!k.level) return { ok: false, message: `Gasta ${n(total, 0)} MJ al año y ${n(p.use, 0)} son de uso. Mientras se hierva agua de más, el mayor gasto seguirá ahí.` };
    const worst = p.make >= p.trip ? "la fabricación" : "el transporte";
    return { ok: false, message: `El uso ya está mejor, pero el total es de ${n(total, 0)} MJ al año. Ahora lo que más sobra está en ${worst}: ${n(Math.max(p.make, p.trip), 0)} MJ al año.` };
  }
  if (priceOf(k) > MAX_PRICE) return { ok: false, message: `Baja a ${n(total, 0)} MJ al año, pero cuesta ${priceOf(k)} € y el límite es ${MAX_PRICE}. Quita la mejora que menos aporta.` };
  return { ok: true, message: `Gasta ${n(total, 0)} MJ al año y cuesta ${priceOf(k)} €. Has actuado donde más pesaba, que es el uso.` };
}

type State = Kettle & { checked: boolean };
const INITIAL: State = { recycled: 0, ship: 0, double: 0, level: 0, screws: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { recycled: index(s.recycled, 2, 0), ship: index(s.ship, 2, 0), double: index(s.double, 2, 0), level: index(s.level, 2, 0), screws: index(s.screws, 2, 0), checked: s.checked === true };
};

const PHASES = [
  { t: "extraer", c: TPAL.woodStroke },
  { t: "fabricar", c: TPAL.blueprint },
  { t: "transportar", c: TPAL.accent },
  { t: "usar", c: TPAL.warn },
  { t: "fin de vida", c: TPAL.ok },
] as const;

function PhasesScene({ beat }: { beat: number }) {
  const at = (k: number): [number, number] => {
    const a = ((-90 + k * 72) * Math.PI) / 180;
    return [q(240 + 150 * Math.cos(a)), q(158 + 108 * Math.sin(a))];
  };
  return (
    <Lienzo label={beat === 0 ? "Fases: extraer, fabricar, transportar, usar y fin de vida" : "Al reciclar, el final vuelve a ser materia prima"}>
      {() => (
        <>
          {PHASES.map((p, k) => {
            const [x, y] = at(k);
            const [x2, y2] = at(k === 4 ? 1 : k + 1);
            const last = k === 4;
            const len = Math.hypot(x2 - x, y2 - y);
            const [ux, uy] = [(x2 - x) / len, (y2 - y) / len];
            const pad = (dx: number, dy: number) => Math.min(58 / Math.max(Math.abs(dx), 0.01), 26 / Math.max(Math.abs(dy), 0.01));
            const e = pad(ux, uy);
            return (
              <g key={p.t}>
                {(!last || beat >= 1) && len - 2 * e > 8 && <Flecha x1={x + ux * e} y1={y + uy * e} x2={x2 - ux * e} y2={y2 - uy * e} color={last ? TPAL.ok : TPAL.ink} width={2.6} />}
                <rect x={x - 52} y={y - 20} width={104} height={40} rx={8} fill="#ffffff" stroke={p.c} strokeWidth={2.4} />
                <T x={x} y={y + 6} size={16} bold color={p.c}>
                  {p.t}
                </T>
              </g>
            );
          })}
          {beat >= 1 && (
            <T x={240} y={152} size={17} bold color={TPAL.ok}>
              reciclar cierra el ciclo
            </T>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PerYearScene({ beat }: { beat: number }) {
  const rows = [
    { t: "dura 3 años", make: 60, use: 200 },
    { t: "dura 6 años", make: 30, use: 200 },
    { t: "6 años y gasta menos", make: 30, use: 140 },
  ];
  return (
    <Lienzo label={beat === 0 ? "Alargar la vida reparte la fabricación entre más años" : "Reducir el consumo baja la parte más grande"}>
      {() => (
        <>
          {rows.slice(0, beat + 2).map((r, k) => (
            <g key={r.t}>
              <T x={60} y={58 + k * 80} size={16} bold anchor="start">
                {r.t}
              </T>
              <rect x={60} y={68 + k * 80} width={r.make * 1.2} height={32} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
              <rect x={60 + r.make * 1.2} y={68 + k * 80} width={r.use * 1.2} height={32} fill={TPAL.warnSoft} stroke={TPAL.warn} strokeWidth={2.2} />
              <T x={60 + r.make * 0.6} y={90 + k * 80} size={15} bold color={TPAL.blueprint}>
                {String(r.make)}
              </T>
              <T x={60 + r.make * 1.2 + r.use * 0.6} y={90 + k * 80} size={15} bold color={TPAL.warn}>
                {`uso; ${r.use}`}
              </T>
              <T x={74 + (r.make + r.use) * 1.2} y={90 + k * 80} size={16} bold anchor="start">
                {`${r.make + r.use} MJ`}
              </T>
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

/** Pictograma de peligro: rombo rojo con su símbolo. */
function Hazard({ x, y, kind }: { x: number; y: number; kind: "llama" | "corrosivo" | "atencion" }) {
  return (
    <g transform={`translate(${x} ${y})`} pointerEvents="none">
      <path d="M0,-44 L44,0 L0,44 L-44,0 Z" fill="#ffffff" stroke="#dc2626" strokeWidth={5} strokeLinejoin="round" />
      {kind === "llama" && <path d="M0,-24 C4,-12 16,-6 14,8 C13,17 6,20 0,20 C-8,20 -14,15 -14,6 C-14,0 -10,-4 -8,-10 C-5,-6 -4,-4 -3,-2 C1,-8 1,-16 0,-24 Z" fill={TPAL.ink} />}
      {kind === "corrosivo" && (
        <g>
          <rect x={-20} y={-20} width={18} height={7} rx={2} transform="rotate(24 -11 -16)" fill={TPAL.ink} />
          <path d="M-2,-8 q3,5 0,7 q-3,-2 0,-7 M4,-2 q3,5 0,7 q-3,-2 0,-7" fill={TPAL.ink} />
          <path d="M-22,12 H-6 Q0,18 8,12 H22 V18 H-22 Z" fill={TPAL.ink} />
        </g>
      )}
      {kind === "atencion" && (
        <g>
          <path d="M-4,-22 H4 L2.4,6 H-2.4 Z" fill={TPAL.ink} />
          <circle cx={0} cy={14} r={4} fill={TPAL.ink} />
        </g>
      )}
    </g>
  );
}

function SafetyScene({ beat }: { beat: number }) {
  const signs = [
    { kind: "llama", t: "inflamable", d: "lejos del calor" },
    { kind: "corrosivo", t: "corrosivo", d: "guantes y gafas" },
    { kind: "atencion", t: "irritante", d: "ventilar" },
  ] as const;
  return (
    <Lienzo label={beat === 0 ? "Pictogramas: inflamable, corrosivo e irritante" : "Cada peligro pide su protección"}>
      {() => (
        <>
          {signs.map((s, k) => (
            <g key={s.t}>
              <Hazard x={90 + k * 150} y={112} kind={s.kind} />
              <T x={90 + k * 150} y={188} size={17} bold>
                {s.t}
              </T>
              {beat >= 1 && (
                <g>
                  <Flecha x1={90 + k * 150} y1={198} x2={90 + k * 150} y2={224} color={TPAL.ok} width={2.4} />
                  <T x={90 + k * 150} y={246} size={16} bold color={TPAL.ok}>
                    {s.d}
                  </T>
                </g>
              )}
            </g>
          ))}
        </>
      )}
    </Lienzo>
  );
}

function KettleDrawing({ k }: { k: Kettle }) {
  return (
    <g pointerEvents="none">
      <path d="M88,112 L98,40 H146 L156,112 Z" fill={k.recycled ? TPAL.okSoft : TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
      {k.double === 1 && <path d="M97,106 L105,47 H139 L147,106 Z" fill="none" stroke={TPAL.copperMid} strokeWidth={2.4} strokeLinejoin="round" />}
      <path d="M98,46 L82,54 L95,64" fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M150,54 H170 V96 H155" fill="none" stroke={TPAL.ink} strokeWidth={5} strokeLinejoin="round" />
      <path d="M112,34 H132" stroke={TPAL.ink} strokeWidth={6} strokeLinecap="round" />
      <rect x={80} y={112} width={84} height={12} rx={3} fill={TPAL.ink} />
      {k.level === 1 && (
        <g>
          <rect x={116} y={56} width={12} height={46} rx={3} fill="#ffffff" stroke={TPAL.blueprint} strokeWidth={1.8} />
          <rect x={118} y={82} width={8} height={18} fill="#60a5fa" />
        </g>
      )}
      {k.screws === 1 && [92, 152].map((x) => <circle key={x} cx={x} cy={118} r={3.4} fill={TPAL.steelMid} stroke="#ffffff" strokeWidth={1} />)}
    </g>
  );
}

function KettleScene({ state, onChange }: { state: State; onChange: (k: Kettle) => void }) {
  const tested = state.checked;
  const k: Kettle = { recycled: state.recycled, ship: state.ship, double: state.double, level: state.level, screws: state.screws };
  const res = checkKettle(k);
  const p = phases(k);
  const total = perYear(k);
  const W = (v: number) => q(v * 0.56);
  const bars = [
    { t: "fabricar", v: p.make, c: TPAL.blueprint, bg: TPAL.blueprintSoft },
    { t: "transporte", v: p.trip, c: TPAL.accent, bg: TPAL.accentSoft },
    { t: "uso", v: p.use, c: TPAL.warn, bg: TPAL.warnSoft },
  ];
  return (
    <Lienzo label={`Hervidor de aluminio ${k.recycled ? "reciclado" : "nuevo"}, por ${k.ship ? "barco" : "avión"}, ${YEARS[k.screws]} años de vida`}>
      {() => (
        <>
          <KettleDrawing k={k} />
          <Caption x={12} y={152} text="Energía de cada año" />
          {bars.map((b, i) => (
            <g key={b.t} pointerEvents="none">
              <T x={70} y={176 + i * 32} size={12.5} bold anchor="end">
                {b.t}
              </T>
              {tested ? (
                <g>
                  <rect x={78} y={161 + i * 32} width={Math.max(2, W(b.v))} height={22} rx={3} fill={b.bg} stroke={b.c} strokeWidth={1.8} />
                  <T x={84 + W(b.v)} y={177 + i * 32} size={12.5} bold color={b.c} anchor="start">
                    {`${n(b.v, 0)} MJ`}
                  </T>
                </g>
              ) : (
                <path d={`M78,${161 + i * 32} v22`} stroke={TPAL.panelBorder} strokeWidth={2} />
              )}
            </g>
          ))}
          {tested && <Badge x={122} y={284} text={res.ok ? "impacto reducido" : total > GOAL ? "gasta demasiado" : "demasiado caro"} tone={res.ok ? "ok" : "warn"} />}

          <Fila y={22} title="Aluminio" options={["nuevo", "reciclado"]} active={k.recycled} name="aluminio" onPick={(recycled) => onChange({ ...k, recycled })} />
          <Fila y={66} title="Transporte" options={["avión", "barco"]} active={k.ship} name="transporte" onPick={(ship) => onChange({ ...k, ship })} />
          <Fila y={110} title="Pared" options={["sencilla", "doble; aísla"]} active={k.double} name="pared" onPick={(double) => onChange({ ...k, double })} />
          <Fila y={154} title="Nivel de agua" options={["oculto", "visible"]} active={k.level} name="nivel" onPick={(level) => onChange({ ...k, level })} />
          <Fila y={198} title="Cierre" options={["pegado; 3 años", "tornillos; 8 años"]} active={k.screws} name="cierre" onPick={(screws) => onChange({ ...k, screws })} />
          <SpecRow x={256} y={244} w={208} label={`energía ≤ ${GOAL} MJ/año`} value={tested ? `${n(total, 0)} MJ` : "sin probar"} status={mark(tested, total <= GOAL)} />
          <SpecRow x={256} y={270} w={208} label={`precio ≤ ${MAX_PRICE} €`} value={`${priceOf(k)} €`} status={mark(tested, priceOf(k) <= MAX_PRICE)} />
        </>
      )}
    </Lienzo>
  );
}

export default function L13CicloVida() {
  const [state, setState] = useNotebookState("tec4-13", INITIAL, validate);
  const result = state.checked ? checkKettle(state) : null;
  const pages: NotebookPage[] = [
    { title: "De la mina al reciclado", beats: 2, tutor: { say: ["Se cuentan todas las fases porque mejorar una puede empeorar otra."], doubts: [{ id: "aluminio", label: "¿Cuánto ahorra reciclar?", message: "En el aluminio, muchísimo: el nuevo cuesta unos 170 MJ por kilo, y el reciclado, unos 10." }] } },
    { title: "Repartir entre los años", beats: 2, tutor: { say: ["Para comparar dos productos, mira lo que gastan por cada año de servicio."] } },
    { title: "Leer antes de abrir", beats: 2, tutor: { say: ["Trabaja con ventilación y con alguien que supervise. Si algo te salpica, enjuaga con mucha agua y avisa."], doubts: [{ id: "ce", label: "¿Y el marcado CE?", message: "Indica que el fabricante declara que el producto cumple las normas europeas de seguridad." }] } },
    { title: "Rediseña un hervidor", done: result?.ok === true, tutor: { say: ["Busca la barra más larga y empieza por ella."], doubts: [{ id: "pista", label: "Dame una pista", message: "Casi toda la energía se va en hervir agua que luego no se usa. ¿Qué ayuda a llenar solo lo necesario?" }] } },
  ];
  return (
    <Notebook lessonId="tec4-13" title="Ciclo de vida y seguridad" level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <TheorySheet
              eyebrow="Explicar; fases"
              title="De la mina al reciclado"
              beat={beat}
              steps={[
                <p key="a">El <strong>análisis del ciclo de vida</strong> suma el impacto de un producto desde que se extrae el material hasta que se desecha.</p>,
                <p key="b">Si al final se recicla, hace falta menos materia prima y mucha menos energía.</p>,
              ]}
            >
              <PhasesScene beat={beat} />
            </TheorySheet>
          );
        if (page === 1)
          return (
            <TheorySheet
              eyebrow="Explicar; comparar"
              title="Repartir entre los años"
              beat={beat}
              steps={[
                <div key="a">
                  <p>Fabricar un aparato cuesta 180&nbsp;MJ una sola vez. Si dura 3&nbsp;años:</p>
                  <Formula tex={String.raw`\dfrac{180}{3} = 60\ \text{MJ al año}`} />
                  <p>Si dura 6, tocan 30.</p>
                </div>,
                <div key="b">
                  <p>El uso se paga todos los años. Si es la parte mayor, ahí se ahorra más.</p>
                  <Note tone="blue">Primero, lo que más pesa.</Note>
                </div>,
              ]}
            >
              <PerYearScene beat={beat} />
            </TheorySheet>
          );
        if (page === 2)
          return (
            <TheorySheet
              eyebrow="Explicar; prevención"
              title="Leer antes de abrir"
              beat={beat}
              steps={[
                <p key="a">Los <strong>pictogramas</strong> avisan del peligro de colas, resinas y disolventes. Se leen antes de abrir el envase.</p>,
                <p key="b">La <strong>ficha de seguridad</strong> dice cómo protegerse y qué hacer en un accidente.</p>,
              ]}
            >
              <SafetyScene beat={beat} />
            </TheorySheet>
          );
        return (
          <ChallengeSheet
            eyebrow="reducir el impacto"
            title="Rediseña un hervidor"
            lead={<>Baja su energía a {GOAL}&nbsp;MJ por año de servicio, sin pasar de {MAX_PRICE}&nbsp;€.</>}
            hint="Elige cada parte y calcula su ciclo de vida. Las barras muestran dónde se va la energía."
            action="Calcular el ciclo"
            onCheck={() => setState((s) => ({ ...s, checked: true }))}
            result={result}
          >
            <KettleScene state={state} onChange={(k) => setState({ ...k, checked: false })} />
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
