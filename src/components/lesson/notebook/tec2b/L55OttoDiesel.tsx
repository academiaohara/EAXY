"use client";

import { Formula, Note } from "../primitives";
import { ForceArrow, TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja, Reto } from "../tec1b/leccion";
import { Barras, Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { EjesPlano, Linea, en, type Plano, type Punto } from "./aleaciones";
import { Leccion2 } from "./piezas";
import { Cota } from "./principios";
import { Ciclo, GAMMA, politropica } from "./termicas";

/** Tecnología Industrial II · 06 Motores térmicos. Circuitos frigoríficos · 6. Ciclos Otto y Diesel. */

/** Relación de combustión del ciclo Diesel. */
const RC = 2;
/** Rendimientos ideales, en %, según la relación de compresión. */
export const otto = (r: number) => (1 - r ** (1 - GAMMA)) * 100;
export const diesel = (r: number) => (1 - (r ** (1 - GAMMA) * (RC ** GAMMA - 1)) / (GAMMA * (RC - 1))) * 100;
export const FUEL = ["gasolina", "gasóleo"] as const;
export const SQUASH = [10, 14, 18, 22] as const;
const [GOAL, KNOCK, IGNITE, BLOCK] = [62, 11, 14, 60];
export type Motor = { fuel: number; r: number };
export const eta = (s: Motor) => Math.round((s.fuel ? diesel : otto)(SQUASH[s.r]));
/** Presión al final de la compresión, en bar. */
export const peak = (s: Motor) => Math.round(SQUASH[s.r] ** GAMMA);

export function checkMotor(s: Motor) {
  const r = SQUASH[s.r];
  if (s.fuel === 0 && r > KNOCK) return { ok: false, message: `Con una relación de ${r}, la gasolina detona antes de que salte la chispa. Su límite es ${KNOCK}.` };
  if (s.fuel === 1 && r < IGNITE) return { ok: false, message: `Con una relación de ${r}, el aire no se calienta lo bastante y el gasóleo no se inflama. Necesita ${IGNITE} o más.` };
  if (peak(s) > BLOCK) return { ok: false, message: `Al comprimir ${r} veces se llega a ${peak(s)} bar, y el bloque aguanta ${BLOCK} bar.` };
  if (eta(s) < GOAL) return { ok: false, message: `El rendimiento ideal es del ${eta(s)} % y se pide el ${GOAL} %. ${s.fuel ? "Hay que comprimir más el aire." : "La gasolina no admite más compresión: hace falta otro combustible."}` };
  return { ok: true, message: `Un diésel que comprime 18 veces llega al ${eta(s)} %. A igual compresión rendiría menos que uno de gasolina, pero puede comprimir mucho más.` };
}

type State = Motor & { checked: boolean };
const INITIAL: State = { fuel: 0, r: 2, checked: false };

const P: Plano = { x: 70, y: 256, w: 350, h: 200, x0: 0, x1: 5.8, y0: 0, y1: 20 };
const P2 = 5 ** GAMMA;
const OTTO = [politropica(5, 1, 1, GAMMA), [[1, P2], [1, 18]] as Punto[], politropica(1, 18, 5, GAMMA), [[5, 18 / P2], [5, 1]] as Punto[]];
const DIESEL = [politropica(5, 1, 0.7, GAMMA), [[0.7, (5 / 0.7) ** GAMMA], [1.4, (5 / 0.7) ** GAMMA]] as Punto[], politropica(1.4, (5 / 0.7) ** GAMMA, 5, GAMMA), [[5, (5 / 0.7) ** GAMMA * (1.4 / 5) ** GAMMA], [5, 1]] as Punto[]];
const COLORS = [TPAL.steelStroke, TPAL.warn, TPAL.blueprint, TPAL.water] as const;

function OttoScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Compresión y explosión a volumen constante" : "Ciclo Otto completo: el área es el trabajo neto"}>
      {() => (
        <>
          <EjesPlano abierto p={P} xs={[]} ys={[]} xName="volumen" yName="presión" size={18} />
          {beat === 0 ? OTTO.slice(0, 2).map((t, k) => <Linea key={k} p={P} pts={t} color={COLORS[k]} width={4} />) : <Ciclo p={P} tramos={OTTO} colors={COLORS} fill={TPAL.okSoft} puntos={[[16, 6], [-14, 6], [0, -12], [2, -12]]} />}
          <T x={beat ? 146 : 142} y={beat ? 72 : 114} size={20} bold color={TPAL.warn} anchor="start">
            explosión
          </T>
          {beat === 0 ? (
            <T x={214} y={214} size={20} bold color={TPAL.steelStroke} anchor="start">
              compresión
            </T>
          ) : (
            <>
              <T x={206} y={158} size={20} bold color={TPAL.blueprint} anchor="start">
                expansión
              </T>
              <ForceArrow x1={118} y1={222} x2={157} y2={186} color={TPAL.ok} width={2.6} />
              <T x={106} y={244} size={19} bold color={TPAL.ok}>
                trabajo
              </T>
            </>
          )}
        </>
      )}
    </Lienzo>
  );
}

const E: Plano = { x: 74, y: 250, w: 350, h: 180, x0: 1, x1: 15, y0: 0, y1: 75 };
function RatioScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Relación de compresión: volumen abajo entre volumen arriba" : "El rendimiento Otto crece con la relación de compresión"}>
      {() =>
        beat === 0 ? (
          [0, 1].map((k) => {
            const x = 130 + k * 200;
            const top = k ? 86 : 212;
            return (
              <g key={k}>
                <g strokeLinejoin="round" pointerEvents="none">
                  <rect x={x - 46} y={70} width={92} height={top - 70} fill={k ? "#f3b49b" : TPAL.waterSoft} />
                  <path d={`M${x - 48},262 V68 H${x + 48} V262`} fill="none" stroke={TPAL.steelStroke} strokeWidth={4} />
                  <rect x={x - 45} y={top} width={90} height={38} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
                </g>
                <T x={x} y={48} size={20} bold>
                  {k ? "arriba" : "abajo"}
                </T>
                <Cota x1={x + 64} y1={70} x2={x + 64} y2={top} text={k ? "1" : "10"} tx={x + 78} ty={k ? 85 : 148} anchor="start" size={22} color={TPAL.accent} />
              </g>
            );
          })
        ) : (
          <>
            <EjesPlano abierto p={E} xs={[1, 5, 10, 15]} ys={[20, 40, 60]} xName="relación de compresión" yName="%" size={16} />
            <Linea p={E} pts={Array.from({ length: 21 }, (_, k) => [1 + k / 2, otto(1 + k / 2)] as const)} color={TPAL.blueprint} width={4} />
            <Linea p={E} pts={Array.from({ length: 9 }, (_, k) => [11 + k / 2, otto(11 + k / 2)] as const)} color={TPAL.warn} width={4} dash="8 6" />
            {(() => {
              const [x, y] = en(E, 10, otto(10));
              return (
                <>
                  <circle cx={x} cy={y} r={7} fill={TPAL.ok} pointerEvents="none" />
                  <T x={x - 8} y={y + 32} size={22} bold color={TPAL.ok}>
                    60 %
                  </T>
                </>
              );
            })()}
            <T x={374} y={58} size={19} bold color={TPAL.warn}>
              detona
            </T>
          </>
        )
      }
    </Lienzo>
  );
}

function DieselScene({ beat }: { beat: number }) {
  return (
    <Lienzo label={beat === 0 ? "Ciclo Diesel: el calor entra a presión constante" : "Rendimientos ideales de gasolina y diésel"}>
      {() =>
        beat === 0 ? (
          <>
            <EjesPlano abierto p={P} xs={[]} ys={[]} xName="volumen" yName="presión" size={18} />
            <Ciclo p={P} tramos={DIESEL} colors={COLORS} fill={TPAL.okSoft} puntos={[[16, 6], [-14, 8], [14, 4], [2, -12]]} />
            <T x={124} y={68} size={20} bold color={TPAL.warn} anchor="start">
              inyección
            </T>
            <T x={222} y={164} size={20} bold color={TPAL.blueprint} anchor="start">
              expansión
            </T>
          </>
        ) : (
          <Barras
            x={176}
            y={54}
            w={210}
            max={70}
            h={42}
            gap={74}
            size={21}
            rows={[
              ["gasolina; r = 10", otto(10), "60 %", TPAL.blueprint],
              ["diésel; r = 10", diesel(10), "53 %", TPAL.steelStroke],
              ["diésel; r = 18", diesel(18), "63 %", TPAL.ok],
            ]}
          />
        )
      }
    </Lienzo>
  );
}

function MotorScene({ state, change }: { state: State; change: (p: Partial<State>) => void }) {
  const { fuel, r, checked } = state;
  const ok = checkMotor(state).ok;
  const ratio = SQUASH[r];
  const knock = fuel === 0 && ratio > KNOCK;
  const cold = fuel === 1 && ratio < IGNITE;
  const color = !checked ? TPAL.accent : ok ? TPAL.ok : TPAL.warn;
  const gap = 150 / (ratio - 1);
  return (
    <Lienzo label={`Motor de ${FUEL[fuel]} con relación de compresión ${ratio}`}>
      {() => (
        <>
          <Caption x={14} y={20} text="Pistón arriba" />
          <g strokeLinejoin="round" pointerEvents="none">
            <rect x={70} y={70} width={100} height={gap} fill={checked && !ok ? TPAL.warnSoft : "#f3b49b"} />
            <path d="M68,266 V68 H172 V266" fill="none" stroke={checked && peak(state) > BLOCK ? TPAL.warn : TPAL.steelStroke} strokeWidth={4} />
            <rect x={71} y={70 + gap} width={98} height={52} fill={TPAL.steelDark} stroke={TPAL.steelStroke} strokeWidth={2} />
            <path d={`M71,${80 + gap} h98 M71,${88 + gap} h98`} stroke={TPAL.ink} strokeWidth={1.8} />
            <path d={`M120,${108 + gap} V266`} stroke={TPAL.copperDark} strokeWidth={11} />
            <path d="M114,42 H126 V66 H114 Z" fill={fuel ? TPAL.copperMid : TPAL.blueprint} stroke={TPAL.steelStroke} strokeWidth={1.8} />
          </g>
          <T x={136} y={56} size={17} bold color={fuel ? TPAL.copperDark : TPAL.blueprint} anchor="start">
            {fuel ? "inyector" : "bujía"}
          </T>
          <Cota x1={183} y1={70} x2={183} y2={70 + gap} text={`1 de ${ratio}`} tx={192} ty={76 + gap / 2} size={16} anchor="start" color={TPAL.accent} />
          <T x={124} y={298} size={18} bold color={checked ? color : TPAL.muted}>
            {!checked ? "motor parado" : knock ? "la gasolina detona" : cold ? "el gasóleo no arde" : peak(state) > BLOCK ? "el bloque se raja" : `rinde el ${eta(state)} %`}
          </T>
          <Mandos
            filas={[
              ["Combustible", "combustible", FUEL, fuel, (i) => change({ fuel: i })],
              ["Relación de compresión", "compresión", SQUASH.map(String), r, (i) => change({ r: i })],
            ]}
            title="Motor"
            rows={[
              ["Arde a su tiempo", checked ? (knock || cold ? "no" : "sí") : "sin probar", mark(checked, !knock && !cold)],
              ["Rendimiento: 62 % o más", checked ? `${eta(state)} %` : "sin probar", mark(checked, eta(state) >= GOAL)],
              ["Bloque: hasta 60 bar", checked ? `${peak(state)} bar` : "sin probar", mark(checked, peak(state) <= BLOCK)],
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
    eyebrow: "ciclo Otto",
    title: "El motor de gasolina",
    say: "Es un modelo: supone que por dentro solo hay aire. El diagrama real tiene las esquinas redondeadas.",
    steps: [
      <p key="a">La mezcla se comprime sin tiempo de perder calor. La chispa la quema <strong>de golpe</strong>: la presión sube y el volumen aún no ha cambiado.</p>,
      <p key="b">Los gases se expanden y empujan. Al abrirse el escape, la presión cae. El <strong>área</strong> encerrada es el trabajo del ciclo.</p>,
    ],
    scene: (beat) => <OttoScene beat={beat} />,
  },
  {
    eyebrow: "relación de compresión",
    title: "Apretar para rendir",
    say: "No la confundas con la relación de presiones: al comprimir 10 veces el volumen, la presión sube unas 25.",
    steps: [
      <div key="a">
        <p>La <strong>relación de compresión</strong> compara el volumen con el pistón abajo y con el pistón arriba.</p>
        <Formula tex="r=\frac{V_{\text{abajo}}}{V_{\text{arriba}}}" />
      </div>,
      <div key="b">
        <p>El rendimiento ideal depende solo de r. Si se comprime demasiado, la gasolina <strong>detona</strong> antes de tiempo.</p>
        <Formula tex="\eta=1-\frac{1}{r^{0{,}4}}=1-\frac{1}{2{,}51}\approx 0{,}6" />
      </div>,
    ],
    scene: (beat) => <RatioScene beat={beat} />,
  },
  {
    eyebrow: "ciclo Diesel",
    title: "Solo aire, mucho más apretado",
    say: "Los datos suponen que el gas dobla su volumen mientras se inyecta el gasóleo.",
    doubt: ["¿Y en un motor de verdad?", "Uno de gasolina aprovecha cerca del 25 %. El resto se reparte, a partes parecidas, entre el escape, la refrigeración y los rozamientos y la radiación."],
    steps: [
      <p key="a">El gasóleo se inyecta poco a poco mientras el pistón baja. El calor entra <strong>a presión constante</strong>.</p>,
      <div key="b">
        <p>Con la misma compresión rinde menos que el Otto. Pero como solo comprime aire, puede <strong>apretar casi el doble</strong>.</p>
        <Note tone="purple">Por eso, en la práctica, el diésel gasta menos.</Note>
      </div>,
    ],
    scene: (beat) => <DieselScene beat={beat} />,
  },
];

const RETO: Reto<State> = {
  eyebrow: "diseñar un motor",
  title: "Comprimir sin pasarse",
  say: "Cada combustible tiene su margen: uno se inflama antes de tiempo y el otro necesita aire muy caliente.",
  pista: "La gasolina, en su límite, se queda en el 60 %.",
  lead: <>Elige el combustible y la compresión para que el rendimiento ideal sea del 62&nbsp;% o más.</>,
  hint: "La gasolina admite hasta 11 y el gasóleo necesita 14 o más. El bloque aguanta 60 bar al comprimir.",
  action: "Arrancar el motor",
  scene: (state, change) => <MotorScene state={state} change={change} />,
};

export default function L55OttoDiesel() {
  return <Leccion2 id="tec2b-55" title="Ciclos Otto y Diesel" initial={INITIAL} validate={(raw) => leer(raw, INITIAL, { fuel: 2, r: 4 })} check={checkMotor} hojas={HOJAS} reto={RETO} />;
}
