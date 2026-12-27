"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos, Tabla } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2, Ts } from "./piezas";
import { Bloque, Dentada, G } from "./principios";

/** Tecnología Industrial II · 05 Principios generales de las máquinas · 1. Concepto de máquina y Sistema Internacional. */

/** Presión del aire, en kp/cm², y superficie del émbolo, en cm². */
export const PRESS = [2, 4, 6] as const;
export const AREA = [10, 20, 30, 60] as const;
const MASS = 110;
const MAX_KPA = 500;
const MAX_AREA = 40;
export type Lift = { p: number; s: number };
/** Presión en kPa y empuje en N. */
export const kpa = (s: Lift) => Math.round(PRESS[s.p] * G * 10);
export const push = (s: Lift) => Math.round(PRESS[s.p] * AREA[s.s] * G);
export const WEIGHT = Math.round(MASS * G);

export function checkLift(s: Lift) {
  if (kpa(s) > MAX_KPA) return { ok: false, message: `${PRESS[s.p]} kp/cm² son ${kpa(s)} kPa, y el tubo solo aguanta ${MAX_KPA} kPa. Revienta.` };
  if (AREA[s.s] > MAX_AREA) return { ok: false, message: `El émbolo de ${AREA[s.s]} cm² no cabe en el hueco, que admite hasta ${MAX_AREA} cm².` };
  if (push(s) <= WEIGHT) return { ok: false, message: `El émbolo empuja con ${push(s)} N y la moto pesa ${WEIGHT} N. No sube: ${MASS} es su masa en kg, no su peso en newtons.` };
  return { ok: true, message: `4 kp/cm² sobre 30 cm² son 120 kp, es decir, ${push(s)} N. La moto pesa ${WEIGHT} N y sube.` };
}

type State = Lift & { checked: boolean };
const INITIAL: State = { p: 2, s: 0, checked: false };

function MachineScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una máquina transforma material, energía e información" : "Tornillo, rodamiento y rueda dentada forman parte de un torno"}>
      {() =>
        beat === 0 ? (
          <>
            <rect x={166} y={74} width={148} height={172} rx={10} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.6} pointerEvents="none" />
            <T x={240} y={168} size={26} bold color={TPAL.blueprint}>
              máquina
            </T>
            {[
              ["material", "pieza", TPAL.copperDark],
              ["energía", "trabajo", TPAL.warn],
              ["información", "datos", TPAL.accent],
            ].map(([from, to, color], k) => (
              <g key={from}>
                <T x={112} y={112 + k * 54} size={20} bold color={color} anchor="end">
                  {from}
                </T>
                <ForceArrow x1={120} y1={106 + k * 54} x2={160} y2={106 + k * 54} color={color} width={3.4} />
                <ForceArrow x1={320} y1={106 + k * 54} x2={360} y2={106 + k * 54} color={color} width={3.4} />
                <T x={370} y={112 + k * 54} size={20} bold color={color} anchor="start">
                  {to}
                </T>
              </g>
            ))}
          </>
        ) : (
          <>
            <g stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" pointerEvents="none">
              <path d="M56,72 H112 V92 H56 Z M70,92 H98 V148 L84,158 L70,148 Z" fill={TPAL.steelMid} />
              <path d="M70,104 L98,98 M70,116 L98,110 M70,128 L98,122 M70,140 L98,134" fill="none" />
              <circle cx={240} cy={114} r={44} fill={TPAL.steelMid} />
              <circle cx={240} cy={114} r={33} fill="#ffffff" />
              <circle cx={240} cy={114} r={17} fill={TPAL.steelMid} />
              <circle cx={240} cy={114} r={9} fill="#ffffff" />
              {Array.from({ length: 8 }, (_, k) => (
                <circle key={k} cx={q(240 + 25 * Math.cos((k * Math.PI) / 4))} cy={q(114 + 25 * Math.sin((k * Math.PI) / 4))} r={7} fill={TPAL.steelDark} />
              ))}
            </g>
            <Dentada x={396} y={114} r={46} />
            {["tornillo", "rodamiento", "rueda dentada"].map((s, k) => (
              <T key={s} x={84 + k * 156} y={188} size={20}>
                {s}
              </T>
            ))}
            <path d="M40,204 V214 H440 V204 M240,214 V222" fill="none" stroke={TPAL.muted} strokeWidth={2} pointerEvents="none" />
            <rect x={150} y={232} width={180} height={48} rx={8} fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} pointerEvents="none" />
            <T x={240} y={264} size={23} bold color={TPAL.blueprint}>
              torno
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function UnitsScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Unidades básicas del Sistema Internacional" : "Unidades derivadas con nombre propio"}>
      {() =>
        beat === 0 ? (
          <Tabla
            x={70}
            y={34}
            cols={["magnitud", "unidad", ""]}
            widths={[140, 130, 70]}
            rowH={42}
            size={20}
            rows={[
              ["longitud", "metro", "m"],
              ["masa", "kilogramo", "kg"],
              ["tiempo", "segundo", "s"],
              ["intensidad", "amperio", "A"],
              ["temperatura", "kelvin", "K"],
            ]}
          />
        ) : (
          <Tabla
            x={50}
            y={54}
            cols={["magnitud", "unidad", "equivale a"]}
            widths={[120, 130, 130]}
            rowH={44}
            size={20}
            rows={[
              ["fuerza", "newton, N", "kg·m/s²"],
              ["presión", "pascal, Pa", "N/m²"],
              ["trabajo", "julio, J", "N·m"],
              ["potencia", "vatio, W", "J/s"],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function WeightScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Una masa de 1 kg tira del dinamómetro con 9,8 N" : "1 kp sobre 1 cm² son 98 000 Pa"}>
      {() =>
        beat === 0 ? (
          <>
            <g pointerEvents="none">
              <path d="M130,30 H230 M180,30 V54" stroke={TPAL.steelStroke} strokeWidth={3} />
              <rect x={156} y={54} width={48} height={112} rx={8} fill={TPAL.steelLight} stroke={TPAL.steelStroke} strokeWidth={2.4} />
              <path d="M168,74 h12 M168,92 h12 M168,110 h12 M168,128 h12 M168,146 h12" stroke={TPAL.steelStroke} strokeWidth={1.8} />
              <path d="M164,128 h32" stroke={TPAL.warn} strokeWidth={4} />
              <path d="M180,166 V196" stroke={TPAL.steelStroke} strokeWidth={3} />
            </g>
            <Bloque x={180} y={256} w={76} h={60} text="1 kg" size={24} fill={TPAL.steelMid} stroke={TPAL.steelStroke} />
            <T x={222} y={134} size={23} bold color={TPAL.warn} anchor="start">
              9,8 N
            </T>
            <T x={292} y={134} size={19} color={TPAL.muted} anchor="start">
              su peso: una fuerza
            </T>
            <T x={232} y={232} size={19} color={TPAL.muted} anchor="start">
              su masa
            </T>
          </>
        ) : (
          <>
            <path d="M70,214 L110,174 H230 L190,214 Z" fill={TPAL.blueprintSoft} stroke={TPAL.blueprint} strokeWidth={2.4} strokeLinejoin="round" pointerEvents="none" />
            <ForceArrow x1={150} y1={84} x2={150} y2={188} color={TPAL.warn} width={5} />
            <T x={150} y={68} size={23} bold color={TPAL.warn}>
              1 kp
            </T>
            <Ts x={130} y={246} size={22} bold color={TPAL.blueprint}>
              1 cm²
            </Ts>
            <T x={360} y={136} size={24} bold>
              98 000 Pa
            </T>
            <T x={360} y={172} size={24} bold>
              98 kPa
            </T>
            <T x={360} y={206} size={19} color={TPAL.muted}>
              casi 1 bar
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

/** Moto de perfil con las ruedas apoyadas en `y`. */
function Moto({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round" strokeLinecap="round" pointerEvents="none">
      <path d="M-30,-11 L-10,-13 L16,-31 L30,-11 M-10,-13 H8 L16,-31" fill="none" stroke={TPAL.steelStroke} strokeWidth={3.4} />
      <path d="M-30,-31 L-8,-28 L-4,-34 Q6,-39 15,-31 L6,-20 H-14 Z" fill={TPAL.blueprint} stroke={TPAL.blueprintDark} strokeWidth={1.8} />
      <path d="M16,-31 L12,-43 H5" fill="none" stroke={TPAL.steelStroke} strokeWidth={3} />
      {[-30, 30].map((cx) => (
        <circle key={cx} cx={cx} cy={-11} r={9} fill="#ffffff" stroke={TPAL.ink} strokeWidth={4} />
      ))}
    </g>
  );
}

function LiftScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { p, s, checked } = state;
  const ok = checkLift(state).ok;
  const burst = checked && kpa(state) > MAX_KPA;
  const w = 22 + AREA[s] * 1.1;
  const up = checked && ok ? 62 : 0;
  const cx = 150;
  return (
    <Lienzo label={`Elevador con aire a ${PRESS[p]} kp/cm² y émbolo de ${AREA[s]} cm²`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Elevador neumático" />
          <g strokeLinejoin="round" pointerEvents="none">
            <path d={`M48,268 H${q(cx - w / 2)}`} stroke={burst ? TPAL.warn : TPAL.steelStroke} strokeWidth={8} strokeDasharray={burst ? "12 7" : undefined} />
            <rect x={q(cx - w / 2)} y={q(248 - up)} width={q(w)} height={q(34 + up)} fill={TPAL.waterSoft} />
            <path d={`M${q(cx - w / 2)},168 V282 H${q(cx + w / 2)} V168`} fill="none" stroke={TPAL.steelStroke} strokeWidth={3.4} />
            <rect x={q(cx - w / 2 + 2)} y={q(236 - up)} width={q(w - 4)} height={12} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.8} />
            <rect x={cx - 5} y={q(150 - up)} width={10} height={86} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={1.8} />
            <rect x={cx - 56} y={q(140 - up)} width={112} height={10} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={1.8} />
            <circle cx={36} cy={236} r={22} fill="#ffffff" stroke={burst ? TPAL.warn : TPAL.steelStroke} strokeWidth={2.4} />
            <path d="M36,258 V268 H50" fill="none" stroke={burst ? TPAL.warn : TPAL.steelStroke} strokeWidth={6} />
          </g>
          <T x={36} y={242} size={18} bold color={burst ? TPAL.warn : TPAL.ink}>
            {String(PRESS[p])}
          </T>
          <Moto x={cx} y={140 - up} />
          <T x={86} y={134 - up} size={18} bold anchor="end">
            110 kg
          </T>
          <T x={124} y={308} size={17} bold color={checked ? (ok ? TPAL.ok : TPAL.warn) : TPAL.muted}>
            {!checked ? "aire sin abrir" : burst ? "el tubo revienta" : AREA[s] > MAX_AREA ? "el émbolo no cabe" : `empuja con ${push(state)} N`}
          </T>
          <Mandos
            filas={[
              ["Presión; kp/cm²", "presión", PRESS.map(String), p, (k) => change({ p: k })],
              ["Émbolo; cm²", "émbolo", AREA.map(String), s, (k) => change({ s: k })],
            ]}
            title="Elevador"
            rows={[
              ["Empuje: más que el peso", checked ? `${push(state)} N` : "sin probar", mark(checked, push(state) > WEIGHT)],
              ["Tubo: hasta 500 kPa", checked ? `${kpa(state)} kPa` : "sin probar", mark(checked, kpa(state) <= MAX_KPA)],
              ["Hueco: hasta 40 cm²", checked ? `${AREA[s]} cm²` : "sin probar", mark(checked, AREA[s] <= MAX_AREA)],
            ]}
            badge={checked ? (ok ? "la moto sube" : "la moto no sube") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "concepto de máquina",
    title: "Algo entra y sale transformado",
    say: "Con la definición antigua, un ordenador no sería una máquina. Con esta, sí.",
    doubt: ["¿Cuál era la definición antigua?", "La de Reuleaux: piezas resistentes, con movimientos determinados, que transmiten fuerza hasta la resistencia que hay que vencer."],
    steps: [
      <p key="a">Una <strong>máquina</strong> transforma material, energía o información.</p>,
      <p key="b">Se construye con piezas sencillas: los <strong>elementos de máquinas</strong>. Ninguno hace por sí solo el trabajo completo.</p>,
    ],
    scene: (beat) => <MachineScene beat={beat} />,
  },
  {
    eyebrow: "Sistema Internacional",
    title: "Las mismas unidades",
    say: "Si todos los datos están en unidades del SI, el resultado también lo está.",
    doubt: ["¿Faltan unidades básicas?", "Dos: el mol, para la cantidad de materia, y la candela, para la intensidad luminosa. En total son siete."],
    steps: [
      <p key="a">El <strong>Sistema Internacional</strong> parte de unas pocas unidades básicas.</p>,
      <p key="b">Las demás son <strong>derivadas</strong>: salen de multiplicar y dividir las básicas. Algunas llevan el nombre de un científico.</p>,
    ],
    scene: (beat) => <UnitsScene beat={beat} />,
  },
  {
    eyebrow: "peso y masa",
    title: "Un kilo no es una fuerza",
    say: "En la Luna, el mismo cuerpo tiene la misma masa y pesa unas seis veces menos.",
    steps: [
      <div key="a">
        <p>La <strong>masa</strong> se mide en kilogramos. El <strong>peso</strong> es la fuerza con que la Tierra la atrae, en newtons.</p>
        <Formula tex="P=m\,g=1\cdot 9{,}8=9{,}8\ \text{N}" />
      </div>,
      <div key="b">
        <p>Esos 9,8&nbsp;N son un <strong>kilopondio</strong>, kp. En el taller, la presión aún se da en kp/cm².</p>
        <Formula tex="\frac{9{,}8\ \text{N}}{10^{-4}\ \text{m}^2}=98\,000\ \text{Pa}" />
        <Note tone="purple">Cuando un catálogo dice «kg/cm²», quiere decir kp/cm².</Note>
      </div>,
    ],
    scene: (beat) => <WeightScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "elevador neumático",
  title: "Levantar una moto",
  say: "Pasa la masa a peso y la presión a kilopascales antes de comparar.",
  pista: "Presión por superficie da kilopondios. Hacen falta más de 110.",
  lead: <>Elige la presión y el émbolo para levantar una moto de 110&nbsp;kg.</>,
  hint: "1 kp son 9,8 N y 1 kp/cm² son 98 kPa. El tubo aguanta 500 kPa y en el hueco caben hasta 40 cm².",
  action: "Abrir el aire",
  scene: (state, change) => <LiftScene state={state} change={change} />,
};

export default function L40Maquina() {
  return <Leccion2 id="tec2b-40" title="Concepto de máquina y Sistema Internacional" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { p: 3, s: 4 })} check={checkLift} hojas={HOJAS} reto={RETO} />;
}
