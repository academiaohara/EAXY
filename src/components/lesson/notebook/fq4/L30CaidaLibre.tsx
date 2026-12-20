"use client";

import { useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Control } from "./laboratorio";
import { Ball } from "../fq2/energia";
import { hsub } from "../svg-sub";
import { PelotaSketch } from "./tema7-sketches";

/** Física y Química 4.º ESO · 07 Cinemática · 3. Caída libre y tiro vertical. */

/** Reto (g = 10 m/s²): lanzar una pelota hacia arriba para que suba justo hasta un balcón a 20 m → v₀ = 20 m/s. */
export const G = 10;
export const BALCONY = 20;

type State = { v: number; checked: boolean };
const INITIAL: State = { v: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.v === "number" && Number.isInteger(s.v / 5) && s.v >= 0 && s.v <= 30;
  return { v: ok ? (s.v as number) : 10, checked: s.checked === true };
};

/** Altura máxima (m) y tiempo de subida (s) de un tiro vertical desde el suelo. */
export const maxHeight = (v0: number) => (v0 * v0) / (2 * G);
export const riseTime = (v0: number) => v0 / G;

export function checkThrow(v: number) {
  const h = maxHeight(v);
  if (h === BALCONY) return { ok: true, message: "Conseguido: arriba v = 0, así que 0 = v₀² − 2 · 10 · 20 → v₀ = 20 m/s. Tarda 2 s en subir." };
  if (h < BALCONY) return { ok: false, message: `A ${v} m/s sube ${num(h)} m: se queda corta.` };
  return { ok: false, message: `A ${v} m/s sube ${num(h)} m: pasa de largo el balcón y llega a él todavía subiendo.` };
}

/** Escena: suelo en y = 280, 1 m = 5 px. */
const Y = (h: number) => 280 - h * 5;

export default function L30CaidaLibre() {
  const [state, setState] = useNotebookState("fq4-30", INITIAL, validate);
  const result = state.checked ? checkThrow(state.v) : null;
  const solved = result?.ok === true;
  const h = maxHeight(state.v);

  const ball = useRef<SVGGElement>(null);
  function launch(v: number) {
    setState({ v, checked: false });
    ball.current?.getAnimations?.().forEach((a) => a.cancel());
    if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      // La altura sigue 2t − t² para una subida de duración normalizada.
      ball.current?.animate?.([{ transform: `translateY(${Y(0) - Y(maxHeight(v))}px)` }, { transform: "translateY(0px)" }], {
        duration: riseTime(v) * 1000,
        easing: "cubic-bezier(0.333333,0.666667,0.666667,1)",
      });
    }
  }
  const pages: NotebookPage[] = [
    {
      title: "Caída libre",
      beats: 2,
      tutor: {
        say: ["Sin rozamiento del aire, todos los cuerpos caen con la misma aceleración: g ≈ 9,8 m/s², que aquí redondeamos a 10."],
        doubts: [
          {
            id: "pluma",
            label: "¿Y una pluma?",
            message: "El aire la frena mucho y el modelo no sirve. En el vacío, una pluma y un martillo caen a la vez.",
          },
        ],
      },
    },
    {
      title: "Tiro vertical",
      beats: 2,
      tutor: {
        say: ["Si se lanza hacia arriba, sube frenando, se para un instante y cae."],
        doubts: [
          {
            id: "arriba",
            label: "¿La aceleración es cero arriba?",
            message: "No: la velocidad es cero, pero la aceleración sigue siendo g hacia abajo. Por eso vuelve a caer.",
          },
        ],
      },
    },
    {
      title: "Lanza la pelota al balcón",
      done: solved,
      tutor: {
        say: ["Lanza una pelota desde el suelo para que suba justo hasta el balcón, a 20 m, y llegue allí parada."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En el punto más alto v = 0. Usa v² = v₀² − 2 g h con h = 20 m." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-30" title="Caída libre y tiro vertical" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; MRUA con a = g">Caída libre</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = g\,t \qquad h = \tfrac12 g t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Desde 45 m: 45 = 5 t² → t = 3 s, y llega a 10 · 3 = 30 m/s.</p>
                    <Note tone="blue">Cada segundo cae más que el anterior: 5, 15, 25 m…</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Posiciones de una piedra que cae, segundo a segundo">
                    <g pointerEvents="none">
                      <rect x={28} y={18} width={424} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <PelotaSketch x={392} y={70} w={54} opacity={0.85} />
                      <line x1={120} x2={120} y1={Y(45)} y2={280} stroke={C.muted} strokeWidth={1.4} />
                      {[0, 15, 30, 45].map((m) => (
                        <g key={m}>
                          <line x1={115} x2={125} y1={Y(m)} y2={Y(m)} stroke={C.muted} strokeWidth={1.3} />
                          <text x={110} y={Y(m) + 4} textAnchor="end" fontSize={10.5} fill={C.muted}>
                            {`${m} m`}
                          </text>
                        </g>
                      ))}
                      <rect x={148} y={280} width={184} height={12} rx={3} fill="#e8dfd0" />
                      <line x1={144} x2={336} y1={280} y2={280} stroke={C.ink} strokeWidth={2} />
                      <line x1={240} x2={240} y1={Y(45)} y2={280} stroke={C.muted} strokeDasharray="4 4" />
                      {[0, 1, 2, 3].map((k) => {
                        const cy = Y(45 - 5 * k * k);
                        return (
                          <g key={k} opacity={beat >= 1 || k === 0 ? 1 : 0.18}>
                            <Ball x={240} y={cy} r={10} />
                            <rect x={262} y={cy - 10} width={42} height={20} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1} />
                            <text x={283} y={cy + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                              {`${k} s`}
                            </text>
                            {k > 0 && (
                              <text x={312} y={cy + (k === 3 ? -9 : 4)} fontSize={10.5} fill={C.curve}>
                                {`${k * 10} m/s`}
                              </text>
                            )}
                          </g>
                        );
                      })}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; subir frenando">Tiro vertical</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="v = v_0 - g\,t \qquad h = v_0 t - \tfrac12 g t^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Lanzada a 30 m/s: tarda 30 / 10 = 3 s en subir y llega a 30 · 3 − 5 · 9 = 45 m.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Pelota lanzada hacia arriba">
                    <g pointerEvents="none">
                      <rect x={28} y={18} width={424} height={284} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <PelotaSketch x={392} y={70} w={54} opacity={0.85} />
                      <line x1={120} x2={120} y1={Y(45)} y2={280} stroke={C.muted} strokeWidth={1.4} />
                      {[0, 25, 45].map((m) => (
                        <g key={m}>
                          <line x1={115} x2={125} y1={Y(m)} y2={Y(m)} stroke={C.muted} strokeWidth={1.3} />
                          <text x={110} y={Y(m) + 4} textAnchor="end" fontSize={10.5} fill={C.muted}>
                            {`${m} m`}
                          </text>
                        </g>
                      ))}
                      <rect x={148} y={280} width={184} height={12} rx={3} fill="#e8dfd0" />
                      <line x1={144} x2={336} y1={280} y2={280} stroke={C.ink} strokeWidth={2} />
                      <line x1={240} x2={240} y1={280} y2={beat >= 1 ? Y(45) : Y(25)} stroke={C.derivative} strokeDasharray="4 4" strokeWidth={2} />
                      <path
                        d="M192,272 v-54 m-5,8 l5,-8 l5,8"
                        fill="none"
                        stroke={C.curve}
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text x={192} y={208} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.curve}>
                        {hsub("v₀ = 30 m/s")}
                      </text>
                      <path
                        d="M320,120 v46 m-5,-8 l5,8 l5,-8"
                        fill="none"
                        stroke={C.muted}
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text x={332} y={146} fontSize={11} fill={C.muted}>
                        {hsub("g = 10 m/s²")}
                      </text>
                      <Ball x={240} y={beat >= 1 ? Y(45) : Y(25)} r={10} color={C.derivative} />
                      {beat >= 1 && (
                        <>
                          <rect
                            x={260}
                            y={Y(45) - 11}
                            width={104}
                            height={22}
                            rx={11}
                            fill="#fffef7"
                            stroke={C.derivative}
                            strokeOpacity={0.55}
                            strokeWidth={1.2}
                          />
                          <text x={312} y={Y(45) + 4} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.derivative}>
                            v = 0 · 45 m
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Lanza la pelota al balcón</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Desde el suelo lanzas una pelota hacia arriba. El balcón está a 20 m. ¿Con qué velocidad hay que lanzarla para que llegue justo
                  allí, parada? (g = 10 m/s²)
                </p>
                <p className="nb-caption">
                  Pulsa una velocidad para lanzar la pelota. La imagen se congela en el punto más alto. Puedes repetir cada lanzamiento.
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
                  aria-label="Reto: velocidad de lanzamiento para llegar a un balcón a 20 metros"
                >
                  <g pointerEvents="none">
                    <rect x={28} y={50} width={424} height={254} rx={16} fill="#eaf5fa" stroke="#d9d0be" strokeWidth={1.4} />
                    <path d="M296 62H400" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
                    <rect x={302} y={Y(45) + 6} width={92} height={Y(0) - Y(45) - 6} rx={4} fill="#f3ead6" stroke={C.ink} strokeWidth={1.8} />
                    {[0, 1, 2, 3].map((row) => (
                      <g key={row}>
                        <rect x={318} y={76 + row * 48} width={22} height={24} rx={3} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                        <rect x={356} y={76 + row * 48} width={22} height={24} rx={3} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      </g>
                    ))}

                    <rect x={266} y={Y(BALCONY) - 2} width={36} height={7} rx={2} fill={C.ink} />
                    <path
                      d={`M268,${Y(BALCONY) - 2} v-24 M276,${Y(BALCONY) - 2} v-24 M284,${Y(BALCONY) - 2} v-24 M292,${Y(BALCONY) - 2} v-24 M268,${Y(BALCONY) - 26} h34`}
                      stroke={C.ink}
                      strokeWidth={1.6}
                    />
                    <line
                      x1={236}
                      x2={298}
                      y1={Y(BALCONY)}
                      y2={Y(BALCONY)}
                      stroke={C.tangent}
                      strokeOpacity={0.55}
                      strokeWidth={1.4}
                      strokeDasharray="4 4"
                    />
                    <rect
                      x={310}
                      y={Y(BALCONY) - 12}
                      width={76}
                      height={20}
                      rx={10}
                      fill="#fffef7"
                      stroke={C.tangent}
                      strokeOpacity={0.5}
                      strokeWidth={1.1}
                    />
                    <text x={348} y={Y(BALCONY) + 2} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.tangent}>
                      balcón · 20 m
                    </text>
                    <rect x={144} y={280} width={258} height={12} rx={3} fill="#e8dfd0" />
                    <line x1={144} x2={406} y1={280} y2={280} stroke={C.ink} strokeWidth={2} />
                    <line x1={240} x2={240} y1={280} y2={Y(h)} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1.8} />
                    <g ref={ball}>
                      <Ball x={240} y={Y(h) - 10} r={10} color={solved ? C.tangent : C.derivative} />
                    </g>
                    <rect
                      x={134}
                      y={Math.max(60, Y(h) - 21)}
                      width={96}
                      height={22}
                      rx={11}
                      fill="#fffef7"
                      stroke={solved ? C.tangent : C.derivative}
                      strokeOpacity={0.5}
                      strokeWidth={1.1}
                    />
                    <text
                      x={182}
                      y={Math.max(75, Y(h) - 6)}
                      textAnchor="middle"
                      fontSize={11}
                      fontWeight={600}
                      fill={solved ? C.tangent : C.derivative}
                    >
                      {hsub(`h máx = ${num(h)} m`)}
                    </text>
                  </g>
                  <text x="240" y="29" textAnchor="middle" fill={C.ink} fontSize="16">
                    Lanzamiento · {state.v} m/s · subida en {num(riseTime(state.v))} s
                  </text>
                  {[5, 10, 15, 20, 25, 30].map((v, i) => (
                    <Control key={v} label={`Lanzar a ${v} m/s`} act={() => launch(v)}>
                      <g transform={`translate(46 ${65 + i * 39})`}>
                        <rect width="82" height="33" rx="10" stroke={C.curve} fill={state.v === v ? C.curve : "white"} />
                        <path d="M14 24V9 M9 14L14 9L19 14" fill="none" stroke={state.v === v ? "white" : C.curve} strokeWidth="2" />
                        <text x="49" y="21" fontSize="14" textAnchor="middle" fill={state.v === v ? "white" : C.ink}>
                          {v} m/s
                        </text>
                      </g>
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
