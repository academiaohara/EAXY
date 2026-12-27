"use client";

import { useEffect, useRef } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "./movimiento";
import { Arrow } from "./fuerzas";
import { Wave } from "./luz";

/** Física y Química 2.º ESO · 09 La luz y el sonido · 4. El sonido. */

export const SOUND = 340;
export const TARGET_ECHO = 2;

/** Reto: colocar la pared para oír el eco a los 2 s. */
type State = { d: number; checked: boolean };
const INITIAL: State = { d: 170, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.d === "number" && Number.isInteger(s.d / 85) && s.d >= 85 && s.d <= 680;
  return { d: ok ? (s.d as number) : 170, checked: s.checked === true };
};

/** Tiempo que tarda el eco (ida y vuelta) con el obstáculo a `d` metros. */
export const echoTime = (d: number, v = SOUND) => (2 * d) / v;

export function checkEcho(d: number) {
  const t = echoTime(d);
  if (t === TARGET_ECHO) return { ok: true, message: "Conseguido: el sonido va y vuelve, 2 · 340 = 680 m, y tarda 680 / 340 = 2 s." };
  return { ok: false, message: `Con la pared a ${d} m, el sonido recorre 2 · ${d} = ${2 * d} m y tarda ${2 * d} / 340 = ${num(t)} s; el eco tiene que llegar a los 2 s.` };
}

/** Persona esquemática con los pies en (x, y). */
function Person({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={C.ink} strokeWidth={1.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-8 -22 L-11 -3 H-4 L1 -16 L4 -3 H11 L8 -24" fill="#446787" />
      <path d="M-12 -4 H-5 L-1 0 H-12 Z M4 -4 H11 L15 0 H4 Z" fill="#20354b" />
      <path d="M-4 -46 V-40 H5 V-49 M-8 -57 Q-4 -69 7 -62 L10 -55 L12 -52 H9 Q9 -44 -1 -46 L-7 -50 Z" fill="#efb184" />
      <path d="M-6 -48 Q-16 -65 0 -66 Q10 -66 10 -60 L1 -58 L-2 -51 Z" fill="#483340" />
      <path d="M-11 -22 Q-12 -45 -4 -44 L5 -42 L10 -22 Z" fill="#309598" />
      <path d="M-5 -39 L6 -32 L13 -44" stroke={C.ink} strokeWidth={8} />
      <path d="M-5 -39 L6 -32 L13 -44" stroke="#52b9b3" strokeWidth={5} />
      <path d="M13 -44 L14 -48" stroke="#d88a5b" strokeWidth={5} />
      <circle cx={6} cy={-55} r={0.8} fill={C.ink} />
      <path d="M15 -59 q5 5 0 10 M20 -62 q7 8 0 16" stroke={C.curve} strokeWidth={1.5} />
    </g>
  );
}

/** Escena del eco: persona en x = 48, pared a `d` m. */
const X0 = 48;
const PXM = 380 / 680;

function EchoScene({ d, color = C.curve, done = false }: { d: number; color?: string; done?: boolean }) {
  const wx = X0 + d * PXM;
  const tight = wx - X0 < 85;
  const midX = (X0 + 20 + wx - 6) / 2;
  return (
    <g>
      <path d="M22 212 L92 155 L114 172 L176 104 L268 198 L360 118 L458 208 V226 H22 Z" fill="#e1eff5" />
      <path d="M149 134 L176 104 L205 134 L178 124 L168 134 L162 126 Z" fill="white" />
      <path d="M22 217 Q107 185 223 214 T458 196 V226 H22 Z" fill="#bbded6" />
      <line x1={22} x2={458} y1={226} y2={226} stroke={C.ink} strokeWidth={1.8} />
      <Person x={X0} y={226} />
      {/* Pared con textura sutil y arquitos de rebote */}
      <rect x={wx} y={84} width={18} height={142} rx={3} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.6} />
      {[108, 134, 160, 186, 210].map((ly) => (
        <line key={ly} x1={wx} x2={wx + 18} y1={ly} y2={ly} stroke={`${C.ink}44`} strokeWidth={1} />
      ))}
      <path d={`M${wx - 5},${144} q-6,9 0,18`} fill="none" stroke={done ? C.tangent : C.derivative} strokeWidth={1.4} />

      {/* Flechas de ida y vuelta */}
      <Arrow x1={X0 + 22} y1={132} x2={wx - 6} y2={132} color={color} width={2.8} />
      <text
        x={tight ? wx + 26 : midX}
        y={tight ? 136 : 118}
        textAnchor={tight ? "start" : "middle"}
        fontSize={12.5}
        fontWeight={700}
        fill={color}
        paintOrder="stroke"
        stroke="#fffef7"
        strokeWidth={4}
      >
        ida
      </text>

      <Arrow x1={wx - 6} y1={174} x2={X0 + 22} y2={174} color={done ? C.tangent : C.derivative} width={2.8} />
      <text
        x={tight ? wx + 26 : midX}
        y={tight ? 178 : 194}
        textAnchor={tight ? "start" : "middle"}
        fontSize={12.5}
        fontWeight={700}
        fill={done ? C.tangent : C.derivative}
        paintOrder="stroke"
        stroke="#fffef7"
        strokeWidth={4}
      >
        vuelta
      </text>

      {/* Cota de distancia abajo */}
      <line x1={X0} x2={wx} y1={264} y2={264} stroke={C.muted} strokeWidth={1.4} />
      <line x1={X0} x2={X0} y1={258} y2={270} stroke={C.muted} />
      <line x1={wx} x2={wx} y1={258} y2={270} stroke={C.muted} />
      <rect x={Math.max(40, (X0 + wx) / 2 - 28)} y={272} width={56} height={22} rx={6} fill="#fffef7" stroke={`${C.muted}66`} />
      <text x={Math.max(68, (X0 + wx) / 2)} y={287} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
        {`${d} m`}
      </text>
    </g>
  );
}

function EchoPulse({ d }: { d: number }) {
  const pulse = useRef<SVGAnimateElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const delay = echoTime(d);
  useEffect(() => () => { void audio.current?.close(); }, []);

  function play() {
    pulse.current?.beginElement();
    if (!window.AudioContext) return;
    void audio.current?.close();
    const context = new AudioContext();
    audio.current = context;
    const start = context.currentTime;
    for (const offset of [0, delay]) {
      const tone = context.createOscillator();
      const gain = context.createGain();
      const t = start + offset;
      tone.frequency.value = 660;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(offset ? 0.045 : 0.09, t + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      tone.connect(gain).connect(context.destination);
      tone.start(t);
      tone.stop(t + 0.15);
      if (offset) tone.onended = () => {
        if (audio.current === context && context.state !== "closed") {
          audio.current = null;
          void context.close();
        }
      };
    }
  }

  return (
    <g data-notebook-interactive="true">
      <circle cx={-20} cy={166} r={7} stroke="white" strokeWidth={2} fill={C.point} pointerEvents="none">
        <animate ref={pulse} attributeName="cx" begin="indefinite" dur={`${delay}s`}
          values={`${X0 + 22};${X0 + d * PXM};${X0 + 22}`} />
      </circle>
      <g role="button" aria-label="Emitir pulso" tabIndex={0} style={{ cursor: "pointer" }}
        onClick={play} onKeyDown={event => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.stopPropagation();
          event.preventDefault();
          if (!event.repeat) play();
        }}>
        <rect x={300} y={272} width={156} height={36} rx={18} fill={C.curve} />
        <path d="M318 284 L328 290 L318 296 Z" fill="white" />
        <text x={385} y={295} textAnchor="middle" fill="white" fontWeight={700} fontSize={14}>Emitir pulso</text>
      </g>
    </g>
  );
}

export default function L43Sonido() {
  const [state, setState] = useNotebookState("fq2-43", INITIAL, validate);
  const result = state.checked ? checkEcho(state.d) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una onda que necesita un medio",
      beats: 2,
      tutor: {
        say: ["El sonido nace de una vibración que se propaga por un medio material: sólido, líquido o gas."],
        doubts: [{ id: "espacio", label: "¿Se oye algo en el espacio?", message: "No: en el vacío no hay partículas que vibren, así que el sonido no se propaga." }],
      },
    },
    {
      title: "Tono e intensidad",
      beats: 2,
      tutor: {
        say: ["La frecuencia decide si un sonido es grave o agudo; la amplitud, si es fuerte o débil."],
        doubts: [{ id: "timbre", label: "¿Y el timbre?", message: "Es lo que distingue una flauta de un violín aunque toquen la misma nota con la misma intensidad: la forma de la onda." }],
      },
    },
    {
      title: "El eco",
      beats: 2,
      tutor: {
        say: ["El eco es el sonido que rebota en un obstáculo y vuelve hasta ti."],
        doubts: [{ id: "trueno", label: "¿Por qué el trueno llega después del rayo?", message: "La luz llega casi al instante; el sonido va a unos 340 m/s. Si el trueno tarda 3 s, la tormenta está a unos 1020 m." }],
      },
    },
    {
      title: "Coloca la pared",
      done: solved,
      tutor: {
        say: ["Gritas frente a una pared. Colócala a la distancia justa para oír el eco a los 2 s."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En 2 s el sonido recorre 680 m, pero es ida y vuelta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-43" title="El sonido" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una onda mecánica">Una onda que necesita un medio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una cuerda, una membrana o las cuerdas vocales vibran y empujan las partículas del aire. Se forman zonas apretadas y zonas separadas que avanzan: una onda <strong>longitudinal</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cuanto más rígido es el medio, más deprisa va el sonido:</p>
                    <Note tone="blue">Aire ≈ 343 m/s · agua ≈ 1500 m/s · acero ≈ 5000 m/s</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Altavoz que comprime y separa las partículas del aire">
                    {/* Bandas de compresión reales (k = 4, 12, 20) */}
                    {[170, 282, 394].map((cx) => (
                      <rect key={cx} x={cx - 18} y={108} width={36} height={104} rx={8} fill={`${C.curve}14`} />
                    ))}

                    {/* Altavoz */}
                    <rect x={28} y={134} width={22} height={52} rx={3} fill="#e2e8f0" stroke={C.ink} strokeWidth={1.6} />
                    <path d="M50,134 l30,-30 v112 l-30,-30 z" fill="#eef5fc" stroke={C.ink} strokeWidth={1.6} />
                    <path d="M88,136 q8,24 0,48" fill="none" stroke={C.curve} strokeWidth={1.8} />

                    {/* Partículas de aire en 5 filas con compresiones y rarefacciones */}
                    {Array.from({ length: 24 }, (_, k) => {
                      const x = 114 + k * 14 + 6.5 * Math.sin((k * 2 * Math.PI) / 8);
                      return [118, 139, 160, 181, 202].map((py, r) => (
                        <circle key={`${k}-${r}`} cx={x} cy={py} r={3} fill={C.curve} fillOpacity={0.82} />
                      ));
                    })}

                    {/* Etiquetas alineadas exactamente con compresión (k=4, x=170) y rarefacción (k=16, x=338) */}
                    <line x1={170} x2={170} y1={98} y2={110} stroke={C.curve} strokeWidth={1.3} />
                    <rect x={122} y={76} width={96} height={22} rx={6} fill="#fffef7" stroke={`${C.curve}77`} />
                    <text x={170} y={91} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                      compresión
                    </text>

                    <line x1={338} x2={338} y1={98} y2={110} stroke={C.muted} strokeWidth={1.3} />
                    <rect x={288} y={76} width={100} height={22} rx={6} fill="#fffef7" stroke={`${C.muted}77`} />
                    <text x={338} y={91} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      rarefacción
                    </text>

                    <Arrow x1={168} y1={242} x2={328} y2={242} color={C.derivative} label="avance de la onda" labelSide="below" width={3} />

                    {beat >= 1 && (
                      <g>
                        <rect x={76} y={24} width={328} height={28} rx={14} fill="#eef5fc" stroke={`${C.curve}66`} />
                        <text x={240} y={42} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                          Sin partículas (en el vacío), no hay sonido
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; frecuencia y amplitud">Tono e intensidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Tono</strong>: a más frecuencia (en hercios, Hz), más agudo. El oído humano oye de unos 20 Hz a 20 000 Hz.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Intensidad</strong>: a más amplitud, más fuerte suena. La distancia entre dos crestas es la longitud de onda:</p>
                    <Formula tex="\lambda = \dfrac{v}{f}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ondas grave y aguda, débil y fuerte">
                    {beat === 0 ? (
                      <g>
                        <rect x={44} y={24} width={220} height={26} rx={8} fill="#eef5fc" stroke={`${C.curve}66`} />
                        <text x={154} y={41} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                          Grave · frecuencia baja (λ grande)
                        </text>
                        <Wave x0={52} x1={436} y={102} lambda={192} amp={28} axis color={C.curve} />
                        <line x1={100} x2={292} y1={66} y2={66} stroke={C.curve} strokeWidth={1.6} />
                        <line x1={100} x2={100} y1={61} y2={71} stroke={C.curve} />
                        <line x1={292} x2={292} y1={61} y2={71} stroke={C.curve} />
                        <rect x={184} y={56} width={24} height={18} rx={5} fill="#fffef7" />
                        <text x={196} y={69} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.curve}>
                          λ
                        </text>

                        <rect x={44} y={168} width={236} height={26} rx={8} fill="#fdf2f0" stroke={`${C.derivative}66`} />
                        <text x={162} y={185} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          Agudo · frecuencia alta (λ pequeña)
                        </text>
                        <Wave x0={52} x1={436} y={244} lambda={48} amp={28} axis color={C.derivative} />
                      </g>
                    ) : (
                      <g>
                        <rect x={44} y={24} width={206} height={26} rx={8} fill="#eef5fc" stroke={`${C.curve}66`} />
                        <text x={147} y={41} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.curve}>
                          Débil · poca amplitud
                        </text>
                        <Wave x0={42} x1={380} y={96} lambda={96} amp={14} axis color={C.curve} />

                        <rect x={44} y={150} width={216} height={26} rx={8} fill="#fdf2f0" stroke={`${C.derivative}66`} />
                        <text x={152} y={167} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
                          Fuerte · mucha amplitud
                        </text>
                        <Wave x0={42} x1={380} y={242} lambda={96} amp={44} axis color={C.derivative} />

                        {/* Cota de amplitud limpia en el margen derecho de la onda */}
                        <line x1={354} x2={404} y1={198} y2={198} stroke={C.muted} strokeDasharray="3 3" />
                        <line x1={380} x2={404} y1={242} y2={242} stroke={C.muted} strokeDasharray="3 3" />
                        <line x1={396} x2={396} y1={198} y2={242} stroke={C.ink} strokeWidth={1.8} />
                        <path d="M392,203 L396,198 L400,203 M392,237 L396,242 L400,237" fill="none" stroke={C.ink} strokeWidth={1.5} />
                        <rect x={406} y={209} width={62} height={22} rx={6} fill="#fffef7" stroke={`${C.ink}44`} />
                        <text x={437} y={224} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          amplitud
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; ida y vuelta">El eco</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El sonido rebota en un obstáculo y vuelve. Recorre la distancia dos veces:</p>
                    <Formula tex="t = \dfrac{2\,d}{v}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con una pared a 170 m: t = 2 · 170 / 340 = 1 s.</p>
                    <Note tone="green">Murciélagos y delfines usan el eco para orientarse.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El sonido va hasta la pared y vuelve">
                    <rect x={118} y={18} width={244} height={28} rx={14} fill="#eef5fc" stroke={`${C.curve}66`} />
                    <text x={240} y={36} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.ink}>
                      {beat >= 1 ? "2 · 170 m = 340 m → eco en 1 s" : "El sonido va y vuelve: 2 · d"}
                    </text>
                    <EchoScene d={beat >= 1 ? 170 : 340} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Coloca la pared</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Gritas frente a una pared y quieres oír el eco a los 2 s. El sonido va a 340 m/s. ¿A qué distancia tiene que estar la pared?</p>
                <p className="nb-caption">Arrastra la pared y pulsa «Emitir pulso». Escucha el eco y sigue el recorrido de ida y vuelta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: distancia de la pared para oír el eco a los 2 segundos">
                  <rect x={118} y={16} width={244} height={30} rx={15} fill={solved ? "#e7f5ec" : "#fffef7"} stroke={solved ? C.tangent : C.curve} strokeWidth={1.5} />
                  <text x={240} y={36} textAnchor="middle" fontSize={14} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {`eco al cabo de ${num(echoTime(state.d))} s`}
                  </text>
                  <EchoScene d={state.d} done={solved} />
                  <EchoPulse key={state.d} d={state.d} />
                  <DraggablePoint
                    hitArea={{ x: X0 + state.d * PXM - 6, y: 84, width: 30, height: 142 }}
                    x={X0 + state.d * PXM + 9}
                    y={226}
                    label={`Pared a ${state.d} m`}
                    color={C.point}
                    step={85 * PXM}
                    onMove={(mx) => {
                      const d = Math.max(85, Math.min(680, Math.round((mx - 9 - X0) / PXM / 85) * 85));
                      setState((s) => (s.d === d ? s : { d, checked: false }));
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
