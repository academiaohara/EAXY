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
import { Leccion2, Ts } from "./piezas";

/** Tecnología Industrial II · 01 Estructura de los materiales y ensayos · 12. Ley de Hooke y tensión de trabajo. */

/** Tirante de dos tramos cuadrados: fuerza (N), módulo y límite (MPa), coeficiente n y longitudes (mm). */
export const LOAD = 24000;
export const YOUNG = 210000;
export const LIMIT = 300;
export const SAFETY = 2;
export const SIDES = [10, 13, 16, 20] as const;
export const LENGTHS = [200, 400] as const;
export const HOLE = 14;
export const MAX_DL = 0.3;
export type Rod = { short: number; long: number };
export const sigma = (side: number) => LOAD / (side * side);
export const grow = (side: number, len: number) => (LOAD * len) / (side * side * YOUNG);
export const total = (r: Rod) => grow(SIDES[r.short], LENGTHS[0]) + grow(SIDES[r.long], LENGTHS[1]);

export function checkRod(r: Rod) {
  const thin = Math.min(SIDES[r.short], SIDES[r.long]);
  if (SIDES[r.short] > HOLE) return { ok: false, message: `El tramo corto, de ${SIDES[r.short]} mm, no entra en el hueco de ${HOLE} mm.` };
  if (sigma(thin) > LIMIT / SAFETY) return { ok: false, message: `En el tramo de ${thin} mm hay ${n(sigma(thin), 0)} MPa y la tensión de trabajo es 150 MPa. Manda siempre el tramo más delgado.` };
  if (total(r) > MAX_DL) return { ok: false, message: `Resiste, pero se alarga ${n(total(r))} mm y el máximo es 0,3 mm. El tramo largo es el que más se estira.` };
  return { ok: true, message: "El corto trabaja a 142 MPa y cabe en el hueco. El largo, más grueso, reduce el alargamiento total a 0,25 mm." };
}

type State = Rod & { checked: boolean };
const INITIAL: State = { short: 2, long: 1, checked: false };

function SlopeScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "En la recta, la tensión y la deformación son proporcionales" : "El acero tiene una recta más empinada que el aluminio"}>
      {() => (
        <>
          <path d="M70,24 V250 H440" fill="none" stroke={TPAL.ink} strokeWidth={2.4} pointerEvents="none" />
          <T x={80} y={34} size={19} bold anchor="start">
            tensión
          </T>
          <T x={440} y={278} size={19} bold anchor="end">
            deformación
          </T>
          <path d="M70,250 L198,58" stroke={TPAL.blueprint} strokeWidth={4.4} strokeLinecap="round" pointerEvents="none" />
          {beat === 0 ? (
            <g>
              <path d="M110,190 H164 V109" fill="none" stroke={TPAL.accent} strokeWidth={2.6} strokeDasharray="6 4" pointerEvents="none" />
              <T x={137} y={214} size={21} bold color={TPAL.accent}>
                ε
              </T>
              <T x={180} y={158} size={21} bold color={TPAL.accent}>
                σ
              </T>
              <T x={330} y={120} size={22} bold color={TPAL.blueprint}>
                E = σ / ε
              </T>
              <T x={330} y={150} size={19} color={TPAL.blueprint}>
                es la pendiente
              </T>
            </g>
          ) : (
            <g>
              <path d="M70,250 L396,87" stroke={TPAL.copperDark} strokeWidth={4.4} strokeLinecap="round" pointerEvents="none" />
              <T x={214} y={62} size={20} bold color={TPAL.blueprint} anchor="start">
                acero: 210 GPa
              </T>
              <T x={290} y={184} size={20} bold color={TPAL.copperDark} anchor="start">
                aluminio: 70 GPa
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function BarsScene({ beat }: { beat: number }) {
  const bar = (y: number, len: number, h: number, dl: number, text: string) => (
    <g>
      <path d={`M40,${y - 28} v56`} stroke={TPAL.ink} strokeWidth={5} pointerEvents="none" />
      <rect x={42} y={y - h / 2} width={len} height={h} fill={TPAL.steelMid} stroke={TPAL.steelStroke} strokeWidth={2} pointerEvents="none" />
      <rect x={42 + len} y={y - h / 2} width={dl} height={h} fill={TPAL.accentSoft} stroke={TPAL.accent} strokeWidth={2} pointerEvents="none" />
      <Flecha x1={52 + len + dl} y1={y} x2={92 + len + dl} y2={y} color={TPAL.blueprint} width={3.6} head={7} />
      <T x={102 + len + dl} y={y + 7} size={20} bold color={TPAL.accent} anchor="start">
        {text}
      </T>
    </g>
  );
  return (
    <Lienzo label={beat === 0 ? "Alargamiento de una barra" : "El alargamiento con el doble de longitud y con el doble de sección"}>
      {() => (
        <>
          {bar(66, 120, 26, 16, "Δl")}
          {beat >= 1 && bar(154, 240, 26, 32, "2 Δl")}
          {beat >= 1 && bar(242, 120, 48, 8, "Δl / 2")}
          {beat >= 1 && (
            <g>
              <T x={42} y={122} size={18} anchor="start">
                doble de larga
              </T>
              <T x={42} y={206} size={18} anchor="start">
                doble de sección
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function SafetyScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Límite de fluencia del material" : "La tensión de trabajo queda por debajo del límite de fluencia"}>
      {() => (
        <>
          <g pointerEvents="none">
            <path d="M60,24 V270 H290" fill="none" stroke={TPAL.ink} strokeWidth={2.4} />
            {beat >= 1 && <rect x={62} y={160} width={226} height={108} fill={TPAL.okSoft} />}
            <path d="M60,270 L110,50 C150,42 220,38 276,40" fill="none" stroke={TPAL.blueprint} strokeWidth={4} strokeLinejoin="round" />
            <path d="M60,50 H290" stroke={TPAL.warn} strokeWidth={2.4} strokeDasharray="7 5" />
            {beat >= 1 && <path d="M60,160 H290" stroke={TPAL.ok} strokeWidth={2.8} />}
          </g>
          <Ts x={304} y={57} size={20} bold color={TPAL.warn} anchor="start">
            σ_F = 300 MPa
          </Ts>
          {beat >= 1 && (
            <g>
              <Ts x={304} y={167} size={20} bold color={TPAL.ok} anchor="start">
                σ_t = 150 MPa
              </Ts>
              <T x={304} y={112} size={20} color={TPAL.muted} anchor="start">
                margen
              </T>
              <T x={196} y={222} size={20} bold color={TPAL.ok}>
                aquí se trabaja
              </T>
            </g>
          )}
        </>
      )}
    </Lienzo>
  );
}

function RodScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { short, long, checked } = state;
  const [a, b] = [SIDES[short], SIDES[long]];
  const worst = sigma(Math.min(a, b));
  const ok = checkRod(state).ok;
  const [w1, w2] = [a * 2.6, b * 2.6];
  const fits = a <= HOLE;
  return (
    <Lienzo label={`Tirante con un tramo corto de ${a} mm y uno largo de ${b} mm`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Tirante de acero" />
          <g pointerEvents="none" stroke={TPAL.steelStroke} strokeWidth={2}>
            <rect x={q(110 - w1 / 2)} y={42} width={q(w1)} height={72} fill={checked && sigma(a) > LIMIT / SAFETY ? TPAL.warnSoft : TPAL.steelMid} />
            <path d={`M26,54 H${q(110 - HOLE * 1.3)} V88 H26 Z M194,54 H${q(110 + HOLE * 1.3)} V88 H194 Z`} fill={TPAL.stoneMid} stroke={checked && !fits ? TPAL.warn : TPAL.stoneStroke} fillOpacity={0.9} />
            <rect x={q(110 - w2 / 2)} y={114} width={q(w2)} height={144} fill={checked && sigma(b) > LIMIT / SAFETY ? TPAL.warnSoft : TPAL.steelMid} />
          </g>
          <Flecha x1={110} y1={260} x2={110} y2={296} color={TPAL.blueprint} width={4} head={8} />
          <T x={130} y={292} size={19} bold color={TPAL.blueprint} anchor="start">
            24 kN
          </T>
          <T x={150} y={176} size={17} bold anchor="start">
            largo
          </T>
          <T x={150} y={198} size={16} color={TPAL.muted} anchor="start">
            400 mm
          </T>
          <T x={150} y={108} size={16} color={TPAL.muted} anchor="start">
            200 mm
          </T>
          <T x={66} y={108} size={17} bold anchor="end">
            corto
          </T>
          <Mandos
            filas={[
              ["Lado del tramo corto", "corto", SIDES.map((v) => `${v} mm`), short, (k) => change({ short: k })],
              ["Lado del tramo largo", "largo", SIDES.map((v) => `${v} mm`), long, (k) => change({ long: k })],
            ]}
            title="Con la carga puesta"
            rows={[
              ["cabe en 14 mm", checked ? `${a} mm` : "sin probar", mark(checked, fits)],
              ["tensión: hasta 150 MPa", checked ? `${n(worst, 0)}` : "sin probar", mark(checked, worst <= LIMIT / SAFETY)],
              ["alarga: hasta 0,3 mm", checked ? `${n(total(state))}` : "sin probar", mark(checked, total(state) <= MAX_DL)],
            ]}
            badge={checked ? (ok ? "tirante válido" : "no cumple") : null}
            ok={ok}
          />
        </>
      )}
    </Lienzo>
  );
}

const HOJAS: Hoja[] = [
  {
    eyebrow: "ley de Hooke",
    title: "La pendiente es la rigidez",
    say: "Rígido no es lo mismo que resistente. La rigidez es la pendiente; la resistencia, la altura.",
    steps: [
      <div key="a">
        <p>En el tramo recto, la deformación es proporcional a la tensión. La pendiente es el <strong>módulo de Young</strong>.</p>
        <Formula tex={String.raw`E = \frac{\sigma}{\varepsilon}`} />
      </div>,
      <p key="b">Un módulo alto indica un material <strong>rígido</strong>. Con la misma tensión, el aluminio se deforma el triple que el acero.</p>,
    ],
    scene: (beat) => <SlopeScene beat={beat} />,
  },
  {
    eyebrow: "alargamiento",
    title: "Cuánto cede una barra",
    say: "Sale de sustituir σ = F/A₀ y ε = Δl/l₀ en la ley de Hooke. Solo vale en el tramo recto.",
    doubt: ["¿Me pones un ejemplo?", "Una barra de aluminio de 200 mm y 100 mm² de sección se alarga 0,34 mm con 12 300 N. La tensión es 123 MPa y la deformación 0,0017, así que E = 123 / 0,0017 ≈ 72 400 MPa."],
    steps: [
      <div key="a">
        <p>Al unir las definiciones con la ley de Hooke se obtiene el alargamiento.</p>
        <Formula tex={String.raw`\Delta l = \frac{F \cdot l_0}{A_0 \cdot E}`} />
      </div>,
      <p key="b">El doble de longitud alarga el doble. El doble de sección alarga la mitad.</p>,
    ],
    scene: (beat) => <BarsScene beat={beat} />,
  },
  {
    eyebrow: "seguridad",
    title: "Lejos del límite",
    say: "El margen cubre lo que no se calculó: golpes, vibraciones, sobrecargas o defectos.",
    steps: [
      <p key="a">Una pieza no debe acercarse a la tensión de fluencia, porque se deformaría para siempre.</p>,
      <div key="b">
        <p>La <strong>tensión de trabajo</strong> se obtiene dividiendo entre un coeficiente de seguridad <em>n</em>.</p>
        <Formula tex={String.raw`\sigma_t = \frac{\sigma_F}{n} = \frac{300}{2} = 150\ \text{MPa}`} />
        <Note tone="purple">Suele estar entre 1,2 y 4. A veces se parte de la tensión de rotura.</Note>
      </div>,
    ],
    scene: (beat) => <SafetyScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "tirante escalonado",
  title: "Que aguante y no se estire",
  say: "La fuerza es la misma en los dos tramos, pero la tensión no.",
  pista: "Empieza por el corto: solo dos medidas caben en el hueco. Después engrosa el largo hasta cumplir el alargamiento.",
  lead: <>Elige el grosor de cada tramo. El tirante debe pasar por el hueco, trabajar a 150&nbsp;MPa como máximo y alargarse 0,3&nbsp;mm como máximo.</>,
  hint: "Los dos tramos son de sección cuadrada y de acero, con E = 210 000 MPa.",
  action: "Colgar la carga",
  scene: (state, change) => <RodScene state={state} change={change} />,
};

export default function L12Hooke() {
  return <Leccion2 id="tec2b-12" title="Ley de Hooke y tensión de trabajo" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { short: 4, long: 4 })} check={checkRod} hojas={HOJAS} reto={RETO} />;
}
