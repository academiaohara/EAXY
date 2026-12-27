"use client";

import { Formula, Note } from "../primitives";
import { Badge, ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Chip, Lienzo, T } from "../tec3/hoja";
import { n } from "../tec3/piezas";
import { Leccion2, Ts } from "./piezas";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión · 5. Corrosión y pila electroquímica. */

export const FE = -0.44;
export const PARTNERS = [
  { sym: "Al", name: "aluminio", u: -1.66, fill: "#dbe4ee" },
  { sym: "Zn", name: "cinc", u: -0.76, fill: "#b9c4d3" },
  { sym: "Sn", name: "estaño", u: -0.14, fill: "#e5e0d3" },
  { sym: "Cu", name: "cobre", u: 0.34, fill: "#e0a072" },
] as const;
/** Los dos montajes: lo que marca el voltímetro y quién se tiene que corroer. */
export const CELLS = [
  { m: "ma", d: "da", want: 0.78, rust: true },
  { m: "mb", d: "db", want: 0.32, rust: false },
] as const;
export type Pair = { ma: number; da: number; mb: number; db: number };
export const volts = (m: number) => Math.round(Math.abs(PARTNERS[m].u - FE) * 100) / 100;
/** La tensión con sus dos decimales. */
const dec = (v: number) => v.toFixed(2).replace(".", ",");
/** ¿Hace el hierro de ánodo frente a ese metal? */
export const ironRusts = (m: number) => FE < PARTNERS[m].u;

export function checkPair(s: Pair) {
  for (const [k, c] of CELLS.entries()) {
    const p = PARTNERS[s[c.m]];
    const rust = ironRusts(s[c.m]);
    const where = `En la pila ${k + 1}`;
    if (rust !== c.rust) return { ok: false, message: `${where}, el ${p.name} tiene ${rust ? "más" : "menos"} potencial que el hierro. ${rust ? "Se corroe el hierro, y había que salvarlo." : `Se corroe el ${p.name} y el hierro no se toca.`}` };
    if (volts(s[c.m]) !== c.want) return { ok: false, message: `${where} se corroe el metal correcto, pero entre el hierro y el ${p.name} hay ${dec(volts(s[c.m]))} V. Tiene que marcar ${dec(c.want)} V.` };
    if ((s[c.d] === 0) !== rust) return { ok: false, message: `${where}, los electrones van al revés. Salen del metal que se corroe, que es el de menor potencial.` };
  }
  return { ok: true, message: "El mismo hierro se corroe junto al cobre y se salva junto al cinc. Decide la pareja: se corroe el de menor potencial, y de él salen los electrones." };
}

type State = Pair & { checked: boolean };
const INITIAL: State = { ma: 1, da: 1, mb: 3, db: 1, checked: false };

/** Pila con el hierro a la izquierda y otro metal a la derecha; `x` es su centro. */
function Pila({ x, y, k = 1, right, dir, volt, eaten }: { x: number; y: number; k?: number; right: { sym: string; fill: string }; dir: number | null; volt?: string; eaten?: number }) {
  const bite = (side: number) => (eaten === side ? "M-13,-52 V46 L-6,40 L-9,54 L2,46 L4,58 L13,50 V-52 Z" : "M-13,-52 V66 H13 V-52 Z");
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} pointerEvents="none">
      <path d="M-92,-14 H92 V76 H-92 Z" fill={TPAL.waterSoft} />
      <path d="M-92,-34 V76 H92 V-34" fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M0,-14 V76" stroke={TPAL.steelDark} strokeWidth={2.4} strokeDasharray="4 4" />
      <path d="M-52,-52 V-78 H52 V-52" fill="none" stroke={TPAL.ink} strokeWidth={2.4} strokeLinejoin="round" />
      {[-52, 52].map((dx, i) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <path d={bite(i)} fill={i ? right.fill : TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" />
          <T x={0} y={5} size={16} bold>
            {i ? right.sym : "Fe"}
          </T>
        </g>
      ))}
      <circle cx={0} cy={-78} r={24} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.4} />
      <T x={0} y={-72} size={volt ? 16 : 19} bold>
        {volt ?? "V"}
      </T>
      {dir !== null && (
        <>
          <ForceArrow x1={dir ? 74 : -74} y1={-110} x2={dir ? -70 : 70} y2={-110} color={TPAL.water} width={3.4} />
          <Ts x={dir ? 88 : -88} y={-104} size={19} bold color={TPAL.water}>
            e⁻
          </Ts>
        </>
      )}
    </g>
  );
}

function RedoxScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un átomo de hierro pasa al agua como ion y deja dos electrones" : "Los electrones llegan a otra zona, donde se forma hidrógeno"}>
      {() => (
        <>
          <g pointerEvents="none">
            <rect x={30} y={54} width={420} height={112} fill={TPAL.waterSoft} />
            <rect x={30} y={166} width={420} height={104} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <path d="M88,165 Q122,204 156,165 Z" fill={TPAL.waterSoft} stroke={TPAL.warn} strokeWidth={2.4} />
          </g>
          <ForceArrow x1={122} y1={162} x2={122} y2={118} color={TPAL.warn} width={3.8} />
          <Ts x={122} y={104} size={24} bold color={TPAL.warn}>
            Fe²⁺
          </Ts>
          <T x={122} y={40} size={22} bold color={TPAL.warn}>
            ánodo
          </T>
          <Ts x={122} y={228} size={22} bold color={TPAL.blueprint}>
            2 e⁻
          </Ts>
          {beat > 0 && (
            <>
              <ForceArrow x1={152} y1={222} x2={318} y2={222} color={TPAL.blueprint} width={3.6} />
              <ForceArrow x1={340} y1={210} x2={340} y2={172} color={TPAL.blueprint} width={3.6} />
              <Ts x={298} y={142} size={23} bold color={TPAL.water}>
                2 H ⁺
              </Ts>
              <ForceArrow x1={338} y1={132} x2={376} y2={111} color={TPAL.steelStroke} width={3} />
              <Ts x={400} y={104} size={24} bold color={TPAL.ok}>
                H₂
              </Ts>
              <T x={352} y={40} size={22} bold color={TPAL.blueprint}>
                cátodo
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function CellScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Pila de hierro y cobre: electrodos, hilo y electrolito" : "Los electrones van del hierro al cobre y el hierro se corroe"}>
      {() => (
        <>
          <Pila x={240} y={164} k={1.2} right={PARTNERS[3]} dir={beat ? 0 : null} eaten={beat ? 0 : undefined} />
          {beat === 0 ? (
            <>
              <T x={112} y={74} size={21} bold anchor="end">
                hilo
              </T>
              <path d="M118,68 H172" stroke={TPAL.muted} strokeWidth={1.8} />
              <T x={240} y={288} size={21} bold color={TPAL.water}>
                electrolito
              </T>
            </>
          ) : (
            <>
              <T x={176} y={288} size={21} bold color={TPAL.warn}>
                ánodo: se corroe
              </T>
              <T x={352} y={288} size={21} bold color={TPAL.blueprint}>
                cátodo
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const UX = (u: number) => q(56 + ((u + 1.8) / 2.4) * 376);
function SeriesScene({ beat }: { beat: number }) {
  const list = [...PARTNERS.map((p) => [p.sym, p.u] as const), ["Fe", FE] as const, ["H₂", 0] as const];
  const shown = beat ? list.filter(([s]) => s === "Fe" || s === "Cu") : list;
  return (
    <Lienzo label={beat === 0 ? "Potenciales de seis electrodos, de menor a mayor" : "Entre el hierro y el cobre hay 0,78 V"}>
      {() => (
        <>
          <ForceArrow x1={36} y1={166} x2={456} y2={166} color={TPAL.ink} width={2.6} />
          {shown.map(([s, u]) => {
            const up = beat > 0 || !(s === "Zn" || s === "Sn");
            const color = beat ? (s === "Fe" ? TPAL.warn : TPAL.blueprint) : s === "Fe" ? TPAL.accent : TPAL.ink;
            return (
              <g key={s}>
                <path d={`M${UX(u)},154 V178`} stroke={color} strokeWidth={3.4} pointerEvents="none" />
                <Ts x={UX(u)} y={up ? 118 : 202} size={22} bold color={color}>
                  {s}
                </Ts>
                <T x={UX(u)} y={up ? 142 : 224} size={17} color={TPAL.muted}>
                  {n(u)}
                </T>
              </g>
            );
          })}
          {beat === 0 ? (
            <>
              <T x={36} y={274} size={20} bold color={TPAL.warn} anchor="start">
                se corroe antes
              </T>
              <T x={456} y={274} size={20} bold color={TPAL.ok} anchor="end">
                aguanta más
              </T>
              <T x={452} y={64} size={18} color={TPAL.muted} anchor="end">
                potencial; V
              </T>
            </>
          ) : (
            <>
              <path d={`M${UX(FE)},196 V210 H${UX(0.34)} V196`} fill="none" stroke={TPAL.accent} strokeWidth={2.6} pointerEvents="none" />
              <T x={(UX(FE) + UX(0.34)) / 2} y={238} size={23} bold color={TPAL.accent}>
                0,78 V
              </T>
              <T x={UX(FE)} y={84} size={20} bold color={TPAL.warn}>
                ánodo
              </T>
              <T x={UX(0.34)} y={84} size={20} bold color={TPAL.blueprint}>
                cátodo
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function PairScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const ok = checkPair(state).ok;
  return (
    <Lienzo label={CELLS.map((c, k) => `Pila ${k + 1}: hierro y ${PARTNERS[state[c.m]].name}`).join("; ")}>
      {() => (
        <>
          {CELLS.map((c, k) => {
            const x = 8 + k * 236;
            const m = state[c.m];
            const rust = ironRusts(m);
            const good = rust === c.rust && volts(m) === c.want && (state[c.d] === 0) === rust;
            return (
              <g key={c.m}>
                <rect x={x} y={6} width={228} height={284} rx={9} fill={!checked ? "#ffffff" : good ? TPAL.okSoft : TPAL.warnSoft} stroke={!checked ? TPAL.steelDark : good ? TPAL.ok : TPAL.warn} strokeWidth={2} pointerEvents="none" />
                <T x={x + 114} y={28} size={17} bold>
                  {c.rust ? "el hierro se corroe; 0,78 V" : "el hierro se salva; 0,32 V"}
                </T>
                <Pila x={x + 114} y={146} k={0.92} right={PARTNERS[m]} dir={state[c.d]} volt={checked ? dec(volts(m)) : undefined} eaten={checked ? (rust ? 0 : 1) : undefined} />
                {PARTNERS.map((p, j) => (
                  <Chip key={p.sym} x={x + 12 + j * 52} y={228} w={48} text={p.sym} label={`pila ${k + 1}, metal: ${p.name}`} active={m === j} onPress={() => change({ [c.m]: j })} />
                ))}
                {["salen del Fe", "van al Fe"].map((t, j) => (
                  <Chip key={t} x={x + 12 + j * 104} y={257} w={100} text={t} label={`pila ${k + 1}, electrones: ${t}`} active={state[c.d] === j} onPress={() => change({ [c.d]: j })} />
                ))}
              </g>
            );
          })}
          {checked && <Badge x={240} y={306} text={ok ? "las dos pilas funcionan" : "revisa las pilas"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "corrosión",
    title: "Un metal que pierde electrones",
    say: "Oxidarse no exige oxígeno: basta con perder electrones.",
    doubt: ["¿Y si el agua no es ácida?", "Entonces reacciona el oxígeno disuelto: con agua y cuatro electrones da iones OH⁻."],
    steps: [
      <div key="a">
        <p>En la <strong>corrosión</strong>, el metal vuelve a formar compuestos, como estaba en la naturaleza. En el <strong>ánodo</strong> pierde electrones.</p>
        <Formula tex="\text{Fe}\to\text{Fe}^{2+}+2e^-" />
      </div>,
      <div key="b">
        <p>Otra zona, el <strong>cátodo</strong>, los recoge. En un ácido se forma hidrógeno.</p>
        <Formula tex="2\,\text{H}^++2e^-\to\text{H}_2" />
      </div>,
    ],
    scene: (beat) => <RedoxScene beat={beat} />,
  },
  {
    eyebrow: "celda electroquímica",
    title: "Cuatro partes",
    say: "Si falta una de las cuatro partes, la corrosión se para.",
    doubt: ["¿Para qué sirve la membrana?", "Separa las dos disoluciones para que sus concentraciones no se mezclen, pero deja cerrar el circuito."],
    steps: [
      <p key="a">Una pila necesita un <strong>ánodo</strong>, un <strong>cátodo</strong>, un hilo que los una y un <strong>electrolito</strong>: un líquido con iones que conduce.</p>,
      <p key="b">Los electrones van por el hilo del ánodo al cátodo. El <strong>ánodo se corroe</strong>: sus átomos pasan al líquido como iones.</p>,
    ],
    scene: (beat) => <CellScene beat={beat} />,
  },
  {
    eyebrow: "serie electroquímica",
    title: "Quién se corroe",
    say: "Un metal no es ánodo por sí mismo: depende de con quién se junte.",
    steps: [
      <p key="a">Cada metal tiene un <strong>potencial</strong>, medido frente al hidrógeno. Se corroe el de menor potencial de los dos que se unen.</p>,
      <div key="b">
        <p>La <strong>tensión</strong> es la diferencia de los dos potenciales.</p>
        <Formula tex="\Delta U=U_{\text{cátodo}}-U_{\text{ánodo}}" />
        <Formula tex="\Delta U=0{,}34-(-0{,}44)=0{,}78\ \text{V}" />
        <Note tone="purple">El signo menos del hierro hace que se sumen.</Note>
      </div>,
    ],
    scene: (beat) => <SeriesScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "dos pilas con hierro",
  title: "El mismo hierro, dos destinos",
  say: "Mira primero quién tiene que corroerse. Después, la tensión.",
  pista: "Resta los potenciales con su signo. Para salvar el hierro hace falta un metal con menos de −0,44 V.",
  lead: <>Monta dos pilas con hierro. En la primera debe corroerse y en la segunda, salvarse, con la tensión indicada.</>,
  hint: "Potenciales, en voltios: Al, −1,66; Zn, −0,76; Fe, −0,44; Sn, −0,14; Cu, 0,34. Elige también hacia dónde van los electrones.",
  action: "Conectar",
  scene: (state, change) => <PairScene state={state} change={change} />,
};

export default function L36PilaCorrosion() {
  return <Leccion2 id="tec2b-36" title="Corrosión y pila electroquímica" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { ma: 4, da: 2, mb: 4, db: 2 })} check={checkPair} hojas={HOJAS} reto={RETO} />;
}
