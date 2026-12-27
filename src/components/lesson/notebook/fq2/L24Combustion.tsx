"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { arrowHeadPath, C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Piece } from "./atomo";

import { hsub } from "../svg-sub";
/** Física y Química 2.º ESO · 05 Cambios físicos y químicos · 4. Combustión y oxidación. */

/** Reto: 5 g de hierro se oxidan y dan 7 g de óxido. ¿Cuánto oxígeno se ha unido? */
export const IRON = 5;
export const OXIDE = 7;
type State = { oxygen: number; checked: boolean };
const INITIAL: State = { oxygen: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const o = typeof s.oxygen === "number" && Number.isInteger(s.oxygen) && s.oxygen >= 0 && s.oxygen <= 5 ? s.oxygen : 0;
  return { oxygen: o, checked: s.checked === true };
};

export function checkOxygen(oxygen: number) {
  if (IRON + oxygen === OXIDE) return { ok: true, message: "Conseguido: 5 g de hierro + 2 g de oxígeno = 7 g de óxido. El óxido pesa más porque el hierro ha tomado oxígeno del aire." };
  if (IRON + oxygen < OXIDE) return { ok: false, message: `Con ${oxygen} g de oxígeno el platillo derecho suma ${IRON + oxygen} g: aún pesa menos que el óxido.` };
  return { ok: false, message: `Con ${oxygen} g de oxígeno el platillo derecho suma ${IRON + oxygen} g: ahora pesa más que el óxido.` };
}

/** Balanza de dos platillos con brazo trigonométrico: se inclina según la diferencia de masas. */
function Balance({ left, right, leftLabel, children }: { left: number; right: number; leftLabel: string; children?: ReactNode }) {
  const angle = Math.max(-1, Math.min(1, (right - left) / 3)) * 11;
  const rad = (angle * Math.PI) / 180;
  const px = 240;
  const py = 114;
  const arm = 130;
  const panDrop = 54;
  const lx = px - arm * Math.cos(rad);
  const ly = py - arm * Math.sin(rad);
  const rx = px + arm * Math.cos(rad);
  const ry = py + arm * Math.sin(rad);
  const equal = left === right;
  return (
    <g>
      {/* Pedestal y base */}
      <path d="M188,248 h104 l-8,-12 h-88 z" fill="#cbd5e1" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" />
      <line x1={240} y1={114} x2={240} y2={236} stroke={C.ink} strokeWidth={3.5} strokeLinecap="round" />
      <circle cx={240} cy={176} r={15} fill={equal ? "#e7f5ec" : "#fffef7"} stroke={equal ? C.tangent : C.muted} strokeWidth={1.8} />
      <text x={240} y={182} textAnchor="middle" fontSize={18} fontWeight={700} fill={equal ? C.tangent : C.ink}>
        {equal ? "=" : left > right ? ">" : "<"}
      </text>

      {/* Brazo articulado */}
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={px} cy={py} r={5.5} fill={C.ink} />
      <circle cx={lx} cy={ly} r={3.5} fill={C.ink} />
      <circle cx={rx} cy={ry} r={3.5} fill={C.ink} />

      {/* Cuerdas y platillo izquierdo */}
      <line x1={lx} y1={ly} x2={lx - 34} y2={ly + panDrop} stroke={C.muted} strokeWidth={1.3} />
      <line x1={lx} y1={ly} x2={lx + 34} y2={ly + panDrop} stroke={C.muted} strokeWidth={1.3} />
      <path d={`M${lx - 38},${ly + panDrop} h76 q-6,9 -14,9 h-48 q-8,0 -14,-9 z`} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
      <rect x={lx - 29} y={ly + panDrop - 28} width={58} height={28} rx={4} fill={`${C.derivative}55`} stroke="#7c2d12" strokeWidth={1.3} />
      <text x={lx} y={ly + panDrop - 10} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
        {leftLabel}
      </text>
      <text x={lx} y={ly + panDrop + 25} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.derivative}>
        {`${left} g`}
      </text>

      {/* Cuerdas y platillo derecho */}
      <line x1={rx} y1={ry} x2={rx - 36} y2={ry + panDrop} stroke={C.muted} strokeWidth={1.3} />
      <line x1={rx} y1={ry} x2={rx + 36} y2={ry + panDrop} stroke={C.muted} strokeWidth={1.3} />
      <path d={`M${rx - 42},${ry + panDrop} h84 q-6,9 -14,9 h-56 q-8,0 -14,-9 z`} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
      <g transform={`translate(${rx - 370} ${ry + panDrop - 168})`}>{children}</g>
      <text x={rx} y={ry + panDrop + 25} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={equal ? C.tangent : C.curve}>
        {`${right} g`}
      </text>
    </g>
  );
}

export default function L24Combustion() {
  const [state, setState] = useNotebookState("fq2-24", INITIAL, validate);
  const result = state.checked ? checkOxygen(state.oxygen) : null;

  const pages: NotebookPage[] = [
    {
      title: "La combustión",
      beats: 2,
      tutor: {
        say: ["Una combustión es una reacción rápida con oxígeno que desprende energía en forma de luz y calor."],
        doubts: [{ id: "productos", label: "¿Qué sale al quemar?", message: "Al quemar combustibles con carbono e hidrógeno salen dióxido de carbono y agua." }],
      },
    },
    {
      title: "El triángulo del fuego",
      beats: 3,
      tutor: {
        say: ["Para que haya fuego hacen falta tres cosas a la vez."],
        doubts: [{ id: "apagar", label: "¿Cómo se apaga un fuego?", message: "Quitando un lado del triángulo: tapar quita el oxígeno, el agua enfría y cortar el gas retira el combustible." }],
      },
    },
    {
      title: "Pesa la oxidación",
      done: result?.ok === true,
      tutor: {
        say: ["Un clavo de 5 g se oxida y el producto pesa 7 g. Usa las pesas para representar la masa del oxígeno que se ha incorporado."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La masa se conserva: hierro + oxígeno = óxido." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-24" title="Combustión y oxidación" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; arder">La combustión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El gas de la cocina es metano. Al arder reacciona con el oxígeno del aire:</p>
                    <Formula tex="\mathrm{CH_4} + 2\,\mathrm{O_2} \to \mathrm{CO_2} + 2\,\mathrm{H_2O}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es rápida y desprende mucha energía: luz y calor. Por eso se usa para cocinar, calentar o mover motores.</p>
                    <Note tone="blue">El CO₂ que sale contribuye al efecto invernadero.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Llama de un quemador de gas">
                    {/* Quemador metálico y entrada de combustible/aire */}
                    <rect x={218} y={226} width={44} height={42} rx={3} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.8} />
                    <rect x={210} y={220} width={60} height={10} rx={3} fill="#94a3b8" stroke={C.ink} strokeWidth={1.6} />
                    <rect x={188} y={266} width={104} height={16} rx={4} fill="#64748b" stroke={C.ink} strokeWidth={1.8} />

                    <line x1={128} x2={208} y1={274} y2={274} stroke={C.ink} strokeWidth={1.6} />
                    <path d={arrowHeadPath(128, 274, 214, 274, 7)} fill={C.ink} />
                    <text x={122} y={278} textAnchor="end" fontSize={12.5} fontWeight={600} fill={C.ink}>
                      {hsub("CH₄ (gas)")}
                    </text>

                    <line x1={174} x2={206} y1={212} y2={212} stroke={C.curve} strokeWidth={1.5} />
                    <path d={arrowHeadPath(174, 212, 212, 212, 6.5)} fill={C.curve} />
                    <text x={168} y={216} textAnchor="end" fontSize={12.5} fontWeight={600} fill={C.curve}>
                      {hsub("O₂ (aire)")}
                    </text>

                    {/* Llama multicapa */}
                    <ellipse cx={240} cy={170} rx={46} ry={58} fill="#fb923c" opacity={0.14} />
                    <path d="M240,220 c-40,-24 -32,-82 0,-136 c32,54 40,112 0,136 z" fill="#fb923c66" stroke={C.derivative} strokeWidth={1.8} />
                    <path d="M240,220 c-22,-16 -18,-54 0,-92 c18,38 22,76 0,92 z" fill="#fde04788" stroke={C.secant} strokeWidth={1.3} />
                    <path d="M240,220 c-11,-10 -9,-30 0,-52 c9,22 11,42 0,52 z" fill="#3b82f688" stroke={C.curve} strokeWidth={1.2} />

                    {beat >= 1 && (
                      <g>
                        <line x1={274} x2={328} y1={116} y2={88} stroke={C.muted} strokeWidth={1.5} />
                        <path d={arrowHeadPath(274, 116, 334, 85, 7)} fill={C.muted} />
                        <text x={342} y={84} textAnchor="start" fontSize={14} fontWeight={700} fill={C.ink}>
                          {hsub("CO₂ + H₂O")}
                        </text>
                        <text x={342} y={101} textAnchor="start" fontSize={11.5} fill={C.muted}>
                          gases que se liberan
                        </text>

                        {[144, 168].map((ry) => (
                          <path key={ry} d={`M190,${ry} q-12,-7 -24,0 q-12,7 -24,0`} fill="none" stroke={C.secant} strokeWidth={1.7} strokeLinecap="round" />
                        ))}
                        <text x={134} y={160} textAnchor="end" fontSize={13.5} fontWeight={700} fill={C.secant}>
                          luz y calor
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
              <PageHeading eyebrow="Explicar; tres condiciones">El triángulo del fuego</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Combustible:</strong> lo que arde (madera, gas, papel).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Comburente:</strong> el oxígeno del aire.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Energía de activación:</strong> una chispa o una llama que inicie la reacción.</p>
                    <Note tone="green">Si falta uno de los tres, el fuego se apaga.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo del fuego">
                    <polygon points="240,56 122,246 358,246" fill="#fb923c" opacity={beat >= 2 ? 0.14 : 0.06} />
                    {beat >= 2 && (
                      <g>
                        <path d="M240,214 c-20,-14 -16,-44 0,-68 c16,24 20,54 0,68 z" fill="#f9731655" stroke={C.derivative} strokeWidth={1.6} />
                        <path d="M240,212 c-9,-8 -7,-22 0,-34 c7,12 9,26 0,34 z" fill="#fde04788" stroke={C.secant} strokeWidth={1.1} />
                      </g>
                    )}

                    {/* Lado izquierdo: Combustible */}
                    <g opacity={beat >= 0 ? 1 : 0.15}>
                      <line x1={240} y1={56} x2={122} y2={246} stroke={C.secant} strokeWidth={6} strokeLinecap="round" />
                      <text x={144} y={136} textAnchor="end" fontSize={14} fontWeight={700} fill={C.secant}>
                        Combustible
                      </text>
                      <text x={144} y={153} textAnchor="end" fontSize={11.5} fill={C.muted}>
                        madera, gas, papel
                      </text>
                    </g>

                    {/* Lado derecho: Comburente (O₂) */}
                    <g opacity={beat >= 1 ? 1 : 0.15}>
                      <line x1={240} y1={56} x2={358} y2={246} stroke={C.curve} strokeWidth={6} strokeLinecap="round" />
                      <text x={336} y={136} textAnchor="start" fontSize={14} fontWeight={700} fill={C.curve}>
                        {hsub("Comburente (O₂)")}
                      </text>
                      <text x={336} y={153} textAnchor="start" fontSize={11.5} fill={C.muted}>
                        oxígeno del aire
                      </text>
                    </g>

                    {/* Base: Energía de activación */}
                    <g opacity={beat >= 2 ? 1 : 0.15}>
                      <line x1={122} y1={246} x2={358} y2={246} stroke={C.derivative} strokeWidth={6} strokeLinecap="round" />
                      <text x={240} y={274} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.derivative}>
                        Energía de activación
                      </text>
                      <text x={240} y={291} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        chispa o llama inicial
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Pesa la oxidación</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un clavo de hierro de 5 g se oxida y el producto pesa 7 g. ¿Qué masa de oxígeno ha tomado del aire?</p>
                <p className="nb-caption">Pulsa las pesas de 1 g para llevarlas al platillo del hierro. Cada una representa 1 g de oxígeno. Pulsa las del platillo para devolverlas.</p>
                <Formula tex={`${IRON}\\ \\text{g} + ${state.oxygen}\\ \\text{g} \\;\\text{frente a}\\; ${OXIDE}\\ \\text{g}`} />
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: balanza con óxido de hierro frente a hierro y oxígeno">
                  <Balance left={OXIDE} right={IRON + state.oxygen} leftLabel="Óxido">
                    <Piece label="Devolver una pesa de un gramo" disabled={!state.oxygen}
                      act={() => setState((s) => ({ oxygen: Math.max(0, s.oxygen - 1), checked: false }))}>
                    <rect x={329} y={115} width={81} height={54} fill="transparent" />
                    <rect x={332} y={142} width={34} height={26} rx={4} fill="#cbd5e1" stroke={C.ink} strokeWidth={1.2} />
                    <text x={349} y={159} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                      5 g Fe
                    </text>
                    {Array.from({ length: state.oxygen }, (_, i) => {
                      const wx = 370 + (i % 2) * 18;
                      const wy = 152 - Math.floor(i / 2) * 18;
                      return (
                        <g key={i}>
                          <rect x={wx} y={wy} width={15} height={15} rx={3} fill={solved ? C.tangent : C.curve} stroke="#123a7a" strokeWidth={0.9} />
                          <text x={wx + 7.5} y={wy + 11} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#fffef7">
                            1
                          </text>
                        </g>
                      );
                    })}
                    </Piece>
                  </Balance>
                  <text x={110} y={56} fontSize={16} fill={C.derivative} textAnchor="middle">Tras la oxidación</text>
                  <text x={370} y={56} fontSize={16} fill={C.curve} textAnchor="middle">Hierro y oxígeno</text>
                  <Piece label={`Añadir una pesa de 1 g. Quedan ${5 - state.oxygen}`} disabled={state.oxygen >= 5}
                    act={() => setState((s) => ({ oxygen: Math.min(5, s.oxygen + 1), checked: false }))}>
                    <rect x={48} y={262} width={384} height={52} rx={10} fill="#eef5fc" stroke="#a8bfd9" />
                    <text x={65} y={294} fill={C.ink} fontSize={16}>Pesas de 1 g</text>
                    {Array.from({ length: 5 }, (_, i) => (
                      <g key={i} transform={`translate(${195 + i * 51} 289)`}>
                        <path d="M-6 -15 H6 V-9 L14 -5 V12 H-14 V-5 L-6 -9 Z" stroke={C.curve} strokeLinejoin="round"
                          fill={i < state.oxygen ? "none" : C.curve} strokeDasharray={i < state.oxygen ? "3 3" : undefined} opacity={i < state.oxygen ? 0.3 : 1} />
                        {i >= state.oxygen && <text y={7} textAnchor="middle" fill="#fff" fontSize={12}>1 g</text>}
                      </g>
                    ))}
                  </Piece>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
