"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";
import { CALIENTE, CALOR, Cilindro, Equipo, K0 } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 8. Sobrealimentación y turbocompresor. */

export const BAR = [1, 1.5, 2, 2.5] as const;
export const COOLER = ["sin", "con"] as const;
/** Temperatura del aire a la salida del compresor, en °C. */
const HEATED = [20, 75, 115, 145] as const;
const COOLED = 50;
const [GOAL, PISTON, KNOCK] = [1.7, 2.2, 80];
export type Boost = { bar: number; cooler: number };
export const temperature = (s: Boost) => (s.cooler ? Math.min(COOLED, HEATED[s.bar]) : HEATED[s.bar]);
/** Aire que entra comparado con el motor sin turbo. */
export const air = (s: Boost) => Math.round(((BAR[s.bar] * (20 + K0)) / (temperature(s) + K0)) * 10) / 10;

export function checkBoost(s: Boost) {
  const [p, t] = [BAR[s.bar], temperature(s)];
  if (p > PISTON) return { ok: false, message: `Con ${n(p)} bar en la admisión, la explosión rompe los pistones. Admiten hasta ${n(PISTON)} bar.` };
  if (t > KNOCK) return { ok: false, message: `El aire entra a ${t} °C. Tan caliente ocupa más sitio y además hace detonar la gasolina: solo entra ${n(air(s))} veces el aire de antes.` };
  if (air(s) < GOAL) return { ok: false, message: `${p === 1 ? "Sin presión extra no entra más aire" : `Entra ${n(air(s))} veces el aire de antes`}, y se pide ${n(GOAL)} veces.` };
  return { ok: true, message: `Con ${n(p)} bar y el aire a ${t} °C entra ${n(air(s))} veces el aire de antes. Se puede quemar esa misma proporción de gasolina.` };
}

type State = Boost & { checked: boolean };
const INITIAL: State = { bar: 1, cooler: 0, checked: false };

/** Moléculas de aire repartidas en un rectángulo. */
function Aire({ x, y, w, h, cols, rows, r = 4, color = TPAL.blueprint }: { x: number; y: number; w: number; h: number; cols: number; rows: number; r?: number; color?: string }) {
  return (
    <g fill={color} pointerEvents="none">
      {Array.from({ length: cols * rows }, (_, k) => (
        <circle key={k} cx={q(x + ((k % cols) + 0.5) * (w / cols) + (Math.floor(k / cols) % 2 ? 3 : -3))} cy={q(y + (Math.floor(k / cols) + 0.5) * (h / rows))} r={r} />
      ))}
    </g>
  );
}

function AirScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "En el mismo cilindro, a presión, cabe más aire" : "Un motor pequeño con turbo iguala a uno mayor"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 130 + k * 210;
            return (
              <g key={k}>
                <g strokeLinejoin="round" pointerEvents="none">
                  <rect x={x - 56} y={80} width={112} height={110} fill={TPAL.waterSoft} />
                  <path d={`M${x - 58},252 V78 H${x + 58} V252`} fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
                  <rect x={x - 55} y={190} width={110} height={42} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
                </g>
                <Aire x={x - 50} y={86} w={100} h={98} cols={4} rows={k ? 6 : 4} />
                <T x={x} y={56} size={21} bold color={k ? TPAL.ok : TPAL.ink}>
                  {k ? "a 1,5 bar" : "a 1 bar"}
                </T>
                <T x={x} y={286} size={20} color={k ? TPAL.ok : TPAL.muted} bold={k === 1}>
                  {k ? "1,5 veces la masa" : "aspirado"}
                </T>
              </g>
            );
          })
        ) : (
          <Barras
            x={186}
            y={58}
            w={200}
            max={80}
            h={42}
            gap={74}
            size={21}
            rows={[
              ["2 litros", 53, "53 kW", TPAL.steelStroke],
              ["2 litros y turbo", 79, "79 kW", TPAL.ok],
              ["3 litros", 79, "79 kW", TPAL.steelStroke],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function TurboScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Los gases de escape mueven la turbina y esta, el compresor" : "En el compresor mecánico, una correa roba potencia al cigüeñal"}>
      {() =>
        beat === 0 ? (
          <>
            <path d="M128,206 V66 H202" fill="none" stroke={TPAL.water} strokeWidth={10} strokeLinejoin="round" pointerEvents="none" />
            <path d="M352,206 V66 H278" fill="none" stroke={CALOR} strokeWidth={10} strokeLinejoin="round" pointerEvents="none" />
            <Cilindro x={240} y={58} w={76} stroke={42} deg={70} adm esc gas={CALIENTE} />
            <path d="M128,226 H352" stroke={TPAL.ink} strokeWidth={7} pointerEvents="none" />
            <Equipo kind="compresor" x={128} y={226} />
            <Equipo kind="turbina" x={352} y={226} />
            <ForceArrow x1={48} y1={226} x2={100} y2={226} color={TPAL.water} width={4} />
            <ForceArrow x1={380} y1={226} x2={436} y2={226} color={CALOR} width={4} />
            <T x={116} y={282} size={20} bold>
              compresor
            </T>
            <T x={364} y={282} size={20} bold color={TPAL.blueprint}>
              turbina
            </T>
            <T x={112} y={56} size={20} bold color={TPAL.water}>
              aire
            </T>
            <T x={378} y={56} size={20} bold color={TPAL.warn}>
              escape
            </T>
          </>
        ) : (
          <>
            <path d="M140,102 L330,134 M140,238 L330,206" stroke={TPAL.ink} strokeWidth={6} pointerEvents="none" />
            <circle cx={140} cy={170} r={68} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={4} pointerEvents="none" />
            <circle cx={330} cy={170} r={36} fill={TPAL.copperLight} stroke={TPAL.copperDark} strokeWidth={4} pointerEvents="none" />
            <circle cx={330} cy={170} r={7} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
            <circle cx={140} cy={170} r={8} fill="#ffffff" stroke={TPAL.ink} strokeWidth={3} pointerEvents="none" />
            <T x={140} y={274} size={20} bold>
              cigüeñal
            </T>
            <T x={330} y={246} size={20} bold color={TPAL.copperDark}>
              compresor
            </T>
            <T x={250} y={98} size={20}>
              correa
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function CoolerScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Al comprimirlo, el aire se calienta" : "El intercooler enfría el aire y cabe más"}>
      {() => (
        <>
          <path d={beat ? "M112,140 H372" : "M112,140 H330"} stroke={TPAL.steelStroke} strokeWidth={8} pointerEvents="none" />
          <g transform="translate(96 140) scale(1.3)">
            <Equipo kind="compresor" x={0} y={0} />
          </g>
          <ForceArrow x1={16} y1={140} x2={60} y2={140} color={TPAL.water} width={4} />
          <ForceArrow x1={beat ? 380 : 330} y1={140} x2={beat ? 424 : 390} y2={140} color={beat ? TPAL.water : CALOR} width={5} />
          <T x={31} y={120} size={19} bold color={TPAL.water}>
            20 °C
          </T>
          <T x={96} y={206} size={20} bold>
            compresor
          </T>
          <T x={beat ? 178 : 222} y={120} size={20} bold color={TPAL.warn}>
            115 °C
          </T>
          {beat > 0 && (
            <>
              <g pointerEvents="none">
                <rect x={222} y={98} width={128} height={84} rx={5} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2.6} />
                {[0, 1, 2, 3, 4, 5].map((k) => (
                  <path key={k} d={`M${238 + k * 19},104 V176`} stroke={TPAL.water} strokeWidth={2.4} />
                ))}
              </g>
              <T x={286} y={80} size={20} bold color={TPAL.water}>
                intercooler
              </T>
              <T x={400} y={120} size={20} bold color={TPAL.water}>
                50 °C
              </T>
            </>
          )}
          <T x={226} y={262} size={21} bold color={beat ? TPAL.ok : TPAL.ink}>
            {beat ? "a 2 bar entra 1,8 veces el aire de antes" : "a 2 bar entra 1,5 veces el aire de antes"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function BoostScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { bar, cooler, checked } = state;
  const ok = checkBoost(state).ok;
  const t = temperature(state);
  const breaks = checked && BAR[bar] > PISTON;
  const dots = Math.round(air(state) * 3);
  return (
    <Lienzo label={`Turbo a ${n(BAR[bar])} bar, ${COOLER[cooler]} intercooler`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Motor con turbo" />
          <path d="M40,120 V70 H170 V130" fill="none" stroke={t > KNOCK ? CALOR : TPAL.water} strokeWidth={7} strokeLinejoin="round" pointerEvents="none" />
          <Equipo kind="compresor" x={40} y={120} />
          {cooler === 1 && (
            <g pointerEvents="none">
              <rect x={74} y={50} width={62} height={40} rx={4} fill={TPAL.waterSoft} stroke={TPAL.water} strokeWidth={2.4} />
              {[0, 1, 2, 3].map((k) => (
                <path key={k} d={`M${85 + k * 13},54 V86`} stroke={TPAL.water} strokeWidth={2} />
              ))}
            </g>
          )}
          <g strokeLinejoin="round" pointerEvents="none">
            <rect x={122} y={132} width={96} height={84} fill={breaks ? TPAL.warnSoft : TPAL.waterSoft} />
            <path d="M120,266 V130 H220 V266" fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
            <rect x={123} y={216} width={94} height={36} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
            {breaks && <path d="M164,216 l8,12 l-10,10 l8,14" fill="none" stroke={TPAL.warn} strokeWidth={4} />}
          </g>
          {checked && <Aire x={128} y={138} w={84} h={72} cols={dots} rows={3} r={3.4} />}
          <T x={40} y={176} size={17} bold>
            {`${n(BAR[bar])} bar`}
          </T>
          <T x={184} y={112} size={17} bold color={checked ? (t > KNOCK ? TPAL.warn : TPAL.water) : TPAL.muted} anchor="start">
            {checked ? `${t} °C` : "¿? °C"}
          </T>
          <T x={124} y={300} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : breaks ? "el pistón se rompe" : t > KNOCK ? "la gasolina detona" : `aire: ${n(air(state))} veces`}
          </T>
          <Mandos
            filas={[
              ["Presión del turbo; bar", "presión", BAR.map((b) => n(b)), bar, (i) => change({ bar: i })],
              ["Intercooler", "intercooler", COOLER, cooler, (i) => change({ cooler: i })],
            ]}
            title="Admisión"
            rows={[
              ["Aire: 1,7 veces o más", checked ? n(air(state)) : "sin probar", mark(checked, air(state) >= GOAL)],
              ["Presión: hasta 2,2 bar", checked ? `${n(BAR[bar])} bar` : "sin probar", mark(checked, BAR[bar] <= PISTON)],
              ["Aire: hasta 80 °C", checked ? `${t} °C` : "sin probar", mark(checked, t <= KNOCK)],
            ]}
            badge={checked ? (ok ? "motor aprobado" : "motor descartado") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "sobrealimentar",
    title: "Más aire en el mismo cilindro",
    say: "Echar más gasolina no sirve si falta oxígeno para quemarla.",
    doubt: ["¿Cómo se sube la potencia de un motor?", "Girando más deprisa, con más cilindrada, aprovechando mejor el calor o metiendo aire más denso. El turbo hace lo último."],
    steps: [
      <div key="a">
        <p>A igual temperatura, la <strong>densidad</strong> del aire crece con la presión. A 1,5&nbsp;bar entra 1,5 veces la masa de antes.</p>
      </div>,
      <p key="b">Con más aire se quema más combustible. Un motor <strong>pequeño</strong> da la potencia de uno <strong>mayor</strong> y pesa menos.</p>,
    ],
    scene: (beat) => <AirScene beat={beat} />,
  },
  {
    eyebrow: "turbocompresor",
    title: "Energía que se iba por el escape",
    say: "Turbina y compresor van en el mismo eje y pueden pasar de 100 000 vueltas por minuto.",
    steps: [
      <p key="a">Los gases de escape salen a unos 950&nbsp;°C y con presión. Mueven una <strong>turbina</strong>, que arrastra al <strong>compresor</strong> del aire.</p>,
      <p key="b">También hay <strong>compresores mecánicos</strong>, movidos por una correa. Responden al instante, pero le quitan potencia al motor.</p>,
    ],
    scene: (beat) => <TurboScene beat={beat} />,
  },
  {
    eyebrow: "intercooler",
    title: "Enfriar para que quepa más",
    say: "El intercooler suele ir delante del coche, donde le da el aire de la marcha.",
    steps: [
      <div key="a">
        <p>Al comprimir el aire se <strong>calienta</strong>, y caliente ocupa más. Con el doble de presión no entra el doble de aire.</p>
        <Formula tex="\frac{2\cdot 293}{388}\approx 1{,}5" />
      </div>,
      <div key="b">
        <p>El <strong>intercooler</strong> es un radiador para el aire comprimido. Al enfriarlo, se vuelve más denso.</p>
        <Formula tex="\frac{2\cdot 293}{323}\approx 1{,}8" />
        <Note tone="purple">Además, el aire fresco aleja la detonación.</Note>
      </div>,
    ],
    scene: (beat) => <CoolerScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "ponerle turbo",
  title: "Que quepa más aire",
  say: "Los puntos del cilindro son el aire que ha entrado.",
  pista: "Subir la presión calienta el aire. Hay una pieza que lo arregla.",
  lead: <>Ajusta la admisión para que entre 1,7 veces el aire de antes, o más.</>,
  hint: "Los pistones admiten 2,2 bar. Por encima de 80 °C, el aire hace detonar la gasolina.",
  action: "Pisar el acelerador",
  scene: (state, change) => <BoostScene state={state} change={change} />,
};

export default function L57Turbo() {
  return <Leccion2 id="tec2b-57" title="Sobrealimentación y turbocompresor" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { bar: 4, cooler: 2 })} check={checkBoost} hojas={HOJAS} reto={RETO} />;
}
