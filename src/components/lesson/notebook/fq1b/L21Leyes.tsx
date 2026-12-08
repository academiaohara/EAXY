"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";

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
  const n = tip(p, 50);
  const t1 = tip(target, 54);
  const t2 = tip(target, 64);
  return (
    <g>
      <path d={`M${cx - 60},${cy} A60,60 0 0 1 ${cx + 60},${cy}`} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map((v) => (
        <text key={v} x={tip(v, 74).x} y={tip(v, 74).y + 4} textAnchor="middle" fontSize={10} fill={C.muted}>
          {v}
        </text>
      ))}
      <line x1={t1.x} y1={t1.y} x2={t2.x} y2={t2.y} stroke={C.ink} strokeWidth={2} strokeDasharray="2 2" />
      <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke={color} strokeWidth={3} />
      <circle cx={cx} cy={cy} r={4} fill={C.ink} />
      <text x={cx} y={cy + 20} textAnchor="middle" fontSize={11} fill={C.muted}>
        atm
      </text>
    </g>
  );
}

/** Gráfica pequeña de una ley: eje y recta o hipérbola. */
function LawPlot({ x, y, kind, title, sub }: { x: number; y: number; kind: "hyper" | "line"; title: string; sub: string }) {
  const w = 120;
  const h = 90;
  const pts = Array.from({ length: 21 }, (_, i) => {
    const u = 0.15 + (i / 20) * 0.85;
    const v = kind === "hyper" ? 0.15 / u : u;
    return `${x + u * w},${y + h - v * h}`;
  }).join(" ");
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + h} stroke={C.muted} />
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={C.muted} />
      <polyline points={pts} fill="none" stroke={C.curve} strokeWidth={2} />
      <text x={x + w / 2} y={y + h + 20} textAnchor="middle" fontSize={13} fill={C.ink}>
        {title}
      </text>
      <text x={x + w / 2} y={y + h + 38} textAnchor="middle" fontSize={11} fill={C.muted}>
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
    <Notebook lessonId="fq1b-21" title="Variables de estado y leyes de los gases" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · P, V, T y n">Variables de estado</PageHeading>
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
                    {[
                      { c: 100, label: "agua hierve" },
                      { c: 0, label: "hielo funde" },
                      { c: -273, label: "cero absoluto" },
                    ].map((m) => {
                      const yy = 60 + ((100 - m.c) / 373) * 200;
                      return (
                        <g key={m.c}>
                          <line x1={150} x2={330} y1={yy} y2={yy} stroke={C.muted} strokeDasharray="3 3" />
                          <text x={140} y={yy + 4} textAnchor="end" fontSize={13} fill={C.ink}>
                            {`${String(m.c).replace("-", "−")} °C`}
                          </text>
                          {beat >= 1 && (
                            <text x={340} y={yy + 4} fontSize={13} fill={C.derivative}>
                              {`${m.c + 273} K`}
                            </text>
                          )}
                          <text x={240} y={yy - 6} textAnchor="middle" fontSize={11} fill={C.muted}>
                            {m.label}
                          </text>
                        </g>
                      );
                    })}
                    <line x1={150} x2={150} y1={50} y2={270} stroke={C.ink} strokeWidth={2} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dos variables fijas">Las tres leyes</PageHeading>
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
                    <LawPlot x={30} y={70} kind="hyper" title="P frente a V" sub="Boyle" />
                    {beat >= 1 && <LawPlot x={180} y={70} kind="line" title="V frente a T" sub="Charles" />}
                    {beat >= 2 && <LawPlot x={330} y={70} kind="line" title="P frente a T" sub="Gay-Lussac" />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Calienta el depósito</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un depósito rígido de gas está a 2,0 atm y 27 °C. ¿Hasta qué temperatura hay que calentarlo para que la presión sea 2,4 atm?</p>
                <p className="nb-caption">Arrastra el punto de la escala de temperatura. La aguja del manómetro sigue la presión; la raya discontinua marca 2,4 atm.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: temperatura del depósito para llegar a 2,4 atmósferas">
                  <rect x={60} y={70} width={150} height={150} rx={18} fill={`${C.curve}${state.t > 27 ? "33" : "18"}`} stroke={C.ink} strokeWidth={2} />
                  <text x={135} y={150} textAnchor="middle" fontSize={14} fill={C.ink}>
                    V constante
                  </text>
                  <line x1={210} y1={110} x2={270} y2={110} stroke={C.ink} strokeWidth={3} />
                  <Gauge cx={340} cy={140} p={p} target={TARGET_P} color={solved ? C.tangent : C.derivative} />
                  <text x={340} y={195} textAnchor="middle" fontSize={14} fill={solved ? C.tangent : C.ink}>
                    {`P ${plainRelation(p, 2)} atm`}
                  </text>
                  <text x={135} y={245} textAnchor="middle" fontSize={13} fill={C.muted}>
                    {`T = ${num(state.t)} + 273 = ${kelvin(state.t)} K`}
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
