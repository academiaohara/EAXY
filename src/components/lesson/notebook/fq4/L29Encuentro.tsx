"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, num } from "../fq2/movimiento";
import { Control } from "./laboratorio";
import { CronometroSketch } from "./tema7-sketches";

/** Física y Química 4.º ESO · 07 Cinemática · 2. MRU y MRUA. */

/** Reto: A sale de 0 m a 20 m/s; B sale de 300 m a 10 m/s en sentido contrario. ¿Dónde se cruzan? */
export const VA = 20;
export const XB0 = 300;
export const VB = -10;

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.x === "number" && Number.isInteger(s.x / 50) && s.x >= 0 && s.x <= 300;
  return { x: ok ? (s.x as number) : 100, checked: s.checked === true };
};

/** Instante en que A llega a x y posición de B en ese instante. */
export const timeA = (x: number) => x / VA;
export const posB = (t: number) => XB0 + VB * t;

export function checkMeeting(x: number) {
  const t = timeA(x);
  const b = posB(t);
  if (b === x) return { ok: true, message: "Conseguido: 20 t = 300 − 10 t → t = 10 s. Los dos están en x = 200 m." };
  return { ok: false, message: `A llega a ${x} m en ${num(t)} s, pero entonces B está en 300 − 10 · ${num(t)} = ${num(b)} m. Tienen que coincidir.` };
}

const PX = (x: number) => 70 + x * 1.15;

export default function L29Encuentro() {
  const [state, setState] = useNotebookState("fq4-29", INITIAL, validate);
  const result = state.checked ? checkMeeting(state.x) : null;
  const solved = result?.ok === true;
  const t = timeA(state.x);
  const b = posB(t);

  const cars = useRef<(SVGGElement | null)[]>([]);
  function race(x: number) {
    setState({ x, checked: false });
    const seconds = timeA(x);
    cars.current.forEach((car, i) => {
      if (!car) return;
      car.getAnimations?.().forEach((a) => a.cancel());
      if (seconds && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
        const offset = i === 0 ? PX(0) - PX(x) : PX(XB0) - PX(posB(seconds));
        car.animate?.([{ transform: `translateX(${offset}px)` }, { transform: "translateX(0px)" }], seconds * 150);
      }
    });
  }
  const pages: NotebookPage[] = [
    {
      title: "Movimiento uniforme",
      beats: 2,
      tutor: {
        say: ["En un MRU la velocidad es constante: se recorren distancias iguales en tiempos iguales."],
        doubts: [
          { id: "signo", label: "¿Qué indica el signo de v?", message: "El sentido: positivo hacia donde crece x, negativo hacia el otro lado." },
        ],
      },
    },
    {
      title: "Movimiento acelerado",
      beats: 2,
      tutor: {
        say: ["En un MRUA la aceleración es constante: la velocidad cambia lo mismo cada segundo."],
        doubts: [
          {
            id: "frenar",
            label: "¿Y si frena?",
            message: "La aceleración tiene signo contrario a la velocidad. Las mismas ecuaciones valen con a negativa.",
          },
        ],
      },
    },
    {
      title: "Encuentra el punto de cruce",
      done: solved,
      tutor: {
        say: ["Dos coches salen a la vez en sentidos contrarios. Coloca la bandera donde se cruzan."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Escribe x de cada coche: xA = 20 t, xB = 300 − 10 t. Se cruzan cuando xA = xB." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-29" title="MRU y MRUA" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; v constante">Movimiento uniforme</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x = x_0 + v \cdot t" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un coche que sale de x₀ = 50 m a 15 m/s está en 50 + 15 · 4 = 110 m a los 4 s.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche en movimiento uniforme">
                    <g pointerEvents="none">
                      <rect x={20} y={22} width={440} height={272} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <CronometroSketch x={66} y={66} w={54} />
                      <rect x={116} y={42} width={316} height={28} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={274} y={60} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                        v constante · distancias iguales cada segundo
                      </text>
                      <rect x={36} y={190} width={408} height={20} rx={6} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={42} x2={438} y1={200} y2={200} stroke="#fffef7" strokeWidth={1.8} strokeDasharray="8 6" />
                      {beat >= 1 &&
                        [0, 1, 2, 3].map((k) => (
                          <g key={`step${k}`}>
                            <line x1={96 + k * 70} y1={134} x2={162 + k * 70} y2={134} stroke={C.curve} strokeOpacity={0.55} strokeWidth={1.8} />
                            <line x1={96 + k * 70} y1={129} x2={96 + k * 70} y2={139} stroke={C.curve} strokeOpacity={0.55} strokeWidth={1.5} />
                            <line x1={162 + k * 70} y1={129} x2={162 + k * 70} y2={139} stroke={C.curve} strokeOpacity={0.55} strokeWidth={1.5} />
                          </g>
                        ))}
                      {[0, 1, 2, 3, 4].map((k) => (
                        <g key={k} opacity={beat >= 1 || k === 0 ? 1 : 0.16}>
                          <Car x={110 + k * 70} y={200} color={C.curve} opacity={k === 4 ? 1 : 0.4} />
                          <rect x={76 + k * 70} y={220} width={38} height={20} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1} />
                          <text x={95 + k * 70} y={234} textAnchor="middle" fontSize={11} fontWeight={600} fill={k === 4 ? C.curve : C.muted}>
                            {`${k} s`}
                          </text>
                        </g>
                      ))}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; a constante">Movimiento acelerado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = v_0 + a\,t \qquad x = x_0 + v_0 t + \tfrac12 a t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sin el tiempo: v² = v₀² + 2 a Δx.</p>
                    <Note tone="blue">Un coche que arranca con a = 2 m/s² recorre 1, 4, 9, 16… m en 1, 2, 3, 4… s.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche que acelera: cada segundo recorre más">
                    <g pointerEvents="none">
                      <rect x={20} y={22} width={440} height={272} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <CronometroSketch x={66} y={66} w={54} />
                      <rect x={116} y={42} width={316} height={28} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={274} y={60} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                        a constante · cada segundo recorre más
                      </text>
                      <rect x={36} y={190} width={408} height={20} rx={6} fill="#e8dfd0" stroke="#d9d0be" strokeWidth={1} />
                      <line x1={42} x2={438} y1={200} y2={200} stroke="#fffef7" strokeWidth={1.8} strokeDasharray="8 6" />
                      {[0, 1, 2, 3, 4].map((k) => {
                        const cx = 90 + k * k * 20;
                        const visible = beat >= 1 || k === 0;
                        return (
                          <g key={k} opacity={visible ? 1 : 0.16}>
                            {k === 1 && <path d="M95 133 V195" stroke={C.muted} strokeDasharray="3 4" />}
                            {k > 0 && (
                              <path
                                d={`M${cx - 18},152 h${k * 9} l-5,-4 m5,4 l-5,4`}
                                fill="none"
                                stroke={C.derivative}
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            )}
                            {k < 2 ? (
                              <circle cx={cx - 15} cy="200" r="5" fill={C.derivative} stroke="white" />
                            ) : (
                              <Car x={cx} y={200} color={C.derivative} opacity={k === 4 ? 1 : 0.4} />
                            )}
                            <rect x={cx - 32} y={k === 1 ? 93 : 220} width={34} height={20} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1} />
                            <text
                              x={cx - 15}
                              y={k === 1 ? 107 : 234}
                              textAnchor="middle"
                              fontSize={11}
                              fontWeight={600}
                              fill={k === 4 ? C.derivative : C.muted}
                            >
                              {`${k} s`}
                            </text>
                            <text x={cx - 15} y={k === 1 ? 126 : 254} textAnchor="middle" fontSize={10} fill={C.muted}>
                              {`${k * k} m`}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Encuentra el punto de cruce</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El coche A sale de x = 0 m a 20 m/s. A la vez, el coche B sale de x = 300 m a 10 m/s hacia A. ¿En qué posición se cruzan?
                </p>
                <p className="nb-caption">
                  Elige una marca de la carretera. La escena se detiene cuando A llega a la bandera. ¿Quedan los dos coches a la misma altura?
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: punto donde se cruzan dos coches">
                  <rect x="12" y="12" width="456" height="296" rx="18" fill="#eef5f7" />
                  <text x="240" y="41" textAnchor="middle" fill={C.ink} fontSize="17">
                    Cuando A llega · {num(t)} s
                  </text>
                  <rect x="18" y="104" width="444" height="108" rx="10" fill="#d2dee4" />
                  <path d="M20 157H460" stroke="white" strokeWidth="3" strokeDasharray="14 8" />
                  <path d={`M${PX(state.x)} 222V60l29 10 -29 10`} stroke={C.ink} fill={solved ? C.tangent : C.point} strokeWidth="2" />
                  <g
                    ref={(el) => {
                      cars.current[0] = el;
                    }}
                  >
                    <Car x={PX(state.x)} y={143} color={C.curve} />
                  </g>
                  <g
                    ref={(el) => {
                      cars.current[1] = el;
                    }}
                  >
                    <g transform={`translate(${2 * PX(b)} 0) scale(-1 1)`}>
                      <Car x={PX(b)} y={196} color={C.derivative} />
                    </g>
                  </g>
                  {Array.from({ length: 7 }, (_, i) => i * 50).map((x) => (
                    <Control key={x} label={`Bandera en ${x} m`} act={() => race(x)}>
                      <path d={`M${PX(x)} 206v16`} stroke={C.ink} />
                      <rect x={PX(x) - 26} y="222" width="52" height="34" rx="9" stroke={C.point} fill={x === state.x ? C.point : "white"} />
                      <text x={PX(x)} y="244" textAnchor="middle" fill={x === state.x ? "white" : C.ink} fontSize="13">
                        {x} m
                      </text>
                    </Control>
                  ))}
                  <text x="124" y="288" textAnchor="middle" fill={C.curve} fontSize="16">
                    A → {state.x} m
                  </text>
                  <text x="356" y="288" textAnchor="middle" fill={C.derivative} fontSize="16">
                    B ← {num(b)} m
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
