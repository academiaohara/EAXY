"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano, type Punto } from "./aleaciones";
import { Alterna, Conden, Devanado, Hilos, Resis } from "./electricas";
import { Leccion2, Ts } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 11. Impedancia y circuitos RLC. */

/** Reactancias en ohmios: bobina en henrios y condensador en microfaradios. */
export const xl = (f: number, h: number) => 2 * Math.PI * f * h;
export const xc = (f: number, uf: number) => 1e6 / (2 * Math.PI * f * uf);
export const CAPS = [25, 50, 100, 200] as const;
export const OHMS = [5, 10, 20] as const;
const [F, L, V] = [50, 0.1, 10];
export type Filter = { c: number; r: number };
export const net = (s: Filter) => xl(F, L) - xc(F, CAPS[s.c]);
export const amps = (s: Filter) => Math.round((V / Math.hypot(OHMS[s.r], net(s))) * 10) / 10;
const tuned = (s: Filter) => Math.abs(net(s)) < 1;
const exact = (s: Filter) => amps(s) >= 0.95 && amps(s) <= 1.05;

export function checkFilter(s: Filter) {
  const [c, r] = [CAPS[s.c], OHMS[s.r]];
  const x = Math.round(xc(F, c));
  if (!tuned(s)) return { ok: false, message: `Con ${c} µF, el condensador se opone con ${x} Ω y la bobina con 31 Ω. No se anulan: ${net(s) > 0 ? "gana la bobina" : "gana el condensador"} y solo pasan ${n(amps(s))} A.` };
  if (!exact(s)) return { ok: false, message: `Está en resonancia y solo cuenta la resistencia: 10 V entre ${r} Ω son ${n(V / r)} A. El altavoz necesita 1 A.` };
  return { ok: true, message: "Las dos reactancias, de unos 31 y 32 Ω, se anulan. Quedan los 10 Ω: pasa 1 A, en fase con la tensión." };
}

type State = Filter & { checked: boolean };
const INITIAL: State = { c: 0, r: 2, checked: false };
const [CL, CC] = [TPAL.copperMid, TPAL.accent];

const G: Plano = { x: 84, y: 250, w: 330, h: 190, x0: 0, x1: 100, y0: 0, y1: 150 };
const seg = (a: number, b: number, f: (x: number) => number): Punto[] => Array.from({ length: 61 }, (_, k) => [a + ((b - a) * k) / 60, f(a + ((b - a) * k) / 60)]);
function ReactanceScene({ beat }: { beat: number }) {
  const [x, y] = beat ? en(G, 50, xc(50, 50)) : en(G, 50, xl(50, 0.2));
  return (
    <Lienzo label={beat === 0 ? "La reactancia de la bobina crece con la frecuencia" : "La del condensador disminuye"}>
      {() => (
        <>
          <EjesPlano abierto p={G} xs={[25, 50, 75, 100]} ys={[50, 100, 150]} xName="frecuencia; Hz" yName="Ω" size={16} />
          <Linea p={G} pts={beat ? seg(21.5, 100, (f) => xc(f, 50)) : seg(0, 100, (f) => xl(f, 0.2))} color={beat ? CC : CL} width={4.4} />
          <circle cx={x} cy={y} r={7} fill={TPAL.ink} pointerEvents="none" />
          <T x={x + 14} y={beat ? y - 14 : y + 22} size={21} bold anchor="start">
            {beat ? "64 Ω" : "63 Ω"}
          </T>
          <T x={G.x + 24} y={beat ? 232 : 90} size={21} bold color={beat ? CC : CL} anchor="start">
            {beat ? "50 µF" : "0,2 H"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function TriangleScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Circuito con resistencia, bobina y condensador en serie" : "Triángulo de impedancias de 30, 40 y 50 ohmios"}>
      {() =>
        beat === 0 ? (
          <>
            <Hilos d="M70,132 V90 H84 M396,90 H410 V240 H70 V188" />
            <Alterna x={70} y={160} r={28} />
            <Resis x={136} y={90} len={104} />
            <Devanado x={240} y={90} len={104} />
            <Conden x={344} y={90} len={104} />
            <T x={136} y={56} size={21} bold>
              30 Ω
            </T>
            <T x={240} y={56} size={21} bold color={CL}>
              70 Ω
            </T>
            <T x={344} y={56} size={21} bold color={CC}>
              30 Ω
            </T>
            <T x={112} y={167} size={21} bold anchor="start">
              230 V
            </T>
            <T x={250} y={284} size={21} bold color={CL}>
              la bobina gana por 40 Ω
            </T>
          </>
        ) : (
          <>
            <path d="M140,240 H275 V60 Z" fill={TPAL.blueprintSoft} stroke="none" pointerEvents="none" />
            <path d="M140,240 H275" stroke={TPAL.ink} strokeWidth={5} strokeLinecap="round" pointerEvents="none" />
            <path d="M275,240 V60" stroke={CL} strokeWidth={5} strokeLinecap="round" pointerEvents="none" />
            <path d="M140,240 L275,60" stroke={TPAL.blueprint} strokeWidth={5} strokeLinecap="round" pointerEvents="none" />
            <path d="M174,240 A34,34 0 0 0 160.4,212.8" fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
            <T x={208} y={270} size={22} bold>
              R = 30 Ω
            </T>
            <T x={290} y={148} size={22} bold color={CL} anchor="start">
              70 − 30 = 40 Ω
            </T>
            <T x={192} y={138} size={22} bold color={TPAL.blueprint} anchor="end">
              Z = 50 Ω
            </T>
            <T x={196} y={226} size={20} bold>
              53°
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

const H: Plano = { x: 84, y: 250, w: 330, h: 180, x0: 0, x1: 100, y0: 0, y1: 1.1 };
const resonance = (f: number) => 10 / Math.hypot(10, xl(f, 0.1) - xc(f, 100));
function ResonanceScene({ beat }: { beat: number }) {
  const [x, y] = beat ? en(H, 50.3, 1) : en({ ...G, y1: 100 }, 50.3, 31.6);
  const g = { ...G, y1: 100 };
  return (
    <Lienzo label={beat === 0 ? "A 50 hercios se igualan las dos reactancias" : "La corriente tiene un máximo en la resonancia"}>
      {() =>
        beat === 0 ? (
          <>
            <EjesPlano abierto p={g} xs={[25, 50, 75, 100]} ys={[50, 100]} xName="frecuencia; Hz" yName="Ω" size={16} />
            <Linea p={g} pts={seg(0, 100, (f) => xl(f, 0.1))} color={CL} width={4.4} />
            <Linea p={g} pts={seg(16, 100, (f) => xc(f, 100))} color={CC} width={4.4} />
            <path d={`M${x},${y + 8} V250`} stroke={TPAL.muted} strokeWidth={2.2} strokeDasharray="6 5" pointerEvents="none" />
            <circle cx={x} cy={y} r={7} fill={TPAL.ink} pointerEvents="none" />
            <T x={352} y={114} size={21} bold color={CL} anchor="end">
              bobina de 0,1 H
            </T>
            <T x={156} y={86} size={21} bold color={CC} anchor="start">
              100 µF
            </T>
            <T x={x} y={y - 29} size={20} bold>
              iguales
            </T>
          </>
        ) : (
          <>
            <EjesPlano abierto p={H} xs={[25, 50, 75, 100]} ys={[1]} xName="frecuencia; Hz" yName="corriente; A" size={16} />
            <Linea p={H} pts={seg(2, 100, resonance)} color={TPAL.ok} width={4.4} />
            <circle cx={x} cy={y} r={7} fill={TPAL.ink} pointerEvents="none" />
            <T x={x + 16} y={y + 4} size={21} bold color={TPAL.ok} anchor="start">
              resonancia
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function FilterScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { c, r, checked } = state;
  const ok = checkFilter(state).ok;
  const [a, b] = [xl(F, L), xc(F, CAPS[c])];
  const bar = (v: number) => q(Math.min(v, 130) * 1.05);
  return (
    <Lienzo label={`Filtro con ${CAPS[c]} microfaradios y ${OHMS[r]} ohmios`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Filtro de un altavoz; 10 V a 50 Hz" />
          <Hilos d="M30,118 V74 H40 M220,74 H230 V170 H30 V162" width={2.6} />
          <Alterna x={30} y={140} r={18} />
          <Resis x={72} y={74} len={64} k={0.8} />
          <Devanado x={134} y={74} len={60} k={0.8} color={CL} />
          <Conden x={192} y={74} len={56} k={0.8} />
          <T x={70} y={50} size={16} bold>
            {`${OHMS[r]} Ω`}
          </T>
          <T x={134} y={50} size={16} bold color={CL}>
            0,1 H
          </T>
          <T x={194} y={50} size={16} bold color={CC}>
            {`${CAPS[c]} µF`}
          </T>
          <T x={140} y={140} size={20} bold color={checked ? (exact(state) ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {checked ? `${n(amps(state))} A` : "¿A?"}
          </T>
          <Ts x={42} y={215} size={19} bold color={CL} anchor="end">
            X_L
          </Ts>
          <Ts x={42} y={251} size={19} bold color={CC} anchor="end">
            X_C
          </Ts>
          <rect x={50} y={200} width={bar(a)} height={20} rx={3} fill={CL} fillOpacity={0.85} pointerEvents="none" />
          <T x={58 + bar(a)} y={216} size={17} bold color={CL} anchor="start">
            {`${Math.round(a)} Ω`}
          </T>
          <rect x={50} y={236} width={checked ? bar(b) : 34} height={20} rx={3} fill={checked ? CC : "#ffffff"} fillOpacity={0.85} stroke={CC} strokeWidth={checked ? 0 : 2} strokeDasharray="5 4" pointerEvents="none" />
          <T x={58 + (checked ? bar(b) : 34)} y={252} size={17} bold color={CC} anchor="start">
            {checked ? `${Math.round(b)} Ω` : "?"}
          </T>
          <T x={126} y={298} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "sin señal" : ok ? "resonancia a 50 Hz" : tuned(state) ? "corriente equivocada" : "fuera de resonancia"}
          </T>
          <Mandos
            filas={[
              ["Condensador; microfaradios", "condensador", CAPS.map(String), c, (i) => change({ c: i })],
              ["Resistencia; Ω", "resistencia", OHMS.map(String), r, (i) => change({ r: i })],
            ]}
            title="Filtro"
            rows={[
              ["Corriente en fase", checked ? (tuned(state) ? "sí" : "no") : "sin probar", mark(checked, tuned(state))],
              ["Corriente: 1 A", checked ? `${n(amps(state))} A` : "sin probar", mark(checked, exact(state))],
            ]}
            badge={checked ? (ok ? "sintonizado" : "sin sintonizar") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "reactancia",
    title: "Ohmios que dependen de la frecuencia",
    say: "Una resistencia se opone igual a cualquier frecuencia. La bobina y el condensador, no.",
    steps: [
      <div key="a">
        <p>La <strong>reactancia</strong> de una bobina crece con la frecuencia: frena más los cambios rápidos.</p>
        <Formula tex="X_L=2\pi f\,L=314\cdot 0{,}2\approx 63\ \Omega" />
      </div>,
      <div key="b">
        <p>La del <strong>condensador</strong> hace lo contrario: deja pasar mejor las frecuencias altas.</p>
        <Formula tex="X_C=\frac{1}{2\pi f\,C}=\frac{1}{314\cdot 0{,}00005}\approx 64\ \Omega" />
      </div>,
    ],
    scene: (beat) => <ReactanceScene beat={beat} />,
  },
  {
    eyebrow: "circuito en serie",
    title: "La impedancia es un triángulo",
    say: "La bobina y el condensador tiran en sentidos opuestos, así que se restan.",
    doubt: ["¿Y si gana el condensador?", "El triángulo se dibuja hacia abajo. El circuito es capacitivo y la corriente se adelanta a la tensión."],
    steps: [
      <p key="a">La <strong>impedancia</strong> es la oposición total. No basta con sumar ohmios, porque cada elemento tiene su desfase.</p>,
      <div key="b">
        <p>Se calcula con <strong>Pitágoras</strong>. Después vale la ley de Ohm: 230&nbsp;/&nbsp;50&nbsp;=&nbsp;4,6&nbsp;A.</p>
        <Formula tex="Z=\sqrt{R^2+(X_L-X_C)^2}" />
      </div>,
    ],
    scene: (beat) => <TriangleScene beat={beat} />,
  },
  {
    eyebrow: "resonancia",
    title: "Cuando se anulan",
    say: "Una radio cambia su condensador hasta que la emisora que quieres queda en resonancia.",
    doubt: ["¿Tiene algún peligro?", "Sí. Con mucha corriente, la bobina y el condensador pueden tener cada uno mucha más tensión que la fuente. En una instalación hay que evitarlo."],
    steps: [
      <div key="a">
        <p>A una frecuencia, las dos reactancias son <strong>iguales</strong> y se anulan.</p>
        <Formula tex="f_0=\frac{1}{2\pi\sqrt{L\,C}}\approx 50\ \text{Hz}" />
      </div>,
      <div key="b">
        <p>Solo queda la resistencia: la corriente es <strong>máxima</strong> y va en fase con la tensión.</p>
        <Note tone="purple">Así se separa una frecuencia de las demás.</Note>
      </div>,
    ],
    scene: (beat) => <ResonanceScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "filtro de un altavoz",
  title: "Que solo quede la resistencia",
  say: "La bobina ya está puesta y se opone con 31 ohmios. Busca el condensador que la anule.",
  pista: "Con 50 µF, la reactancia es de 64 Ω. El doble de capacidad, la mitad de ohmios.",
  lead: <>Elige el condensador y la resistencia para que pase 1&nbsp;A en fase con la tensión.</>,
  hint: "La fuente da 10 V a 50 Hz. En resonancia, la corriente es la tensión entre la resistencia.",
  action: "Dar señal",
  scene: (state, change) => <FilterScene state={state} change={change} />,
};

export default function L72Impedancia() {
  return <Leccion2 id="tec2b-72" title="Impedancia y circuitos RLC" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { c: 4, r: 3 })} check={checkFilter} hojas={HOJAS} reto={RETO} />;
}
