"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { Arrow } from "../fq2/fuerzas";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";

/** Física 2.º Bachillerato · 5 Movimiento ondulatorio · 3. Péndulo simple. */

/** Reto (g = 9,8 m/s²): longitud para un período de 2 s → L = g·T² / (4π²) ≈ 0,99 m; con la escala, 1 m (T ≈ 2,0 s). */
export const G = 9.8;
export const L_MIN = 0.25;
export const L_MAX = 2;
export const L_STEP = 0.25;

type State = { l: number; checked: boolean };
const INITIAL: State = { l: L_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.l === "number" && Number.isInteger(s.l / L_STEP) && s.l >= L_MIN && s.l <= L_MAX;
  return { l: ok ? (s.l as number) : L_MIN, checked: s.checked === true };
};

/** Período (s) de un péndulo de longitud l (m). */
export const pendulumPeriod = (l: number) => round6(2 * Math.PI * Math.sqrt(l / G));

export function checkPendulum(l: number) {
  const t = pendulumPeriod(l);
  if (Math.round(t * 10) === 20)
    return { ok: true, message: "Conseguido: con 1 m, T = 2π·√(1 / 9,8) ≈ 2,0 s. Cada oscilación completa dura 2 s: el péndulo «bate segundos» en cada ida o vuelta." };
  return { ok: false, message: `Con ${num(l)} m, T ${plainRelation(t)} s: ${t < 2 ? "alarga el hilo" : "acórtalo"}.` };
}

const PX = 110;

export default function L24Pendulo() {
  const [state, setState] = useNotebookState("fis2b-24", INITIAL, validate);
  const result = state.checked ? checkPendulum(state.l) : null;
  const solved = result?.ok === true;
  const t = pendulumPeriod(state.l);
  const len = state.l * PX;
  const ang = (12 * Math.PI) / 180;
  const bx = 240 + len * Math.sin(ang);
  const by = 30 + len * Math.cos(ang);
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Péndulo simple",
      beats: 3,
      tutor: {
        say: ["Para ángulos pequeños, la componente del peso que lo devuelve al centro es casi proporcional al desplazamiento: es un MAS."],
        doubts: [{ id: "pequeno", label: "¿Qué es un ángulo pequeño?", message: "Menos de unos 10–15°. Ahí sen θ ≈ θ (en radianes) con un error menor del 1 %." }],
      },
    },
    {
      title: "Medir g con un péndulo",
      beats: 2,
      tutor: {
        say: ["Como el período no depende de la masa ni de la amplitud, el péndulo sirve para medir g."],
        doubts: [{ id: "varias", label: "¿Por qué medir varias oscilaciones?", message: "Al cronometrar 10 o 20 oscilaciones y dividir, el error de reacción al pulsar el cronómetro se reparte entre todas." }],
      },
    },
    {
      title: "Un péndulo de 2 s",
      done: solved,
      tutor: {
        say: ["Elige la longitud del hilo para que el período sea 2 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "T = 2π·√(L / g): despeja L = g·T² / (4π²), con g = 9,8 m/s²." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-24" title="Péndulo simple" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; T = 2π·√(L / g)">Péndulo simple</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una masa colgada de un hilo de longitud L. Separada un ángulo θ, la componente tangencial del peso la devuelve al centro:</p>
                    <Formula tex="F = -m\,g\sin\theta \approx -\dfrac{m\,g}{L}\,x" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es una fuerza recuperadora con k = m·g / L. Por tanto:</p>
                    <Formula tex="T = 2\pi\sqrt{\dfrac{L}{g}}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El período no depende de la masa ni de la amplitud, si esta es pequeña.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Péndulo separado un ángulo con su peso descompuesto">
                    <line x1={180} y1={30} x2={300} y2={30} stroke={C.ink} strokeWidth={3} />
                    <line x1={240} y1={30} x2={240} y2={250} stroke={C.muted} strokeDasharray="4 4" />
                    <line x1={240} y1={30} x2={315} y2={226} stroke={C.ink} strokeWidth={2} />
                    <circle cx={315} cy={226} r={14} fill={`${C.point}33`} stroke={C.point} strokeWidth={2} />
                    <text x={252} y={80} fontSize={12} fill={C.muted}>θ</text>
                    <Arrow x1={315} y1={242} x2={315} y2={300} color={C.curve} label="m·g" labelSide="right" width={2} />
                    <Arrow x1={302} y1={232} x2={262} y2={248} color={C.derivative} label="m·g·sen θ" labelSide="below" width={2.5} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; g = 4π²·L / T²">Medir g con un péndulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se miden L y el tiempo de varias oscilaciones, y se despeja:</p>
                    <Formula tex="g = \dfrac{4\pi^2 L}{T^2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Midiendo T para varias longitudes, la gráfica de T² frente a L es una recta de pendiente 4π² / g.</p>
                    <Note tone="blue">Así se midió con precisión la gravedad en distintos lugares de la Tierra.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta de T al cuadrado frente a la longitud">
                    <line x1={60} y1={260} x2={440} y2={260} stroke={C.muted} />
                    <line x1={60} y1={40} x2={60} y2={260} stroke={C.muted} />
                    <text x={440} y={280} textAnchor="end" fontSize={12} fill={C.muted}>L (m)</text>
                    <text x={68} y={48} fontSize={12} fill={C.muted}>T² (s²)</text>
                    {beat >= 1 && <line x1={60} y1={260} x2={420} y2={60} stroke={C.secant} strokeWidth={2} />}
                    {[0.5, 1, 1.5, 2].map((l) => (
                      <circle key={l} cx={60 + l * 180} cy={260 - ((4 * Math.PI * Math.PI * l) / G) * 25} r={5} fill={C.point} />
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Un péndulo de 2 s</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Elige la longitud del hilo para que el péndulo tenga un período de 2 s (g = 9,8 m/s²).</p>
                <p className="nb-caption">Arrastra el punto de la escala de longitud.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: longitud del péndulo para un período de 2 s">
                  <line x1={180} y1={30} x2={300} y2={30} stroke={C.ink} strokeWidth={3} />
                  <line x1={240} y1={30} x2={bx} y2={by} stroke={C.ink} strokeWidth={2} />
                  <path d={`M${240 - len * Math.sin(ang)},${by} A${len},${len} 0 0 0 ${bx},${by}`} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                  <circle cx={bx} cy={by} r={12} fill={`${color}33`} stroke={color} strokeWidth={2} />
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`T ${plainRelation(t)} s`}</text>
                  <Scale x0={180} y={300} width={180} min={L_MIN} max={L_MAX} step={L_STEP} value={state.l} label="longitud" unit="m" color={C.point} onChange={(n) => setState((s) => (s.l === n ? s : { l: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
