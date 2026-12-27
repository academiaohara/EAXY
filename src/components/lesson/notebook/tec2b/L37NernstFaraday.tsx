"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2, Ts } from "./piezas";

/** Tecnología Industrial II · 04 Tratamientos térmicos y superficiales. Corrosión · 6. Ley de Nernst y ley de Faraday. */

export const POLE = ["positivo", "negativo"] as const;
export const AMPS = [5, 10, 20] as const;
export const MINS = [17.5, 35, 70] as const;
/** Superficie de la chapa, en dm², y espesor pedido, en µm. */
const AREA = 5;
const GOAL = 20;
const MAX_J = 3;
const MAX_MIN = 45;
export type Plate = { pole: number; amps: number; mins: number };
/** Masa de cinc, en g, por la ley de Faraday. */
export const zinc = (amps: number, seconds: number) => (amps * seconds * 65.38) / (2 * 96500);
/** Espesor de la capa, en µm. */
export const layer = (s: Plate) => Math.round((zinc(AMPS[s.amps], MINS[s.mins] * 60) / 7.13 / (AREA * 100)) * 1e4);

export function checkPlate(s: Plate) {
  const t = layer(s);
  const j = AMPS[s.amps] / AREA;
  if (s.pole === 0) return { ok: false, message: "La chapa está en el polo positivo: pierde electrones y se disuelve. El cinc se deposita donde llegan electrones, en el polo negativo." };
  if (j > MAX_J) return { ok: false, message: `${AMPS[s.amps]} A en 5 dm² son ${n(j)} A/dm². Con tanta corriente, el cinc sale quemado y se desprende.` };
  if (t !== GOAL) return { ok: false, message: `Circula una carga que deja ${t} µm de cinc. ${t < GOAL ? "Falta" : "Sobra"} capa: el espesor es proporcional a la intensidad y al tiempo.` };
  if (MINS[s.mins] > MAX_MIN) return { ok: false, message: `El espesor es correcto, pero ocupa el baño ${n(MINS[s.mins])} minutos y el límite es de ${MAX_MIN}. Con el doble de corriente se tarda la mitad.` };
  return { ok: true, message: "10 A durante 35 min depositan 7,1 g de cinc, que cubren la chapa con 20 µm. A 2 A/dm², la capa sale lisa." };
}

type State = Plate & { checked: boolean };
const INITIAL: State = { pole: 0, amps: 2, mins: 2, checked: false };

function Vaso({ x, sym, conc, color, eaten, few }: { x: number; sym: string; conc: string; color: string; eaten: boolean; few: boolean }) {
  const dots = few ? 2 : 12;
  return (
    <g>
      <g pointerEvents="none">
        <path d={`M${x - 74},128 H${x + 74} V236 H${x - 74} Z`} fill={TPAL.waterSoft} />
        <path d={`M${x - 74},104 V236 H${x + 74} V104`} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
        <path d={eaten ? `M${x - 15},76 V204 L${x - 6},194 L${x - 2},210 L${x + 8},198 L${x + 15},206 V76 Z` : `M${x - 15},76 V218 H${x + 15} V76 Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} strokeLinejoin="round" />
        {Array.from({ length: dots }, (_, k) => {
          const col = k % 4;
          return <circle key={k} cx={x + [-58, -34, 34, 58][col]} cy={146 + ((k >> 2) * 32 + (col % 2) * 12)} r={5} fill={color} />;
        })}
      </g>
      <T x={x} y={151} size={17} bold>
        {sym}
      </T>
      <T x={x} y={264} size={21} bold color={color}>
        {conc}
      </T>
    </g>
  );
}

function NernstScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Pila de estaño y plomo 1 M: se corroe el estaño" : "Con poco plomo en disolución se corroe el plomo"}>
      {() => (
        <>
          <path d="M120,76 V48 H360 V76" fill="none" stroke={TPAL.ink} strokeWidth={2.4} strokeLinejoin="round" pointerEvents="none" />
          <Vaso x={120} sym="Sn" conc={beat ? "0,5 M" : "1 M"} color={TPAL.accent} eaten={beat === 0} few={false} />
          <Vaso x={360} sym="Pb" conc={beat ? "0,001 M" : "1 M"} color={TPAL.copperMid} eaten={beat > 0} few={beat > 0} />
          <ForceArrow x1={beat ? 300 : 180} y1={30} x2={beat ? 180 : 300} y2={30} color={TPAL.water} width={3.6} />
          <Ts x={beat ? 322 : 158} y={36} size={20} bold color={TPAL.water}>
            e⁻
          </Ts>
          <T x={240} y={94} size={22} bold color={beat ? TPAL.warn : TPAL.ink}>
            {beat ? "−0,07 V" : "0,01 V"}
          </T>
          <T x={240} y={300} size={21} bold color={TPAL.warn}>
            {beat ? "ahora se corroe el plomo" : "se corroe el estaño"}
          </T>
        </>
      )}
    </Lienzo>
  );
}

/** Cuba de cincado: chapa a la izquierda y barra de cinc a la derecha. */
function Cuba({ x, y, w, h, minus, coat, eaten }: { x: number; y: number; w: number; h: number; minus: boolean; coat: number; eaten: boolean }) {
  const [l, r] = [x + w * 0.26, x + w * 0.74];
  const top = y - 22;
  return (
    <g>
      <g pointerEvents="none">
        <rect x={x} y={y + 14} width={w} height={h - 14} fill={TPAL.waterSoft} />
        <path d={`M${x},${y} V${y + h} H${x + w} V${y}`} fill="none" stroke={TPAL.steelStroke} strokeWidth={2.4} strokeLinejoin="round" />
        <path d={`M${q(l)},${top} V${top - 24} H${q(r)} V${top}`} fill="none" stroke={TPAL.ink} strokeWidth={2.4} strokeLinejoin="round" />
        {coat > 0 && <rect x={q(l - 7 - coat)} y={y + 20} width={q(14 + 2 * coat)} height={q(h - 40 + Math.min(coat, 10))} rx={2} fill="#9db7d6" stroke={TPAL.blueprint} strokeWidth={1.4} />}
        {eaten ? <path d={`M${q(l - 7)},${top} V${y + h - 44} l5,-9 l4,14 l5,-10 V${top} Z`} fill={TPAL.steelDark} stroke={TPAL.warn} strokeWidth={2} strokeLinejoin="round" /> : <rect x={q(l - 7)} y={top} width={14} height={q(h + 2)} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />}
        <rect x={q(r - 13)} y={top} width={26} height={q(h - 4)} fill="#dbe4ee" stroke={TPAL.steelStroke} strokeWidth={2} />
        <rect x={q(x + w / 2 - 32)} y={top - 42} width={64} height={34} rx={5} fill={TPAL.panel} stroke={TPAL.ink} strokeWidth={2} />
      </g>
      <T x={x + w / 2 - 17} y={top - 18} size={21} bold color={minus ? TPAL.blueprint : TPAL.warn}>
        {minus ? "−" : "+"}
      </T>
      <T x={x + w / 2 + 17} y={top - 18} size={21} bold color={minus ? TPAL.warn : TPAL.blueprint}>
        {minus ? "+" : "−"}
      </T>
    </g>
  );
}

function FaradayScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Cuba de cincado: el cinc se deposita en el polo negativo" : "10 A depositan 12,2 g de cinc cada hora"}>
      {() =>
        beat === 0 ? (
          <>
            <Cuba x={100} y={100} w={280} h={160} minus coat={6} eaten={false} />
            <ForceArrow x1={278} y1={186} x2={200} y2={186} color={TPAL.blueprint} width={3.6} />
            <Ts x={242} y={174} size={21} bold color={TPAL.blueprint}>
              Zn²⁺
            </Ts>
            <T x={172} y={290} size={21} bold>
              chapa
            </T>
            <T x={308} y={290} size={21} bold color={TPAL.muted}>
              cinc
            </T>
          </>
        ) : (
          (
            [
              ["10 A, 1 h", "12,2 g", 1],
              ["20 A, 1 h", "24,4 g", 2],
              ["10 A, 2 h", "24,4 g", 2],
            ] as const
          ).map(([name, mass, k], i) => (
            <g key={name}>
              <T x={150} y={77 + i * 82} size={22} bold anchor="end">
                {name}
              </T>
              <rect x={166} y={48 + i * 82} width={k * 98} height={42} rx={4} fill="#9db7d6" stroke={TPAL.blueprint} strokeWidth={2} pointerEvents="none" />
              <T x={176 + k * 98} y={77 + i * 82} size={22} bold color={TPAL.blueprint} anchor="start">
                {mass}
              </T>
            </g>
          ))
        )
      }
    </Lienzo>
  );
}

function ThicknessScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "El volumen de la capa es superficie por espesor" : "La misma masa en una pieza con el doble de superficie da la mitad de espesor"}>
      {() =>
        beat === 0 ? (
          <>
            <g strokeLinejoin="round" pointerEvents="none">
              <path d="M70,190 L150,120 H410 L330,190 Z" fill="#9db7d6" stroke={TPAL.blueprint} strokeWidth={2.4} />
              <path d="M70,190 H330 V212 H70 Z" fill="#7f9fc6" stroke={TPAL.blueprint} strokeWidth={2.4} />
              <path d="M330,190 L410,120 V142 L330,212 Z" fill="#6b8db8" stroke={TPAL.blueprint} strokeWidth={2.4} />
              <path d="M70,212 H330 V252 H70 Z M330,212 L410,142 V182 L330,252 Z" fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <path d="M52,190 V212 M46,190 h12 M46,212 h12" stroke={TPAL.ink} strokeWidth={2} />
            </g>
            <T x={40} y={207} size={22} bold anchor="end">
              e
            </T>
            <T x={240} y={163} size={22} bold color={TPAL.blueprintDark}>
              superficie S
            </T>
            <T x={200} y={240} size={21} bold color="#ffffff">
              acero
            </T>
            <T x={250} y={90} size={22} bold color={TPAL.blueprint}>
              cinc
            </T>
          </>
        ) : (
          [
            [1, 20],
            [2, 10],
          ].map(([k, um], i) => {
            const y = 134 + i * 124;
            return (
              <g key={k}>
                <g pointerEvents="none">
                  <rect x={40} y={y - um * 1.8} width={150 * k} height={um * 1.8} fill="#9db7d6" stroke={TPAL.blueprint} strokeWidth={2} />
                  <rect x={40} y={y} width={150 * k} height={28} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
                </g>
                <T x={54 + 150 * k} y={y - 6} size={22} bold color={TPAL.blueprint} anchor="start">
                  {`${um} µm`}
                </T>
                <T x={54 + 150 * k} y={y + 22} size={20} color={TPAL.muted} anchor="start">
                  {`${k * 5} dm²`}
                </T>
              </g>
            );
          })
        )
      }
    </Lienzo>
  );
}

function PlateScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { pole, amps, mins, checked } = state;
  const ok = checkPlate(state).ok;
  const t = layer(state);
  const j = AMPS[amps] / AREA;
  const plated = pole === 1;
  return (
    <Lienzo label={`Chapa en el polo ${POLE[pole]}, ${AMPS[amps]} A durante ${n(MINS[mins])} min`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Baño de cincado" />
          <Cuba x={24} y={102} w={200} h={142} minus={plated} coat={checked && plated ? t * 0.35 : 0} eaten={checked && !plated} />
          <T x={76} y={266} size={17} bold>
            chapa
          </T>
          <T x={172} y={266} size={17} bold color={TPAL.muted}>
            cinc
          </T>
          <T x={124} y={294} size={18} bold color={TPAL.muted}>
            {checked ? (plated ? `capa: ${t} µm` : "la chapa se disuelve") : "superficie: 5 dm²"}
          </T>
          <Mandos
            filas={[
              ["Polo de la chapa", "polo", POLE, pole, (v) => change({ pole: v })],
              ["Intensidad; A", "intensidad", AMPS.map(String), amps, (v) => change({ amps: v })],
              ["Tiempo; min", "tiempo", MINS.map((v) => n(v)), mins, (v) => change({ mins: v })],
            ]}
            title="Chapa"
            rows={[
              ["Capa: 20 µm", checked ? (plated ? `${t} µm` : "ninguna") : "sin medir", mark(checked, plated && t === GOAL)],
              ["Hasta 3 A/dm²", checked ? n(j) : "sin medir", mark(checked, j <= MAX_J)],
              ["Hasta 45 min", checked ? `${n(MINS[mins])} min` : "sin medir", mark(checked, MINS[mins] <= MAX_MIN)],
            ]}
            badge={checked ? (ok ? "chapa aceptada" : "chapa rechazada") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ley de Nernst",
    title: "La concentración cuenta",
    say: "Los potenciales de la tabla valen para disoluciones 1 M. Si cambian, la tensión también.",
    doubt: ["¿Qué son n y los corchetes?", "n es el número de electrones que intercambia cada ion, y los corchetes, su concentración en moles por litro."],
    steps: [
      <p key="a">El estaño y el plomo tienen potenciales casi iguales: −0,14 y −0,13&nbsp;V. Con las dos disoluciones <strong>1&nbsp;M</strong> se corroe el estaño.</p>,
      <div key="b">
        <p>La <strong>ley de Nernst</strong> corrige la tensión según la concentración.</p>
        <Formula tex="\Delta U=0{,}01-\frac{0{,}0592}{2}\log\frac{0{,}5}{0{,}001}\approx-0{,}07" />
        <Note tone="purple">El signo menos indica que la pila se invierte.</Note>
      </div>,
    ],
    scene: (beat) => <NernstScene beat={beat} />,
  },
  {
    eyebrow: "ley de Faraday",
    title: "Cuánto metal se mueve",
    say: "Cada ion de cinc necesita dos electrones. Más corriente, más cinc.",
    doubt: ["¿Qué es la constante de Faraday?", "La carga de un mol de electrones: 96 500 culombios."],
    steps: [
      <p key="a">Con una fuente se puede depositar metal sobre una pieza. Los iones van al polo <strong>negativo</strong>, donde reciben electrones.</p>,
      <div key="b">
        <p>La <strong>masa</strong> es proporcional a la intensidad y al tiempo.</p>
        <Formula tex="m=\frac{I\,t\,M}{n\,F}" />
        <Formula tex="m=\frac{10\cdot 3600\cdot 65{,}38}{2\cdot 96\,500}\approx 12{,}2\ \text{g}" />
      </div>,
    ],
    scene: (beat) => <FaradayScene beat={beat} />,
  },
  {
    eyebrow: "de la masa al espesor",
    title: "Repartir la capa",
    say: "La corriente da la masa. El espesor depende de dónde se reparta.",
    steps: [
      <div key="a">
        <p>El <strong>espesor</strong> sale de repartir la masa por toda la superficie.</p>
        <Formula tex="e=\frac{m}{\rho\,S}" />
      </div>,
      <p key="b">Con la misma masa, el doble de superficie da la <strong>mitad</strong> de espesor. Por eso las piezas grandes necesitan más corriente o más tiempo.</p>,
    ],
    scene: (beat) => <ThicknessScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "cincar una chapa",
  title: "Veinte micras de cinc",
  say: "Primero, que el cinc vaya hacia la chapa. Después, la cuenta de amperios y minutos.",
  pista: "Para reunir 7,1 g, multiplica los amperios por las horas y por 1,22.",
  lead: <>Cubre una chapa de 5&nbsp;dm² con 20&nbsp;µm de cinc en 45&nbsp;minutos como máximo.</>,
  hint: "Esa capa pesa 7,1 g. Cada amperio deposita 1,22 g de cinc por hora. Por encima de 3 A/dm², la capa sale quemada.",
  action: "Conectar la fuente",
  scene: (state, change) => <PlateScene state={state} change={change} />,
};

export default function L37NernstFaraday() {
  return <Leccion2 id="tec2b-37" title="Ley de Nernst y ley de Faraday" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { pole: 2, amps: 3, mins: 3 })} check={checkPlate} hojas={HOJAS} reto={RETO} />;
}
