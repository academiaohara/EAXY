"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { curvePath } from "./ondas";

/** Física 2.º Bachillerato · 5 Movimiento ondulatorio · 5. Interferencia y difracción. */

/** Reto: dos focos en fase separados 20 cm emiten ondas de λ = 4 cm. Con P entre ellos a x cm de S₁, Δ = |20 − 2x|.
 *  Mínimo con Δ = λ/2 = 2 cm: x = 9 u 11 cm. */
export const D = 20;
export const LAMBDA = 4;
export const X_MIN = 2;
export const X_MAX = 18;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: X_MIN, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x) && s.x >= X_MIN && s.x <= X_MAX;
  return { x: ok ? (s.x as number) : X_MIN, checked: s.checked === true };
};

/** Diferencia de caminos (cm) con P a x cm de S₁. */
export const pathDiff = (x: number) => Math.abs(D - 2 * x);
/** Amplitud resultante, en unidades de la amplitud de cada foco (de 0 a 2). */
export const resultant = (x: number) => Math.round(2 * Math.abs(Math.cos((Math.PI * pathDiff(x)) / LAMBDA)) * 1e6) / 1e6;

export function checkMinimum(x: number) {
  const d = pathDiff(x);
  const a = resultant(x);
  if (d === LAMBDA / 2)
    return { ok: true, message: `Conseguido: en x = ${x} cm, d₁ = ${x} cm y d₂ = ${D - x} cm. Δ = 2 cm = λ/2: las ondas llegan en oposición de fase y se anulan.` };
  if (a === 0) return { ok: false, message: `Es un mínimo, pero de otro orden: Δ = ${d} cm = ${d / 2}·λ/2. Busca el de Δ = λ/2, el más cercano al centro.` };
  if (a === 2) return { ok: false, message: `Δ = ${d} cm = ${d / LAMBDA}·λ: las ondas llegan en fase y se refuerzan. Es un máximo.` };
  return { ok: false, message: `Δ = ${d} cm: ni en fase ni en oposición. Sigue moviendo P.` };
}

/** Dibujo del reto: 1 cm = 18 px; S₁ en x = 60. */
const S1 = 60;
const PX = 18;
const Y = 150;

export default function L26Interferencia() {
  const [state, setState] = useNotebookState("fis2b-26", INITIAL, validate);
  const result = state.checked ? checkMinimum(state.x) : null;
  const solved = result?.ok === true;
  const a = resultant(state.x);
  const px = S1 + state.x * PX;
  const color = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Interferencia",
      beats: 3,
      tutor: {
        say: ["Cuando dos ondas coinciden en un punto, sus elongaciones se suman: es el principio de superposición."],
        doubts: [{ id: "energia", label: "¿Dónde va la energía de los mínimos?", message: "No se pierde: se redistribuye. Lo que falta en los mínimos aparece de más en los máximos." }],
      },
    },
    {
      title: "Difracción",
      beats: 2,
      tutor: {
        say: ["Una onda que pasa por una rendija estrecha se abre en abanico: es la difracción."],
        doubts: [{ id: "luz", label: "¿Por qué no vemos difractarse la luz?", message: "Porque su λ es de medio micrómetro: solo se nota con rendijas finísimas. El sonido, con λ de metros, rodea puertas y esquinas sin problema." }],
      },
    },
    {
      title: "Busca el silencio",
      done: solved,
      tutor: {
        say: ["Mueve P entre los dos focos hasta el mínimo con diferencia de caminos λ/2."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Δ = d₂ − d₁ = (20 − x) − x. Necesitas Δ = 2 cm." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-26" title="Interferencia y difracción" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Δ = n·λ o (2n + 1)·λ/2">Interferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos focos en fase emiten ondas iguales. En un punto a distancias d₁ y d₂, lo que importa es la diferencia de caminos Δ = d₂ − d₁.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Constructiva:</strong> si Δ es un número entero de longitudes de onda, llegan en fase y la amplitud se duplica.</p>
                    <Formula tex="\Delta = n\,\lambda" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Destructiva:</strong> si Δ es un número impar de semilongitudes de onda, llegan en oposición y se anulan.</p>
                    <Formula tex="\Delta = (2n+1)\,\dfrac{\lambda}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de dos ondas en fase y en oposición">
                    <line x1={120} y1={280} x2={280} y2={210} stroke={C.point} strokeWidth={1.5} />
                    <line x1={360} y1={280} x2={280} y2={210} stroke={C.curve} strokeWidth={1.5} />
                    <text x={190} y={236} textAnchor="end" fontSize={12} fill={C.point}>d₁</text>
                    <text x={330} y={236} fontSize={12} fill={C.curve}>d₂</text>
                    <circle cx={120} cy={280} r={6} fill={C.point} />
                    <circle cx={360} cy={280} r={6} fill={C.curve} />
                    <circle cx={280} cy={210} r={4} fill={C.ink} />
                    <text x={120} y={302} textAnchor="middle" fontSize={11} fill={C.point}>S₁</text>
                    <text x={360} y={302} textAnchor="middle" fontSize={11} fill={C.curve}>S₂</text>
                    <text x={280} y={200} textAnchor="middle" fontSize={12} fill={C.ink}>P</text>
                    {beat >= 1 && (
                      <g>
                        <path d={curvePath((x) => Math.sin(x / 20), 0, 180, (x) => 40 + x, (v) => 90 - 20 * v)} fill="none" stroke={C.muted} strokeWidth={1.5} />
                        <path d={curvePath((x) => 2 * Math.sin(x / 20), 0, 180, (x) => 40 + x, (v) => 90 - 20 * v)} fill="none" stroke={C.secant} strokeWidth={2.5} />
                        <text x={130} y={160} textAnchor="middle" fontSize={12} fill={C.secant}>en fase: se suman</text>
                      </g>
                    )}
                    {beat >= 2 && (
                      <g>
                        <path d={curvePath((x) => Math.sin(x / 20), 0, 180, (x) => 260 + x, (v) => 90 - 20 * v)} fill="none" stroke={C.muted} strokeWidth={1.5} />
                        <path d={curvePath((x) => -Math.sin(x / 20), 0, 180, (x) => 260 + x, (v) => 90 - 20 * v)} fill="none" stroke={C.muted} strokeWidth={1.5} strokeDasharray="4 3" />
                        <line x1={260} y1={90} x2={440} y2={90} stroke={C.curve} strokeWidth={2.5} />
                        <text x={350} y={160} textAnchor="middle" fontSize={12} fill={C.curve}>en oposición: se anulan</text>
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
              <PageHeading eyebrow="Explicar; rendija del orden de λ">Difracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Por el principio de Huygens, cada punto de un frente de onda actúa como un foco de ondas secundarias.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si una abertura u obstáculo tiene un tamaño parecido a λ, la onda se curva y se extiende detrás de él.</p>
                    <Note tone="blue">La interferencia y la difracción son las pruebas de que algo es una onda.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Frentes de onda planos que atraviesan una rendija y salen circulares">
                    {[60, 100, 140, 180].map((x) => <line key={x} x1={x} y1={50} x2={x} y2={270} stroke={C.secant} strokeWidth={2} />)}
                    <line x1={220} y1={30} x2={220} y2={145} stroke={C.ink} strokeWidth={6} />
                    <line x1={220} y1={175} x2={220} y2={290} stroke={C.ink} strokeWidth={6} />
                    {beat >= 1 && [40, 80, 120, 160, 200].map((r) => <path key={r} d={`M220,${160 - r} A${r},${r} 0 0 1 220,${160 + r}`} fill="none" stroke={C.secant} strokeWidth={2} />)}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Busca el silencio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Dos focos en fase, separados 20 cm, emiten ondas de λ = 4 cm. Mueve el punto P entre ellos hasta un mínimo con diferencia de caminos λ/2.</p>
                <p className="nb-caption">Arrastra el punto de la escala. Los arcos son las crestas de cada foco; la barra vertical, la amplitud en P.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: punto entre dos focos con interferencia destructiva">
                  <defs>
                    <clipPath id="fis2b26-clip">
                      <rect x={40} y={50} width={400} height={200} />
                    </clipPath>
                  </defs>
                  <g clipPath="url(#fis2b26-clip)" fill="none" strokeWidth={1.2}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <g key={n}>
                        <circle cx={S1} cy={Y} r={n * LAMBDA * PX} stroke={C.secant} opacity={0.5} />
                        <circle cx={S1 + D * PX} cy={Y} r={n * LAMBDA * PX} stroke={C.curve} opacity={0.5} />
                      </g>
                    ))}
                  </g>
                  <line x1={S1} y1={Y} x2={S1 + D * PX} y2={Y} stroke={C.muted} strokeDasharray="3 3" />
                  <circle cx={S1} cy={Y} r={7} fill={C.secant} />
                  <circle cx={S1 + D * PX} cy={Y} r={7} fill={C.curve} />
                  <text x={S1} y={Y + 24} textAnchor="middle" fontSize={11} fill={C.secant}>S₁</text>
                  <text x={S1 + D * PX} y={Y + 24} textAnchor="middle" fontSize={11} fill={C.curve}>S₂</text>
                  <rect x={px - 5} y={Y - a * 40} width={10} height={a * 80} fill={`${color}55`} stroke={color} />
                  <circle cx={px} cy={Y} r={5} fill={color} />
                  <text x={px} y={Y + 96} textAnchor="middle" fontSize={12} fill={color}>P</text>
                  <text x={460} y={24} textAnchor="end" fontSize={13} fill={solved ? C.tangent : C.ink}>{`d₁ = ${state.x} cm; d₂ = ${D - state.x} cm; Δ = ${pathDiff(state.x)} cm`}</text>
                  <Scale x0={180} y={290} width={180} min={X_MIN} max={X_MAX} step={1} value={state.x} label="P a" unit="cm de S₁" color={C.point} onChange={(n) => setState((s) => (s.x === n ? s : { x: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
