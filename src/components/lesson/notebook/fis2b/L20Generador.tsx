"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 4 Inducción electromagnética · 4. Generador de corriente alterna. */

/** Reto: espiras de 100 cm² que giran en un campo de 0,2 T. ε₀ = N·B·S·ω = N · 0,002 · 2π·f.
 *  Para 50 Hz y un pico de 100π ≈ 314 V hacen falta N = 500 espiras. */
export const F_MIN = 10;
export const F_MAX = 100;
export const F_STEP = 10;
export const N_MIN = 100;
export const N_MAX = 1000;
export const N_STEP = 100;

type State = { f: number; n: number; checked: boolean };
const INITIAL: State = { f: F_MIN, n: N_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const fOk = typeof s.f === "number" && Number.isInteger(s.f / F_STEP) && s.f >= F_MIN && s.f <= F_MAX;
  const nOk = typeof s.n === "number" && Number.isInteger(s.n / N_STEP) && s.n >= N_MIN && s.n <= N_MAX;
  return { f: fOk ? (s.f as number) : F_MIN, n: nOk ? (s.n as number) : N_MIN, checked: s.checked === true };
};

/** Tensión de pico (V) con f hercios y n espiras. */
export const peak = (f: number, n: number) => round6(0.004 * Math.PI * f * n);
/** Pico pedido: 100π V. */
export const TARGET = peak(50, 500);

export function checkGenerator(f: number, n: number) {
  if (f !== 50)
    return { ok: false, message: `A ${f} Hz el período es ${plainRelation(1000 / f)} ms. La red da 50 Hz: un ciclo cada 20 ms. ${f < 50 ? "Gira más deprisa" : "Gira más despacio"}.` };
  const p = peak(f, n);
  if (p === TARGET)
    return { ok: true, message: "Conseguido: a 50 Hz, ω = 100π rad/s y ε₀ = N·B·S·ω = 500 · 0,2 · 0,01 · 100π = 100π ≈ 314 V. Su valor eficaz es 100π / √2 ≈ 222 V." };
  return { ok: false, message: `Con ${n} espiras el pico es ${plainRelation(p)} V: ${p < TARGET ? "pon más espiras" : "pon menos espiras"}.` };
}

/** Gráfica del reto: t de 0 a 40 ms entre x = 60 y 440; 1 V = 0,19 px. */
const X0 = 60;
const MS = 9.5;
const Y0 = 120;
const VS = 0.19;

export default function L20Generador() {
  const [state, setState] = useNotebookState("fis2b-20", INITIAL, validate);
  const result = state.checked ? checkGenerator(state.f, state.n) : null;
  const solved = result?.ok === true;
  const p = peak(state.f, state.n);
  const color = solved ? C.tangent : C.secant;
  const curve = Array.from({ length: 401 }, (_, i) => {
    const t = i / 10;
    const v = p * Math.sin(2 * Math.PI * state.f * (t / 1000));
    return `${i ? "L" : "M"}${(X0 + t * MS).toFixed(1)},${(Y0 - v * VS).toFixed(1)}`;
  }).join(" ");

  const pages: NotebookPage[] = [
    {
      title: "Generador de alterna",
      beats: 3,
      tutor: {
        say: ["Una espira que gira en un campo magnético ve cómo su flujo sube y baja sin parar: eso induce una fem alterna."],
        doubts: [{ id: "central", label: "¿Así funcionan las centrales?", message: "Sí: la turbina (de vapor, agua o viento) hace girar el alternador. Suele girar el imán (electroimán) y las bobinas quedan quietas, pero el efecto es el mismo." }],
      },
    },
    {
      title: "Valores eficaces",
      beats: 2,
      tutor: {
        say: ["Los 230 V de un enchufe no son el pico: son el valor eficaz."],
        doubts: [{ id: "raiz", label: "¿Por qué √2?", message: "La potencia depende de V². El promedio de sen² en un ciclo es 1/2, así que la tensión continua equivalente es V₀ / √2." }],
      },
    },
    {
      title: "Diseña el alternador",
      done: solved,
      tutor: {
        say: ["Ajusta la frecuencia de giro y el número de espiras para dar 50 Hz con un pico de 100π ≈ 314 V."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero la frecuencia: un ciclo cada 20 ms. Luego ε₀ = N·B·S·2π·f con B = 0,2 T y S = 0,01 m²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-20" title="Generador de corriente alterna" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ε = N·B·S·ω·sen ωt">Generador de alterna</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una bobina de N espiras gira con velocidad angular ω en un campo B. El ángulo es θ = ωt:</p>
                    <Formula tex="\Phi = B\,S\cos\omega t" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Derivando, la fem inducida es sinusoidal:</p>
                    <Formula tex="\varepsilon = N\,B\,S\,\omega\,\sin\omega t = \varepsilon_0\sin\omega t" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La frecuencia de la tensión es la de giro: f = ω / 2π. El pico crece con N, B, S y ω.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flujo y fem de una espira que gira">
                    <line x1={40} y1={160} x2={450} y2={160} stroke={C.muted} />
                    <line x1={40} y1={40} x2={40} y2={280} stroke={C.muted} />
                    <text x={450} y={176} textAnchor="end" fontSize={11} fill={C.muted}>t</text>
                    <path d={Array.from({ length: 201 }, (_, i) => `${i ? "L" : "M"}${40 + i * 2},${(160 - 90 * Math.cos((i / 100) * 2 * Math.PI)).toFixed(1)}`).join(" ")} fill="none" stroke={C.point} strokeWidth={2} strokeDasharray="5 4" />
                    <text x={60} y={60} fontSize={12} fill={C.point}>Φ</text>
                    {beat >= 1 && <path d={Array.from({ length: 201 }, (_, i) => `${i ? "L" : "M"}${40 + i * 2},${(160 - 90 * Math.sin((i / 100) * 2 * Math.PI)).toFixed(1)}`).join(" ")} fill="none" stroke={C.secant} strokeWidth={2.5} />}
                    {beat >= 1 && <text x={110} y={60} fontSize={12} fill={C.secant}>ε</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; V(ef) = V₀ / √2">Valores eficaces</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El valor eficaz es la tensión continua que daría la misma potencia en una resistencia:</p>
                    <Formula tex="V_{ef} = \dfrac{V_0}{\sqrt 2} \qquad I_{ef} = \dfrac{I_0}{\sqrt 2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la red doméstica europea, 230 V eficaces a 50 Hz: el pico es 230 · √2 ≈ 325 V.</p>
                    <Note tone="blue">Los voltímetros de alterna miden el valor eficaz.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tensión alterna con su pico y su valor eficaz">
                    <line x1={40} y1={160} x2={450} y2={160} stroke={C.muted} />
                    <path d={Array.from({ length: 201 }, (_, i) => `${i ? "L" : "M"}${40 + i * 2},${(160 - 110 * Math.sin((i / 100) * 2 * Math.PI)).toFixed(1)}`).join(" ")} fill="none" stroke={C.secant} strokeWidth={2.5} />
                    <line x1={40} y1={50} x2={450} y2={50} stroke={C.point} strokeDasharray="4 4" />
                    <text x={446} y={44} textAnchor="end" fontSize={12} fill={C.point}>pico; 325 V</text>
                    {beat >= 1 && <line x1={40} y1={82} x2={450} y2={82} stroke={C.derivative} strokeWidth={2} />}
                    {beat >= 1 && <text x={446} y={100} textAnchor="end" fontSize={12} fill={C.derivative}>eficaz; 230 V</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Diseña el alternador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un alternador tiene espiras de 100 cm² que giran en un campo de 0,2 T. Elige la frecuencia de giro y el número de espiras para dar 50 Hz con un pico de 100π ≈ 314 V.</p>
                <p className="nb-caption">Arrastra los puntos de las dos escalas. La gráfica muestra la tensión durante 40 ms.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: frecuencia y espiras del alternador">
                  <defs>
                    <clipPath id="fis2b20-clip">
                      <rect x={X0} y={20} width={40 * MS} height={200} />
                    </clipPath>
                  </defs>
                  <line x1={X0} y1={Y0} x2={X0 + 40 * MS} y2={Y0} stroke={C.muted} />
                  <line x1={X0} y1={20} x2={X0} y2={220} stroke={C.muted} />
                  {[10, 20, 30, 40].map((t) => (
                    <g key={t}>
                      <line x1={X0 + t * MS} y1={Y0 - 4} x2={X0 + t * MS} y2={Y0 + 4} stroke={C.muted} />
                      <text x={X0 + t * MS} y={234} textAnchor="middle" fontSize={10} fill={C.muted}>{`${t} ms`}</text>
                    </g>
                  ))}
                  <line x1={X0} y1={Y0 - TARGET * VS} x2={X0 + 40 * MS} y2={Y0 - TARGET * VS} stroke={C.point} strokeDasharray="4 4" />
                  <line x1={X0} y1={Y0 + TARGET * VS} x2={X0 + 40 * MS} y2={Y0 + TARGET * VS} stroke={C.point} strokeDasharray="4 4" />
                  <text x={X0 - 6} y={Y0 - TARGET * VS + 4} textAnchor="end" fontSize={10} fill={C.point}>314</text>
                  <path d={curve} fill="none" stroke={color} strokeWidth={2.5} clipPath="url(#fis2b20-clip)" />
                  <text x={460} y={16} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`pico ${plainRelation(p, 0)} V`}</text>
                  <Scale x0={180} y={258} width={180} min={F_MIN} max={F_MAX} step={F_STEP} value={state.f} label="frecuencia" unit="Hz" color={C.point} onChange={(v) => setState((s) => (s.f === v ? s : { ...s, f: v, checked: false }))} />
                  <Scale x0={180} y={298} width={180} min={N_MIN} max={N_MAX} step={N_STEP} value={state.n} label="espiras" unit="" color={C.derivative} onChange={(v) => setState((s) => (s.n === v ? s : { ...s, n: v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
