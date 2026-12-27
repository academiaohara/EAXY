"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Car } from "./movimiento";
import { Agarre } from "../interactivos/Agarre";

import { hsub } from "../svg-sub";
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
      <rect x={X(0) - 6} y={ROAD_Y - 5} width={X(100) - X(0) + 18} height={11} rx={3} fill="#e2e8f0" />
      <line x1={X(0) - 6} x2={X(100) + 12} y1={ROAD_Y - 5} y2={ROAD_Y - 5} stroke={C.ink} strokeWidth={1.2} />
      <line x1={X(0) - 6} x2={X(100) + 12} y1={ROAD_Y + 6} y2={ROAD_Y + 6} stroke={C.ink} strokeWidth={1.2} />
      <line x1={X(0)} x2={X(100) + 8} y1={ROAD_Y} y2={ROAD_Y} stroke="#ffffff" strokeWidth={1.2} strokeDasharray="8 6" />
      {Array.from({ length: 11 }, (_, i) => i * 10).map((m) => (
        <g key={m}>
          <line x1={X(m)} x2={X(m)} y1={ROAD_Y + 6} y2={ROAD_Y + (m % 20 === 0 ? 12 : 9)} stroke={m % 20 === 0 ? C.ink : C.muted} strokeWidth={m % 20 === 0 ? 1.4 : 1} />
          {m % 20 === 0 && (
            <text x={X(m)} y={ROAD_Y + 26} textAnchor="middle" fontSize={12} fill={C.muted}>
              {m}
            </text>
          )}
        </g>
      ))}
      <text x={X(100) + 18} y={ROAD_Y + 26} fontSize={12} fill={C.muted}>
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
        const px = X(x);
        const ly = ROAD_Y - 40 - (t % 2) * 16;
        return (
          <g key={t}>
            <Car x={px} y={ROAD_Y - 5} color={color} opacity={0.32 + t * 0.16} />
            <circle cx={px} cy={ROAD_Y - 5} r={3} fill={color} />
            <line x1={px} x2={px} y1={ROAD_Y - 26} y2={ly + 6} stroke={color} strokeWidth={1} strokeDasharray="2 3" opacity={0.6} />
            <text x={px} y={ly} textAnchor="middle" fontSize={11} fontWeight={600} fill={color}>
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
    <Notebook lessonId="fq2-27" title="El movimiento rectilíneo uniforme" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; fotos cada segundo">Velocidad constante</PageHeading>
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
                      {beat >= 1 && (
                        <>
                          {[0, 1, 2, 3].map((t) => {
                            const xL = X(t * 20) + 4;
                            const xR = X(t * 20 + 20) - 4;
                            const ay = ROAD_Y + 46;
                            return (
                              <g key={t}>
                                <line x1={xL} x2={xR - 5} y1={ay} y2={ay} stroke={C.tangent} strokeWidth={1.8} />
                                <path d={arrowHeadPath(xL, ay, xR, ay, 6.5)} fill={C.tangent} />
                                <text x={(xL + xR) / 2} y={ay + 18} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.tangent}>
                                  +20 m
                                </text>
                              </g>
                            );
                          })}
                          <rect x={78} y={248} width={324} height={32} rx={8} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.1} />
                          <text x={240} y={269} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                            misma distancia cada segundo → v = 20 m/s constante
                          </text>
                        </>
                      )}
                    </Road>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dónde está en cada instante">La ecuación del MRU</PageHeading>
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
                      <line x1={X(20)} x2={X(20)} y1={ROAD_Y + 6} y2={ROAD_Y + 46} stroke={C.ink} strokeWidth={1.1} strokeDasharray="3 3" />
                      <text x={X(20)} y={ROAD_Y + 60} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                        {hsub("x₀ = 20 m")}
                      </text>
                      {beat >= 1 && (
                        <>
                          <line x1={X(60)} x2={X(60)} y1={ROAD_Y + 6} y2={ROAD_Y + 46} stroke={C.tangent} strokeWidth={1.1} strokeDasharray="3 3" />
                          <text x={X(60)} y={ROAD_Y + 60} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                            x = 60 m (t = 4 s)
                          </text>
                          <line x1={X(20) + 4} x2={X(60) - 10} y1={ROAD_Y + 80} y2={ROAD_Y + 80} stroke={C.tangent} strokeWidth={2} />
                          <path d={arrowHeadPath(X(20) + 4, ROAD_Y + 80, X(60) - 4, ROAD_Y + 80, 7.5)} fill={C.tangent} />
                          <text x={(X(20) + X(60)) / 2} y={ROAD_Y + 98} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                            + v · t = +40 m
                          </text>
                        </>
                      )}
                    </Road>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const photoX = (m: number) => 82 + 2.46 * m;
        const changePhoto = (time: number, meters: number) => {
          setState((s) => {
            const x0 = time === 0 ? Math.max(0, Math.min(50, Math.round(meters / 5) * 5)) : s.x0;
            const v = time === 2 ? Math.max(0, Math.min(25, Math.round((meters - x0) / 10) * 5)) : s.v;
            return s.x0 === x0 && s.v === v ? s : { x0, v, checked: false };
          });
        };
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta el coche</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El coche va con velocidad constante y pasa por la bandera de 40 m a los 2 s y por la de 70 m a los 4 s. ¿Dónde estaba al empezar y a qué velocidad va?</p>
                <p className="nb-caption">Mueve el coche de 0 s para cambiar la salida. Mueve el de 2 s para cambiar la velocidad. La foto de 4 s se calcula sola. Haz coincidir el frontal con las dos banderas.</p>
                <p className="nb-caption" role="status">Salida · {state.x0} m. Velocidad · {state.v} m/s.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Fotografías del coche a los 0, 2 y 4 segundos">
                  {[0, 2, 4].map((time, i) => {
                    const meters = position(state.x0, state.v, time);
                    const x = photoX(meters);
                    const y = 73 + i * 95;
                    const flag = FLAGS.find((f) => f.t === time);
                    const hit = flag?.x === meters;
                    const color = hit ? C.tangent : C.curve;
                    return (
                      <g key={time}>
                        <rect x={8} y={y - 63} width={464} height={87} rx={10} fill={hit ? "#eef8f1" : "#f2f6fa"} />
                        <text x={21} y={y - 40} fontSize={16} fontWeight={700} fill={C.ink}>{time} s</text>
                        <text x={454} y={y - 40} textAnchor="end" fontSize={15} fill={color}>{meters} m</text>
                        <path d={`M27 ${y + 3} H458`} stroke="#64758a" strokeWidth={6} strokeLinecap="round" />
                        {Array.from({ length: 16 }, (_, j) => (
                          <g key={j} transform={`translate(${photoX(10 * j)} ${y + 3})`}>
                            <path d="M0 -3 V3" stroke="#fff" />
                            {j % 3 === 0 && <text y={17} textAnchor="middle" fill={C.muted} fontSize={11}>{10 * j}</text>}
                          </g>
                        ))}
                        {flag && (
                          <g transform={`translate(${photoX(flag.x)} ${y})`} fill={hit ? C.tangent : C.secant}>
                            <path d="M0 0 V-49" stroke={hit ? C.tangent : C.secant} strokeWidth={2} />
                            <path d="M0 -50 l23 8 -23 8 Z" />
                            <text x={28} y={-38} fontSize={14}>{flag.x} m{hit ? " ✓" : ""}</text>
                          </g>
                        )}
                        {time === 4 ? <Car x={x} y={y} color={solved ? C.tangent : C.ink} /> : (
                          <Agarre x={x} y={y} label={`Coche a los ${time} s, ${meters} m`}
                            onMove={(px) => changePhoto(time, (px - 82) / 2.46)}
                            onStep={(d) => changePhoto(time, meters + d * (time ? 10 : 5))}>
                            <rect x={-47} y={-30} width={54} height={33} fill="transparent" />
                            <Car x={0} y={0} color={color} />
                          </Agarre>
                        )}
                      </g>
                    );
                  })}
                  <text x={240} y={311} textAnchor="middle" fontSize={14} fill={C.muted}>Posición en metros</text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
