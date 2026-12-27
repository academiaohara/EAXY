"use client";

import { Formula, Note } from "../primitives";
import { Badge, TPAL, q, useLiveClock } from "../tec1/dibujo-tec";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T, Turn, index } from "../tec3/hoja";
import { Caption, SpecRow, n } from "../tec3/piezas";
import { Fila, mark } from "../tec4/fila";
import { Leccion, type Hoja, type Reto } from "./leccion";
import { Apoyo, Barra, Nudo, Polea } from "./maquinas";
import { Caja } from "./proyecto";

/** Tecnología e Ingeniería I · 03 Sistemas mecánicos · 10. Representación, simulación y análisis de mecanismos. */

/** Cuadrilátero articulado: barra fija, manivela, biela y balancín (mm). */
export const FIXED = 120;
export const CRANK = [20, 35, 50] as const;
export const ROD = [80, 110, 140] as const;
export const ROCKER = [40, 50, 65] as const;
export type Bars = { crank: number; rod: number; rocker: number };
export const lengths = (b: Bars) => [CRANK[b.crank], ROD[b.rod], ROCKER[b.rocker], FIXED] as const;
/** Condición de Grashof con la manivela como barra más corta: da vueltas completas. */
export function turns(b: Bars) {
  const s = [...lengths(b)].sort((x, y) => x - y);
  return CRANK[b.crank] === s[0] && s[0] + s[3] <= s[1] + s[2];
}
/** Ángulo del balancín con la barra fija cuando la manivela y la biela cubren la distancia `reach`. */
const rockerAt = (c: number, reach: number) => Math.acos((c * c + FIXED ** 2 - reach * reach) / (2 * c * FIXED));
/** Barrido del balancín en grados, entre sus dos posiciones extremas. */
export function sweep(b: Bars) {
  if (!turns(b)) return null;
  const [a, r, c] = lengths(b);
  return ((rockerAt(c, r + a) - rockerAt(c, r - a)) * 180) / Math.PI;
}
export const RANGE = [85, 95] as const;

export function checkWiper(b: Bars) {
  const [a, r, c] = lengths(b);
  if (!turns(b)) {
    const s = [...lengths(b)].sort((x, y) => x - y);
    if (a !== s[0]) return { ok: false, message: `La manivela, de ${a} mm, no es la barra más corta. Se atasca antes de completar la vuelta.` };
    return { ok: false, message: `La barra más corta y la más larga suman ${s[0] + s[3]} mm; las otras dos, ${s[1] + s[2]}. La manivela se atasca antes de completar la vuelta.` };
  }
  const deg = sweep(b) as number;
  if (deg < RANGE[0]) return { ok: false, message: `La manivela da vueltas, pero la escobilla solo barre ${n(deg, 0)}°. Alarga la manivela o acorta el balancín de ${c} mm.` };
  if (deg > RANGE[1]) return { ok: false, message: `La escobilla barre ${n(deg, 0)}° y se sale del cristal. Acorta la manivela o alarga el balancín.` };
  return { ok: true, message: `Con ${a}, ${r} y ${c} mm, la manivela da vueltas completas y la escobilla barre ${n(deg, 0)}°.` };
}

type State = Bars & { checked: boolean };
const INITIAL: State = { crank: 2, rod: 0, rocker: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { crank: index(s.crank, 3, 2), rod: index(s.rod, 3, 0), rocker: index(s.rocker, 3, 0), checked: s.checked === true };
};

/** Largo dibujado de la escobilla (px): ni el barrido más amplio llega a los botones. */
const BLADE = 92;

/** Extremos de la biela para un giro de la manivela, o `null` si las barras no llegan. */
export function pose(b: Bars, ang: number) {
  const [a, r, c] = lengths(b);
  const A = [a * Math.cos(ang), a * Math.sin(ang)];
  const dx = FIXED - A[0];
  const dy = -A[1];
  const d = Math.hypot(dx, dy);
  if (d > r + c || d < Math.abs(r - c)) return null;
  const k = (d * d + r * r - c * c) / (2 * d);
  const h = Math.sqrt(Math.max(0, r * r - k * k));
  return { A, B: [A[0] + (k * dx + h * dy) / d, A[1] + (k * dy - h * dx) / d] };
}

function SymbolScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Símbolos de un esquema: apoyo fijo, articulación y barra" : "Símbolos de guía y de transmisión por correa"}>
      {() => (
        <>
          <Apoyo x={90} y={36} k={1.3} />
          <Nudo x={90} y={36} r={6} />
          <T x={90} y={108} size={18} bold>
            eje fijo
          </T>
          <Barra from={[196, 74]} to={[288, 38]} w={6} color={TPAL.ink} />
          <Nudo x={196} y={74} r={6} />
          <Nudo x={288} y={38} r={6} />
          <T x={242} y={108} size={18} bold>
            barra articulada
          </T>
          {beat >= 1 && (
            <g>
              <path d="M52,186 H148 M52,222 H148" stroke={TPAL.ink} strokeWidth={3} />
              <rect x={76} y={190} width={48} height={28} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} />
              <T x={100} y={256} size={18} bold>
                guía recta
              </T>
              <Polea x={226} y={204} r={14} color={TPAL.ink} />
              <Polea x={312} y={204} r={30} color={TPAL.ink} />
              <path d="M223,190 L307,174 M223,218 L307,234" stroke={TPAL.ink} strokeWidth={3} />
              <T x={270} y={262} size={18} bold>
                correa
              </T>
              <T x={410} y={196} size={17}>
                d₁ = 50
              </T>
              <T x={410} y={222} size={17}>
                d₂ = 150
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function StagesScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "De 1440 a 120 vueltas por minuto hay que reducir 12 veces" : "La reducción repartida en dos etapas de 3 y 4"}>
      {() => (
        <>
          <Caja x={14} y={50} w={120} h={56} text="1440 rpm" tone="warn" size={20} />
          <Caja x={346} y={50} w={120} h={56} text="120 rpm" tone="ok" size={20} />
          <Flecha x1={142} y1={78} x2={338} y2={78} width={3} head={8} />
          <T x={240} y={64} size={21} bold color={TPAL.accent}>
            12 : 1
          </T>
          {beat >= 1 && (
            <g>
              <Caja x={14} y={190} w={120} h={56} text="1440 rpm" tone="warn" size={20} />
              <Caja x={180} y={190} w={120} h={56} text="480 rpm" tone="blue" size={20} />
              <Caja x={346} y={190} w={120} h={56} text="120 rpm" tone="ok" size={20} />
              <Flecha x1={140} y1={218} x2={174} y2={218} width={3} head={7} />
              <Flecha x1={306} y1={218} x2={340} y2={218} width={3} head={7} />
              <T x={157} y={178} size={19} bold color={TPAL.accent}>
                3 : 1
              </T>
              <T x={323} y={178} size={19} bold color={TPAL.accent}>
                4 : 1
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function GrashofScene({ beat }: { beat: number }) {
  const S = 2.1;
  const at = (p: readonly number[]) => [90 + p[0] * S, 200 + p[1] * S] as const;
  const bars: Bars = { crank: 0, rod: 1, rocker: 2 };
  const p = pose(bars, -1) as { A: number[]; B: number[] };
  const O = at([0, 0]);
  const C = at([FIXED, 0]);
  const A = at(p.A);
  const B = at(p.B);
  return (
    <Lienzo label={beat === 0 ? "Cuadrilátero articulado con manivela, biela y balancín" : "La suma de la más corta y la más larga es menor que la de las otras dos"}>
      {() => (
        <>
          <Apoyo x={O[0]} y={O[1]} k={1.2} />
          <Apoyo x={C[0]} y={C[1]} k={1.2} />
          <path d={`M${O[0]},${O[1]} H${C[0]}`} stroke={TPAL.muted} strokeWidth={2.4} strokeDasharray="8 6" />
          <Barra from={O} to={A} color={TPAL.warn} w={11} />
          <Barra from={A} to={B} w={9} />
          <Barra from={C} to={B} color={TPAL.ok} w={11} />
          {[O, A, B, C].map(([x, y]) => (
            <Nudo key={x} x={x} y={y} r={6} />
          ))}
          <Turn cx={O[0]} cy={O[1]} r={58} from={-170} to={-100} color={TPAL.warn} width={3} />
          <T x={60} y={264} size={18} bold color={TPAL.warn}>
            {beat === 0 ? "manivela" : "20"}
          </T>
          <T x={(A[0] + B[0]) / 2 - 10} y={(A[1] + B[1]) / 2 - 18} size={18} bold color={TPAL.blueprint}>
            {beat === 0 ? "biela" : "110"}
          </T>
          <T x={C[0] + 74} y={(C[1] + B[1]) / 2} size={18} bold color={TPAL.ok}>
            {beat === 0 ? "balancín" : "65"}
          </T>
          <T x={(O[0] + C[0]) / 2} y={C[1] + 26} size={18} bold color={TPAL.muted}>
            {beat === 0 ? "barra fija" : "120"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function WiperScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { checked } = state;
  const spin = turns(state);
  const deg = sweep(state);
  const good = deg !== null && deg >= RANGE[0] && deg <= RANGE[1];
  const t = useLiveClock(checked && spin, 1);
  // Si no puede dar la vuelta, se dibuja la última posición antes del atasco.
  let ang = -1.2 + t * 2;
  if (!spin) {
    const angles = Array.from({ length: 126 }, (_, k) => -1.2 - k * 0.05).filter((v) => pose(state, v));
    ang = angles[0] ?? -1.2;
    if (checked) for (let k = 1; k < angles.length && angles[k - 1] - angles[k] < 0.06; k += 1) ang = angles[k];
  }
  const p = pose(state, ang);
  const S = 0.9;
  const at = (v: readonly number[]) => [55 + v[0] * S, 190 + v[1] * S] as const;
  const O = at([0, 0]);
  const C = at([FIXED, 0]);
  const A = at(p ? p.A : [CRANK[state.crank], 0]);
  const B = at(p ? p.B : [FIXED, -ROCKER[state.rocker]]);
  const c = ROCKER[state.rocker];
  const arm = [C[0] + ((B[0] - C[0]) / (c * S)) * BLADE, C[1] + ((B[1] - C[1]) / (c * S)) * BLADE] as const;
  const [a, r] = lengths(state);
  const edge = (reach: number) => {
    const g = Math.PI - rockerAt(c, reach);
    return `${q(C[0] + BLADE * Math.cos(g))},${q(C[1] - BLADE * Math.sin(g))}`;
  };
  return (
    <Lienzo label={`Limpiaparabrisas con manivela de ${a} mm, biela de ${r} mm y balancín de ${c} mm`}>
      {() => (
        <>
          <Caption x={12} y={26} text="El limpiaparabrisas" />
          {checked && spin && <path d={`M${q(C[0])},${q(C[1])} L${edge(r - a)} A${BLADE},${BLADE} 0 0 1 ${edge(r + a)} Z`} fill={good ? TPAL.okSoft : TPAL.warnSoft} stroke={good ? TPAL.ok : TPAL.warn} strokeWidth={1.8} strokeDasharray="6 4" />}
          <circle cx={O[0]} cy={O[1]} r={q(a * S)} fill="none" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="5 4" />
          <Apoyo x={O[0]} y={O[1]} />
          <Apoyo x={C[0]} y={C[1]} />
          <path d={`M${q(B[0])},${q(B[1])} L${q(arm[0])},${q(arm[1])}`} stroke={TPAL.ink} strokeWidth={4} strokeLinecap="round" />
          <Barra from={C} to={B} color={TPAL.ok} />
          <Barra from={A} to={B} w={7} />
          <Barra from={O} to={A} color={TPAL.warn} />
          {[O, A, B, C].map(([x, y], k) => (
            <Nudo key={k} x={x} y={y} r={4.5} />
          ))}
          {checked && <Badge x={118} y={286} text={!spin ? "se atasca" : good ? "limpia el cristal" : "mal barrido"} tone={good ? "ok" : "warn"} />}
          <Fila y={26} title="Manivela" name="manivela" options={CRANK.map((v) => `${v} mm`)} active={state.crank} onPick={(k) => change({ crank: k })} />
          <Fila y={76} title="Biela" name="biela" options={ROD.map((v) => `${v} mm`)} active={state.rod} onPick={(k) => change({ rod: k })} />
          <Fila y={126} title="Balancín" name="balancín" options={ROCKER.map((v) => `${v} mm`)} active={state.rocker} onPick={(k) => change({ rocker: k })} />
          <Caption x={256} y={182} text="Simulación" />
          <SpecRow x={256} y={190} w={206} label="la manivela da vueltas" value={checked ? (spin ? "sí" : "no") : "sin probar"} status={mark(checked, spin)} />
          <SpecRow x={256} y={218} w={206} label="barre de 85° a 95°" value={checked && deg !== null ? `${n(deg, 0)}°` : ""} status={mark(checked, good)} />
          <T x={359} y={268} size={13} color={TPAL.muted}>
            entre los ejes fijos: 120 mm
          </T>
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "esquemas",
    title: "Dibujar solo lo que importa",
    say: "En el esquema no hace falta que la pieza se parezca a la real. Importa cómo se une y cómo se mueve.",
    steps: [
      <p key="a">Un <strong>esquema cinemático</strong> representa el mecanismo con símbolos. Un eje fijo lleva suelo rayado, y una articulación es un círculo.</p>,
      <p key="b">Al lado se anotan los datos: diámetros, dientes, vueltas y sentido de giro. Con eso ya se puede calcular.</p>,
    ],
    scene: (beat) => <SymbolScene beat={beat} />,
  },
  {
    eyebrow: "método de diseño",
    title: "Calcular, repartir y simular",
    say: "Primero la cuenta total. Después decides en cuántas etapas la repartes.",
    doubt: ["¿Por qué no en una sola?", "Con un piñón de 10 dientes, una reducción de 12 pediría una rueda de 120. En dos etapas bastan ruedas de 30 y 40, aunque se pierde algo más de potencia."],
    steps: [
      <div key="a">
        <p>Se empieza por la reducción que hace falta.</p>
        <Formula tex={String.raw`\frac{1440}{120} = 12`} />
      </div>,
      <div key="b">
        <p>Después se <strong>reparte</strong> en etapas de tamaño razonable.</p>
        <Formula tex={String.raw`12 = 3 \cdot 4`} />
        <Note tone="blue">Por último se simula y se compara con lo que se pedía.</Note>
      </div>,
    ],
    scene: (beat) => <StagesScene beat={beat} />,
  },
  {
    eyebrow: "cuatro barras",
    title: "¿Da la vuelta o se atasca?",
    say: "Con esta suma sabes si un motor podrá girar sin parar antes de cortar ninguna barra.",
    doubt: ["¿Cuánto barre el balancín?", "Depende sobre todo de la manivela y del balancín: una manivela más larga o un balancín más corto dan un barrido mayor."],
    steps: [
      <p key="a">Cuatro barras articuladas convierten el giro de la <strong>manivela</strong> en el vaivén del <strong>balancín</strong>.</p>,
      <div key="b">
        <p>La manivela da vueltas completas si es la más corta y, sumada a la más larga, no supera a las otras dos.</p>
        <Formula tex={String.raw`20 + 120 \le 110 + 65`} />
      </div>,
    ],
    scene: (beat) => <GrashofScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "un limpiaparabrisas",
  title: "Simula antes de cortar",
  say: "Comprueba primero que la manivela puede dar la vuelta. Luego ajusta el barrido.",
  pista: "La manivela tiene que ser la barra más corta. Si barre poco, alárgala o acorta el balancín, y vuelve a comprobar la suma.",
  lead: "El motor gira siempre hacia el mismo lado. La escobilla tiene que barrer unos 90° de cristal.",
  hint: "Elige la longitud de las tres barras. La escobilla va unida al balancín.",
  action: "Simular",
  scene: (state, change) => <WiperScene state={state} change={change} />,
};

export default function L30Analisis() {
  return <Leccion id="tec1b-30" title="Análisis de mecanismos" initial={INITIAL} validate={validate} check={checkWiper} hojas={HOJAS} reto={RETO} />;
}
