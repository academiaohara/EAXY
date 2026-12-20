"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { PieceTray, restorePieces } from "./energia";
import { num } from "./movimiento";

/** Física y Química 2.º ESO · 08 La energía · 5. Fuentes de energía, consumo y eficiencia. */

/** Reto: una máquina consume 500 J; repartirlos para que su rendimiento sea del 30 %. */
export const TOTAL = 500;
export const TARGET_EFF = 30;

type State = { pieces: boolean[]; useful: number; checked: boolean };
const INITIAL: State = { pieces: restorePieces(null, 20, 16), useful: 400, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.useful === "number" && Number.isInteger(s.useful / 25) && s.useful >= 0 && s.useful <= TOTAL;
  const useful = ok ? (s.useful as number) : INITIAL.useful;
  return { useful, pieces: restorePieces(s.pieces, 20, useful / 25), checked: ok && s.checked === true };
};

/** Rendimiento en porcentaje. */
export const efficiency = (useful: number, total: number) => (useful / total) * 100;

export function checkMachine(useful: number) {
  const eff = efficiency(useful, TOTAL);
  if (eff === TARGET_EFF) return { ok: true, message: "Conseguido: 150 J útiles de 500 J dan un rendimiento de 150 / 500 · 100 = 30 %. Los otros 350 J se disipan como calor." };
  return { ok: false, message: `Con ${useful} J útiles el rendimiento es ${useful} / 500 · 100 = ${num(eff)} %; tiene que ser del 30 %.` };
}

/**
 * Diagrama de flujo Sankey con curvas Bézier suaves y etiquetas fijas en columna derecha (x >= 314)
 * para garantizar cero solapes en cualquier reparto de energía.
 */
function Sankey({
  total,
  useful,
  k,
  usefulLabel,
  color,
  showPercent = false,
}: {
  total: number;
  useful: number;
  k: number;
  usefulLabel: string;
  color: string;
  showPercent?: boolean;
}) {
  const top = 66;
  const wIn = total * k;
  const wU = useful * k;
  const wL = wIn - wU;
  const ySplit = top + wU;
  const x0 = 144;
  const xUseful = 290;
  const tipUseful = xUseful + Math.min(16, Math.max(6, wU / 2));

  // Cinta curva de calor hacia abajo (entra horizontal en ySplit..top+wIn y sale vertical hacia y=236)
  const lossLeft = 178;
  const lossRight = lossLeft + wL;
  const lossY = 236;
  const tipLossY = lossY + Math.min(14, Math.max(6, wL / 2));
  const lossPath = [
    `M${x0},${ySplit}`,
    `C${lossLeft + wL * 0.45},${ySplit} ${lossRight},${ySplit + 24} ${lossRight},${lossY}`,
    `L${(lossLeft + lossRight) / 2},${tipLossY}`,
    `L${lossLeft},${lossY}`,
    `C${lossLeft},${ySplit + wL + 16} ${x0 + 18},${top + wIn} ${x0},${top + wIn}`,
    "Z",
  ].join(" ");

  const labelYUseful = Math.max(24, top + wU / 2 - (showPercent ? 20 : 14));

  return (
    <g>
      {/* Bloque de entrada */}
      <text x={88} y={top - 12} textAnchor="middle" fontSize={13.5} fontWeight={700} fill={C.ink}>
        {`entra ${num(total)} J`}
      </text>
      <rect x={32} y={top} width={112} height={wIn} rx={6} fill="#eef3f8" stroke={C.ink} strokeWidth={1.6} />
      <text x={88} y={top + wIn / 2 + 5} textAnchor="middle" fontSize={12} fill={C.muted}>
        100 %
      </text>

      {/* Energía útil (hacia la derecha) */}
      {wU > 0 && (
        <g>
          <path d={`M${x0},${top} H${xUseful} L${tipUseful},${top + wU / 2} L${xUseful},${ySplit} H${x0} Z`} fill={`${color}44`} stroke={color} strokeWidth={1.6} />
          <rect x={314} y={labelYUseful} width={154} height={showPercent ? 40 : 28} rx={8} fill="#fffef7" stroke={`${color}88`} />
          <text x={391} y={labelYUseful + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
            {`${usefulLabel}: ${num(useful)} J`}
          </text>
          {showPercent && (
            <text x={391} y={labelYUseful + 33} textAnchor="middle" fontSize={11.5} fill={C.muted}>
              {`rendimiento: ${num(efficiency(useful, total))} %`}
            </text>
          )}
        </g>
      )}

      {/* Energía disipada como calor (curva suave hacia abajo) */}
      {wL > 0 && (
        <g>
          <path d={lossPath} fill={`${C.derivative}38`} stroke={C.derivative} strokeWidth={1.6} />
          <line x1={lossRight + 4} x2={314} y1={lossY - 10} y2={lossY - 10} stroke={`${C.derivative}88`} strokeDasharray="3 3" />
          <rect x={314} y={lossY - 24} width={154} height={28} rx={8} fill="#fffef7" stroke={`${C.derivative}88`} />
          <text x={391} y={lossY - 6} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.derivative}>
            {`calor: ${num(total - useful)} J`}
          </text>
        </g>
      )}
    </g>
  );
}

export default function L39Eficiencia() {
  const [state, setState] = useNotebookState("fq2-39", INITIAL, validate);
  const result = state.checked ? checkMachine(state.useful) : null;

  const pages: NotebookPage[] = [
    {
      title: "Renovables y no renovables",
      beats: 2,
      tutor: {
        say: ["Las fuentes de energía son los recursos de los que sacamos energía útil."],
        doubts: [{ id: "nuclear", label: "¿Y la nuclear?", message: "No es renovable (el uranio se agota) y no emite CO₂, pero deja residuos radiactivos de larga duración." }],
      },
    },
    {
      title: "El rendimiento",
      beats: 2,
      tutor: {
        say: ["Ninguna máquina real aprovecha toda la energía: parte se disipa como calor."],
        doubts: [{ id: "ahorro", label: "¿Ser eficiente es gastar menos?", message: "Es hacer lo mismo con menos energía: misma luz con una LED que con una incandescente, pero consumiendo mucho menos." }],
      },
    },
    {
      title: "Reparte la energía de la máquina",
      done: result?.ok === true,
      tutor: {
        say: ["Una máquina consume 500 J y tiene un rendimiento del 30 %. Ajusta el diagrama para que lo muestre."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El 30 % de 500 J es la energía útil: 0,3 · 500." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-39" title="Fuentes de energía, consumo y eficiencia" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; de dónde sale la energía">Renovables y no renovables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las fuentes <strong>renovables</strong> se regeneran de forma natural. Algunas, como la solar y la eólica, dependen del tiempo atmosférico.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las <strong>no renovables</strong> tienen reservas limitadas. Los combustibles fósiles emiten CO₂ y contaminan.</p>
                    <Note tone="blue">Hoy la mayor parte de la energía todavía sale de combustibles fósiles.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fuentes renovables y no renovables">
                    {/* Tarjeta renovables */}
                    <rect x={22} y={24} width={206} height={272} rx={12} fill="#f4fbf6" stroke={`${C.tangent}77`} strokeWidth={1.6} />
                    <text x={125} y={50} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.tangent}>
                      Renovables
                    </text>
                    <text x={125} y={66} textAnchor="middle" fontSize={11} fill={C.muted}>
                      se regeneran
                    </text>
                    {[
                      { name: "solar", icon: "sun" },
                      { name: "eólica", icon: "wind" },
                      { name: "hidráulica", icon: "drop" },
                      { name: "biomasa", icon: "leaf" },
                      { name: "geotérmica", icon: "geo" },
                    ].map((f, i) => {
                      const cy = 95 + i * 40;
                      return (
                        <g key={f.name}>
                          <rect x={40} y={cy - 15} width={170} height={30} rx={15} fill="#fffef7" stroke={C.tangent} strokeWidth={1.4} />
                          {f.icon === "sun" && <circle cx={60} cy={cy} r={6} fill="#fde68a" stroke={C.secant} strokeWidth={1.2} />}
                          {f.icon === "wind" && (
                            <path d={`M60,${cy - 6} v12 M54,${cy - 2} l12,4 M54,${cy + 2} l12,-4`} stroke={C.curve} strokeWidth={1.3} strokeLinecap="round" />
                          )}
                          {f.icon === "drop" && <path d={`M60,${cy - 6} q5,6 0,11 q-5,-5 0,-11 z`} fill="#bfdbfe" stroke={C.curve} strokeWidth={1.2} />}
                          {f.icon === "leaf" && <path d={`M55,${cy + 3} q5,-10 11,-6 q-4,10 -11,6 z`} fill="#bbf7d0" stroke={C.tangent} strokeWidth={1.2} />}
                          {f.icon === "geo" && (
                            <path d={`M56,${cy + 5} q3,-5 0,-10 M63,${cy + 5} q3,-5 0,-10`} fill="none" stroke={C.derivative} strokeWidth={1.3} strokeLinecap="round" />
                          )}
                          <text x={132} y={cy + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                            {f.name}
                          </text>
                        </g>
                      );
                    })}

                    {/* Tarjeta no renovables */}
                    <g opacity={beat >= 1 ? 1 : 0.2}>
                      <rect x={252} y={24} width={206} height={272} rx={12} fill="#fdf4f2" stroke={`${C.derivative}77`} strokeWidth={1.6} />
                      <text x={355} y={50} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.derivative}>
                        No renovables
                      </text>
                      <text x={355} y={66} textAnchor="middle" fontSize={11} fill={C.muted}>
                        reservas limitadas
                      </text>
                      {[
                        { name: "carbón", icon: "coal" },
                        { name: "petróleo", icon: "oil" },
                        { name: "gas natural", icon: "gas" },
                        { name: "uranio", icon: "atom" },
                      ].map((f, i) => {
                        const cy = 96 + i * 44;
                        return (
                          <g key={f.name}>
                            <rect x={270} y={cy - 16} width={170} height={32} rx={16} fill="#fffef7" stroke={C.derivative} strokeWidth={1.4} />
                            {f.icon === "coal" && <polygon points={`285,${cy + 4} 288,${cy - 5} 296,${cy - 4} 297,${cy + 5}`} fill="#475569" />}
                            {f.icon === "oil" && <path d={`M291,${cy - 6} q5,6 0,11 q-5,-5 0,-11 z`} fill="#334155" />}
                            {f.icon === "gas" && <path d={`M291,${cy - 6} q4,6 0,11 q-4,-5 0,-11 z`} fill="#fdba74" stroke={C.derivative} strokeWidth={1.1} />}
                            {f.icon === "atom" && (
                              <g>
                                <ellipse cx={291} cy={cy} rx={7} ry={3} fill="none" stroke={C.derivative} strokeWidth={1} />
                                <circle cx={291} cy={cy} r={2} fill={C.derivative} />
                              </g>
                            )}
                            <text x={364} y={cy + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                              {f.name}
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
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía útil y energía total">El rendimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{rendimiento} = \dfrac{E_{\text{útil}}}{E_{\text{total}}} \cdot 100\ \%" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Una bombilla incandescente que recibe 100 J da solo 5 J de luz: rendimiento del 5 %. Los otros 95 J son calor.</p>
                    <Note tone="green">Una LED da la misma luz con mucha menos energía: es más eficiente.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Diagrama de energía de una bombilla incandescente">
                    {beat >= 1 ? (
                      <>
                        <Sankey total={100} useful={5} k={1.35} usefulLabel="luz" color={C.secant} showPercent />
                        <rect x={68} y={272} width={344} height={28} rx={14} fill="#fdf2f0" stroke={`${C.derivative}66`} />
                        <text x={240} y={291} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Bombilla incandescente: casi todo se va en calor
                        </text>
                      </>
                    ) : (
                      <>
                        <Sankey total={100} useful={100} k={1.35} usefulLabel="útil" color={C.curve} showPercent />
                        <rect x={92} y={272} width={296} height={28} rx={14} fill="#eef5fc" stroke={`${C.curve}66`} />
                        <text x={240} y={291} textAnchor="middle" fontSize={13} fill={C.ink}>
                          Caso ideal (sin pérdidas): 100 % útil
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reparte la energía de la máquina</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una máquina consume 500 J y tiene un rendimiento del 30 %. ¿Cuánta energía útil produce y cuánta se pierde como calor?</p>
                <p className="nb-caption">Cada ficha representa 25 J. Púlsala para cambiar su destino entre trabajo útil (rayo) y calor (ondas).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: energía útil de una máquina con rendimiento del 30 por ciento">
                  <g transform="translate(24 -5) scale(0.9)">
                    <Sankey total={TOTAL} useful={state.useful} k={0.27} usefulLabel="útil" color={solved ? C.tangent : C.curve} showPercent={false} />
                  </g>
                  <PieceTray pieces={state.pieces} onChange={pieces =>
                    setState({ pieces, useful: pieces.filter(Boolean).length * 25, checked: false })
                  } />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
