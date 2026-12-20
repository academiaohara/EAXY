"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

import { plainRelation } from "../format";
import { Arrow } from "../fq2/fuerzas";
import { Wave } from "../fq2/luz";
import { AltavozOndaSketch } from "./tema12-sketches";

/** Física y Química 4.º ESO · 12 Ondas · 3. El sonido. */

/** Reto: el sonar de un barco oye el eco del fondo 0,4 s después (v = 1500 m/s en el agua). ¿A qué profundidad está? d = v t / 2 = 300 m. */
export const V_WATER = 1500;
export const ECHO = 0.4;

type State = { d: number; checked: boolean };
const INITIAL: State = { d: 100, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d / 50) && s.d >= 50 && s.d <= 500;
  return { d: ok ? (s.d as number) : 100, checked: s.checked === true };
};

/** Tiempo (s) que tarda el eco desde una profundidad d (m), redondeado a milésimas. */
export const echoTime = (d: number) => Math.round(((2 * d) / V_WATER) * 1000) / 1000;

export function checkSonar(d: number) {
  const t = echoTime(d);
  if (t === ECHO) return { ok: true, message: "Conseguido: el sonido baja y sube 600 m en 0,4 s, a 1500 m/s. El fondo está a 600 / 2 = 300 m." };
  return {
    ok: false,
    message: `A ${d} m, el sonido recorre ${2 * d} m entre ida y vuelta y tarda ${2 * d} / 1500 ${plainRelation(t)} s. El eco llegó a los 0,4 s.`,
  };
}

const r2 = (n: number) => Number(n.toFixed(2));

/** Escena: superficie en y = 70; 100 m = 40 px. */
const Y = (d: number) => 70 + (d / 100) * 40;

export default function L53Sonido() {
  const [state, setState] = useNotebookState("fq4-53", INITIAL, validate);
  const result = state.checked ? checkSonar(state.d) : null;
  const solved = result?.ok === true;

  const pulse = useRef<SVGGElement>(null);
  function ping() {
    setState((s) => ({ ...s, checked: true }));
    pulse.current?.getAnimations?.().forEach((a) => a.cancel());
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      pulse.current?.animate?.(
        [
          { transform: "translateY(0px)", opacity: 1 },
          { transform: `translateY(${Y(state.d) - Y(0)}px)`, opacity: 1 },
          { transform: "translateY(0px)", opacity: 1 },
        ],
        { duration: (5000 * 2 * state.d) / V_WATER },
      );
    }
  }
  const pages: NotebookPage[] = [
    {
      title: "Qué es el sonido",
      beats: 2,
      tutor: {
        say: ["El sonido es una onda mecánica longitudinal: compresiones y enrarecimientos del medio."],
        doubts: [
          {
            id: "ultra",
            label: "¿Qué son los ultrasonidos?",
            message: "Sonidos de más de 20 000 Hz: no los oímos, pero los usan los murciélagos, los delfines y las ecografías.",
          },
        ],
      },
    },
    {
      title: "Cualidades y eco",
      beats: 2,
      tutor: {
        say: ["Tono, intensidad y timbre distinguen unos sonidos de otros. El sonido también se refleja: es el eco."],
        doubts: [
          {
            id: "eco",
            label: "¿Por qué en casa no oigo eco?",
            message: "Si la pared está a menos de unos 17 m, el sonido reflejado llega antes de 0,1 s y se mezcla con el original: es reverberación.",
          },
        ],
      },
    },
    {
      title: "Mide el fondo",
      done: solved,
      tutor: {
        say: ["El sonar de un barco envía un pitido y oye el eco del fondo 0,4 s después. Baja el fondo hasta la profundidad correcta."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En 0,4 s el sonido recorre 1500 · 0,4 m, pero eso es ida y vuelta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-53" title="El sonido" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; onda mecánica longitudinal">Qué es el sonido</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuerpo que vibra empuja el aire: se forman compresiones y enrarecimientos que avanzan.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Velocidad: 343 m/s en el aire, unos 1500 m/s en el agua y unos 5000 m/s en el acero.</p>
                    <Note tone="blue">Oímos de 20 Hz a 20 000 Hz.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Compresiones del aire delante de un altavoz">
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <AltavozOndaSketch x={76} y={56} w={48} opacity={0.85} />
                      <rect x={142} y={28} width={236} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={260} y={44} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        Compresiones y enrarecimientos del medio
                      </text>
                      <path d="M50,130 h20 l30,-30 v120 l-30,-30 h-20 z" fill="#fffef7" stroke={C.ink} strokeWidth={1.8} strokeLinejoin="round" />
                      <path d="M50,130 h20 l30,-30 v120 l-30,-30 h-20 z" fill={`${C.curve}2c`} />
                      {Array.from({ length: 26 }, (_, i) => {
                        const x = r2(120 + i * 12 + 5 * Math.sin((i / 6) * 2 * Math.PI));
                        return <line key={i} x1={x} x2={x} y1={110} y2={210} stroke={C.secant} strokeWidth={2.1} strokeLinecap="round" />;
                      })}
                      {beat >= 1 && (
                        <g>
                          <Arrow x1={120} y1={246} x2={200} y2={246} color={C.muted} label="aire (343 m/s)" />
                          <Arrow x1={120} y1={278} x2={326} y2={278} color={C.curve} label="agua (1500 m/s)" />
                        </g>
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
              <PageHeading eyebrow="Explicar; tono, intensidad, timbre">Cualidades y eco</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Tono: depende de la frecuencia (grave o agudo). Intensidad: de la amplitud, en decibelios. Timbre: de la forma de la onda.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="d = \dfrac{v \cdot t}{2}" />
                    <p>El eco recorre el camino dos veces: ida y vuelta.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sonido grave, agudo y eco">
                    <g pointerEvents="none">
                      <rect x={20} y={14} width={440} height={288} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={38} y={30} width={404} height={164} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <Wave x0={56} x1={382} y={76} lambda={120} amp={22} color={C.curve} />
                      <Wave x0={56} x1={382} y={154} lambda={40} amp={22} color={C.derivative} />
                      <text x={392} y={80} fontSize={12} fontWeight={600} fill={C.curve}>
                        grave
                      </text>
                      <text x={392} y={158} fontSize={12} fontWeight={600} fill={C.derivative}>
                        agudo
                      </text>
                      {beat >= 1 && (
                        <g>
                          <line x1={398} x2={398} y1={214} y2={288} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
                          <Arrow x1={76} y1={238} x2={390} y2={238} color={C.secant} />
                          <text x="232" y="231" fill={C.secant} fontSize="13">
                            Ida
                          </text>
                          <Arrow x1={390} y1={270} x2={76} y2={270} color={C.secant} label="eco" />
                        </g>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mide el fondo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El sonar de un barco envía un pitido y recibe el eco del fondo 0,4 s después. En el agua el sonido va a 1500 m/s. ¿A qué profundidad
                  está el fondo?
                </p>
                <p className="nb-caption">
                  Arrastra el fondo marino y pulsa Comprobar para emitir un pulso. Observa la ida y el regreso a cámara lenta y compara el tiempo del
                  eco con 0,4 s.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={ping} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: profundidad del fondo marino">
                  <g pointerEvents="none">
                    <rect x={20} y={8} width={440} height={302} rx={15} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                    <text x="44" y="36" fontSize="14" fill={C.ink}>
                      Sonar · 1500 m/s
                    </text>
                    <text x="425" y="36" textAnchor="end" fontSize="15" fill={C.ink}>
                      Fondo · {state.d} m
                    </text>
                    <rect x="36" y="70" width="360" height={Y(state.d) - 70} fill="#b9e3f0" />
                    <path d="M36 70H396" stroke="#3584ad" strokeWidth="2" />
                    <g stroke={C.ink} strokeWidth="1.7" strokeLinejoin="round">
                      <path d="M210 50V17M199 21H221M214 28H229" strokeWidth="2" />
                      <rect x="191" y="35" width="37" height="22" rx="3" fill="white" />
                      <path d="M196 44H223" stroke="#548ba9" strokeWidth="7" strokeDasharray="7 3" />
                      <path d="M158 50L194 54H263L246 70H176Z" fill="#ec8752" />
                      <path d="M174 63H251" stroke="white" strokeWidth="3" />
                      <circle cx="210" cy="70" r="4" fill="#fff" />
                    </g>
                    <path d={`M36 ${Y(state.d)}h360V281H36Z`} fill="#e1cfaa" />
                    <path d={`M36 ${Y(state.d)}h360`} stroke={solved ? C.tangent : "#896546"} strokeWidth="3" />
                    <g transform={`translate(0 ${Y(state.d)})`}>
                      <path d="M55 0Q62 -11 74 -5Q89 -19 101 0M268 0Q287 -20 308 0" fill="#788e97" stroke={C.ink} />
                      <path d="M117 0q-10 -10 -4 -16M117 0q0 -10 8 -14" stroke="#278e79" strokeWidth="3" fill="none" />
                    </g>
                    <path d={`M210 70V${Y(state.d)}`} stroke="#287ea0" strokeDasharray="4 4" />
                    <g ref={pulse} opacity="0">
                      <ellipse cx="210" cy="70" rx="21" ry="5" stroke="#007777" strokeWidth="2" fill="#fff4b8" />
                      <circle cx="210" cy="70" r="4" fill="#ee7922" />
                    </g>
                    <text x="240" y="301" textAnchor="middle" fontSize="15" fill={solved ? C.tangent : C.ink}>
                      {state.checked ? `Ida y vuelta · ${2 * state.d} m     /     t ${plainRelation(echoTime(state.d))} s` : "Eco buscado · 0,4 s"}
                    </text>
                    {[100, 200, 300, 400, 500].map((d) => (
                      <text key={d} x={438} y={Y(d) + 4} textAnchor="end" fontSize={10} fill={C.muted}>
                        {`${d} m`}
                      </text>
                    ))}
                  </g>
                  <DraggablePoint
                    x={350}
                    y={Y(state.d)}
                    color={C.point}
                    step={20}
                    label={`Fondo a ${state.d} m`}
                    hitArea={{ x: 36, y: Y(state.d) - 11, width: 360, height: 22 }}
                    onMove={(_, y) => {
                      const d = Math.min(500, Math.max(50, 50 * Math.round((y - Y(0)) / 20)));
                      if (d !== state.d) {
                        pulse.current?.getAnimations?.().forEach((a) => a.cancel());
                        setState({ d, checked: false });
                      }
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
