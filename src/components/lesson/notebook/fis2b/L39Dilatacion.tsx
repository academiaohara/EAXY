"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { curvePath } from "./ondas";
import { C_LIGHT, gamma } from "./relatividad";

/** Física 2.º Bachillerato · 8 Relatividad · 2. Dilatación del tiempo. */

/** Reto: muones creados a 6,6 km con vida media propia 2,2 µs. Sin relatividad recorrerían como mucho 660 m.
 *  Con Δt = γ·τ, recorren β·γ·c·τ = 6,6 km si β·γ = 10 → v ≈ 0,995c. */
export const TAU = 2.2e-6;
export const HEIGHT_KM = 6.6;
export const TOLERANCE_KM = 0.1;
export const V_MIN = 95;
export const V_MAX = 99.75;
export const V_STEP = 0.25;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: V_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger((s.v - V_MIN) / V_STEP) && s.v >= V_MIN && s.v <= V_MAX;
  return { v: ok ? (s.v as number) : V_MIN, checked: s.checked === true };
};

/** Distancia (km) que recorre un muón en una vida media, con v en % de c; clásica (sin dilatación) o relativista. */
export const classicKm = (pct: number) => round6(((pct / 100) * C_LIGHT * TAU) / 1000);
export const relativisticKm = (pct: number) => round6(gamma(pct / 100) * classicKm(pct));

export function checkMuon(pct: number) {
  const d = relativisticKm(pct);
  const g = gamma(pct / 100);
  if (Math.abs(d - HEIGHT_KM) <= TOLERANCE_KM)
    return { ok: true, message: `Conseguido: a 0,995c, γ ${plainRelation(g)}. Para la Tierra el muón vive γ·2,2 µs ${plainRelation(round6(g * 2.2))} µs y recorre ${plainRelation(d)} km. Sin relatividad no pasaría de 660 m.` };
  return { ok: false, message: `A ${num(pct)} % de c, γ ${plainRelation(g)} y el muón recorre ${plainRelation(d)} km: ${d < HEIGHT_KM ? "no llega; más deprisa" : "te has pasado; algo más despacio"}.` };
}

/** Dibujo del reto: el muón nace en y = 40 (6,6 km) y el suelo está en y = 260. */
const TOP = 40;
const GROUND = 260;
const toY = (km: number) => TOP + (Math.min(km, HEIGHT_KM * 1.15) / HEIGHT_KM) * (GROUND - TOP);

export default function L39Dilatacion() {
  const [state, setState] = useNotebookState("fis2b-39", INITIAL, validate);
  const result = state.checked ? checkMuon(state.v) : null;
  const solved = result?.ok === true;
  const d = relativisticKm(state.v);
  const dc = classicKm(state.v);
  const g = gamma(state.v / 100);
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "El reloj de luz",
      beats: 3,
      tutor: {
        say: ["Un reloj muy sencillo: un pulso de luz que rebota entre dos espejos. Cada ida y vuelta es un tic."],
        doubts: [{ id: "reloj", label: "¿Solo afecta a los relojes de luz?", message: "No: a cualquier proceso. Si un reloj de luz y otro mecánico fueran a ritmos distintos dentro de la nave, se podría saber que se mueve, y eso contradice el primer postulado." }],
      },
    },
    {
      title: "El factor γ",
      beats: 2,
      tutor: {
        say: ["γ vale casi 1 a velocidades cotidianas y crece sin límite al acercarse a c."],
        doubts: [{ id: "gps", label: "¿Se nota en la vida real?", message: "En el GPS: los relojes de los satélites se adelantan unos 38 µs al día por efectos relativistas. Sin corregirlo, la posición fallaría en kilómetros." }],
      },
    },
    {
      title: "Los muones llegan",
      done: solved,
      tutor: {
        say: ["Ajusta la velocidad de los muones para que en una vida media recorran justo los 6,6 km hasta el suelo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Distancia = v·γ·τ. Con τ = 2,2 µs, c·τ = 660 m: hace falta β·γ = 10." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-39" title="Dilatación del tiempo" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Δt = γ·Δt₀">El reloj de luz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En reposo, el pulso sube y baja una altura L: un tic dura Δt₀ = 2L / c. Es el <strong>tiempo propio</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Visto desde fuera, el reloj se mueve y la luz recorre un zigzag más largo. Como su velocidad sigue siendo c, el tic dura más:</p>
                    <Formula tex="\Delta t = \gamma\,\Delta t_0;\qquad \gamma = \dfrac{1}{\sqrt{1 - v^2/c^2}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los relojes en movimiento van más despacio: es la <strong>dilatación del tiempo</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reloj de luz en reposo y en movimiento">
                    <line x1={40} y1={60} x2={100} y2={60} stroke={C.ink} strokeWidth={4} />
                    <line x1={40} y1={240} x2={100} y2={240} stroke={C.ink} strokeWidth={4} />
                    <line x1={66} y1={64} x2={66} y2={236} stroke={C.curve} strokeWidth={2} />
                    <line x1={74} y1={64} x2={74} y2={236} stroke={C.curve} strokeWidth={2} strokeDasharray="4 3" />
                    <text x={70} y={270} textAnchor="middle" fontSize={11} fill={C.ink}>en reposo</text>
                    {beat >= 1 && (
                      <g>
                        {[160, 320].map((x) => (
                          <g key={x} opacity={0.35}>
                            <line x1={x - 30} y1={60} x2={x + 30} y2={60} stroke={C.ink} strokeWidth={4} />
                            <line x1={x - 30} y1={240} x2={x + 30} y2={240} stroke={C.ink} strokeWidth={4} />
                          </g>
                        ))}
                        <line x1={410} y1={60} x2={470} y2={60} stroke={C.ink} strokeWidth={4} />
                        <line x1={410} y1={240} x2={470} y2={240} stroke={C.ink} strokeWidth={4} />
                        <polyline points="160,236 280,64 440,236" fill="none" stroke={C.curve} strokeWidth={2} />
                        <text x={300} y={270} textAnchor="middle" fontSize={11} fill={C.ink}>visto desde fuera: camino más largo</text>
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
              <PageHeading eyebrow="Explicar; γ ≥ 1">El factor γ</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A 0,1c, γ ≈ 1,005: medio por ciento. A 0,5c, γ ≈ 1,15. A 0,9c, γ ≈ 2,3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cerca de c, γ se dispara: ninguna partícula con masa alcanza la velocidad de la luz.</p>
                    <Note tone="blue">A 300 m/s, la velocidad de un avión, γ − 1 ≈ 5·10⁻¹³: imposible de notar sin relojes atómicos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica de gamma frente a v entre c">
                    <line x1={60} y1={280} x2={440} y2={280} stroke={C.muted} />
                    <line x1={60} y1={30} x2={60} y2={280} stroke={C.muted} />
                    <line x1={420} y1={30} x2={420} y2={280} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={420} y={298} textAnchor="middle" fontSize={12} fill={C.muted}>v = c</text>
                    <text x={52} y={284} textAnchor="end" fontSize={11} fill={C.muted}>γ = 1</text>
                    <text x={52} y={44} textAnchor="end" fontSize={11} fill={C.muted}>7</text>
                    <path d={curvePath((b) => gamma(b), 0, 0.99, (b) => 60 + b * 360, (gv) => 280 - (Math.min(gv, 7.2) - 1) * 40)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                    {beat >= 1 && <text x={300} y={80} textAnchor="end" fontSize={12} fill={C.secant}>γ → ∞</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Los muones llegan</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Los rayos cósmicos crean muones a 6,6 km de altura. En su propio sistema viven 2,2 µs de media. Ajusta su velocidad para que, vistos desde la Tierra, recorran justo esos 6,6 km en una vida media.</p>
                <p className="nb-caption">Arrastra el punto de la escala de velocidad, en porcentaje de c.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: velocidad de los muones para llegar al suelo">
                  <rect x={20} y={GROUND} width={440} height={12} fill={`${C.muted}66`} />
                  <line x1={60} y1={TOP} x2={60} y2={GROUND} stroke={C.muted} />
                  <text x={52} y={TOP + 4} textAnchor="end" fontSize={11} fill={C.muted}>6,6 km</text>
                  <text x={52} y={GROUND + 4} textAnchor="end" fontSize={11} fill={C.muted}>0</text>
                  <circle cx={170} cy={TOP} r={6} fill={C.curve} />
                  <text x={170} y={TOP - 12} textAnchor="middle" fontSize={11} fill={C.curve}>nace el muón</text>
                  <line x1={150} y1={TOP} x2={150} y2={toY(dc)} stroke={C.muted} strokeWidth={4} strokeDasharray="5 4" />
                  <text x={140} y={toY(dc) + 14} textAnchor="end" fontSize={11} fill={C.muted}>{`sin relatividad: ${num(dc * 1000, 0)} m`}</text>
                  <line x1={190} y1={TOP} x2={190} y2={toY(d)} stroke={color} strokeWidth={4} />
                  <circle cx={190} cy={toY(d)} r={6} fill={color} />
                  <text x={204} y={toY(d) - 6} fontSize={12} fill={color}>{`${plainRelation(d)} km`}</text>
                  <text x={460} y={40} textAnchor="end" fontSize={13} fill={C.ink}>{`γ ${plainRelation(g)}`}</text>
                  <Scale x0={180} y={300} width={180} min={V_MIN} max={V_MAX} step={V_STEP} value={state.v} label="v" unit="% de c" color={C.point} onChange={(n) => setState((s) => (s.v === n ? s : { v: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
