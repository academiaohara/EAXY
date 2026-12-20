"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { GloboHelioSketch, TermometroSketch } from "./tema6-sketches";

/** Física y Química 1.º Bachillerato · 06 Gases y disoluciones · 1. Variables de estado y leyes de los gases. */

/** Reto: depósito rígido a 2,0 atm y 27 °C (300 K); calentar hasta 2,4 atm → 360 K = 87 °C. */
export const P0 = 2;
export const T0_K = 300;
export const TARGET_P = 2.4;
export const TARGET_C = 87;
export const T_MIN = 0;
export const T_MAX = 150;
export const T_STEP = 3;

type State = { t: number; checked: boolean };
const INITIAL: State = { t: 27, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && Number.isInteger(s.t) && s.t % T_STEP === 0 && s.t >= T_MIN && s.t <= T_MAX;
  return { t: ok ? (s.t as number) : INITIAL.t, checked: s.checked === true };
};

export const kelvin = (c: number) => c + 273;
/** Gay-Lussac a volumen constante: P = P₀ · T / T₀. */
export const pressureAt = (c: number) => (P0 * kelvin(c)) / T0_K;

export function checkTank(c: number) {
  const p = pressureAt(c);
  if (c === TARGET_C) return { ok: true, message: "Conseguido: P/T se mantiene, 2,4 · 300 / 2 = 360 K, es decir, 87 °C. Con grados Celsius saldría 32,4 °C, que es falso." };
  if (c === 27) return { ok: false, message: "Sigue a 27 °C y 2 atm: hay que calentar el depósito." };
  return { ok: false, message: `A ${c} °C (${kelvin(c)} K) la presión es 2 · ${kelvin(c)} / 300 ${plainRelation(p, 2)} atm. ${p < TARGET_P ? "Aún no llega a 2,4 atm." : "Se pasa de 2,4 atm."}` };
}

/** Manómetro de esfera: aguja de 0 a 4 atm sobre medio círculo. */
function Gauge({ cx, cy, p, target, color }: { cx: number; cy: number; p: number; target: number; color: string }) {
  const ang = (v: number) => Math.PI * (1 - Math.min(4, Math.max(0, v)) / 4);
  const tip = (v: number, r: number) => ({ x: cx + r * Math.cos(ang(v)), y: cy - r * Math.sin(ang(v)) });
  const n = tip(p, 48);
  const t1 = tip(target, 52);
  const t2 = tip(target, 62);
  return (
    <g>
      <path d={`M${cx - 58},${cy} A58,58 0 0 1 ${cx + 58},${cy}`} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((v) => (
        <text key={v} x={tip(v, 71).x} y={tip(v, 71).y + 4} textAnchor="middle" fontSize={10} fontWeight={600} fill={C.muted}>
          {v}
        </text>
      ))}
      <line x1={t1.x} y1={t1.y} x2={t2.x} y2={t2.y} stroke={C.ink} strokeWidth={2.2} strokeDasharray="2 2" />
      <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={4.5} fill={C.ink} />
      <text x={cx} y={cy + 18} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
        atm
      </text>
    </g>
  );
}

/** Gráfica pequeña de una ley: eje y recta o hipérbola. */
function LawPlot({ x, y, kind, title, sub }: { x: number; y: number; kind: "hyper" | "line"; title: string; sub: string }) {
  const w = 108;
  const h = 88;
  const pts = Array.from({ length: 21 }, (_, i) => {
    const u = 0.15 + (i / 20) * 0.85;
    const v = kind === "hyper" ? 0.15 / u : u;
    return `${(x + u * w).toFixed(1)},${(y + h - v * h).toFixed(1)}`;
  }).join(" ");
  return (
    <g>
      <rect x={x - 16} y={y - 24} width={140} height={192} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
      <rect x={x - 6} y={y - 12} width={120} height={114} rx={8} fill="#fffef7" stroke="#d9d0be" />
      <line x1={x} y1={y} x2={x} y2={y + h} stroke={C.muted} />
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={C.muted} />
      <polyline points={pts} fill="none" stroke={C.curve} strokeWidth={2.4} strokeLinecap="round" />
      <text x={x + w / 2} y={y + h + 32} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
        {title}
      </text>
      <text x={x + w / 2} y={y + h + 50} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
        {sub}
      </text>
    </g>
  );
}

export default function L21Leyes() {
  const [state, setState] = useNotebookState("fq1b-21", INITIAL, validate);
  const result = state.checked ? checkTank(state.t) : null;
  const solved = result?.ok === true;
  const p = pressureAt(state.t);
  const exactP = state.t === TARGET_C;

  const pages: NotebookPage[] = [
    {
      title: "Variables de estado",
      beats: 2,
      tutor: {
        say: ["Un gas queda descrito por su presión, su volumen, su temperatura y su cantidad de sustancia."],
        doubts: [{ id: "kelvin", label: "¿Por qué en kelvin?", message: "Las leyes son proporciones, y una proporción necesita un cero de verdad. En 0 K el gas no tendría agitación; 0 °C no significa nada especial para él." }],
      },
    },
    {
      title: "Las tres leyes",
      beats: 3,
      tutor: {
        say: ["Cada ley fija dos variables y relaciona las otras dos."],
        doubts: [{ id: "combinada", label: "¿Y si cambian las tres?", message: "Se usa la ley combinada: P₁V₁/T₁ = P₂V₂/T₂, con la temperatura en kelvin." }],
      },
    },
    {
      title: "Calienta el depósito",
      done: solved,
      tutor: {
        say: ["El depósito es rígido y está a 2 atm y 27 °C. Caliéntalo hasta que el manómetro marque 2,4 atm."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A volumen constante P/T no cambia. Pasa 27 °C a kelvin y vuelve a Celsius al final." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-21" title="Variables de estado y leyes de los gases" level="Física y Química; 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; P, V, T y n">Variables de estado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Presión (atm, Pa o mmHg; 1 atm = 101 325 Pa = 760 mmHg), volumen (L o m³), temperatura y moles.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="T\,(\text{K}) = t\,(^\circ\text{C}) + 273" />
                    <Note tone="blue">En las leyes de los gases la temperatura va siempre en kelvin.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalas Celsius y kelvin comparadas">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={32} y={24} width={212} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" />
                    <text x={138} y={39} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      Escalas Celsius y Kelvin
                    </text>
                    <TermometroSketch x={418} y={54} w={48} />

                    <line x1={154} x2={154} y1={62} y2={278} stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
                    {[
                      { c: 100, label: "agua hierve" },
                      { c: 0, label: "hielo funde" },
                      { c: -273, label: "cero absoluto" },
                    ].map((m) => {
                      const yy = 78 + ((100 - m.c) / 373) * 188;
                      return (
                        <g key={m.c}>
                          <line x1={154} x2={326} y1={yy} y2={yy} stroke="#d9d0be" strokeDasharray="3 3" />
                          <circle cx={154} cy={yy} r={4} fill={C.curve} />
                          <rect x={44} y={yy - 13} width={96} height={24} rx={8} fill="#fffef7" stroke="#d9d0be" />
                          <text x={92} y={yy + 3} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.ink}>
                            {`${String(m.c).replace("-", "−")} °C`}
                          </text>
                          <rect x={178} y={yy - 14} width={124} height={22} rx={8} fill="#fffef7" />
                          <text x={240} y={yy + 1} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                            {m.label}
                          </text>
                          {beat >= 1 && (
                            <g>
                              <rect x={332} y={yy - 13} width={92} height={24} rx={8} fill="#fffef7" stroke={C.derivative} />
                              <text x={378} y={yy + 3} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                                {`${m.c + 273} K`}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos variables fijas">Las tres leyes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Boyle (T constante): P · V = cte. Si se reduce el volumen a la mitad, la presión se duplica.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Charles (P constante): V / T = cte. El globo crece al calentarlo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Gay-Lussac (V constante): P / T = cte. Un depósito cerrado sube de presión al sol.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráficas de las leyes de Boyle, Charles y Gay-Lussac">
                    <LawPlot x={34} y={62} kind="hyper" title="P frente a V" sub="Boyle (T cte)" />
                    {beat >= 1 && <LawPlot x={186} y={62} kind="line" title="V frente a T" sub="Charles (P cte)" />}
                    {beat >= 2 && <LawPlot x={338} y={62} kind="line" title="P frente a T" sub="Gay-Lussac (V cte)" />}
                    {beat >= 1 && (
                      <g>
                        <rect x={20} y={248} width={440} height={48} rx={12} fill="#faf6ec" stroke="#d9d0be" />
                        <GloboHelioSketch x={428} y={272} w={40} />
                        <text x={224} y={277} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                          {hsub("Ley combinada: P₁·V₁ / T₁ = P₂·V₂ / T₂ (T en kelvin)")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Calienta el depósito</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un depósito rígido de gas está a 2,0 atm y 27 °C. ¿Hasta qué temperatura hay que calentarlo para que la presión sea 2,4 atm?</p>
                <p className="nb-caption">Arrastra el punto de la escala de temperatura. La aguja del manómetro sigue la presión; la raya discontinua marca 2,4 atm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura del depósito para llegar a 2,4 atmósferas">
                  <rect x={14} y={10} width={212} height={246} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <rect x={48} y={36} width={144} height={138} rx={18} fill={`${C.curve}${state.t > 27 ? "33" : "18"}`} stroke={C.ink} strokeWidth={2} />
                  {[
                    [78, 72],
                    [120, 62],
                    [156, 84],
                    [92, 118],
                    [146, 134],
                    [118, 148],
                  ].map(([px, py], i) => (
                    <circle key={i} cx={px} cy={py} r={4} fill={state.t > 27 ? C.curve : C.secant} opacity={0.75} />
                  ))}
                  <text x={120} y={108} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                    V constante
                  </text>
                  {state.t > 27 && (
                    <path d="M104,194 q8,-14 16,0 q8,-16 16,0" fill="none" stroke={C.curve} strokeWidth={2.4} strokeLinecap="round" />
                  )}
                  <rect x={30} y={210} width={180} height={32} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={120} y={230} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
                    {`T = ${num(state.t)} + 273 = ${kelvin(state.t)} K`}
                  </text>

                  <line x1={192} y1={104} x2={266} y2={104} stroke={C.ink} strokeWidth={3} />

                  <rect x={234} y={10} width={232} height={246} rx={12} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={350} y={32} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                    Manómetro
                  </text>
                  <Gauge cx={350} cy={128} p={p} target={TARGET_P} color={solved ? C.tangent : C.derivative} />
                  <rect x={262} y={166} width={176} height={34} rx={9} fill="#fffef7" stroke="#d9d0be" />
                  <text x={350} y={188} textAnchor="middle" fontSize={14} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`P ${plainRelation(p, 2)} atm`}
                  </text>
                  <rect x={262} y={210} width={176} height={32} rx={9} fill={exactP ? `${C.tangent}1c` : "#fffef7"} stroke={exactP ? C.tangent : "#d9d0be"} />
                  <text x={350} y={230} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={exactP ? C.tangent : C.curve}>
                    {exactP ? "2,40 atm exactos ✓" : p < TARGET_P ? "calienta más (meta 2,4)" : "demasiada presión"}
                  </text>

                  <Scale x0={150} y={290} width={220} min={T_MIN} max={T_MAX} step={T_STEP} value={state.t} label="temperatura" unit="°C" color={C.point} onChange={(v) => setState((s) => (s.t === v ? s : { t: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
