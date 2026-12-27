"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { round6 } from "./gravedad";
import { curvePath } from "./ondas";
import { wavelengthColor } from "./optica";

/** Física 2.º Bachillerato · 9 Física cuántica · 1. Radiación térmica. */

/** Ley de Wien con b = 2,9·10⁻³ m·K. Reto: máximo en 580 nm (amarillo) → T = 5000 K. */
export const WIEN_B = 2.9e-3;
export const TARGET_NM = 580;
export const T_MIN = 3000;
export const T_MAX = 10000;
export const T_STEP = 250;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: T_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t / T_STEP) && s.t >= T_MIN && s.t <= T_MAX;
  return { t: ok ? (s.t as number) : T_MIN, checked: s.checked === true };
};

/** Longitud de onda del máximo (nm) a la temperatura T (K). */
export const peakNm = (t: number) => round6((WIEN_B / t) * 1e9);

export function checkStar(t: number) {
  const l = peakNm(t);
  if (l === TARGET_NM) return { ok: true, message: "Conseguido: λmáx = 2,9·10⁻³ / 5000 = 5,8·10⁻⁷ m = 580 nm. Una estrella a 5000 K brilla sobre todo en amarillo, algo más fría que el Sol." };
  return { ok: false, message: `A ${num(t, 0)} K el máximo cae en ${num(l, 0)} nm: ${l > TARGET_NM ? "demasiado al rojo; más caliente" : "demasiado al azul; más fría"}.` };
}

/** Forma de la curva de Planck en función de u = λ / λmáx (máximo 1 en u = 1). */
const A = 4.965;
const planckRaw = (u: number) => 1 / (u ** 5 * (Math.exp(A / u) - 1));
const PLANCK_1 = planckRaw(1);
export const planckShape = (u: number) => planckRaw(u) / PLANCK_1;
/** Rayleigh–Jeans en la misma escala (límite clásico, u⁻⁴/A). */
const classicShape = (u: number) => 1 / (u ** 4 * A) / PLANCK_1;

/** Hoja 2: cuerpo con el máximo en 400 nm; clásica y Planck en la misma escala (coinciden a λ largas).
 *  La clásica entra por arriba del dibujo (valor 1,29) en CLASSIC_START. */
const UV_PEAK = 400;
const CLASSIC_START = (() => {
  let nm = 100;
  while (classicShape(nm / UV_PEAK) > 1.29) nm += 5;
  return nm;
})();

/** Ejes de los dibujos: λ de 0 a 2000 nm en x 60…440; intensidad en y 270…40. */
const X0 = 60;
const XW = 380;
const toX = (nm: number) => X0 + (nm / 2000) * XW;
const Y0 = 254;

function Axes({ label = "λ (nm)" }: { label?: string }) {
  return (
    <g>
      {Array.from({ length: 13 }, (_, i) => 400 + i * 25).map((nm) => (
        <rect key={nm} x={toX(nm)} y={Y0} width={toX(nm + 25) - toX(nm) + 0.5} height={8} fill={wavelengthColor(nm + 12)} />
      ))}
      <line x1={X0} y1={Y0} x2={X0 + XW} y2={Y0} stroke={C.muted} />
      <line x1={X0} y1={30} x2={X0} y2={Y0} stroke={C.muted} />
      {[500, 1000, 1500, 2000].map((nm) => (
        <text key={nm} x={toX(nm)} y={Y0 + 22} textAnchor="middle" fontSize={11} fill={C.muted}>{nm}</text>
      ))}
      <text x={X0} y={Y0 + 22} fontSize={11} fill={C.muted}>{label}</text>
      <text x={X0 + 6} y={40} fontSize={11} fill={C.muted}>intensidad</text>
    </g>
  );
}

export default function L42RadiacionTermica() {
  const [state, setState] = useNotebookState("fis2b-42", INITIAL, validate);
  const result = state.checked ? checkStar(state.t) : null;
  const solved = result?.ok === true;
  const peak = peakNm(state.t);
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "El cuerpo negro",
      beats: 3,
      tutor: {
        say: ["Todo cuerpo caliente emite radiación. Un cuerpo negro es el ideal: absorbe todo lo que le llega y emite según su temperatura."],
        doubts: [{ id: "negro", label: "¿Por qué negro si brilla?", message: "Porque no refleja nada: toda la luz que emite sale de su temperatura. Una estrella se parece mucho a un cuerpo negro." }],
      },
    },
    {
      title: "La catástrofe ultravioleta",
      beats: 3,
      tutor: {
        say: ["La física clásica predecía una radiación infinita en el ultravioleta. Planck lo arregló en 1900 suponiendo que la energía va en paquetes."],
        doubts: [{ id: "cuanto", label: "¿Qué es un cuanto?", message: "La mínima cantidad de energía que se puede emitir a una frecuencia f: E = h·f, con h = 6,63·10⁻³⁴ J·s. A frecuencias altas el paquete es tan grande que casi no se emite." }],
      },
    },
    {
      title: "El color de una estrella",
      done: solved,
      tutor: {
        say: ["Ajusta la temperatura de la estrella para que su máximo de emisión caiga en el amarillo de 580 nm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "λmáx · T = 2,9·10⁻³ m·K. Pasa 580 nm a metros y despeja T." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-42" title="Radiación térmica" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ley de Wien">El cuerpo negro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La radiación de un cuerpo negro reparte su energía entre muchas longitudes de onda, con un máximo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuanto más caliente, más a la izquierda está el máximo:</p>
                    <Formula tex="\lambda_{\text{máx}}\cdot T = 2{,}9\cdot10^{-3}\ \text{m·K}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Y emite mucha más energía: la potencia por unidad de superficie crece con T⁴ (ley de Stefan–Boltzmann).</p>
                    <Formula tex="\dfrac{P}{A} = \sigma\,T^4" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Curvas del cuerpo negro a 3000, 4000 y 5000 K">
                    <Axes />
                    {[3000, 4000, 5000].map((t, i) => {
                      const show = i === 0 || beat >= 1;
                      const h = 220 * (t / 5000) ** 5;
                      const lm = peakNm(t);
                      return show ? (
                        <g key={t}>
                          <path d={curvePath((nm) => planckShape(nm / lm), 60, 2000, toX, (v) => Y0 - v * h)} fill="none" stroke={[C.curve, C.point, C.secant][i]} strokeWidth={2} />
                          <text x={toX(lm) + 6} y={Y0 - h - 6} fontSize={11} fill={[C.curve, C.point, C.secant][i]}>{`${t} K`}</text>
                        </g>
                      ) : null;
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; E = h·f">La catástrofe ultravioleta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con la física clásica, la intensidad crecía sin límite al bajar λ: un horno debería emitir ultravioleta infinito.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Planck supuso que la energía solo se emite en paquetes, los <strong>cuantos</strong>:</p>
                    <Formula tex="E = h\,f;\qquad h = 6{,}63\cdot10^{-34}\ \text{J·s}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Su curva coincide con la medida. Era el nacimiento de la física cuántica.</p>
                    <Note tone="blue">Planck lo tomó como un truco matemático; Einstein, cinco años después, se lo tomó en serio.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Predicción clásica que diverge frente a la curva de Planck">
                    <Axes />
                    <path d={curvePath((nm) => classicShape(nm / UV_PEAK), CLASSIC_START, 2000, toX, (v) => Y0 - v * 170)} fill="none" stroke={C.curve} strokeWidth={2} strokeDasharray="6 4" />
                    <text x={toX(CLASSIC_START) + 8} y={50} fontSize={11} fill={C.curve}>clásica → ∞</text>
                    {beat >= 1 && (
                      <g>
                        <path d={curvePath((nm) => planckShape(nm / UV_PEAK), 60, 2000, toX, (v) => Y0 - v * 170)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                        <text x={toX(UV_PEAK) + 10} y={Y0 - 176} fontSize={11} fill={C.secant}>Planck; la medida</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">El color de una estrella</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta la temperatura de la superficie de una estrella para que el máximo de su radiación caiga en la línea discontinua: amarillo de 580 nm.</p>
                <p className="nb-caption">Arrastra el punto de la escala de temperatura.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura de una estrella con el máximo en 580 nm">
                  <Axes />
                  <line x1={toX(TARGET_NM)} y1={50} x2={toX(TARGET_NM)} y2={Y0} stroke={C.ink} strokeDasharray="5 4" />
                  <text x={toX(TARGET_NM) - 4} y={Y0 - 8} textAnchor="end" fontSize={11} fill={C.ink}>580 nm</text>
                  <path d={curvePath((nm) => planckShape(nm / peak), 30, 2000, toX, (v) => Y0 - v * 190)} fill="none" stroke={color} strokeWidth={2.5} />
                  <line x1={toX(peak)} y1={Y0 - 190} x2={toX(peak)} y2={Y0} stroke={color} strokeWidth={1.5} />
                  <text x={toX(peak) + 6} y={Y0 - 196} fontSize={12} fill={color}>{`λmáx = ${num(peak, 0)} nm`}</text>
                  <circle cx={420} cy={80} r={22} fill={peak >= 400 && peak <= 700 ? wavelengthColor(peak) : peak < 400 ? "rgb(170,190,255)" : "rgb(210,60,30)"} opacity={0.85} />
                  <Scale x0={180} y={306} width={180} min={T_MIN} max={T_MAX} step={T_STEP} value={state.t} label="T" unit="K" color={C.point} onChange={(n) => setState((s) => (s.t === n ? s : { t: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
