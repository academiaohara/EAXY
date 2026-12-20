"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Piece } from "../fq2/atomo";
import { AtomBall } from "./ciencia";
import { CableCobre, SalCristal } from "./materiales";
import { hsub } from "../svg-sub";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 4. Enlace metálico y propiedades de las sustancias. */

/** Punto de fusión del cloruro de sodio (°C). */
export const MELT = 801;

const r2 = (n: number) => Math.round(n * 100) / 100;

type State = { t: number; checked: boolean };
const temperatures = [0, 100, 200, 300, 400, 500, 600, 700, 800, 802, 900, 1000];
const INITIAL: State = { t: 300, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.t === "number" && temperatures.includes(s.t);
  return { t: ok ? (s.t as number) : 300, checked: s.checked === true };
};

/** ¿Conduce el NaCl a la temperatura t? Solo si está fundido: sus iones pueden moverse. */
export const conducts = (t: number) => t > MELT;

export function checkMelt(t: number) {
  if (conducts(t)) return { ok: true, message: `Conseguido: a ${t} °C el cloruro de sodio está fundido (funde a 801 °C). Sus iones se mueven y llevan la corriente.` };
  return { ok: false, message: `A ${t} °C el cloruro de sodio sigue sólido: sus iones están fijos en la red y no pueden llevar la corriente.` };
}

/** Red de 12 iones Na⁺ y Cl⁻: ordenada si es sólido, desordenada si está fundido. */
function Ions({ x, y, molten, r = 12 }: { x: number; y: number; molten: boolean; r?: number }) {
  return (
    <g pointerEvents="none">
      {Array.from({ length: 12 }, (_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const cl = (col + row) % 2 === 1;
        const lane = row * 2 + Math.floor(col / 2);
        const ix = molten ? (cl ? 194 : 166) + lane * 24 : r2(x + col * 2.3 * r);
        const iy = molten ? (cl ? 136 : 180) + r2(4 * Math.sin(i)) : r2(y + row * 2.3 * r);
        return (
          <g key={i}>
            {molten && (
              <animateTransform attributeName="transform" type="translate"
                values={cl ? "0 0;-14 2;-22 0;0 0" : "0 0;14 -2;22 0;0 0"}
                dur={`${2.5 + (cl ? 0.3 : 0)}s`} repeatCount="indefinite" />
            )}
            <AtomBall x={ix} y={iy} el={cl ? "Cl" : "Na"} r={r} label={cl ? "−" : "+"} />
          </g>
        );
      })}
    </g>
  );
}

/** Mar de electrones: cationes ordenados con electrones libres entre ellos. */
function MetalSea({ x, y, flow = false }: { x: number; y: number; flow?: boolean }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 24} y={y - 24} width={220} height={148} rx={12} fill={`${C.curve}12`} stroke={C.curve} strokeDasharray="4 4" strokeWidth={1.5} />
      {Array.from({ length: 12 }, (_, i) => (
        <AtomBall key={i} x={x + (i % 4) * 56} y={y + Math.floor(i / 4) * 50} el="Na" r={13} label="+" />
      ))}
      {Array.from({ length: 12 }, (_, i) => {
        const ex = x + 22 + ((i * 41) % 162);
        const ey = y + 20 + ((i * 31) % 88);
        return (
          <g key={`e${i}`}>
            {flow && (
              <>
                <line x1={ex} y1={ey} x2={ex + 14} y2={ey} stroke={C.curve} strokeOpacity={0.6} strokeWidth={1.2} />
                <path d={arrowHeadPath(ex, ey, ex + 16, ey, 4.2)} fill={C.curve} fillOpacity={0.75} />
              </>
            )}
            <circle cx={ex} cy={ey} r={3.6} fill={C.curve} stroke="#fffef7" strokeWidth={0.9} />
          </g>
        );
      })}
    </g>
  );
}

function Burner({ state, setState }: { state: State; setState: Dispatch<SetStateAction<State>> }) {
  const [direction, setDirection] = useState(0);
  const position = temperatures.indexOf(state.t);
  const running = !state.checked && temperatures[position + direction] !== undefined ? direction : 0;
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setState(s => s.checked || s.t !== state.t ? s : { t: temperatures[position + running], checked: false });
    }, state.t === 800 || state.t === 802 ? 1300 : 650);
    return () => window.clearTimeout(timer);
  }, [running, position, state.t, setState]);
  return (
    <g>
      <rect x={192} y={65} width={96} height={30} rx={6} fill="#18384b" />
      <text x={240} y={85} fontSize={15} fill="white" textAnchor="middle" fontWeight={700}>{state.t} °C</text>
      {running === 1 && <path d="M225 237 Q217 229 232 219 L233 229 L243 215 Q263 232 253 238 Z" fill="#ffb535" stroke="#cf5f18" />}
      <path d="M210 240 H270" stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
      {[1,-1].map((dir,i) => {
        const color = i ? C.curve : C.derivative;
        const label = i ? "Enfriar" : "Calentar";
        const disabled = temperatures[position + dir] === undefined;
        return (
          <Piece key={dir} label={running === dir ? "Pausar" : label} disabled={disabled}
            act={() => {
              if (running === dir) setDirection(0);
              else {
                setDirection(dir);
                setState({ t: temperatures[position+dir], checked: false });
              }
            }}>
            <g transform={`translate(${i ? 368 : 10} 120)`} opacity={disabled ? 0.45 : 1}>
              <rect width={102} height={86} rx={14} stroke={color} fill={running === dir ? color : "white"} />
              {running === dir ? <path d="M44 21 V45 M58 21 V45" stroke="white" strokeWidth={7} /> : i ?
                <path d="M51 12 V52 M34 22 L68 42 M34 42 L68 22 M45 16 L51 22 L57 16 M45 48 L51 42 L57 48"
                  stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" /> :
                <path d="M49 10 Q68 27 64 41 Q60 54 46 50 Q31 45 38 29 L44 34 Q50 27 49 10" fill="#ffad54" stroke={color} strokeWidth={2} />}
              <text x={51} y={71} textAnchor="middle" fill={running === dir ? "white" : color} fontSize={14} fontWeight={700}>{running === dir ? "Pausar" : label}</text>
            </g>
          </Piece>
        );
      })}
    </g>
  );
}

export default function L13Metalico() {
  const [state, setState] = useNotebookState("fq3-13", INITIAL, validate);
  const result = state.checked ? checkMelt(state.t) : null;
  const solved = result?.ok === true;
  const on = conducts(state.t);

  const pages: NotebookPage[] = [
    {
      title: "El enlace metálico",
      beats: 2,
      tutor: {
        say: ["En un metal, los electrones de valencia pueden moverse entre los cationes de la red."],
        doubts: [{ id: "maleable", label: "¿Por qué se dejan doblar?", message: "Los cationes pueden deslizarse unos sobre otros sin romper el enlace: el mar de electrones los sigue uniendo." }],
      },
    },
    {
      title: "El enlace decide las propiedades",
      beats: 3,
      tutor: {
        say: ["Según cómo estén unidas sus partículas, las sustancias conducen o no, funden a alta o baja temperatura."],
        doubts: [{ id: "diamante", label: "¿Y el diamante?", message: "Es covalente reticular: una red gigante de átomos unidos por enlaces covalentes. Durísimo, funde a temperatura muy alta y no conduce." }],
      },
    },
    {
      title: "Enciende la bombilla",
      done: solved,
      tutor: {
        say: ["Los electrodos están metidos en cloruro de sodio. Calienta hasta que la bombilla se encienda."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La corriente en un compuesto iónico la llevan los iones, y solo se mueven si el sólido se ha fundido o disuelto." }],
      },
    },
  ];


  return (
    <Notebook lessonId="fq3-13" title="Enlace metálico y propiedades de las sustancias" level="Física y Química; 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un mar de electrones">El enlace metálico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los cationes metálicos forman una red, y sus electrones de valencia circulan entre ellos: un «mar de electrones».</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso los metales conducen el calor y la electricidad en estado sólido, brillan y son dúctiles y maleables.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cationes metálicos en un mar de electrones">
                    <CableCobre x={420} y={58} w={54} h={40} />
                    <MetalSea x={128} y={84} flow={beat >= 1} />
                    <text x={214} y={48} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.curve} pointerEvents="none">
                      red de cationes + mar de electrones libres
                    </text>
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        {[
                          { x: 26, w: 144, txt: "conduce en sólido" },
                          { x: 182, w: 96, txt: "tiene brillo" },
                          { x: 290, w: 164, txt: "maleable y dúctil" },
                        ].map((b) => (
                          <g key={b.txt}>
                            <rect x={b.x} y={252} width={b.w} height={30} rx={15} fill={`${C.curve}16`} stroke={C.curve} strokeOpacity={0.45} />
                            <text x={b.x + b.w / 2} y={271} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.curve}>
                              {b.txt}
                            </text>
                          </g>
                        ))}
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
              <PageHeading eyebrow="Explicar; tres tipos de sustancias">El enlace decide las propiedades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Iónicas</strong>: sólidas, funden a temperatura alta; conducen solo fundidas o disueltas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Covalentes moleculares</strong>: funden a temperatura baja y no conducen.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Metálicas</strong>: conducen en estado sólido; insolubles en agua.</p>
                    <Note tone="blue">Las propiedades delatan el tipo de enlace.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sustancia iónica, molecular y metálica">
                    {/* Tarjeta iónica */}
                    <g pointerEvents="none">
                      <rect x={16} y={18} width={140} height={284} rx={10} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.45} strokeWidth={1.3} />
                      <text x={86} y={42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.tangent}>
                        NaCl · iónica
                      </text>
                      <Ions x={52} y={70} molten={false} r={10} />
                      <SalCristal x={86} y={190} w={36} />
                      <text x={86} y={260} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        T fusión alta
                      </text>
                      <text x={86} y={280} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        fundida conduce
                      </text>
                    </g>

                    {/* Tarjeta molecular */}
                    {beat >= 1 && (
                      <g pointerEvents="none">
                        <rect x={170} y={18} width={140} height={284} rx={10} fill="#fffef7" stroke={C.derivative} strokeOpacity={0.45} strokeWidth={1.3} />
                        <text x={240} y={42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
                          {hsub("O₂ · molecular")}
                        </text>
                        {[
                          [214, 78],
                          [242, 120],
                          [218, 162],
                        ].map(([x, y], i) => (
                          <g key={i}>
                            <line x1={x} y1={y - 2} x2={x + 24} y2={y - 2} stroke={C.ink} strokeWidth={1.8} />
                            <line x1={x} y1={y + 2} x2={x + 24} y2={y + 2} stroke={C.ink} strokeWidth={1.8} />
                            <AtomBall x={x} y={y} el="O" r={11} />
                            <AtomBall x={x + 24} y={y} el="O" r={11} />
                          </g>
                        ))}
                        <text x={240} y={260} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          T fusión baja
                        </text>
                        <text x={240} y={280} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          no conduce
                        </text>
                      </g>
                    )}

                    {/* Tarjeta metálica */}
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <rect x={324} y={18} width={140} height={284} rx={10} fill="#fffef7" stroke={C.curve} strokeOpacity={0.45} strokeWidth={1.3} />
                        <text x={394} y={42} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.curve}>
                          Cu · metálica
                        </text>
                        {Array.from({ length: 6 }, (_, i) => (
                          <AtomBall key={i} x={360 + (i % 3) * 34} y={76 + Math.floor(i / 3) * 36} el="Na" r={11} label="+" />
                        ))}
                        {[0, 1, 2, 3].map((i) => (
                          <circle key={i} cx={374 + i * 16} cy={94 + (i % 2) * 26} r={3} fill={C.curve} />
                        ))}
                        <CableCobre x={394} y={190} w={44} h={32} />
                        <text x={394} y={260} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                          conduce sólida
                        </text>
                        <text x={394} y={280} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          maleable
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Enciende la bombilla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un circuito con una pila y una bombilla tiene los electrodos metidos en cloruro de sodio sólido. ¿Hasta dónde hay que calentarlo para que la bombilla luzca?</p>
                <p className="nb-caption">Pulsa «Calentar» y observa la red de iones. Pausa cuando se encienda la bombilla. Prueba después a enfriar la sal.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: calentar cloruro de sodio hasta que conduzca">
                  <g pointerEvents="none">
                    {/* Cables y pila */}
                    <path d="M150,104 V40 H330 V104" fill="none" stroke={on ? C.secant : C.ink} strokeWidth={2.2} strokeLinejoin="round" />
                    <rect x={212} y={26} width={56} height={28} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={1.6} />
                    <text x={240} y={44} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                      pila
                    </text>
                    <text x={202} y={36} fontSize={11} fontWeight={700} fill={C.derivative}>
                      +
                    </text>
                    <text x={274} y={36} fontSize={11} fontWeight={700} fill={C.curve}>
                      −
                    </text>

                    {/* Bombilla */}
                    {on && (
                      <g>
                        <circle cx={330} cy={68} r={26} fill={`${C.secant}33`} />
                        {[-55, -20, 20, 55, 160, 200].map((deg) => {
                          const a = (deg * Math.PI) / 180;
                          return (
                            <line
                              key={deg}
                              x1={r2(330 + 20 * Math.cos(a))}
                              y1={r2(68 + 20 * Math.sin(a))}
                              x2={r2(330 + 28 * Math.cos(a))}
                              y2={r2(68 + 28 * Math.sin(a))}
                              stroke={C.secant}
                              strokeWidth={2}
                              strokeLinecap="round"
                            />
                          );
                        })}
                      </g>
                    )}
                    <circle cx={330} cy={68} r={16} fill={on ? `${C.secant}88` : "#fffef7"} stroke={C.ink} strokeWidth={1.7} />
                    <path d="M324,72 Q330,60 336,72" fill="none" stroke={on ? C.derivative : C.muted} strokeWidth={1.7} />

                    {/* Crisol, electrodos e iones */}
                    <path d="M120,104 v108 q0,6 6,6 h228 q6,0 6,-6 v-108" fill={on ? `${C.derivative}1e` : `${C.muted}14`} stroke={C.ink} strokeWidth={2} strokeLinejoin="round" />
                    <rect x={145} y={96} width={10} height={88} rx={2} fill={C.muted} />
                    <rect x={325} y={96} width={10} height={88} rx={2} fill={C.muted} />
                    <Ions x={202} y={134} molten={on} r={11} />

                    <text x={240} y={268} textAnchor="middle" fontSize={14} fontWeight={700} fill={on ? (solved ? C.tangent : C.derivative) : C.ink}>
                      {on ? "Sal fundida · los iones se desplazan" : "Sal sólida · los iones ocupan posiciones fijas"}
                    </text>
                    <text x={240} y={294} textAnchor="middle" fontSize={13} fill={C.muted}>Punto de fusión del NaCl · 801 °C</text>
                  </g>
                  <Burner state={state} setState={setState} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
