"use client";

import { Formula, Note } from "../primitives";
import { TPAL, q } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Flecha } from "../tec3/electronica";
import { Lienzo, T } from "../tec3/hoja";
import { Caption, n } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 10. Tensión, deformación y ensayo de tracción. */

/** Probeta normalizada: 150 mm², 100 mm, 30 kN y 0,1 mm. La pequeña mide 50 mm. */
export const BIG = { area: 150, len: 100, force: 30, stretch: 0.1 } as const;
export const SMALL_LEN = 50;
export const AREAS = [30, 50, 75] as const;
export const FORCES = [5, 10, 12] as const;
export const STOPS = [0.05, 0.1, 0.2] as const;
export type Trial = { area: number; force: number; stop: number };
/** Tensión en MPa a partir de kN y mm². */
export const stress = (kn: number, mm2: number) => (1000 * kn) / mm2;
export const strain = (dl: number, l0: number) => (100 * dl) / l0;
const GOAL = stress(BIG.force, BIG.area);

export function checkTrial({ area, force, stop }: Trial) {
  const s = stress(FORCES[force], AREAS[area]);
  const e = strain(STOPS[stop], SMALL_LEN);
  if (Math.abs(s - GOAL) > 0.5) return { ok: false, message: `En la pequeña hay ${n(s, 0)} MPa y en la grande, 200 MPa. ${s > GOAL ? "Reparte la fuerza en más sección o baja la fuerza." : "Falta fuerza para esa sección."}` };
  if (Math.abs(e - 0.1) > 0.001) return { ok: false, message: `La tensión es la misma, pero ${n(STOPS[stop])} mm en 50 mm son un ${n(e)} %. La grande se alarga 0,1 mm en 100 mm: un 0,1 %.` };
  return { ok: true, message: "Tercera parte de sección y de fuerza: 200 MPa. Mitad de longitud y de alargamiento: 0,1 %. El material no nota la diferencia." };
}

type State = Trial & { checked: boolean };
const INITIAL: State = { area: 0, force: 2, stop: 1, checked: false };

/** Probeta vertical: cabezales y zona calibrada de ancho `w`, entre y1 e y2. */
function Probeta({ x, y1, y2, w }: { x: number; y1: number; y2: number; w: number }) {
  const h = w / 2 + 9;
  return <path d={`M${q(x - h)},${y1 - 24} H${q(x + h)} V${y1 - 8} L${q(x + w / 2)},${y1} V${y2} L${q(x + h)},${y2 + 8} V${y2 + 24} H${q(x - h)} V${y2 + 8} L${q(x - w / 2)},${y2} V${y1} L${q(x - h)},${y1 - 8} Z`} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} strokeLinejoin="round" pointerEvents="none" />;
}

function StressScene({ beat }: { beat: number }) {
  const bar = (x: number, w: number, area: string, sigma: string, color: string) => (
    <g>
      <rect x={x - w / 2} y={60} width={w} height={130} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} pointerEvents="none" />
      <Flecha x1={x} y1={56} x2={x} y2={20} color={TPAL.blueprint} width={4} head={8} />
      <Flecha x1={x} y1={194} x2={x} y2={230} color={TPAL.blueprint} width={4} head={8} />
      <T x={x + w / 2 + 14} y={106} size={20} anchor="start">
        {area}
      </T>
      <T x={x + w / 2 + 14} y={140} size={22} bold color={color} anchor="start">
        {sigma}
      </T>
      <T x={x} y={262} size={20} bold color={TPAL.blueprint}>
        30 kN
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Barra de 150 milímetros cuadrados con 30 kilonewtons" : "La misma fuerza en una barra más fina da más tensión"}>
      {() => (
        <>
          {bar(86, 72, "150 mm²", "200 MPa", TPAL.ok)}
          {beat >= 1 && bar(320, 36, "75 mm²", "400 MPa", TPAL.warn)}
        </>
      )}
    </Lienzo>
  );
}

function StrainScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Barra de 100 milímetros antes de estirarla" : "La barra se ha alargado"}>
      {() => (
        <>
          <rect x={60} y={64} width={280} height={34} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} pointerEvents="none" />
          <path d="M60,106 v22 M340,106 v22 M60,118 H340" stroke={TPAL.blueprint} strokeWidth={1.6} pointerEvents="none" />
          <T x={200} y={144} size={21} bold color={TPAL.blueprint}>
            l₀ = 100 mm
          </T>
          {beat >= 1 && (
            <g>
              <rect x={60} y={184} width={280} height={30} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2.2} pointerEvents="none" />
              <rect x={340} y={184} width={44} height={30} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2.2} pointerEvents="none" />
              <Flecha x1={392} y1={199} x2={440} y2={199} color={TPAL.blueprint} width={4} head={8} />
              <T x={362} y={244} size={21} bold color={TPAL.accent}>
                Δl = 0,1 mm
              </T>
              <T x={150} y={284} size={18} color={TPAL.muted}>
                alargamiento muy exagerado
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function MachineScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Probeta cilíndrica normalizada" : "Máquina de tracción con la probeta sujeta por las mordazas"}>
      {() =>
        beat === 0 ? (
          <>
            <g transform="translate(240 110) rotate(90)">
              <Probeta x={0} y1={-90} y2={90} w={44} />
            </g>
            <path d="M150,140 v26 M330,140 v26 M150,156 H330" stroke={TPAL.blueprint} strokeWidth={1.6} pointerEvents="none" />
            <T x={240} y={184} size={21} bold color={TPAL.blueprint}>
              l₀ = 100 mm
            </T>
            <T x={240} y={226} size={21} bold>
              diámetro: 13,8 mm
            </T>
            <T x={240} y={258} size={21} bold>
              sección: 150 mm²
            </T>
          </>
        ) : (
          <>
            <g pointerEvents="none" fill="none" stroke={TPAL.ink} strokeWidth={2.2}>
              <rect x={70} y={270} width={220} height={24} rx={4} fill={TPAL.steelDark} />
              <path d="M92,270 V30 M268,270 V30" stroke={TPAL.steelStroke} strokeWidth={9} />
              <rect x={70} y={24} width={220} height={22} rx={4} fill={TPAL.steelDark} />
              <rect x={86} y={84} width={188} height={20} rx={3} fill={TPAL.steelMid} />
              <rect x={152} y={96} width={56} height={34} rx={4} fill={TPAL.steelStroke} />
              <rect x={152} y={228} width={56} height={40} rx={4} fill={TPAL.steelStroke} />
            </g>
            <Probeta x={180} y1={148} y2={212} w={18} />
            <Flecha x1={236} y1={82} x2={236} y2={52} color={TPAL.warn} width={4} head={7} />
            <T x={310} y={76} size={20} bold color={TPAL.warn} anchor="start">
              sube y estira
            </T>
            <T x={310} y={122} size={20} bold anchor="start">
              mordazas
            </T>
            <T x={310} y={186} size={20} bold color={TPAL.steelStroke} anchor="start">
              probeta
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function TwinScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { area, force, stop, checked } = state;
  const s = stress(FORCES[force], AREAS[area]);
  const e = strain(STOPS[stop], SMALL_LEN);
  const same = Math.abs(s - GOAL) < 0.5;
  const ok = checkTrial(state).ok;
  const wide = (mm2: number) => q(Math.sqrt(mm2) * 3.2);
  return (
    <Lienzo label={`Probeta pequeña de ${AREAS[area]} mm² con ${FORCES[force]} kN y ${n(STOPS[stop])} mm de alargamiento`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Misma aleación" />
          <Probeta x={64} y1={92} y2={192} w={wide(BIG.area)} />
          <Probeta x={186} y1={117} y2={167} w={wide(AREAS[area])} />
          <Flecha x1={64} y1={66} x2={64} y2={36} color={TPAL.blueprint} width={3.6} head={7} />
          <Flecha x1={186} y1={91} x2={186} y2={81 - FORCES[force] * 2} color={TPAL.blueprint} width={3.6} head={7} />
          {[["150 mm²", 64], [`${AREAS[area]} mm²`, 186]].map(([t, x], k) => (
            <g key={k}>
              <T x={x as number} y={240} size={18} bold>
                {t as string}
              </T>
              <T x={x as number} y={262} size={18} color={TPAL.blueprint}>
                {k ? `${FORCES[force]} kN` : "30 kN"}
              </T>
              <T x={x as number} y={284} size={17} color={TPAL.muted}>
                {k ? "l₀ = 50 mm" : "l₀ = 100 mm"}
              </T>
              <T x={x as number} y={306} size={17} color={TPAL.accent}>
                {k ? `Δl = ${n(STOPS[stop])} mm` : "Δl = 0,1 mm"}
              </T>
            </g>
          ))}
          <Mandos
            filas={[
              ["Sección", "sección", AREAS.map((v) => `${v} mm²`), area, (k) => change({ area: k })],
              ["Fuerza", "fuerza", FORCES.map((v) => `${v} kN`), force, (k) => change({ force: k })],
              ["Alargamiento de parada", "alargamiento", STOPS.map((v) => `${n(v)} mm`), stop, (k) => change({ stop: k })],
            ]}
            title="Comparada con la grande"
            rows={[
              ["tensión: 200 MPa", checked ? `${n(s, 0)} MPa` : "sin probar", mark(checked, same)],
              ["deformación: 0,1 %", checked ? `${n(e)} %` : "sin probar", mark(checked, Math.abs(e - 0.1) < 0.001)],
            ]}
            badge={checked ? (ok ? "ensayos equivalentes" : "no es el mismo ensayo") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "tensión",
    title: "La fuerza repartida",
    say: "Un megapascal es un newton en cada milímetro cuadrado. Trabaja en N y mm² y saldrá en MPa.",
    steps: [
      <div key="a">
        <p>La <strong>tensión</strong> es la fuerza dividida entre la sección inicial.</p>
        <Formula tex={String.raw`\sigma = \frac{F}{A_0} = \frac{30\,000\ \text{N}}{150\ \text{mm}^2} = 200\ \text{MPa}`} />
      </div>,
      <p key="b">Con la misma fuerza, una barra de la mitad de sección soporta el doble de tensión. Para comparar materiales se compara la tensión, no la fuerza.</p>,
    ],
    scene: (beat) => <StressScene beat={beat} />,
  },
  {
    eyebrow: "deformación",
    title: "Cuánto se alarga cada milímetro",
    say: "La deformación no tiene unidades: son milímetros entre milímetros.",
    steps: [
      <p key="a">Una barra larga se alarga más que una corta con la misma tensión. Por eso el alargamiento en milímetros no basta.</p>,
      <div key="b">
        <p>La <strong>deformación</strong> divide el alargamiento entre la longitud inicial.</p>
        <Formula tex={String.raw`\varepsilon = \frac{\Delta l}{l_0} = \frac{0{,}1}{100} = 0{,}001 = 0{,}1\,\%`} />
      </div>,
    ],
    scene: (beat) => <StrainScene beat={beat} />,
  },
  {
    eyebrow: "ensayo de tracción",
    title: "Probeta y máquina",
    say: "Los cabezales son más gruesos para que la rotura no ocurra en la mordaza.",
    steps: [
      <div key="a">
        <p>La <strong>probeta</strong> tiene forma y medidas normalizadas. Así se comparan resultados de laboratorios distintos.</p>
        <Note tone="purple">Para chapas finas se usan probetas planas.</Note>
      </div>,
      <p key="b">Las <strong>mordazas</strong> la sujetan y se separan despacio. La máquina apunta la fuerza y el alargamiento hasta la rotura.</p>,
    ],
    scene: (beat) => <MachineScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "probeta a escala",
  title: "El mismo ensayo en pequeño",
  say: "La máquina pequeña solo llega a 12 kN. Hay que adaptar la probeta.",
  pista: "Calcula la tensión de la grande. Después busca una sección y una fuerza que den el mismo cociente.",
  lead: <>Prepara la probeta pequeña para que el material soporte la misma tensión y la misma deformación que en la grande.</>,
  hint: "Las dos probetas son de la misma aleación. La pequeña mide la mitad de largo.",
  action: "Estirar las dos",
  scene: (state, change) => <TwinScene state={state} change={change} />,
};

export default function L10Tension() {
  return <Leccion2 id="tec2b-10" title="Tensión, deformación y ensayo de tracción" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { area: 3, force: 3, stop: 3 })} check={checkTrial} hojas={HOJAS} reto={RETO} />;
}
