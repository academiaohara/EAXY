"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";
import { plainRelation } from "../format";
import { round6 } from "./gravedad";
import { Ray } from "./optica";

/** Física 2.º Bachillerato · 7 Óptica · 2. Reflexión, refracción y reflexión total. */

/** Reto: piscina de 1 m con agua (n = 1,33); una moneda a 0,86 m del punto donde el láser entra.
 *  sen 60° = 1,33·sen θr → θr ≈ 40,6° → 1 m · tan θr ≈ 0,86 m. */
export const N_WATER = 1.33;
export const DEPTH = 1;
export const COIN = 0.86;
export const TOLERANCE = 0.03;
export const A_MAX = 80;
export const A_STEP = 5;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.a === "number" && Number.isInteger(s.a / A_STEP) && s.a >= 0 && s.a <= A_MAX;
  return { a: ok ? (s.a as number) : 0, checked: s.checked === true };
};

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

/** Ángulo de refracción (°) en el agua para un ángulo de incidencia (°) desde el aire. */
export const refracted = (a: number) => round6(deg(Math.asin(Math.sin(rad(a)) / N_WATER)));
/** Distancia horizontal (m) a la que el rayo llega al fondo. */
export const landing = (a: number) => round6(DEPTH * Math.tan(rad(refracted(a))));
/** Ángulo límite (°) del paso de un medio n1 a otro n2 < n1. */
export const criticalAngle = (n1: number, n2: number) => round6(deg(Math.asin(n2 / n1)));

export function checkCoin(a: number) {
  const d = landing(a);
  if (Math.abs(d - COIN) <= TOLERANCE)
    return { ok: true, message: `Conseguido: sen 60° = 1,33·sen θr → θr ${plainRelation(refracted(a))}°, y el rayo avanza 1 m · tan θr ${plainRelation(d)} m bajo el agua.` };
  return { ok: false, message: `Con ${num(a)}°, el rayo se refracta a ${plainRelation(refracted(a))}° y llega a ${plainRelation(d)} m: ${d < COIN ? "inclina más el láser" : "ponlo más vertical"}.` };
}

/** Dibujo del reto: superficie en y = 120, fondo en y = 280 (1 m = 160 px); el láser entra en x = 120. */
const SY = 120;
const BY = 280;
const M = 160;
const EX = 120;

export default function L33Refraccion() {
  const [state, setState] = useNotebookState("fis2b-33", INITIAL, validate);
  const result = state.checked ? checkCoin(state.a) : null;
  const solved = result?.ok === true;
  const r = refracted(state.a);
  const hitX = EX + landing(state.a) * M;
  const inc: [number, number] = [EX - 110 * Math.sin(rad(state.a)), SY - 110 * Math.cos(rad(state.a))];
  const color = solved ? C.tangent : C.curve;

  const pages: NotebookPage[] = [
    {
      title: "Reflexión y refracción",
      beats: 3,
      tutor: {
        say: ["Cuando la luz llega a la frontera entre dos medios, una parte rebota y otra pasa al segundo medio cambiando de dirección."],
        doubts: [{ id: "porque", label: "¿Por qué se desvía?", message: "Porque cambia de velocidad. El frente de onda que entra antes se frena antes y el frente gira, como un coche que mete una rueda en la arena." }],
      },
    },
    {
      title: "Reflexión total",
      beats: 3,
      tutor: {
        say: ["Al pasar a un medio de índice menor, el rayo se aleja de la normal. Llega un ángulo en el que ya no puede salir."],
        doubts: [{ id: "fibra", label: "¿Cómo funciona la fibra óptica?", message: "Un núcleo de vidrio de índice mayor que su revestimiento: la luz rebota en la pared con ángulos mayores que el límite y no se escapa en kilómetros." }],
      },
    },
    {
      title: "Alcanza la moneda",
      done: solved,
      tutor: {
        say: ["Gira el láser para que el rayo refractado llegue a la moneda del fondo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero, el ángulo de refracción que pide la geometría: tan θr = 0,86 / 1. Después, Snell: sen θi = 1,33·sen θr." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fis2b-33" title="Reflexión, refracción y reflexión total" level="Física; 2.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; n₁·sen θ₁ = n₂·sen θ₂">Reflexión y refracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Reflexión</strong>: el rayo rebota con el mismo ángulo respecto a la normal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>índice de refracción</strong> compara la velocidad de la luz en el vacío con la del medio:</p>
                    <Formula tex="n = \dfrac{c}{v}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Refracción</strong>: el rayo que pasa cumple la ley de Snell. Al entrar en un medio de mayor n se acerca a la normal.</p>
                    <Formula tex="n_1\sin\theta_1 = n_2\sin\theta_2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayo incidente, reflejado y refractado en la superficie del agua">
                    <rect x={20} y={160} width={440} height={140} fill={`${C.secant}18`} />
                    <line x1={20} y1={160} x2={460} y2={160} stroke={C.secant} strokeWidth={2} />
                    <line x1={240} y1={40} x2={240} y2={290} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={40} y={150} fontSize={12} fill={C.ink}>aire; n₁ = 1</text>
                    <text x={40} y={290} fontSize={12} fill={C.ink}>agua; n₂ = 1,33</text>
                    <Ray points={[[240 - 120 * Math.sin(rad(50)), 160 - 120 * Math.cos(rad(50))], [240, 160]]} color={C.curve} width={2.5} />
                    {beat >= 0 && <Ray points={[[240, 160], [240 + 120 * Math.sin(rad(50)), 160 - 120 * Math.cos(rad(50))]]} color={C.curve} width={1.5} dashed />}
                    {beat >= 2 && <Ray points={[[240, 160], [240 + 130 * Math.sin(rad(refracted(50))), 160 + 130 * Math.cos(rad(refracted(50)))]]} color={C.curve} width={2.5} />}
                    <text x={212} y={110} fontSize={12} fill={C.ink}>θ₁</text>
                    {beat >= 2 && <text x={252} y={226} fontSize={12} fill={C.ink}>θ₂</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const thc = criticalAngle(N_WATER, 1);
          return (
            <>
              <PageHeading eyebrow="Explicar; sen θL = n₂ / n₁">Reflexión total</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Del agua al aire, el rayo refractado sale más inclinado que el incidente.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>ángulo límite</strong> es el de incidencia que da un refractado de 90°:</p>
                    <Formula tex="\sin\theta_L = \dfrac{n_2}{n_1} = \dfrac{1}{1{,}33} \;\Rightarrow\; \theta_L \approx 48{,}8^\circ" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Por encima de θL no hay refracción: toda la luz se refleja. Es la <strong>reflexión total</strong>.</p>
                    <Note tone="blue">Solo ocurre al pasar a un medio de índice menor.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres rayos desde el agua: refractado, rasante y reflejado totalmente">
                    <rect x={20} y={120} width={440} height={180} fill={`${C.secant}18`} />
                    <line x1={20} y1={120} x2={460} y2={120} stroke={C.secant} strokeWidth={2} />
                    <circle cx={100} cy={270} r={5} fill={C.point} />
                    {[
                      { a: 30, at: 0, c: C.point },
                      { a: thc, at: 1, c: C.curve },
                      { a: 62, at: 2, c: C.derivative },
                    ].map(({ a, at, c }) => {
                      if (beat < at) return null;
                      const hx = 100 + 150 * Math.tan(rad(a));
                      const out = a < thc - 0.01 ? Math.asin(N_WATER * Math.sin(rad(a))) : null;
                      return (
                        <g key={a}>
                          <Ray points={[[100, 270], [hx, 120]]} color={c} width={2} />
                          {out !== null && <Ray points={[[hx, 120], [hx + 90 * Math.sin(out), 120 - 90 * Math.cos(out)]]} color={c} width={2} />}
                          {out === null && at === 1 && <Ray points={[[hx, 120], [hx + 100, 120]]} color={c} width={2} />}
                          {at === 2 && <Ray points={[[hx, 120], [Math.min(hx + 150 * Math.tan(rad(a)), 458), 120 + (Math.min(hx + 150 * Math.tan(rad(a)), 458) - hx) / Math.tan(rad(a))]]} color={c} width={2} />}
                        </g>
                      );
                    })}
                    {beat >= 1 && <text x={300} y={108} fontSize={11} fill={C.curve}>sale rasante: θL</text>}
                    {beat >= 2 && <text x={360} y={200} fontSize={11} fill={C.derivative}>reflexión total</text>}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Alcanza la moneda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una piscina tiene 1 m de agua (n = 1,33). El láser entra siempre por el mismo punto de la superficie; la moneda está en el fondo a 0,86 m en horizontal. Elige el ángulo de incidencia.</p>
                <p className="nb-caption">Arrastra el punto de la escala del ángulo, medido desde la normal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo del láser para alcanzar la moneda">
                  <rect x={20} y={SY} width={440} height={BY - SY} fill={`${C.secant}18`} />
                  <line x1={20} y1={SY} x2={460} y2={SY} stroke={C.secant} strokeWidth={2} />
                  <line x1={20} y1={BY} x2={460} y2={BY} stroke={C.ink} strokeWidth={2} />
                  <line x1={EX} y1={SY - 100} x2={EX} y2={BY} stroke={C.muted} strokeDasharray="4 4" />
                  <ellipse cx={EX + COIN * M} cy={BY - 4} rx={11} ry={4} fill="#e0b84a" stroke={C.ink} />
                  <Ray points={[inc, [EX, SY]]} color={color} width={2.5} />
                  <Ray points={[[EX, SY], [Math.min(hitX, 470), hitX > 470 ? SY + ((470 - EX) / (hitX - EX)) * (BY - SY) : BY]]} color={color} width={2.5} />
                  <rect x={inc[0] - 9} y={inc[1] - 5} width={18} height={10} rx={2} fill={C.ink} transform={`rotate(${90 - state.a} ${inc[0]} ${inc[1]})`} />
                  <text x={EX + 8} y={SY - 70} fontSize={12} fill={C.ink}>{`θi = ${num(state.a)}°`}</text>
                  <text x={EX + 8} y={SY + 40} fontSize={12} fill={C.ink}>{`θr ${plainRelation(r)}°`}</text>
                  <line x1={450} y1={SY} x2={450} y2={BY} stroke={C.muted} />
                  <text x={444} y={(SY + BY) / 2 + 4} textAnchor="end" fontSize={11} fill={C.muted}>1 m</text>
                  <Scale x0={180} y={306} width={180} min={0} max={A_MAX} step={A_STEP} value={state.a} label="ángulo" unit="°" color={C.point} onChange={(n) => setState((s) => (s.a === n ? s : { a: n, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
