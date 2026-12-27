"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car } from "../fq2/movimiento";
import { CocheVelocidadSketch, ConoTraficoSketch } from "./tema7-sketches";

/** Física y Química 4.º ESO · 07 Cinemática · 5. Gráficas y seguridad vial. */

/** Reto: a 72 km/h (20 m/s), con 1 s de reacción y una frenada de 5 m/s², ¿a qué distancia mínima tiene que estar el obstáculo? */
export const V0 = 20;
export const T_REACT = 1;
export const DECEL = 5;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d / 10) && s.d >= 10 && s.d <= 100;
  return { d: ok ? (s.d as number) : 30, checked: s.checked === true };
};

/** Distancia de reacción, de frenado y total (m). */
export const reactionDistance = (v = V0, tr = T_REACT) => v * tr;
export const brakingDistance = (v = V0, a = DECEL) => (v * v) / (2 * a);
export const stoppingDistance = () => reactionDistance() + brakingDistance();

export function checkObstacle(d: number) {
  const s = stoppingDistance();
  if (d === s)
    return {
      ok: true,
      message: "Conseguido: 20 · 1 = 20 m mientras reacciona y 20² / (2 · 5) = 40 m frenando. En total, 60 m: el área bajo la gráfica v–t.",
    };
  if (d < s) return { ok: false, message: `A ${d} m el coche choca: necesita más espacio para pararse.` };
  return { ok: false, message: `A ${d} m se para antes, pero sobra espacio: busca la distancia mínima, justo donde se detiene.` };
}

/** Gráfica v–t del frenado (0 a 5 s), en el recuadro (x0, y0) de 180 × 120. */
function VtGraph({ x0, y0, shade }: { x0: number; y0: number; shade: number }) {
  const sx = 180 / 5;
  const sy = 120 / 20;
  const P = (t: number, v: number) => `${x0 + t * sx},${y0 + 120 - v * sy}`;
  return (
    <g pointerEvents="none">
      <rect x={x0 - 36} y={y0 - 24} width={262} height={172} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
      <line x1={x0} y1={y0 + 60} x2={x0 + 180} y2={y0 + 60} stroke="#e6dcc6" strokeDasharray="3 3" />
      <line x1={x0} y1={y0} x2={x0 + 180} y2={y0} stroke="#e6dcc6" strokeDasharray="3 3" />
      <line x1={x0 + sx} y1={y0} x2={x0 + sx} y2={y0 + 120} stroke="#e6dcc6" strokeDasharray="3 3" />
      {shade >= 1 && (
        <>
          <polygon points={`${P(0, 0)} ${P(0, 20)} ${P(1, 20)} ${P(1, 0)}`} fill={`${C.curve}38`} />
          <text x={x0 + sx * 0.5} y={y0 + 66} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
            20 m
          </text>
        </>
      )}
      {shade >= 2 && (
        <>
          <polygon points={`${P(1, 0)} ${P(1, 20)} ${P(5, 0)}`} fill={`${C.derivative}38`} />
          <text x={x0 + sx * 2.4} y={y0 + 88} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
            40 m
          </text>
        </>
      )}
      <line x1={x0} y1={y0 + 120} x2={x0 + 190} y2={y0 + 120} stroke={C.ink} strokeWidth={1.6} />
      <line x1={x0} y1={y0 + 120} x2={x0} y2={y0 - 10} stroke={C.ink} strokeWidth={1.6} />
      <text x={x0 + 194} y={y0 + 124} fontSize={11} fontWeight={600} fill={C.muted}>
        t (s)
      </text>
      <text x={x0 - 4} y={y0 - 13} fontSize={11} fontWeight={600} fill={C.muted}>
        v (m/s)
      </text>
      <polyline
        points={`${P(0, 20)} ${P(1, 20)} ${P(5, 0)}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={x0} cy={y0} r={3.5} fill={C.ink} />
      <circle cx={x0 + sx} cy={y0} r={3.5} fill={C.curve} />
      <circle cx={x0 + 5 * sx} cy={y0 + 120} r={3.5} fill={C.derivative} />
      {[0, 1, 5].map((t) => (
        <text key={t} x={x0 + t * sx} y={y0 + 135} textAnchor="middle" fontSize={11} fill={C.muted}>
          {t}
        </text>
      ))}
      <text x={x0 - 7} y={y0 + 4} textAnchor="end" fontSize={11} fill={C.muted}>
        20
      </text>
    </g>
  );
}

export default function L32SeguridadVial() {
  const [state, setState] = useNotebookState("fq4-32", INITIAL, validate);
  const result = state.checked ? checkObstacle(state.d) : null;
  const solved = result?.ok === true;
  const X = (m: number) => 50 + m * 3.8;

  const car = useRef<SVGGElement>(null);
  const end = Math.min(state.d, stoppingDistance());
  function brake() {
    setState((s) => ({ ...s, checked: true }));
    car.current?.getAnimations?.().forEach((a) => a.cancel());
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const time =
      end <= reactionDistance() ? end / V0 : T_REACT + (V0 - Math.sqrt(Math.max(0, V0 ** 2 - 2 * DECEL * (end - reactionDistance())))) / DECEL;
    const frames = Array.from({ length: 61 }, (_, i) => {
      const t = (time * i) / 60;
      const d = V0 * t - (DECEL * Math.max(0, t - T_REACT) ** 2) / 2;
      return { transform: `translateX(${X(d) - X(0)}px)` };
    });
    car.current?.animate?.(frames, { duration: time * 500 });
  }
  const pages: NotebookPage[] = [
    {
      title: "Leer las gráficas",
      beats: 2,
      tutor: {
        say: ["En la gráfica x–t, la pendiente es la velocidad. En la v–t, la pendiente es la aceleración y el área es la distancia recorrida."],
        doubts: [
          { id: "horizontal", label: "¿Qué indica un tramo horizontal?", message: "En x–t, que está parado. En v–t, que va a velocidad constante." },
        ],
      },
    },
    {
      title: "Distancia de detención",
      beats: 2,
      tutor: {
        say: ["Antes de frenar, el conductor tarda en reaccionar: durante ese tiempo el coche sigue a la misma velocidad."],
        doubts: [
          { id: "doble", label: "¿Si voy al doble de rápido?", message: "La distancia de reacción se duplica y la de frenado se multiplica por 4." },
        ],
      },
    },
    {
      title: "Coloca el obstáculo",
      done: solved,
      tutor: {
        say: ["Un coche va a 72 km/h. Coloca el obstáculo a la distancia mínima en la que el coche consigue pararse."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Calcula el área bajo la gráfica v–t: un rectángulo y un triángulo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-32" title="Gráficas y seguridad vial" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pendiente y área">Leer las gráficas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En la gráfica v–t de un frenado, la recta que baja tiene pendiente −5: a = −5 m/s².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El área bajo la gráfica es la distancia: un rectángulo (reacción) y un triángulo (frenada).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gráfica velocidad-tiempo de un frenado">
                    <g pointerEvents="none">
                      <rect x={24} y={18} width={432} height={280} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <VtGraph x0={142} y0={66} shade={beat >= 1 ? 2 : 0} />
                      <rect x={266} y={76} width={144} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={338} y={91} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                        pendiente = −5 m/s²
                      </text>
                      {beat >= 1 && (
                        <>
                          <rect
                            x={76}
                            y={244}
                            width={154}
                            height={28}
                            rx={14}
                            fill="#fffef7"
                            stroke={C.curve}
                            strokeOpacity={0.5}
                            strokeWidth={1.2}
                          />
                          <text x={153} y={262} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                            reacción = 20 m
                          </text>
                          <rect
                            x={248}
                            y={244}
                            width={154}
                            height={28}
                            rx={14}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.5}
                            strokeWidth={1.2}
                          />
                          <text x={325} y={262} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                            frenado = 40 m
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; reacción + frenado">Distancia de detención</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="d = v_0\,t_r + \dfrac{v_0^2}{2a}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El alcohol, el cansancio o el móvil alargan el tiempo de reacción; el suelo mojado reduce la frenada.</p>
                    <Note tone="green">Por eso hay que guardar la distancia de seguridad.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tramo de reacción y tramo de frenado">
                    <g pointerEvents="none">
                      <rect x={24} y={20} width={432} height={276} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <CocheVelocidadSketch x={78} y={70} w={60} />
                      <rect x={126} y={48} width={286} height={28} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={269} y={66} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                        distancia de detención = reacción + frenado
                      </text>
                      <ConoTraficoSketch x={426} y={176} w={42} opacity={0.85} />
                      <rect x={38} y={190} width={404} height={18} rx={5} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={44} x2={436} y1={199} y2={199} stroke="#fffef7" strokeWidth={1.8} strokeDasharray="8 6" />
                      <rect x={60} y={214} width={120} height={10} rx={5} fill={`${C.curve}66`} />
                      <text x={120} y={244} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve}>
                        reacción
                      </text>
                      {beat >= 1 && (
                        <>
                          <rect x={180} y={214} width={236} height={10} rx={5} fill={`${C.derivative}66`} />
                          <text x={298} y={244} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.derivative}>
                            frenado
                          </text>
                        </>
                      )}
                      <Car x={beat >= 1 ? 410 : 180} y={199} color={C.ink} />
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca el obstáculo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Un coche va a 72 km/h (20 m/s). El conductor tarda 1 s en reaccionar y frena a 5 m/s². ¿A qué distancia mínima tiene que estar el
                  obstáculo para no chocar?
                </p>
                <p className="nb-caption">
                  Arrastra el cono por la carretera. Al comprobar, observa hasta dónde llega el coche y compara las dos áreas de la gráfica.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={brake} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: distancia mínima del obstáculo">
                  <g pointerEvents="none">
                    <rect x={22} y={8} width={436} height={248} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <VtGraph x0={146} y0={32} shade={state.checked ? 2 : 0} />
                    <rect x={36} y={226} width={408} height={18} rx={5} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                    <line x1={X(0)} x2={X(100)} y1={235} y2={235} stroke={C.ink} strokeWidth={2} />
                    {[0, 20, 40, 60, 80, 100].map((m) => (
                      <g key={m}>
                        <line x1={X(m)} y1={231} x2={X(m)} y2={239} stroke={C.ink} strokeWidth={1.2} />
                        <text x={X(m)} y={251} textAnchor="middle" fontSize={10} fill={C.muted}>
                          {`${m} m`}
                        </text>
                      </g>
                    ))}
                    <g ref={car} style={{ transform: `translateX(${state.checked ? X(end) - X(0) : 0}px)` }}>
                      <Car x={X(0)} y={235} color={C.curve} />
                    </g>
                    <path
                      d={`M${X(state.d) - 10},235 L${X(state.d) - 2},206 H${X(state.d) + 2} L${X(state.d) + 10},235 Z`}
                      fill={solved ? C.tangent : "#e8873a"}
                      stroke={C.ink}
                      strokeWidth={1.4}
                      strokeLinejoin="round"
                    />
                    <path d={`M${X(state.d) - 6},220 H${X(state.d) + 6} L${X(state.d) + 8},226 H${X(state.d) - 8} Z`} fill="#fffef7" />
                    <rect
                      x={X(state.d) - 22}
                      y={182}
                      width={44}
                      height={19}
                      rx={9.5}
                      fill="#fffef7"
                      stroke={solved ? C.tangent : C.derivative}
                      strokeOpacity={0.5}
                      strokeWidth={1.1}
                    />
                    <text x={X(state.d)} y={195} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={solved ? C.tangent : C.derivative}>
                      {`${state.d} m`}
                    </text>
                  </g>
                  <DraggablePoint
                    x={X(state.d)}
                    y={221}
                    color={C.point}
                    step={X(10) - X(0)}
                    label={`Cono a ${state.d} m`}
                    hitArea={{ x: X(state.d) - 20, y: 181, width: 40, height: 60 }}
                    onMove={(x) => {
                      const d = Math.max(10, Math.min(100, 10 * Math.round((x - X(0)) / (X(10) - X(0)))));
                      if (d !== state.d) {
                        car.current?.getAnimations?.().forEach((a) => a.cancel());
                        setState({ d, checked: false });
                      }
                    }}
                  />
                  <text x="240" y="291" textAnchor="middle" fill={C.ink} fontSize="15">
                    {state.checked
                      ? end < stoppingDistance()
                        ? "Impacto antes de detenerse"
                        : `Margen al detenerse · ${state.d - end} m`
                      : "Reacción · 1 s     /     Frenada · 4 s"}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
