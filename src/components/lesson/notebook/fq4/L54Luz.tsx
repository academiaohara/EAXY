"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { Ray } from "../fq2/luz";
import { plainRelation } from "../format";
import { hsub } from "../svg-sub";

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

const r2 = (n: number) => Number(n.toFixed(2));
const rad = (deg: number) => (deg * Math.PI) / 180;

/** n₂ · sen θ₂ para el ángulo de refracción r, redondeado a milésimas. */
export const snellRight = (r: number) => Math.round(N2 * Math.sin(rad(r)) * 1000) / 1000;
/** n₁ · sen θ₁ con el aire (n = 1) y 45°. */
export const SNELL_LEFT = Math.round(Math.sin(rad(INCIDENT)) * 1000) / 1000;

export function checkRefraction(r: number) {
  const right = snellRight(r);
  if (right === SNELL_LEFT)
    return { ok: true, message: "Conseguido: 1 · sen 45° = √2 · sen 30° ≈ 0,71. Al entrar en un medio más lento, el rayo se acerca a la normal." };
  return {
    ok: false,
    message: `Con ${r}°, n₂ · sen θ₂ = 1,41 · sen ${r}° ${plainRelation(right)}, y n₁ · sen θ₁ = sen 45° ≈ 0,71. Tienen que ser iguales.`,
  };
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
        doubts: [
          {
            id: "difusa",
            label: "¿Por qué no me veo en una pared blanca?",
            message: "La pared es rugosa: refleja la luz en todas direcciones (reflexión difusa) y no forma imagen.",
          },
        ],
      },
    },
    {
      title: "Refracción",
      beats: 2,
      tutor: {
        say: ["Al pasar de un medio a otro, la luz cambia de velocidad y se desvía."],
        doubts: [
          {
            id: "cuchara",
            label: "¿Por qué la cuchara parece rota en el vaso?",
            message: "La luz que sale del agua se desvía al pasar al aire, y el ojo ve la parte sumergida en otro sitio.",
          },
        ],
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
  const incident = (a: number) => ({ x1: r2(O.x - L * Math.sin(rad(a))), y1: r2(O.y - L * Math.cos(rad(a))), x2: O.x, y2: O.y });

  return (
    <Notebook
      lessonId="fq4-54"
      title="La luz: reflexión y refracción"
      level="Física y Química; 4.º ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ángulo de incidencia = ángulo de reflexión">La luz y la reflexión</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={110} y={24} width={260} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1} />
                      <text x={240} y={39} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                        ángulo de incidencia = ángulo de reflexión
                      </text>
                      <rect x={76} y={O.y} width={328} height={14} rx={3} fill="#c9d3dc" stroke={C.ink} strokeWidth={1.6} />
                      <line x1={O.x} x2={O.x} y1={52} y2={O.y} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.4} />
                      <text x={O.x + 6} y={64} fontSize={10.5} fill={C.muted}>
                        normal
                      </text>
                      <Ray {...incident(40)} color={C.secant} />
                      <path d="M240 114A46 46 0 0 0 210.43 124.76" fill="none" stroke={C.secant} strokeWidth="1.6" />
                      <text x={218} y={99} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.secant}>
                        40°
                      </text>
                      {beat >= 1 && (
                        <>
                          <Ray x1={O.x} y1={O.y} x2={r2(O.x + L * Math.sin(rad(40)))} y2={r2(O.y - L * Math.cos(rad(40)))} color={C.secant} />
                          <path d="M240 114A46 46 0 0 1 269.57 124.76" fill="none" stroke={C.secant} strokeWidth="1.6" />
                          <text x={262} y={99} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.secant}>
                            40°
                          </text>
                        </>
                      )}
                      <rect x={144} y={258} width={192} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1} />
                      <text x={240} y={274} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                        espejo plano (superficie pulida)
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ley de Snell">Refracción</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={36} y={O.y} width={408} height={130} rx={8} fill={`${C.curve}24`} />
                      <line x1={36} x2={444} y1={O.y} y2={O.y} stroke={C.curve} strokeWidth={2} />
                      <line x1={O.x} x2={O.x} y1={32} y2={288} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.4} />
                      <text x={54} y={O.y - 10} fontSize={11.5} fontWeight={600} fill={C.muted}>
                        aire (n = 1)
                      </text>
                      <text x={54} y={O.y + 22} fontSize={11.5} fontWeight={600} fill={C.curve}>
                        agua (n = 1,33)
                      </text>
                      <Ray {...incident(50)} color={C.secant} />
                      {beat >= 1 && (
                        <Ray x1={O.x} y1={O.y} x2={r2(O.x + L * Math.sin(rad(35.2)))} y2={r2(O.y + L * Math.cos(rad(35.2)))} color={C.derivative} />
                      )}
                      {beat >= 1 && (
                        <Ray x1={O.x} y1={O.y} x2={r2(O.x + L * Math.sin(rad(50)))} y2={r2(O.y + L * Math.cos(rad(50)))} color={C.muted} dashed />
                      )}
                      {beat >= 1 && (
                        <>
                          <rect
                            x={274}
                            y={258}
                            width={154}
                            height={22}
                            rx={11}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1}
                          />
                          <text x={351} y={273} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                            se acerca a la normal
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Desvía el rayo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un rayo de luz llega desde el aire con 45° respecto a la normal a un bloque de plástico de índice n = √2 ≈ 1,41. ¿Con qué ángulo
                  continúa dentro del plástico?
                </p>
                <p className="nb-caption">
                  Gira el rayo por su extremo. Mide el ángulo desde la normal con el transportador y compara los dos lados de la ley de Snell.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: ángulo del rayo refractado">
                  <g pointerEvents="none">
                    <rect x={20} y={10} width={440} height={300} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={36} y={O.y} width={408} height={140} rx={6} fill={`${C.secant}22`} />
                    <line x1={36} x2={444} y1={O.y} y2={O.y} stroke={C.ink} strokeWidth={1.8} />
                    <line x1={O.x} x2={O.x} y1={24} y2={285} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.4} />
                    <text x={54} y={O.y - 10} fontSize={11.5} fontWeight={600} fill={C.muted}>
                      aire (n = 1)
                    </text>
                    <text x={54} y={O.y + 22} fontSize={11.5} fontWeight={600} fill={C.muted}>
                      plástico (n ≈ 1,41)
                    </text>
                    <path d="M240 105A55 55 0 0 0 201.11 121.11" fill="none" stroke={C.secant} strokeWidth="2" />
                    <text x="252" y="46" fontSize="13" fill={C.muted}>
                      Normal
                    </text>
                    <path d="M240 272A112 112 0 0 0 352 160" fill="none" stroke={C.muted} />
                    {Array.from({ length: 19 }, (_, i) => {
                      const angle = rad(i * 5),
                        dx = Math.sin(angle),
                        dy = Math.cos(angle);
                      const inset = i % 3 ? 107 : 101;
                      return (
                        <g key={i}>
                          <line x1={O.x + 112 * dx} y1={O.y + 112 * dy} x2={O.x + inset * dx} y2={O.y + inset * dy} stroke={C.muted} />
                          {i % 3 === 0 && (
                            <text x={O.x + 128 * dx} y={O.y + 128 * dy + (i === 18 ? 16 : 4)} fontSize="12" textAnchor="middle" fill={C.ink}>
                              {i * 5}°
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <rect x="49" y="213" width="147" height="66" rx="10" fill="white" fillOpacity=".85" />
                    <text x="122" y="239" fontSize="14" textAnchor="middle" fill={C.ink}>
                      {hsub("n₁ sen θ₁ ≈ 0,707")}
                    </text>
                    <text x="122" y="264" fontSize="14" textAnchor="middle" fill={solved ? C.tangent : C.derivative}>
                      {hsub(`n₂ sen θ₂ ${plainRelation(N2 * Math.sin(rad(state.r)), 3)}`)}
                    </text>
                    <Ray {...incident(INCIDENT)} color={C.secant} />
                    <text x={O.x - 30} y={O.y - 70} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.secant}>
                      45°
                    </text>
                    <rect x={338} y={20} width={104} height={24} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.1} />
                    <text x={390} y={36} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={solved ? C.tangent : C.derivative}>
                      {hsub(`θ₂ = ${state.r}°`)}
                    </text>
                    <Ray
                      x1={O.x}
                      y1={O.y}
                      x2={r2(O.x + 98 * Math.sin(rad(state.r)))}
                      y2={r2(O.y + 98 * Math.cos(rad(state.r)))}
                      color={solved ? C.tangent : C.derivative}
                    />
                  </g>
                  <DraggablePoint
                    x={r2(O.x + 98 * Math.sin(rad(state.r)))}
                    y={r2(O.y + 98 * Math.cos(rad(state.r)))}
                    step={9}
                    color={C.point}
                    label={`Rayo a ${state.r} grados`}
                    onMove={(x, y) => {
                      const r = Math.min(60, Math.max(0, 5 * Math.round((Math.atan2(Math.max(0, x - O.x), Math.max(0, y - O.y)) * 36) / Math.PI)));
                      if (r !== state.r) setState({ r, checked: false });
                    }}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
