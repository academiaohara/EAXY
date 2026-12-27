"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Control } from "./laboratorio";
import { Arrow } from "../fq2/fuerzas";
import { Wave } from "../fq2/luz";
import { CronometroSketch, ReglaLapizSketch } from "./tema12-sketches";

/** Física y Química 4.º ESO · 12 Ondas · 1. Movimiento ondulatorio. */

/** Reto: en una cuerda la onda tiene λ = 2 m y debe avanzar 10 m en 1 s. ¿Con qué frecuencia hay que agitarla? v = λ f → 5 Hz. */
export const LAMBDA = 2;
export const TARGET = 10;

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.f === "number" && Number.isInteger(s.f) && s.f >= 1 && s.f <= 6;
  return { f: ok ? (s.f as number) : 2, checked: s.checked === true };
};

/** Velocidad de propagación (m/s): v = λ · f. */
export const speed = (f: number, lambda = LAMBDA) => lambda * f;

export function checkFrequency(f: number) {
  const v = speed(f);
  if (v === TARGET) return { ok: true, message: "Conseguido: v = λ · f = 2 · 5 = 10 m/s. En 1 s caben 5 longitudes de onda." };
  return { ok: false, message: `Con ${f} Hz, v = 2 · ${f} = ${v} m/s: en 1 s la onda avanza ${v} m. Tiene que llegar a la marca de 10 m.` };
}

const r2 = (n: number) => Number(n.toFixed(2));

/** Escena del reto: 1 m = 30 px desde x = 80. */
const X = (m: number) => 80 + m * 30;

export default function L51Ondas() {
  const [state, setState] = useNotebookState("fq4-51", INITIAL, validate);
  const result = state.checked ? checkFrequency(state.f) : null;
  const solved = result?.ok === true;

  const rope = useRef<SVGGElement>(null);
  const pin = useRef<SVGGElement>(null);
  function run(f: number) {
    setState({ f, checked: false });
    for (const node of [rope.current, pin.current]) node?.getAnimations?.().forEach((a) => a.cancel());
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    rope.current?.animate?.([{ transform: `translateX(${-speed(f) * 30}px)` }, { transform: "translateX(0px)" }], 1000);
    pin.current?.animate?.(
      Array.from({ length: 25 }, (_, i) => ({ transform: `translateY(${30 * Math.sin((i * Math.PI) / 12)}px)` })),
      { duration: 1000 / f, iterations: f },
    );
  }
  const pages: NotebookPage[] = [
    {
      title: "Qué es una onda",
      beats: 2,
      tutor: {
        say: ["Una onda transporta energía de un sitio a otro sin transportar materia."],
        doubts: [
          {
            id: "corcho",
            label: "¿Un corcho en el agua avanza con las olas?",
            message: "Casi no: sube y baja en su sitio. Lo que avanza es la perturbación.",
          },
        ],
      },
    },
    {
      title: "Magnitudes de una onda",
      beats: 3,
      tutor: {
        say: ["Amplitud, longitud de onda, periodo y frecuencia describen una onda. Su velocidad depende del medio."],
        doubts: [
          {
            id: "medio",
            label: "¿Si agito más deprisa, va más rápida?",
            message: "No: en el mismo medio la velocidad no cambia. Si sube la frecuencia, baja la longitud de onda.",
          },
        ],
      },
    },
    {
      title: "Agita la cuerda",
      done: solved,
      tutor: {
        say: ["En esta cuerda las ondas tienen 2 m de longitud de onda. Ajusta la frecuencia para que el frente avance 10 m en 1 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "v = λ · f. ¿Cuántas veces cabe 2 m en 10 m?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-51" title="Movimiento ondulatorio" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía sin materia">Qué es una onda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una onda es una perturbación que se propaga transportando energía, pero no materia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Transversal: el medio vibra perpendicular al avance (una cuerda, la luz). Longitudinal: vibra en la misma dirección (el sonido).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Onda transversal y onda longitudinal">
                    <g pointerEvents="none">
                      <rect x={22} y={14} width={436} height={148} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                      <rect x={38} y={24} width={210} height={22} rx={11} fill="#fffef7" stroke={C.curve} strokeOpacity={0.5} strokeWidth={1} />
                      <text x={143} y={39} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                        Transversal · vibración ⊥ avance
                      </text>
                      <Wave x0={60} x1={420} y={96} lambda={120} amp={28} color={C.curve} />
                      <Arrow x1={300} y1={142} x2={400} y2={142} color={C.muted} label="avance" />
                      <Arrow x1={90} y1={112} x2={90} y2={60} color={C.derivative} />

                      <g opacity={beat >= 1 ? 1 : 0.18}>
                        <rect x={22} y={172} width={436} height={132} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                        <rect x={38} y={182} width={210} height={22} rx={11} fill="#fffef7" stroke={C.secant} strokeOpacity={0.5} strokeWidth={1} />
                        <text x={143} y={197} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.secant}>
                          Longitudinal · vibración ∥ avance
                        </text>
                        {Array.from({ length: 24 }, (_, i) => {
                          const x = r2(60 + i * 15 + 6 * Math.sin((i / 8) * 2 * Math.PI));
                          return <line key={i} x1={x} x2={x} y1={216} y2={264} stroke={C.secant} strokeWidth={2.1} strokeLinecap="round" />;
                        })}
                        <Arrow x1={60} y1={284} x2={120} y2={284} color={C.derivative} label="vibración" />
                      </g>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; v = λ f">Magnitudes de una onda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Amplitud A: lo más que se separa el medio de su posición. Longitud de onda λ: distancia entre dos crestas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Periodo T: tiempo de una oscilación. Frecuencia f = 1 / T, en hercios.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="v = \dfrac{\lambda}{T} = \lambda \cdot f" />
                    <Note tone="blue">En cada periodo, la onda avanza una longitud de onda.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Amplitud y longitud de onda">
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <ReglaLapizSketch x={64} y={54} w={46} opacity={0.85} />
                      <CronometroSketch x={412} y={54} w={46} opacity={0.85} />
                      <line x1={60} x2={420} y1={170} y2={170} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.4} />
                      <Wave x0={60} x1={420} y={170} lambda={160} amp={60} color={C.curve} />
                      <Arrow x1={100} y1={170} x2={100} y2={112} color={C.derivative} />
                      <text x="84" y="146" fontSize="14" fill={C.derivative}>
                        A
                      </text>
                      <line x1={100} x2={100} y1={96} y2={84} stroke={C.ink} strokeWidth={1.5} />
                      <line x1={260} x2={260} y1={96} y2={84} stroke={C.ink} strokeWidth={1.5} />
                      <Arrow x1={100} y1={90} x2={260} y2={90} color={C.ink} label="λ" />
                      {beat >= 1 && (
                        <>
                          <rect x={122} y={264} width={236} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                          <text x={240} y={280} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                            una oscilación completa tarda T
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Agita la cuerda</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  En cada ensayo se ajusta la tensión de la cuerda para mantener λ = 2 m. ¿Con qué frecuencia hay que agitarla para que el frente de
                  la onda avance 10 m en 1 s?
                </p>
                <p className="nb-caption">
                  Elige cuántas oscilaciones hará el vibrador en un segundo. Sigue el frente de onda y vuelve a pulsar para repetir el ensayo.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg
                  className="nb-graph"
                  viewBox="0 0 480 320"
                  role="group"
                  aria-label="Reto: frecuencia para que la onda avance 10 metros en un segundo"
                >
                  <g pointerEvents="none">
                    <rect x={20} y={10} width={440} height={240} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <rect x={96} y={20} width={288} height={24} rx={12} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.1} />
                    <text x={240} y={36} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={solved ? C.tangent : C.ink}>
                      {`λ = 2 m · f = ${state.f} Hz · avance = ${speed(state.f)} m`}
                    </text>
                    <line x1={X(0)} x2={X(12)} y1={150} y2={150} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.3} />
                    <rect x="34" y="104" width="32" height="92" rx="9" stroke={C.ink} fill="#b9dbe5" />
                    <path d="M50 114V186" stroke={C.ink} strokeWidth="5" strokeLinecap="round" />
                    <g ref={pin}>
                      <path d="M50 150H80" stroke={C.ink} strokeWidth="4" />
                      <circle cx="50" cy="150" r="8" fill="#ffbc5b" stroke={C.ink} />
                    </g>
                    <svg x="80" y="100" width="368" height="100" overflow="hidden">
                      <g ref={rope}>
                        <Wave x0={0} x1={speed(state.f) * 30} y={50} lambda={LAMBDA * 30} amp={30} color={solved ? C.tangent : C.curve} />
                        <circle cx={speed(state.f) * 30} cy="50" r="6" fill={C.point} stroke="white" />
                      </g>
                    </svg>
                    <line x1={X(TARGET)} x2={X(TARGET)} y1={86} y2={206} stroke={C.derivative} strokeWidth={2.2} />
                    <rect
                      x={X(TARGET) - 22}
                      y={64}
                      width={44}
                      height={20}
                      rx={10}
                      fill="#fffef7"
                      stroke={C.derivative}
                      strokeOpacity={0.5}
                      strokeWidth={1}
                    />
                    <text x={X(TARGET)} y={78} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                      10 m
                    </text>
                    {[0, 2, 4, 6, 8, 10, 12].map((m) => (
                      <text key={m} x={X(m)} y={228} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                        {`${m} m`}
                      </text>
                    ))}
                  </g>
                  {[1, 2, 3, 4, 5, 6].map((f, i) => (
                    <Control key={f} label={`Ensayar a ${f} Hz`} act={() => run(f)}>
                      <rect x={22 + i * 74} y="262" width="66" height="46" rx="12" fill={state.f === f ? C.curve : "#e3f2fa"} stroke={C.curve} />
                      <text x={55 + i * 74} y="291" fontSize="16" fill={state.f === f ? "white" : C.ink} textAnchor="middle">
                        {f} Hz
                      </text>
                    </Control>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
