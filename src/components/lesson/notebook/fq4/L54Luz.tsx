"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale } from "../fq2/movimiento";
import { Ray } from "../fq2/luz";
import { plainRelation } from "../format";

/** Física y Química 4.º ESO · 12 Ondas · 4. La luz: reflexión y refracción. */

/** Reto: un rayo llega desde el aire a 45° a un plástico de n = √2 ≈ 1,41. ¿Con qué ángulo sale refractado? sen θ₂ = sen 45° / √2 = 0,5 → 30°. */
export const N2 = Math.SQRT2;
export const INCIDENT = 45;

type State = { r: number; checked: boolean };
const INITIAL: State = { r: 45, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.r === "number" && Number.isInteger(s.r / 5) && s.r >= 0 && s.r <= 60;
  return { r: ok ? (s.r as number) : 45, checked: s.checked === true };
};

const rad = (deg: number) => (deg * Math.PI) / 180;

/** n₂ · sen θ₂ para el ángulo de refracción r, redondeado a milésimas. */
export const snellRight = (r: number) => Math.round(N2 * Math.sin(rad(r)) * 1000) / 1000;
/** n₁ · sen θ₁ con el aire (n = 1) y 45°. */
export const SNELL_LEFT = Math.round(Math.sin(rad(INCIDENT)) * 1000) / 1000;

export function checkRefraction(r: number) {
  const right = snellRight(r);
  if (right === SNELL_LEFT) return { ok: true, message: "Conseguido: 1 · sen 45° = √2 · sen 30° ≈ 0,71. Al entrar en un medio más lento, el rayo se acerca a la normal." };
  return { ok: false, message: `Con ${r}°, n₂ · sen θ₂ = 1,41 · sen ${r}° ${plainRelation(right)}, y n₁ · sen θ₁ = sen 45° ≈ 0,71. Tienen que ser iguales.` };
}

/** Frontera horizontal en y = 160 y punto de incidencia en x = 240. */
const O = { x: 240, y: 160 };
const L = 130;

export default function L54Luz() {
  const [state, setState] = useNotebookState("fq4-54", INITIAL, validate);
  const result = state.checked ? checkRefraction(state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La luz y la reflexión",
      beats: 2,
      tutor: {
        say: ["La luz es una onda electromagnética que viaja en línea recta. Al llegar a un espejo, rebota con el mismo ángulo con que llega."],
        doubts: [{ id: "difusa", label: "¿Por qué no me veo en una pared blanca?", message: "La pared es rugosa: refleja la luz en todas direcciones (reflexión difusa) y no forma imagen." }],
      },
    },
    {
      title: "Refracción",
      beats: 2,
      tutor: {
        say: ["Al pasar de un medio a otro, la luz cambia de velocidad y se desvía."],
        doubts: [{ id: "cuchara", label: "¿Por qué la cuchara parece rota en el vaso?", message: "La luz que sale del agua se desvía al pasar al aire, y el ojo ve la parte sumergida en otro sitio." }],
      },
    },
    {
      title: "Desvía el rayo",
      done: solved,
      tutor: {
        say: ["Un rayo llega desde el aire con 45° a un plástico de índice √2 ≈ 1,41. Gira el rayo refractado hasta su ángulo correcto."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Ley de Snell: 1 · sen 45° = √2 · sen θ₂. ¿Qué ángulo tiene un seno de 0,5?" }],
      },
    },
  ];

  /** Rayo incidente desde arriba a la izquierda con ángulo a respecto a la normal. */
  const incident = (a: number) => ({ x1: O.x - L * Math.sin(rad(a)), y1: O.y - L * Math.cos(rad(a)), x2: O.x, y2: O.y });

  return (
    <Notebook lessonId="fq4-54" title="La luz: reflexión y refracción" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ángulo de incidencia = ángulo de reflexión">La luz y la reflexión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el vacío, la luz va a c = 3 · 10⁸ m/s. En un medio transparente, más despacio: n = c / v.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un espejo, el rayo reflejado sale con el mismo ángulo respecto a la normal que el incidente.</p>
                    <Note tone="blue">Agua: n ≈ 1,33. Vidrio: n ≈ 1,5.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayo que se refleja en un espejo">
                    <rect x={80} y={O.y} width={320} height={10} fill="#c9d3dc" stroke={C.ink} />
                    <line x1={O.x} x2={O.x} y1={30} y2={O.y} stroke={C.muted} strokeDasharray="4 4" />
                    <Ray {...incident(40)} color={C.secant} />
                    {beat >= 1 && <Ray x1={O.x} y1={O.y} x2={O.x + L * Math.sin(rad(40))} y2={O.y - L * Math.cos(rad(40))} color={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · ley de Snell">Refracción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="n_1 \sin\theta_1 = n_2 \sin\theta_2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si entra en un medio de más índice (más lento), se acerca a la normal; si sale a uno de menos, se aleja.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rayo que se refracta al entrar en el agua">
                    <rect x={40} y={O.y} width={400} height={140} fill={`${C.curve}22`} />
                    <line x1={40} x2={440} y1={O.y} y2={O.y} stroke={C.curve} />
                    <line x1={O.x} x2={O.x} y1={30} y2={300} stroke={C.muted} strokeDasharray="4 4" />
                    <text x={60} y={O.y + 24} fontSize={12} fill={C.curve}>
                      agua
                    </text>
                    <Ray {...incident(50)} color={C.secant} />
                    {beat >= 1 && <Ray x1={O.x} y1={O.y} x2={O.x + L * Math.sin(rad(35.2))} y2={O.y + L * Math.cos(rad(35.2))} color={C.derivative} />}
                    {beat >= 1 && <Ray x1={O.x} y1={O.y} x2={O.x + L * Math.sin(rad(50))} y2={O.y + L * Math.cos(rad(50))} color={C.muted} dashed />}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Desvía el rayo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un rayo de luz llega desde el aire con 45° respecto a la normal a un bloque de plástico de índice n = √2 ≈ 1,41. ¿Con qué ángulo continúa dentro del plástico?</p>
                <p className="nb-caption">Arrastra el punto de la escala del ángulo de refracción: el rayo gira.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulo del rayo refractado">
                  <rect x={40} y={O.y} width={400} height={100} fill={`${C.secant}22`} />
                  <line x1={40} x2={440} y1={O.y} y2={O.y} stroke={C.ink} />
                  <line x1={O.x} x2={O.x} y1={30} y2={260} stroke={C.muted} strokeDasharray="4 4" />
                  <text x={60} y={O.y - 10} fontSize={12} fill={C.muted}>
                    aire
                  </text>
                  <text x={60} y={O.y + 24} fontSize={12} fill={C.muted}>
                    plástico
                  </text>
                  <Ray {...incident(INCIDENT)} color={C.secant} />
                  <text x={O.x - 30} y={O.y - 70} textAnchor="end" fontSize={12} fill={C.secant}>
                    45°
                  </text>
                  <Ray x1={O.x} y1={O.y} x2={O.x + 100 * Math.sin(rad(state.r))} y2={O.y + 100 * Math.cos(rad(state.r))} color={solved ? C.tangent : C.derivative} />
                  <Scale x0={110} y={292} width={240} min={0} max={60} step={5} value={state.r} label="θ₂" unit="°" color={C.point} onChange={(r) => setState((s) => (s.r === r ? s : { r, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
