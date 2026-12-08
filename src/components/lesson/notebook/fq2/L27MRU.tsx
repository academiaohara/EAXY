"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car, Scale } from "./movimiento";

/** Física y Química 2.º ESO · 06 El movimiento · 3. El movimiento rectilíneo uniforme. */

/** Carretera de 0 a 100 m. */
const X = (m: number) => 50 + m * 3.8;
const ROAD_Y = 150;
/** Reto: el coche pasa por 40 m a los 2 s y por 70 m a los 4 s. */
export const FLAGS = [
  { t: 2, x: 40 },
  { t: 4, x: 70 },
] as const;

type State = { x0: number; v: number; checked: boolean };
const INITIAL: State = { x0: 0, v: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const x0 = typeof s.x0 === "number" && Number.isInteger(s.x0 / 5) && s.x0 >= 0 && s.x0 <= 50 ? s.x0 : 0;
  const v = typeof s.v === "number" && Number.isInteger(s.v / 5) && s.v >= 0 && s.v <= 25 ? s.v : 5;
  return { x0, v, checked: s.checked === true };
};

export const position = (x0: number, v: number, t: number) => x0 + v * t;

export function checkCar(x0: number, v: number) {
  const [a, b] = FLAGS.map((f) => position(x0, v, f.t));
  if (a === 40 && b === 70) return { ok: true, message: "Conseguido: x = 10 + 15 · t. Entre los 2 s y los 4 s avanza 30 m, 15 m cada segundo, y a los 0 s estaba en 10 m." };
  if (b! - a! !== 30) return { ok: false, message: `Entre los 2 s y los 4 s tu coche avanza ${b! - a!} m; entre las banderas hay 30 m. Cambia la velocidad.` };
  return { ok: false, message: `La velocidad es buena, pero a los 2 s está en ${a} m y no en 40 m. Cambia la posición inicial.` };
}

function Road({ children }: { children?: ReactNode }) {
  return (
    <>
      <line x1={X(0)} x2={X(100) + 10} y1={ROAD_Y} y2={ROAD_Y} stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: 11 }, (_, i) => i * 10).map((m) => (
        <g key={m}>
          <line x1={X(m)} x2={X(m)} y1={ROAD_Y - 4} y2={ROAD_Y + 4} stroke={C.ink} />
          {m % 20 === 0 && (
            <text x={X(m)} y={ROAD_Y + 20} textAnchor="middle" fontSize={12} fill={C.muted}>
              {m}
            </text>
          )}
        </g>
      ))}
      <text x={X(100) + 14} y={ROAD_Y + 20} fontSize={12} fill={C.muted}>
        m
      </text>
      {children}
    </>
  );
}

/** Fotos del coche cada segundo, de t = 0 a t = 4 s. */
function Strobe({ x0, v, color }: { x0: number; v: number; color: string }) {
  return (
    <>
      {[0, 1, 2, 3, 4].map((t) => {
        const x = position(x0, v, t);
        if (x > 100) return null;
        return (
          <g key={t}>
            <Car x={X(x)} y={ROAD_Y} color={color} opacity={0.35 + t * 0.15} />
            <circle cx={X(x)} cy={ROAD_Y} r={3} fill={color} />
            <text x={X(x)} y={ROAD_Y - 40 - (t % 2) * 14} textAnchor="middle" fontSize={11} fill={color}>
              {`${t} s`}
            </text>
          </g>
        );
      })}
    </>
  );
}

export default function L27MRU() {
  const [state, setState] = useNotebookState("fq2-27", INITIAL, validate);
  const result = state.checked ? checkCar(state.x0, state.v) : null;

  const pages: NotebookPage[] = [
    {
      title: "Velocidad constante",
      beats: 2,
      tutor: {
        say: ["En un movimiento rectilíneo uniforme el móvil va en línea recta y avanza lo mismo cada segundo."],
        doubts: [{ id: "real", label: "¿Existe de verdad?", message: "Es una idealización: un tren a velocidad de crucero o un coche con el control de velocidad se le parecen mucho." }],
      },
    },
    {
      title: "La ecuación del MRU",
      beats: 2,
      tutor: {
        say: ["La posición en cada instante es la de partida más lo que avanza."],
        doubts: [{ id: "negativa", label: "¿Y si la velocidad es negativa?", message: "El móvil va hacia el sentido negativo: su posición disminuye con el tiempo." }],
      },
    },
    {
      title: "Ajusta el coche",
      done: result?.ok === true,
      tutor: {
        say: ["El coche tiene que pasar por la bandera de 40 m a los 2 s y por la de 70 m a los 4 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "De una bandera a otra pasan 2 s y 30 m: eso da la velocidad. Luego vuelve atrás 2 s desde los 40 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-27" title="El movimiento rectilíneo uniforme" level="Física y Química · 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fotos cada segundo">Velocidad constante</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Fotografiamos un coche una vez por segundo. Entre foto y foto avanza 20 m.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las fotos quedan igual de separadas: la velocidad es constante, 20 m/s. Eso es un <strong>MRU</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fotos de un coche cada segundo">
                    <Road>
                      <Strobe x0={0} v={20} color={C.curve} />
                      {beat >= 1 &&
                        [0, 1, 2, 3].map((t) => (
                          <g key={t}>
                            <path d={`M${X(t * 20) + 4},${ROAD_Y + 40} H${X(t * 20 + 20) - 4}`} stroke={C.tangent} strokeWidth={2} />
                            <text x={X(t * 20 + 10)} y={ROAD_Y + 58} textAnchor="middle" fontSize={11} fill={C.tangent}>
                              20 m
                            </text>
                          </g>
                        ))}
                    </Road>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dónde está en cada instante">La ecuación del MRU</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x = x_0 + v \cdot t" />
                    <p>x₀ es la posición inicial y v, la velocidad.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un coche sale de 20 m a 10 m/s. A los 4 s:</p>
                    <Formula tex="x = 20 + 10 \cdot 4 = 60\ \text{m}" />
                    <Note tone="blue">Si la velocidad es negativa, x disminuye: el coche va hacia atrás.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coche que sale de 20 metros a 10 metros por segundo">
                    <Road>
                      <Strobe x0={20} v={10} color={C.curve} />
                      <text x={X(20)} y={ROAD_Y + 50} textAnchor="middle" fontSize={13} fill={C.ink}>
                        x₀ = 20 m
                      </text>
                      {beat >= 1 && (
                        <text x={X(60)} y={ROAD_Y + 50} textAnchor="middle" fontSize={13} fill={C.tangent}>
                          x = 60 m
                        </text>
                      )}
                    </Road>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta el coche</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El coche va con velocidad constante y pasa por la bandera de 40 m a los 2 s y por la de 70 m a los 4 s. ¿Dónde estaba al empezar y a qué velocidad va?</p>
                <p className="nb-caption">Arrastra los puntos de las dos escalas. Las fotos del coche se colocan solas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: posición inicial y velocidad del coche">
                  <Road>
                    {FLAGS.map((f) => (
                      <g key={f.t}>
                        <path d={`M${X(f.x)},${ROAD_Y} v-90 l18,7 l-18,7`} fill={`${C.secant}44`} stroke={C.secant} />
                        <text x={X(f.x) + 4} y={ROAD_Y - 96} fontSize={12} fill={C.secant}>
                          {`${f.t} s`}
                        </text>
                      </g>
                    ))}
                    <Strobe x0={state.x0} v={state.v} color={solved ? C.tangent : C.curve} />
                  </Road>
                  <Scale x0={110} y={240} width={250} min={0} max={50} step={5} value={state.x0} label="x₀" unit="m" color={C.ink} onChange={(x0) => setState((s) => (s.x0 === x0 ? s : { ...s, x0, checked: false }))} />
                  <Scale x0={110} y={290} width={250} min={0} max={25} step={5} value={state.v} label="v" unit="m/s" color={C.curve} onChange={(v) => setState((s) => (s.v === v ? s : { ...s, v, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
