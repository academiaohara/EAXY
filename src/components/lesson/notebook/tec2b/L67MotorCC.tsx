"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T, Turn } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano } from "./aleaciones";
import { Bornes, Hilos, MotorCC, Resis } from "./electricas";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 07 Magnetismo y electricidad. Motores eléctricos · 6. Motor de corriente continua: partes y magnitudes. */

export const VOLTS = [150, 200, 250] as const;
export const BOXES = [1, 2, 3, 4] as const;
/** Resistencia del inducido (Ω), corriente por caja (A) y giro por voltio de fuerza contraelectromotriz. */
const [R, EACH, TURN] = [2, 5, 1500 / 230];
const [AMPS, RPM, NEED] = [12, 1400, 2];
export type Hoist = { u: number; boxes: number };
export const amps = (s: Hoist) => BOXES[s.boxes] * EACH;
export const back = (s: Hoist) => VOLTS[s.u] - R * amps(s);
export const rpm = (s: Hoist) => Math.round(back(s) * TURN);

export function checkHoist(s: Hoist) {
  const [i, e, w] = [amps(s), back(s), rpm(s)];
  if (i > AMPS) return { ok: false, message: `${BOXES[s.boxes]} cajas piden ${i} A al inducido, que se quema por encima de ${AMPS} A.` };
  if (BOXES[s.boxes] < NEED) return { ok: false, message: `Sube, pero con ${BOXES[s.boxes]} caja por viaje. Hacen falta al menos ${NEED}.` };
  if (w < RPM) return { ok: false, message: `Con ${VOLTS[s.u]} V, E′ = ${VOLTS[s.u]} − 2 · ${i} = ${e} V y el motor gira a ${n(w)} rpm. Va demasiado lento.` };
  return { ok: true, message: `La carga fija la corriente, ${i} A. Quedan E′ = 250 − 20 = ${e} V, y con esa tensión gira a ${n(w)} rpm.` };
}

type State = Hoist & { checked: boolean };
const INITIAL: State = { u: 0, boxes: 0, checked: false };

function PartsScene({ beat }: { beat: number }) {
  const line = (d: string, color: string) => <path d={d} stroke={color} strokeWidth={2.4} fill="none" pointerEvents="none" />;
  return (
    <Lienzo label={beat === 0 ? "Inductor fijo e inducido giratorio" : "El colector y las escobillas llevan la corriente al inducido"}>
      {() => (
        <>
          <MotorCC x={180} y={160} colector={beat === 1} />
          {beat === 0 ? (
            <>
              {line("M270,130 L320,96", TPAL.copperDark)}
              {line("M214,190 L320,222", TPAL.blueprint)}
              <T x={326} y={92} size={21} bold color={TPAL.copperDark} anchor="start">
                inductor
              </T>
              <T x={326} y={116} size={18} color={TPAL.muted} anchor="start">
                fijo; crea el campo
              </T>
              <T x={326} y={228} size={21} bold color={TPAL.blueprint} anchor="start">
                inducido
              </T>
              <T x={326} y={252} size={18} color={TPAL.muted} anchor="start">
                gira con el eje
              </T>
            </>
          ) : (
            <>
              {line("M188,128 L320,92", TPAL.ink)}
              {line("M202,168 L320,222", TPAL.copperDark)}
              <T x={326} y={92} size={21} bold anchor="start">
                escobillas
              </T>
              <T x={326} y={116} size={18} color={TPAL.muted} anchor="start">
                de grafito; quietas
              </T>
              <T x={326} y={228} size={21} bold color={TPAL.copperDark} anchor="start">
                colector
              </T>
              <T x={326} y={252} size={18} color={TPAL.muted} anchor="start">
                de cobre; gira
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const G: Plano = { x: 84, y: 250, w: 340, h: 190, x0: 0, x1: 20, y0: 0, y1: 30 };
const H: Plano = { x: 84, y: 250, w: 340, h: 190, x0: 0, x1: 2000, y0: 0, y1: 300 };
/** Par por amperio del motor del ejemplo: 230 V a 1500 rpm. */
const KM = 230 / ((1500 * 2 * Math.PI) / 60);
function LinesScene({ beat }: { beat: number }) {
  const [p, x, y, text] = beat ? ([H, 1500, 230, "230 V"] as const) : ([G, 10, KM * 10, "14,6 N·m"] as const);
  const [px, py] = en(p, x, y);
  return (
    <Lienzo label={beat === 0 ? "El par es proporcional a la corriente" : "La fuerza contraelectromotriz es proporcional al giro"}>
      {() => (
        <>
          {beat === 0 ? <EjesPlano abierto p={G} xs={[5, 10, 15, 20]} ys={[10, 20, 30]} xName="corriente; A" yName="par; N·m" size={16} /> : <EjesPlano abierto p={H} xs={[500, 1000, 1500, 2000]} ys={[100, 200, 300]} xName="giro; rpm" yName="E′; V" size={16} />}
          <Linea p={p} pts={beat ? [[0, 0], [1900, (1900 * 230) / 1500]] : [[0, 0], [20, KM * 20]]} color={beat ? TPAL.ok : TPAL.blueprint} width={4.4} />
          <circle cx={px} cy={py} r={7} fill={TPAL.accent} pointerEvents="none" />
          <T x={px + 14} y={py + 18} size={21} bold color={TPAL.accent} anchor="start">
            {text}
          </T>
        </>
      )}
    </Lienzo>
  );
}

function CircuitScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Circuito equivalente del inducido" : "Corriente al arrancar y en marcha"}>
      {() =>
        beat === 0 ? (
          <>
            <Hilos d="M100,80 H180 M260,80 H352 V122 M100,248 H352 V206" />
            <Resis x={220} y={80} len={90} />
            <Bornes x={100} y1={80} y2={248} text="250 V" />
            <circle cx={352} cy={164} r={42} fill={TPAL.okSoft} stroke={TPAL.ok} strokeWidth={3} pointerEvents="none" />
            <T x={352} y={173} size={26} bold color={TPAL.ok}>
              E′
            </T>
            <T x={220} y={54} size={21} bold>
              2 Ω
            </T>
            <T x={404} y={172} size={21} bold color={TPAL.ok} anchor="start">
              230 V
            </T>
            <ForceArrow x1={296} y1={62} x2={346} y2={62} color={TPAL.copperMid} width={4} />
            <T x={322} y={46} size={21} bold color={TPAL.copperDark}>
              10 A
            </T>
          </>
        ) : (
          <Barras
            x={132}
            y={74}
            w={240}
            max={125}
            h={46}
            gap={88}
            size={22}
            rows={[
              ["parado", 125, "125 A", TPAL.warn],
              ["en marcha", 10, "10 A", TPAL.ok],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function HoistScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { u, boxes, checked } = state;
  const ok = checkHoist(state).ok;
  const [i, w, b] = [amps(state), rpm(state), BOXES[boxes]];
  const hot = checked && i > AMPS;
  return (
    <Lienzo label={`Montacargas con ${b} cajas a ${VOLTS[u]} voltios`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Montacargas; inducido de 2 Ω" />
          <g pointerEvents="none">
            <path d="M30,62 H220" stroke={TPAL.steelStroke} strokeWidth={6} strokeLinecap="round" />
            <circle cx={90} cy={98} r={34} fill={hot ? TPAL.warnSoft : "#ffffff"} stroke={hot ? TPAL.warn : TPAL.ink} strokeWidth={3} />
            <path d="M124,98 H146" stroke={TPAL.steelStroke} strokeWidth={8} />
            <rect x={146} y={76} width={44} height={44} rx={4} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.4} />
            <path d="M168,120 V190" stroke={TPAL.ink} strokeWidth={2.6} />
            <path d="M126,258 H210 M130,258 L168,190 L206,258" stroke={TPAL.ink} strokeWidth={2.4} fill="none" />
            {Array.from({ length: b }, (_, k) => (
              <rect key={k} x={q(168 + ((k % 2) - (b > 1 ? 0.5 : 0)) * 30 - 14)} y={q(230 - Math.floor(k / 2) * 27)} width={28} height={26} fill={TPAL.woodMid} stroke={TPAL.woodStroke} strokeWidth={2} />
            ))}
          </g>
          <T x={90} y={106} size={24} bold color={hot ? TPAL.warn : TPAL.ink}>
            M
          </T>
          {checked && !hot && <Turn cx={90} cy={98} r={44} from={120} to={210} width={3} color={ok ? TPAL.ok : TPAL.muted} />}
          <T x={78} y={166} size={18} bold color={TPAL.copperDark}>
            {`${VOLTS[u]} V`}
          </T>
          <T x={78} y={190} size={18} bold color={TPAL.copperDark}>
            {checked ? `${i} A` : "¿A?"}
          </T>
          <T x={124} y={294} size={18} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "motor parado" : hot ? "el inducido se quema" : `sube a ${n(w)} rpm`}
          </T>
          <Mandos
            filas={[
              ["Tensión; V", "tensión", VOLTS.map(String), u, (k) => change({ u: k })],
              ["Cajas por viaje", "cajas", BOXES.map(String), boxes, (k) => change({ boxes: k })],
            ]}
            title="Montacargas"
            rows={[
              ["Corriente: hasta 12 A", checked ? `${i} A` : "sin probar", mark(checked, i <= AMPS)],
              ["Giro: 1400 rpm o más", checked ? `${w}` : "sin probar", mark(checked, w >= RPM)],
              ["Cajas: 2 o más", checked ? `${b}` : "sin probar", mark(checked, b >= NEED)],
            ]}
            badge={checked ? (ok ? "en servicio" : "fuera de servicio") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "partes del motor",
    title: "Uno quieto y otro que gira",
    say: "El motor está cortado: el eje sale hacia ti.",
    doubt: ["¿Qué otros motores hay?", "Los de corriente alterna: síncronos y asíncronos, monofásicos y trifásicos. Los universales, como el de un taladro, funcionan con las dos corrientes."],
    steps: [
      <p key="a">El <strong>inductor</strong> crea el campo con bobinas o con imanes. El <strong>inducido</strong> lleva conductores en sus ranuras y recibe la fuerza.</p>,
      <p key="b">La corriente llega al inducido por las <strong>escobillas</strong>, que rozan las delgas del <strong>colector</strong>. El grafito se gasta y se repone.</p>,
    ],
    scene: (beat) => <PartsScene beat={beat} />,
  },
  {
    eyebrow: "par y tensión interna",
    title: "Dos proporciones",
    say: "Las constantes K salen de los polos, los conductores y las ramas del bobinado.",
    steps: [
      <div key="a">
        <p>El <strong>par</strong> depende del flujo y de la <strong>corriente</strong> del inducido. Más carga, más amperios.</p>
        <Formula tex="M=K\,\Phi\,I_i" />
      </div>,
      <div key="b">
        <p>Al girar, el inducido genera una <strong>fuerza contraelectromotriz</strong>. Crece con el flujo y con la <strong>velocidad</strong>.</p>
        <Formula tex="E'=K'\,\Phi\,n" />
      </div>,
    ],
    scene: (beat) => <LinesScene beat={beat} />,
  },
  {
    eyebrow: "circuito equivalente",
    title: "La red contra el motor",
    say: "El inducido se dibuja como una resistencia pequeña y un generador que se opone a la red.",
    steps: [
      <div key="a">
        <p>La red solo tiene que vencer la <strong>diferencia</strong> entre las dos tensiones.</p>
        <Formula tex="I_i=\frac{U-E'}{r_i}=\frac{250-230}{2}=10\ \text{A}" />
      </div>,
      <div key="b">
        <p>Parado, <em>E′</em> vale <strong>cero</strong>. Solo frena la corriente la resistencia: 250&nbsp;/&nbsp;2&nbsp;=&nbsp;125&nbsp;A.</p>
        <Note tone="purple">Es 12,5 veces la corriente normal. Por eso no se conecta de golpe.</Note>
      </div>,
    ],
    scene: (beat) => <CircuitScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "montacargas",
  title: "Peso, corriente y giro",
  say: "Cada caja pide 5 amperios más. La tensión no cambia eso: cambia la velocidad.",
  pista: "Cada voltio de E′ son unas 6,5 rpm. Con E′ = 230 V gira a 1500.",
  lead: <>Elige la tensión y las cajas para que suba deprisa sin quemar el inducido.</>,
  hint: "A la tensión de la red réstale 2 Ω por los amperios: eso es E′, que fija el giro.",
  action: "Subir la carga",
  scene: (state, change) => <HoistScene state={state} change={change} />,
};

export default function L67MotorCC() {
  return <Leccion2 id="tec2b-67" title="Motor de corriente continua: partes y magnitudes" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { u: 3, boxes: 4 })} check={checkHoist} hojas={HOJAS} reto={RETO} />;
}
