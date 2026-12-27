"use client";

import { Formula, Note } from "../primitives";
import { Badge, ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer, Pliego } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { EjesPlano, Linea, Zona, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { Cota } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 9. Transformaciones de un gas en un cilindro. */

export const KINDS = ["isobárica", "isocora", "isoterma", "adiabática"] as const;
const GAMMA = 1.4;
/** Punto del diagrama: volumen, en litros, y presión, en bar. */
export type Gas = readonly [v: number, p: number];
const A: Gas = [1, 4];
const B: Gas = [2, 2];
const GOAL = 300;

/** Etapa desde `from`: la isocora acaba en 2 bar y las demás, en 2 L. Devuelve los puntos de la curva y el trabajo, en J. */
export function stage(kind: number, from: Gas): { pts: Gas[]; end: Gas; work: number } {
  const [v, p] = from;
  if (kind === 1) return { pts: [from, [v, B[1]]], end: [v, B[1]], work: 0 };
  if (kind === 0) return { pts: [from, [B[0], p]], end: [B[0], p], work: p * (B[0] - v) * 100 };
  const e = kind === 2 ? 1 : GAMMA;
  const at = (x: number): Gas => [x, p * (v / x) ** e];
  const pts = Array.from({ length: 17 }, (_, k) => at(v + ((B[0] - v) * k) / 16));
  const end = at(B[0]);
  return { pts, end, work: kind === 2 ? p * v * Math.log(B[0] / v) * 100 : ((p * v - end[0] * end[1]) / (GAMMA - 1)) * 100 };
}
export type Path = { one: number; two: number };
export function route(s: Path) {
  const a = stage(s.one, A);
  const b = stage(s.two, a.end);
  return { pts: [...a.pts, ...b.pts], mid: a.end, end: b.end, work: Math.round(a.work + b.work) };
}
export const arrives = (s: Path) => route(s).end.every((x, k) => Math.abs(x - B[k]) < 0.01);

export function checkPath(s: Path) {
  const r = route(s);
  if (!arrives(s)) return { ok: false, message: `El gas acaba con ${n(r.end[0], 1)} L y ${n(r.end[1], 1)} bar, y tenía que llegar a B: 2 L y 2 bar.` };
  if (r.work < GOAL) return { ok: false, message: `Llega a B, pero solo hace ${r.work} J. ${s.one === 1 ? "Al bajar primero la presión, el émbolo avanza empujado con poca fuerza." : "La curva cae enseguida y deja poca área debajo."}` };
  return { ok: true, message: "El émbolo recorre todo el camino empujado a 4 bar y la presión baja al final, sin moverlo. Es el camino con más área: 400 J." };
}

type State = Path & { checked: boolean };
const INITIAL: State = { one: 1, two: 0, checked: false };

const V: Plano = { x: 70, y: 250, w: 360, h: 188, x0: 0, x1: 3, y0: 0, y1: 5 };
const bajo = (pts: readonly Punto[]): Punto[] => [[pts[0][0], 0], ...pts, [pts[pts.length - 1][0], 0]];
const ejes = <EjesPlano abierto p={V} xs={[0, 1, 2, 3]} ys={[2, 4]} xName="volumen; L" yName="bar" size={16} />;

function PistonScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Un gas a presión constante empuja un émbolo" : "En el diagrama p-V, el trabajo es el área bajo la línea"}>
      {() =>
        beat === 0 ? (
          <>
            <g strokeLinejoin="round" pointerEvents="none">
              <rect x={60} y={84} width={190} height={110} fill={TPAL.copperLight} />
              <path d="M360,82 H60 V196 H360" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
              <path d="M140,86 V192" stroke={TPAL.muted} strokeWidth={2} strokeDasharray="6 5" />
              <rect x={250} y={85} width={18} height={108} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
              <rect x={268} y={132} width={104} height={14} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            </g>
            <T x={104} y={146} size={24} bold color={TPAL.copperDark}>
              p
            </T>
            <ForceArrow x1={380} y1={139} x2={446} y2={139} color={TPAL.warn} width={5} />
            <T x={412} y={120} size={23} bold color={TPAL.warn}>
              F
            </T>
            <Cota x1={140} y1={224} x2={250} y2={224} text="recorrido" tx={195} ty={252} color={TPAL.blueprint} size={21} />
          </>
        ) : (
          <>
            <Zona p={V} pts={[[1, 0], [1, 4], [2, 4], [2, 0]]} fill={TPAL.accentSoft} />
            {ejes}
            <Linea p={V} pts={[[1, 4], [2, 4]]} color={TPAL.accent} width={4.4} />
            <Linea p={V} pts={[[1, 4], [1, 0]]} color={TPAL.accent} width={1.8} dash="5 5" />
            <Linea p={V} pts={[[2, 4], [2, 0]]} color={TPAL.accent} width={1.8} dash="5 5" />
            <T x={250} y={182} size={25} bold color={TPAL.accent}>
              400 J
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const COLORS = [TPAL.blueprint, TPAL.copperMid, TPAL.ok, TPAL.warn] as const;
const FROM: Gas = [1, 4];
function KindsScene({ beat }: { beat: number }) {
  const cool = Array.from({ length: 21 }, (_, k) => 1 + k * 0.08);
  return (
    <Lienzo label={beat === 0 ? "Isobárica: línea horizontal. Isocora: línea vertical" : "La adiabática cae más deprisa que la isoterma"}>
      {() => (
        <>
          {ejes}
          {beat === 0 ? (
            <>
              <Linea p={V} pts={[FROM, [2.6, 4]]} color={COLORS[0]} width={4.4} />
              <Linea p={V} pts={[FROM, [1, 1]]} color={COLORS[1]} width={4.4} />
              <T x={290} y={86} size={23} bold color={COLORS[0]}>
                isobárica
              </T>
              <T x={204} y={176} size={23} bold color={TPAL.copperDark} anchor="start">
                isocora
              </T>
            </>
          ) : (
            <>
              <Linea p={V} pts={cool.map((v) => [v, 4 / v] as const)} color={COLORS[2]} width={4.4} />
              <Linea p={V} pts={cool.map((v) => [v, 4 / v ** GAMMA] as const)} color={COLORS[3]} width={4.4} />
              <T x={292} y={146} size={23} bold color={COLORS[2]} anchor="start">
                isoterma
              </T>
              <T x={196} y={234} size={23} bold color={COLORS[3]} anchor="start">
                adiabática
              </T>
            </>
          )}
          <circle cx={en(V, ...FROM)[0]} cy={en(V, ...FROM)[1]} r={7} fill={TPAL.ink} pointerEvents="none" />
        </>
      )}
    </Lienzo>
  );
}

function CurveAreaScene({ beat }: { beat: number }) {
  const s = stage(beat ? 3 : 2, FROM);
  const color = beat ? TPAL.warn : TPAL.ok;
  return (
    <Lienzo label={beat === 0 ? "Expansión isoterma de 1 a 2 L: 277 J" : "Expansión adiabática de 1 a 2 L: 242 J"}>
      {() => (
        <>
          <Zona p={V} pts={bajo(s.pts)} fill={beat ? TPAL.warnSoft : TPAL.okSoft} />
          {beat > 0 && <Linea p={V} pts={stage(2, FROM).pts} color={TPAL.ok} width={2} dash="6 5" />}
          {ejes}
          <Linea p={V} pts={s.pts} color={color} width={4.4} />
          <T x={250} y={226} size={24} bold color={color}>
            {beat ? "242 J" : "277 J"}
          </T>
          <T x={330} y={152} size={23} bold color={color} anchor="start">
            {beat ? "adiabática" : "isoterma"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

const P: Plano = { x: 36, y: 236, w: 184, h: 176, x0: 0, x1: 2.6, y0: 0, y1: 5 };
function PathScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { one, two, checked } = state;
  const ok = checkPath(state).ok;
  const r = route(state);
  const there = arrives(state);
  const color = !checked ? TPAL.accent : ok ? TPAL.ok : TPAL.warn;
  const dot = ([v, p]: Gas) => en(P, v, p);
  const [a, b, m, e] = [dot(A), dot(B), dot(r.mid), dot(r.end)];
  return (
    <Lienzo label={`Primera etapa, ${KINDS[one]}; segunda, ${KINDS[two]}`}>
      {() => (
        <>
          <Zona p={P} pts={bajo(r.pts)} fill={!checked ? TPAL.accentSoft : ok ? TPAL.okSoft : TPAL.warnSoft} />
          <EjesPlano abierto p={P} xs={[0, 1, 2]} ys={[2, 4]} xName="volumen; L" yName="bar" size={14} />
          <Linea p={P} pts={r.pts} color={color} width={4} />
          <g pointerEvents="none">
            <circle cx={m[0]} cy={m[1]} r={4.5} fill="#ffffff" stroke={color} strokeWidth={2.4} />
            <circle cx={e[0]} cy={e[1]} r={5} fill={color} />
            <circle cx={a[0]} cy={a[1]} r={6} fill={TPAL.ink} />
            <circle cx={b[0]} cy={b[1]} r={10} fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
          </g>
          <T x={a[0] - 2} y={a[1] - 14} size={20} bold>
            A
          </T>
          <T x={b[0] + 20} y={b[1] + 6} size={20} bold>
            B
          </T>
          <T x={124} y={308} size={18} bold color={checked ? color : TPAL.muted}>
            {checked ? `trabajo: ${r.work} J` : "del punto A al B"}
          </T>
          <Fila x={242} w={226} y={20} title="Primera etapa" options={KINDS} active={one} name="primera" onPick={(i) => change({ one: i })} />
          <Fila x={242} w={226} y={66} title="Segunda etapa" options={KINDS} active={two} name="segunda" onPick={(i) => change({ two: i })} />
          <Caption x={242} y={120} text="Expansión" />
          <Pliego
            x={242}
            y={128}
            w={226}
            rows={[
              ["Llega a B", checked ? (there ? "sí" : "no") : "sin probar", mark(checked, there)],
              ["Trabajo: 300 J o más", checked ? `${r.work} J` : "sin probar", mark(checked, r.work >= GOAL)],
            ]}
          />
          {checked && <Badge x={355} y={198} text={ok ? "camino correcto" : "otro camino"} tone={ok ? "ok" : "warn"} />}
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "trabajo de expansión",
    title: "Un gas que empuja",
    say: "Un bar por un litro son 100 J. Es una equivalencia muy cómoda en estos diagramas.",
    doubt: ["¿Cuánto trabajo hace un cilindro neumático?", "Uno de 20 mm de diámetro y 100 mm de carrera, a 6 kp/cm², hace unos 18,5 J en cada salida."],
    steps: [
      <div key="a">
        <p>La presión sobre el émbolo da una <strong>fuerza</strong>. Al avanzar, el gas hace trabajo.</p>
        <Formula tex="W=p\,S\,\Delta x=p\,\Delta V" />
      </div>,
      <div key="b">
        <p>En el <strong>diagrama p-V</strong>, ese trabajo es el área que queda debajo de la línea.</p>
        <Formula tex="W=4\cdot 10^5\cdot 10^{-3}=400\ \text{J}" />
      </div>,
    ],
    scene: (beat) => <PistonScene beat={beat} />,
  },
  {
    eyebrow: "cuatro transformaciones",
    title: "Qué se mantiene fijo",
    say: "El nombre dice lo que no cambia: bar, presión; cora, espacio; terma, calor.",
    doubt: ["¿Y las politrópicas?", "Son el caso general: p Vⁿ constante. Con n = 0 sale la isobárica; con 1, la isoterma; con 1,4, la adiabática del aire."],
    steps: [
      <p key="a">En la <strong>isobárica</strong> no cambia la presión. En la <strong>isocora</strong> no cambia el volumen: el émbolo no se mueve y no hay trabajo.</p>,
      <div key="b">
        <p>En la <strong>isoterma</strong> no cambia la temperatura. En la <strong>adiabática</strong> no entra ni sale calor: el gas se enfría y la presión cae más.</p>
        <Formula tex="p\,V=\text{cte},\quad p\,V^{1{,}4}=\text{cte}" />
      </div>,
    ],
    scene: (beat) => <KindsScene beat={beat} />,
  },
  {
    eyebrow: "área bajo una curva",
    title: "Sin calor, menos trabajo",
    say: "Las dos salen del mismo punto y acaban en el mismo volumen.",
    steps: [
      <div key="a">
        <p>En la <strong>isoterma</strong>, el área se calcula con un logaritmo.</p>
        <Formula tex="W=p_1V_1\ln\frac{V_2}{V_1}=400\cdot\ln 2\approx 277\ \text{J}" />
      </div>,
      <div key="b">
        <p>En la <strong>adiabática</strong>, el trabajo sale de la energía interna del gas, y el área es menor.</p>
        <Note tone="purple">En un motor, la expansión es tan rápida que se trata como adiabática.</Note>
      </div>,
    ],
    scene: (beat) => <CurveAreaScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "de A a B",
  title: "El camino con más trabajo",
  say: "Los puntos de salida y de llegada son los mismos. El trabajo, no.",
  pista: "Interesa que el volumen aumente mientras la presión sigue alta.",
  lead: <>Lleva el gas de A a B en dos etapas y haz que entregue 300&nbsp;J o más.</>,
  hint: "La isocora termina a 2 bar; las demás, a 2 L. El área coloreada es el trabajo.",
  action: "Mover el émbolo",
  scene: (state, change) => <PathScene state={state} change={change} />,
};

export default function L48Gas() {
  return <Leccion2 id="tec2b-48" title="Transformaciones de un gas en un cilindro" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { one: 4, two: 4 })} check={checkPath} hojas={HOJAS} reto={RETO} />;
}
