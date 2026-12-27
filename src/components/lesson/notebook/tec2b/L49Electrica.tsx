"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";
import { Cota, G } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 10. Potencia eléctrica e hidráulica. */

/** Salto, en m; caudal, en m³/s; tensión de la línea, en V. */
export const FALL = [20, 40, 80] as const;
export const FLOW = [0.5, 1, 2] as const;
export const VOLT = [400, 2000, 20000] as const;
const [EFF, NEED, MAX_P, MAX_Q, MAX_I] = [0.8, 300, 500, 1.2, 100];
export type Plant = { h: number; f: number; u: number };
/** Presión al pie, en kPa; potencia eléctrica, en kW; intensidad de la línea, en A. */
export const head = (s: Plant) => Math.round(G * FALL[s.h]);
export const power = (s: Plant) => Math.round(EFF * G * FALL[s.h] * FLOW[s.f]);
export const amps = (s: Plant) => Math.round((power(s) * 1000) / VOLT[s.u]);

export function checkPlant(s: Plant) {
  if (head(s) > MAX_P) return { ok: false, message: `Con ${FALL[s.h]} m de salto, la presión abajo es de ${head(s)} kPa y la tubería aguanta ${MAX_P} kPa. Revienta.` };
  if (FLOW[s.f] > MAX_Q) return { ok: false, message: `${n(FLOW[s.f])} m³/s dejan seco el río. Se pueden desviar ${n(MAX_Q)} m³/s como mucho.` };
  if (power(s) < NEED) return { ok: false, message: `Salen ${power(s)} kW y el pueblo necesita ${NEED} kW. Falta presión o falta caudal: la potencia es su producto.` };
  if (amps(s) > MAX_I) return { ok: false, message: `La potencia es suficiente, pero a ${VOLT[s.u]} V circulan ${amps(s)} A y el cable admite ${MAX_I} A. Con más tensión baja la intensidad.` };
  return { ok: true, message: `392 kPa por 1 m³/s son 392 kW de agua; la turbina y el generador aprovechan ${power(s)} kW. A 20\u00a0000 V, por la línea van solo ${amps(s)} A.` };
}

type State = Plant & { checked: boolean };
const INITIAL: State = { h: 0, f: 0, u: 0, checked: false };

function CurrentScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "La corriente es la carga que pasa cada segundo" : "Un motor a 220 V y 20 A consume 4,4 kW"}>
      {() =>
        beat === 0 ? (
          <>
            <path d="M40,118 H440 V194 H40 Z" fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={2.4} pointerEvents="none" />
            <path d="M240,96 V216" stroke={TPAL.accent} strokeWidth={3} strokeDasharray="7 5" pointerEvents="none" />
            {[78, 142, 206, 290, 354, 404].map((x, k) => (
              <g key={x} pointerEvents="none">
                <circle cx={x} cy={k % 2 ? 172 : 140} r={12} fill={TPAL.blueprint} />
                <path d={`M${x - 5},${k % 2 ? 172 : 140} h10`} stroke="#ffffff" strokeWidth={2.4} />
              </g>
            ))}
            <T x={240} y={82} size={21} bold color={TPAL.accent}>
              cuánta carga pasa por aquí
            </T>
            <T x={240} y={258} size={23} bold color={TPAL.blueprint}>
              1 amperio: 1 culombio por segundo
            </T>
          </>
        ) : (
          <>
            <g fill="none" stroke={TPAL.ink} strokeWidth={2.6} strokeLinejoin="round" pointerEvents="none">
              <path d="M60,84 H168 M212,84 H352 V120 M352,212 V248 H60 M116,84 V144 M116,188 V248" />
              <circle cx={190} cy={84} r={22} fill="#ffffff" stroke={TPAL.warn} />
              <circle cx={116} cy={166} r={22} fill="#ffffff" stroke={TPAL.blueprint} />
              <circle cx={352} cy={166} r={46} fill={TPAL.steelLight} stroke={TPAL.steelStroke} />
              <circle cx={60} cy={84} r={5} fill={TPAL.ink} />
              <circle cx={60} cy={248} r={5} fill={TPAL.ink} />
            </g>
            <T x={190} y={91} size={20} bold color={TPAL.warn}>
              A
            </T>
            <T x={116} y={173} size={20} bold color={TPAL.blueprint}>
              V
            </T>
            <T x={352} y={173} size={20} bold>
              motor
            </T>
            <T x={190} y={50} size={22} bold color={TPAL.warn}>
              20 A
            </T>
            <T x={148} y={173} size={22} bold color={TPAL.blueprint} anchor="start">
              220 V
            </T>
            <T x={352} y={290} size={24} bold color={TPAL.ok}>
              4,4 kW
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function DamScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una columna de agua de 80 m da 784 kPa abajo" : "Con 1 m³/s, la turbina recibe 784 kW"}>
      {() => (
        <>
          <g strokeLinejoin="round" pointerEvents="none">
            <path d="M24,64 H140 V236 H24 Z" fill={TPAL.water} fillOpacity={0.35} />
            <path d="M24,64 H140" stroke={TPAL.water} strokeWidth={3} />
            <path d="M140,46 H164 L206,262 H140 Z" fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2.4} />
            <path d="M136,218 L286,236" stroke={TPAL.steelStroke} strokeWidth={17} />
            <path d="M136,218 L286,236" stroke={TPAL.waterSoft} strokeWidth={11} />
            <path d="M24,236 H140 V262 H460 V276 H24 Z" fill={TPAL.stoneDark} stroke={TPAL.stoneStroke} strokeWidth={2} />
          </g>
          <Cota x1={262} y1={66} x2={262} y2={220} text="80 m" tx={274} ty={150} anchor="start" size={22} />
          <path d="M150,65 H258" stroke={TPAL.muted} strokeWidth={1.6} strokeDasharray="5 5" pointerEvents="none" />
          {beat === 0 ? (
            <T x={300} y={240} size={24} bold color={TPAL.water} anchor="start">
              784 kPa
            </T>
          ) : (
            <>
              <g pointerEvents="none">
                <circle cx={312} cy={234} r={26} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={3} />
                {[0, 60, 120].map((a) => (
                  <path key={a} d="M-20,0 H20" transform={`translate(312 234) rotate(${a})`} stroke={TPAL.steelStroke} strokeWidth={4} />
                ))}
              </g>
              <Turn cx={312} cy={234} r={36} from={-120} to={-10} color={TPAL.accent} width={3} />
              <T x={402} y={210} size={26} bold color={TPAL.ok}>
                784 kW
              </T>
              <T x={404} y={242} size={18} color={TPAL.muted}>
                sin pérdidas
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

function EnergyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "4,4 kW durante 5 h y 1,1 kW durante 3 h" : "Cuatro formas de la potencia"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none">
              <rect x={72} y={76} width={210} height={164} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.4} />
              <rect x={282} y={199} width={126} height={41} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} />
              <path d="M70,46 V241 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.2} />
            </g>
            <T x={177} y={166} size={25} bold color={TPAL.accent}>
              22 kWh
            </T>
            <T x={345} y={226} size={22} bold color={TPAL.blueprint}>
              3,3 kWh
            </T>
            <T x={70} y={32} size={19} bold>
              kW
            </T>
            <T x={62} y={82} size={18} color={TPAL.muted} anchor="end">
              4,4
            </T>
            <T x={62} y={205} size={18} color={TPAL.muted} anchor="end">
              1,1
            </T>
            <T x={282} y={262} size={18} color={TPAL.muted}>
              5 h
            </T>
            <T x={408} y={262} size={18} color={TPAL.muted}>
              8 h
            </T>
            <T x={345} y={120} size={24} bold>
              25,3 kWh
            </T>
          </>
        ) : (
          <Tabla
            x={44}
            y={48}
            cols={["potencia", "empuje", "por"]}
            widths={[112, 106, 176]}
            rowH={46}
            size={21}
            rows={[
              ["mecánica", "fuerza", "velocidad"],
              ["de giro", "par", "giro por segundo"],
              ["hidráulica", "presión", "caudal"],
              ["eléctrica", "tensión", "intensidad"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function PlantScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { h, f, u, checked } = state;
  const ok = checkPlant(state).ok;
  const burst = checked && head(state) > MAX_P;
  const dry = checked && FLOW[f] > MAX_Q;
  const top = 236 - FALL[h] * 1.9;
  const lit = checked && ok;
  return (
    <Lienzo label={`Salto de ${FALL[h]} m, ${n(FLOW[f])} m³/s y línea de ${VOLT[u]} V`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Minicentral" />
          <g strokeLinejoin="round" pointerEvents="none">
            <path d={`M14,${q(top + 8)} H62 L118,252 H14 Z`} fill={TPAL.stoneMid} stroke={TPAL.stoneStroke} strokeWidth={2} />
            <rect x={14} y={q(top - 6)} width={46} height={14} fill={dry ? TPAL.stoneLight : TPAL.water} fillOpacity={dry ? 1 : 0.5} stroke={TPAL.water} strokeWidth={1.6} />
            <path d={`M58,${q(top + 2)} L122,232`} stroke={burst ? TPAL.warn : TPAL.steelStroke} strokeWidth={6 + f * 3} strokeDasharray={burst ? "14 7" : undefined} />
            <rect x={112} y={214} width={42} height={38} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.2} />
            <circle cx={133} cy={233} r={11} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={2} />
            <path d="M154,220 L176,172 M176,252 V160 M164,172 H188" stroke={TPAL.steelStroke} strokeWidth={2.6} fill="none" />
            <path d="M188,172 Q202,190 210,214" fill="none" stroke={checked && !ok && amps(state) > MAX_I ? TPAL.warn : TPAL.steelStroke} strokeWidth={2.4} />
            <path d="M200,252 V224 L216,208 L232,224 V252 Z" fill={lit ? "#fde68a" : TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} />
            <path d="M10,252 H240" stroke={TPAL.steelStroke} strokeWidth={2.4} />
          </g>
          <T x={98} y={h === 2 ? 78 : q(top) - 14} size={18} bold color={TPAL.water}>
            {`${FALL[h]} m`}
          </T>
          <T x={192} y={148} size={16} bold color={TPAL.muted}>
            {`${VOLT[u] / 1000 >= 1 ? `${VOLT[u] / 1000} kV` : "400 V"}`}
          </T>
          <T x={124} y={286} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "turbina parada" : burst ? "la tubería revienta" : dry ? "el río se seca" : `salen ${power(state)} kW`}
          </T>
          <Mandos
            filas={[
              ["Salto; m", "salto", FALL.map(String), h, (i) => change({ h: i })],
              ["Caudal; m³/s", "caudal", FLOW.map((v) => n(v)), f, (i) => change({ f: i })],
              ["Línea; V", "línea", ["400", "2000", "20 000"], u, (i) => change({ u: i })],
            ]}
            title="Central"
            rows={[
              ["Potencia: 300 kW o más", checked ? `${power(state)} kW` : "sin probar", mark(checked, power(state) >= NEED)],
              ["Tubería: hasta 500 kPa", checked ? `${head(state)} kPa` : "sin probar", mark(checked, head(state) <= MAX_P)],
              ["Río: hasta 1,2 m³/s", checked ? n(FLOW[f]) : "sin probar", mark(checked, FLOW[f] <= MAX_Q)],
              ["Cable: hasta 100 A", checked ? `${amps(state)} A` : "sin probar", mark(checked, amps(state) <= MAX_I)],
            ]}
            badge={checked ? (ok ? "pueblo con luz" : "central parada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "potencia eléctrica",
    title: "Tensión por intensidad",
    say: "El voltio dice cuánta energía lleva cada culombio; el amperio, cuántos pasan por segundo.",
    steps: [
      <div key="a">
        <p>La <strong>intensidad</strong> es la carga que pasa cada segundo. La <strong>tensión</strong>, el trabajo que hace cada unidad de carga.</p>
        <Formula tex="I=\frac{q}{t},\quad U=\frac{W}{q}" />
      </div>,
      <div key="b">
        <p>Al multiplicarlas se va la carga y queda trabajo por segundo: <strong>potencia</strong>.</p>
        <Formula tex="P=U\,I=220\cdot 20=4400\ \text{W}" />
      </div>,
    ],
    scene: (beat) => <CurrentScene beat={beat} />,
  },
  {
    eyebrow: "potencia hidráulica",
    title: "Presión por caudal",
    say: "La presión depende de la altura del agua, no del tamaño del embalse.",
    doubt: ["¿Por qué presión por caudal?", "La fuerza es presión por sección y la velocidad es caudal entre sección. Al multiplicarlas, la sección se va."],
    steps: [
      <div key="a">
        <p>Al pie de una tubería, la <strong>presión</strong> depende de la altura del agua.</p>
        <Formula tex="p=d\,g\,h=1000\cdot 9{,}8\cdot 80=784\,000\ \text{Pa}" />
      </div>,
      <div key="b">
        <p>La potencia es esa presión por el <strong>caudal</strong>.</p>
        <Formula tex="P=p\,Q=784\,000\cdot 1\ \text{W}" />
      </div>,
    ],
    scene: (beat) => <DamScene beat={beat} />,
  },
  {
    eyebrow: "energía consumida",
    title: "La misma idea, cuatro veces",
    say: "Empuje por rapidez: todas las potencias de esta unidad se escriben así.",
    steps: [
      <div key="a">
        <p>Un taller a 220&nbsp;V gasta 20&nbsp;A durante 5&nbsp;h y 5&nbsp;A durante 3&nbsp;h. La <strong>energía</strong> es la suma de las dos áreas.</p>
        <Formula tex="W=4{,}4\cdot 5+1{,}1\cdot 3=25{,}3\ \text{kWh}" />
      </div>,
      <div key="b">
        <p>Toda potencia es <strong>algo que empuja</strong> por <strong>lo rápido que se mueve</strong>.</p>
        <Note tone="purple">Una máquina cambia una pareja por otra; con pérdidas, nunca sale más de lo que entra.</Note>
      </div>,
    ],
    scene: (beat) => <EnergyScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "minicentral",
  title: "Luz para un pueblo",
  say: "Primero saca la potencia del agua; después, llévala por un cable fino.",
  pista: "Hay tres parejas de salto y caudal que dan la potencia. Solo una respeta la tubería y el río.",
  lead: <>Diseña una minicentral que lleve 300&nbsp;kW o más a un pueblo.</>,
  hint: "Se aprovecha el 80 % de la potencia del agua. Cada 10 m de salto dan 98 kPa. Tubería, 500 kPa; río, 1,2 m³/s; cable, 100 A.",
  action: "Abrir la compuerta",
  scene: (state, change) => <PlantScene state={state} change={change} />,
};

export default function L49Electrica() {
  return <Leccion2 id="tec2b-49" title="Potencia eléctrica e hidráulica" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { h: 3, f: 3, u: 3 })} check={checkPlant} hojas={HOJAS} reto={RETO} />;
}
