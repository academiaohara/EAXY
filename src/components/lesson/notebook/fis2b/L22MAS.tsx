"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { curvePath } from "./ondas";

/** Física 2.º Bachillerato · 5 Movimiento ondulatorio · 1. Movimiento armónico simple. */

/** Reto: encajar x = A·sen(2π·f·t + φ₀) con la gráfica dada: A = 4 cm, f = 0,5 Hz (T = 2 s), φ₀ = 90° (empieza en el extremo). */
export const GOAL = { a: 4, f: 0.5, p: 90 };

type State = { a: number; f: number; p: number; checked: boolean };
const INITIAL: State = { a: 1, f: 0.25, p: 0, checked: false };
const inRange = (v: unknown, min: number, max: number, step: number) => typeof v === "number" && Number.isInteger(v / step) && v >= min && v <= max;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    a: inRange(s.a, 1, 6, 1) ? (s.a as number) : INITIAL.a,
    f: inRange(s.f, 0.25, 1.5, 0.25) ? (s.f as number) : INITIAL.f,
    p: inRange(s.p, 0, 315, 45) ? (s.p as number) : INITIAL.p,
    checked: s.checked === true,
  };
};

/** Elongación (cm) en el instante t (s). */
export const elongation = (a: number, f: number, p: number, t: number) => a * Math.sin(2 * Math.PI * f * t + (p * Math.PI) / 180);

export function checkMAS(a: number, f: number, p: number) {
  if (a !== GOAL.a) return { ok: false, message: `La amplitud es la elongación máxima: la gráfica llega a 4 cm y la tuya a ${a} cm.` };
  if (f !== GOAL.f) return { ok: false, message: `Con f = ${num(f)} Hz el período es ${num(1 / f)} s. En la gráfica, una oscilación completa dura 2 s.` };
  if (p !== GOAL.p) return { ok: false, message: `Amplitud y período bien. Con φ₀ = ${p}° la curva empieza en x = ${num(elongation(a, f, p, 0))} cm; la dada empieza en el extremo, x = 4 cm.` };
  return { ok: true, message: "Conseguido: x = 4·sen(π·t + π/2) cm. A = 4 cm, ω = 2π·0,5 = π rad/s y φ₀ = 90° = π/2 rad: en t = 0 el oscilador está en el extremo positivo." };
}

/** Gráfica del reto: t de 0 a 4 s entre x = 60 y 440; 1 cm = 12 px alrededor de y = 110. */
const X0 = 60;
const PS = 95;
const Y0 = 110;
const CM = 12;

export default function L22MAS() {
  const [state, setState] = useNotebookState("fis2b-22", INITIAL, validate);
  const result = state.checked ? checkMAS(state.a, state.f, state.p) : null;
  const solved = result?.ok === true;
  const toX = (t: number) => X0 + t * PS;
  const toY = (v: number) => Y0 - v * CM;
  const goal = curvePath((t) => elongation(GOAL.a, GOAL.f, GOAL.p, t), 0, 4, toX, toY);
  const mine = curvePath((t) => elongation(state.a, state.f, state.p, t), 0, 4, toX, toY);
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Movimiento armónico simple",
      beats: 3,
      tutor: {
        say: ["Un MAS es la proyección de un movimiento circular uniforme sobre un diámetro."],
        doubts: [{ id: "seno", label: "¿Seno o coseno?", message: "Da igual: cos(ωt) = sen(ωt + π/2). Lo que cambia es la fase inicial φ₀." }],
      },
    },
    {
      title: "Velocidad y aceleración",
      beats: 2,
      tutor: {
        say: ["Derivando la posición se obtienen la velocidad y la aceleración."],
        doubts: [{ id: "signo", label: "¿Por qué a = −ω²·x?", message: "Es la marca del MAS: la aceleración es proporcional al desplazamiento y siempre apunta hacia el centro." }],
      },
    },
    {
      title: "Encaja la gráfica",
      done: solved,
      tutor: {
        say: ["Ajusta amplitud, frecuencia y fase inicial hasta que tu curva tape la gráfica discontinua."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Lee en la gráfica la altura máxima, cuánto dura una oscilación y dónde está el oscilador en t = 0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-22" title="Movimiento armónico simple" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; x = A·sen(ωt + φ₀)">Movimiento armónico simple</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuerpo oscila alrededor de su posición de equilibrio y su elongación sigue una función seno:</p>
                    <Formula tex="x(t) = A\,\sin(\omega t + \varphi_0)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>A es la amplitud; ω, la frecuencia angular; φ₀, la fase inicial, que fija dónde empieza.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\omega = 2\pi f = \dfrac{2\pi}{T}" />
                    <p>T es el período, el tiempo de una oscilación completa.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica de la elongación frente al tiempo">
                    <line x1={50} y1={160} x2={450} y2={160} stroke={C.muted} />
                    <line x1={50} y1={40} x2={50} y2={280} stroke={C.muted} />
                    <text x={448} y={178} textAnchor="end" fontSize={11} fill={C.muted}>t</text>
                    <text x={58} y={46} fontSize={11} fill={C.muted}>x</text>
                    <path d={curvePath((t) => 90 * Math.sin(2 * Math.PI * t), 0, 2, (t) => 50 + t * 190, (v) => 160 - v)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                    {beat >= 1 && <line x1={97} y1={70} x2={97} y2={160} stroke={C.point} strokeWidth={2} />}
                    {beat >= 1 && <text x={104} y={120} fontSize={12} fill={C.point}>A</text>}
                    {beat >= 2 && <line x1={50} y1={262} x2={240} y2={262} stroke={C.derivative} strokeWidth={2} />}
                    {beat >= 2 && <text x={145} y={282} textAnchor="middle" fontSize={12} fill={C.derivative}>T</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; v y a">Velocidad y aceleración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = A\,\omega\cos(\omega t + \varphi_0) \qquad a = -\omega^2\,x" />
                    <p>La velocidad es máxima, A·ω, en el centro, y nula en los extremos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La aceleración es máxima, A·ω², en los extremos, y nula en el centro.</p>
                    <Note tone="blue">Toda fuerza recuperadora F = −k·x produce un MAS con ω = √(k / m).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Oscilador en el centro y en un extremo, con su velocidad y su aceleración">
                    <line x1={60} y1={160} x2={420} y2={160} stroke={C.muted} />
                    {[100, 240, 380].map((x) => <line key={x} x1={x} y1={150} x2={x} y2={170} stroke={C.muted} />)}
                    <text x={100} y={190} textAnchor="middle" fontSize={11} fill={C.muted}>−A</text>
                    <text x={240} y={190} textAnchor="middle" fontSize={11} fill={C.muted}>0</text>
                    <text x={380} y={190} textAnchor="middle" fontSize={11} fill={C.muted}>A</text>
                    <circle cx={240} cy={160} r={12} fill={`${C.point}33`} stroke={C.point} strokeWidth={2} />
                    <path d="M240,130 H320 M312,124 L320,130 L312,136" fill="none" stroke={C.secant} strokeWidth={2.5} />
                    <text x={280} y={122} textAnchor="middle" fontSize={12} fill={C.secant}>v máxima</text>
                    {beat >= 1 && <circle cx={380} cy={160} r={12} fill={`${C.point}33`} stroke={C.point} strokeWidth={2} />}
                    {beat >= 1 && <path d="M380,220 H300 M308,214 L300,220 L308,226" fill="none" stroke={C.derivative} strokeWidth={2.5} />}
                    {beat >= 1 && <text x={340} y={244} textAnchor="middle" fontSize={12} fill={C.derivative}>a máxima</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Encaja la gráfica</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La gráfica discontinua es la elongación de un oscilador durante 4 s. Ajusta la amplitud, la frecuencia y la fase inicial de x = A·sen(2π·f·t + φ₀) hasta que tu curva la tape.</p>
                <p className="nb-caption">Arrastra los puntos de las tres escalas. El eje vertical está en centímetros.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: amplitud, frecuencia y fase que encajan la gráfica">
                  <line x1={X0} y1={Y0} x2={toX(4)} y2={Y0} stroke={C.muted} />
                  <line x1={X0} y1={Y0 - 6 * CM - 6} x2={X0} y2={Y0 + 6 * CM + 6} stroke={C.muted} />
                  {[-6, -4, -2, 2, 4, 6].map((v) => (
                    <g key={v}>
                      <line x1={X0 - 4} y1={toY(v)} x2={X0 + 4} y2={toY(v)} stroke={C.muted} />
                      <text x={X0 - 8} y={toY(v) + 4} textAnchor="end" fontSize={10} fill={C.muted}>{v}</text>
                    </g>
                  ))}
                  {[1, 2, 3, 4].map((t) => (
                    <text key={t} x={toX(t)} y={Y0 + 6 * CM + 20} textAnchor="middle" fontSize={10} fill={C.muted}>{`${t} s`}</text>
                  ))}
                  <path d={goal} fill="none" stroke={C.muted} strokeWidth={3} strokeDasharray="6 5" />
                  <path d={mine} fill="none" stroke={solved ? C.tangent : C.secant} strokeWidth={2.5} />
                  <Scale x0={180} y={232} width={180} min={1} max={6} step={1} value={state.a} label="amplitud" unit="cm" color={C.point} onChange={(v) => state.a !== v && set({ a: v })} />
                  <Scale x0={180} y={266} width={180} min={0.25} max={1.5} step={0.25} value={state.f} label="frecuencia" unit="Hz" color={C.derivative} onChange={(v) => state.f !== v && set({ f: v })} />
                  <Scale x0={180} y={300} width={180} min={0} max={315} step={45} value={state.p} label="fase inicial" unit="°" color={C.secant} onChange={(v) => state.p !== v && set({ p: v })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
