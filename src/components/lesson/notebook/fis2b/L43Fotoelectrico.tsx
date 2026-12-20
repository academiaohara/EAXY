"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 9 Física cuántica · 2. Efecto fotoeléctrico. */

/** h = 4,14·10⁻¹⁵ eV·s; metal con W₀ = 2,14 eV (umbral ≈ 5,2·10¹⁴ Hz).
 *  Reto: electrones con Ec máx = 2 eV → f = 1,0·10¹⁵ Hz; potencial de frenado justo: 2 V. */
export const H_EV = 4.14e-15;
export const W0 = 2.14;
export const TARGET_EC = 2;
export const F_MIN = 4;
export const F_MAX = 15;
export const F_STEP = 0.5;
export const V_MIN = 0;
export const V_MAX = 4;
export const V_STEP = 0.25;

type State = { f: number; v: number; checked: boolean };
const INITIAL: State = { f: F_MIN, v: V_MIN, checked: false };
const inRange = (x: unknown, min: number, max: number, step: number) =>
  typeof x === "number" && Number.isInteger((x - min) / step) && x >= min && x <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    f: inRange(s.f, F_MIN, F_MAX, F_STEP) ? (s.f as number) : F_MIN,
    v: inRange(s.v, V_MIN, V_MAX, V_STEP) ? (s.v as number) : V_MIN,
    checked: s.checked === true,
  };
};

/** Energía cinética máxima (eV) de los electrones con luz de f·10¹⁴ Hz; negativa si no salen. */
export const maxKinetic = (f14: number) => round6(H_EV * f14 * 1e14 - W0);

export function checkPhoto(f14: number, v: number) {
  const ec = maxKinetic(f14);
  if (ec <= 0) return { ok: false, message: `Con ${num(f14)}·10¹⁴ Hz no salen electrones: cada fotón trae menos de 2,14 eV. Sube la frecuencia por encima del umbral.` };
  if (Math.abs(ec - TARGET_EC) > 0.05) return { ok: false, message: `Los electrones salen con Ec máx ≈ ${num(ec, 2)} eV; buscas 2 eV.` };
  if (v < ec - 1e-9) return { ok: false, message: "La frecuencia es la buena, pero aún llega corriente: sube el potencial de frenado." };
  if (v > ec + 1e-9) return { ok: false, message: "La corriente se anula, pero ya se anulaba con menos tensión: busca el potencial justo." };
  return { ok: true, message: "Conseguido: h·f = 4,14·10⁻¹⁵ · 10¹⁵ = 4,14 eV; Ec máx = 4,14 − 2,14 = 2 eV, y con 2 V de frenado ni el electrón más rápido llega al colector." };
}

/** Dibujo del reto: placa a la izquierda (x = 140) y colector (x = 340). */
const PX = 140;
const CX = 340;
const PY = 130;

export default function L43Fotoelectrico() {
  const [state, setState] = useNotebookState("fis2b-43", INITIAL, validate);
  const result = state.checked ? checkPhoto(state.f, state.v) : null;
  const solved = result?.ok === true;
  const ec = maxKinetic(state.f);
  const out = ec > 0;
  const reach = !out ? 0 : state.v < ec - 1e-9 ? 1 : (ec / state.v) * 0.92;
  const current = out && state.v < ec - 1e-9;
  const color = solved ? C.tangent : C.point;
  const lambda = 3e8 / (state.f * 1e14) * 1e9;

  const pages: NotebookPage[] = [
    {
      title: "Luz que arranca electrones",
      beats: 3,
      tutor: {
        say: ["Al iluminar un metal pueden salir electrones. Lo raro es de qué depende que salgan."],
        doubts: [{ id: "intensidad", label: "¿Y si pongo una luz muy intensa?", message: "Si la frecuencia está por debajo del umbral, no sale ninguno, por intensa que sea. Más intensidad son más fotones, no fotones con más energía." }],
      },
    },
    {
      title: "Potencial de frenado",
      beats: 3,
      tutor: {
        say: ["Una tensión en contra frena a los electrones. La justa para pararlos a todos mide su energía cinética máxima."],
        doubts: [{ id: "ev", label: "¿Qué es un electronvoltio?", message: "La energía que gana un electrón al atravesar 1 V: 1 eV = 1,6·10⁻¹⁹ J. Por eso Ec máx en eV coincide con el potencial de frenado en voltios." }],
      },
    },
    {
      title: "Para los electrones",
      done: solved,
      tutor: {
        say: ["Elige la frecuencia de la luz para que los electrones salgan con 2 eV y después el potencial de frenado que los para justo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "h·f = W₀ + Ec máx, con h = 4,14·10⁻¹⁵ eV·s. Y e·V₀ = Ec máx." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-43" title="Efecto fotoeléctrico" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; h·f = W₀ + Ec">Luz que arranca electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con luz roja, no sale ningún electrón aunque sea muy intensa. Con ultravioleta salen al instante, aunque sea débil.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Einstein (1905): la luz son <strong>fotones</strong> de energía h·f. Cada uno arranca, como mucho, un electrón; parte de su energía se gasta en sacarlo (el trabajo de extracción W₀) y el resto es cinética:</p>
                    <Formula tex="h\,f = W_0 + E_{c,\text{máx}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por debajo de la frecuencia umbral f₀ = W₀ / h no sale ninguno.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fotones rojos que no arrancan electrones y ultravioletas que sí">
                    <rect x={200} y={60} width={30} height={220} fill={`${C.muted}88`} stroke={C.ink} />
                    <text x={215} y={300} textAnchor="middle" fontSize={11} fill={C.ink}>metal</text>
                    {[90, 120, 150].map((y) => (
                      <Arrow key={y} x1={40} y1={y} x2={196} y2={y} color="rgb(210,0,0)" width={2} />
                    ))}
                    <text x={40} y={76} fontSize={11} fill="rgb(180,0,0)">rojo: nada</text>
                    {beat >= 1 && (
                      <g>
                        <Arrow x1={40} y1={230} x2={196} y2={230} color="rgb(110,0,210)" width={2} />
                        <text x={40} y={216} fontSize={11} fill="rgb(110,0,210)">ultravioleta</text>
                        <circle cx={250} cy={230} r={6} fill={C.secant} />
                        <Arrow x1={258} y1={230} x2={380} y2={230} color={C.secant} label="e⁻" labelSide="right" width={2} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; e·V₀ = Ec máx">Potencial de frenado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el colector está a menor potencial que la placa, frena a los electrones. Al subir esa tensión, la corriente baja.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se anula con el <strong>potencial de frenado</strong> V₀, el que detiene hasta al más rápido:</p>
                    <Formula tex="e\,V_0 = E_{c,\text{máx}} = h\,f - W_0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al representar Ec máx frente a f sale una recta: su pendiente es h y corta el eje en f₀. Así midió Millikan la constante de Planck.</p>
                    <Note tone="blue">Las células fotoeléctricas de las puertas automáticas y las placas solares se basan en este efecto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta de la energía cinética máxima frente a la frecuencia">
                    <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <line x1={60} y1={30} x2={60} y2={290} stroke={C.muted} />
                    <text x={440} y={280} textAnchor="end" fontSize={11} fill={C.muted}>f</text>
                    <text x={68} y={40} fontSize={11} fill={C.muted}>Ec máx</text>
                    {beat >= 1 && <line x1={60 + 5.17 * 24} y1={260} x2={60 + 15 * 24} y2={260 - (H_EV * 15e14 - W0) * 45} stroke={C.secant} strokeWidth={2.5} />}
                    {beat >= 2 && (
                      <g>
                        <line x1={60 + 3.56 * 24} y1={290} x2={60 + 5.17 * 24} y2={260} stroke={C.secant} strokeWidth={1.5} strokeDasharray="5 4" />
                        <circle cx={60 + 5.17 * 24} cy={260} r={4} fill={C.curve} />
                        <text x={60 + 5.17 * 24} y={280} textAnchor="middle" fontSize={12} fill={C.curve}>f₀</text>
                        <text x={330} y={130} fontSize={12} fill={C.secant}>pendiente h</text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Para los electrones</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un metal con W₀ = 2,14 eV. Elige la frecuencia de la luz para que los electrones salgan con 2 eV de energía cinética máxima y después el potencial de frenado que los para justo.</p>
                <p className="nb-caption">Arrastra los puntos de las escalas de frecuencia y de potencial.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: frecuencia y potencial de frenado en una célula fotoeléctrica">
                  <rect x={PX - 14} y={PY - 70} width={14} height={140} fill={`${C.muted}88`} stroke={C.ink} />
                  <rect x={CX} y={PY - 70} width={10} height={140} fill="#fff" stroke={C.ink} />
                  <text x={PX - 7} y={PY + 88} textAnchor="middle" fontSize={11} fill={C.ink}>placa</text>
                  <text x={CX + 5} y={PY + 88} textAnchor="middle" fontSize={11} fill={C.ink}>colector</text>
                  <line x1={30} y1={30} x2={PX - 16} y2={PY - 30} stroke={lambda < 400 ? "rgb(120,0,220)" : lambda > 700 ? "rgb(170,0,0)" : "rgb(230,120,0)"} strokeWidth={4} opacity={0.7} />
                  <text x={30} y={24} fontSize={11} fill={C.ink}>{lambda < 400 ? "ultravioleta" : lambda > 700 ? "infrarrojo" : "visible"}</text>
                  {out ? (
                    [PY - 30, PY, PY + 30].map((y) => (
                      <g key={y}>
                        <line x1={PX + 4} y1={y} x2={PX + 4 + reach * (CX - PX - 10)} y2={y} stroke={C.secant} strokeWidth={1.5} strokeDasharray="4 3" />
                        <circle cx={PX + 4 + reach * (CX - PX - 10)} cy={y} r={5} fill={C.secant} />
                      </g>
                    ))
                  ) : (
                    <text x={(PX + CX) / 2} y={PY + 4} textAnchor="middle" fontSize={12} fill={C.muted}>no salen electrones</text>
                  )}
                  {out && <text x={(PX + CX) / 2} y={PY - 50} textAnchor="middle" fontSize={12} fill={C.secant}>{`Ec máx ≈ ${num(ec, 2)} eV`}</text>}
                  <circle cx={420} cy={PY} r={22} fill="#fff" stroke={C.ink} strokeWidth={2} />
                  <text x={420} y={PY + 5} textAnchor="middle" fontSize={14} fill={C.ink}>A</text>
                  <text x={420} y={PY + 42} textAnchor="middle" fontSize={12} fill={current ? C.curve : color}>{current ? "hay corriente" : "corriente nula"}</text>
                  <Scale x0={180} y={262} width={180} min={F_MIN} max={F_MAX} step={F_STEP} value={state.f} label="f" unit="·10¹⁴ Hz" color={C.point} onChange={(n) => setState((s) => (s.f === n ? s : { ...s, f: n, checked: false }))} />
                  <Scale x0={180} y={300} width={180} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="frenado" unit="V" color={C.secant} onChange={(n) => setState((s) => (s.v === n ? s : { ...s, v: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
