"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Mixture } from "./reacciones";
import { num } from "../fq2/movimiento";

import { hsub } from "../svg-sub";
/** Física y Química 4.º ESO · 05 Reacciones químicas · 3. Reactivo limitante y rendimiento. */

/** Reto: 2 H₂ + O₂ → 2 H₂O con 3 mol de O₂. ¿Cuántos moles de H₂ hay que poner para que no sobre nada? */
export const O2_MOL = 3;

type State = { h: number; checked: boolean };
const INITIAL: State = { h: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.h === "number" && Number.isInteger(s.h) && s.h >= 0 && s.h <= 8;
  return { h: ok ? (s.h as number) : 2, checked: s.checked === true };
};

/** Resultado de mezclar h mol de H₂ con o mol de O₂: agua formada y lo que sobra de cada uno. */
export function mix(h: number, o = O2_MOL) {
  const water = Math.min(h, 2 * o);
  return { water, leftH2: h - water, leftO2: o - water / 2 };
}

export function checkMixture(h: number) {
  const r = mix(h);
  if (r.leftH2 === 0 && r.leftO2 === 0) return { ok: true, message: "Conseguido: 3 mol de O₂ necesitan 2 · 3 = 6 mol de H₂. Se forman 6 mol de agua y no sobra nada." };
  if (r.leftO2 > 0) return { ok: false, message: `El H₂ es el limitante: con ${h} mol solo reaccionan ${num(h / 2)} mol de O₂ y sobran ${num(r.leftO2)} mol de O₂.` };
  return { ok: false, message: `Ahora el limitante es el O₂: los 3 mol gastan 6 mol de H₂ y sobran ${r.leftH2} mol de H₂.` };
}

/** Moléculas: H₂ (dos bolas blancas), O₂ (dos rojas) y H₂O. */
function H2({ x, y, faded }: { x: number; y: number; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.35 : 1}>
      <circle cx={x - 6} cy={y} r={7} fill="#fffef7" stroke={C.ink} />
      <circle cx={x + 6} cy={y} r={7} fill="#fffef7" stroke={C.ink} />
    </g>
  );
}
function O2({ x, y, faded }: { x: number; y: number; faded?: boolean }) {
  return (
    <g opacity={faded ? 0.35 : 1}>
      <circle cx={x - 8} cy={y} r={9} fill={`${C.derivative}aa`} stroke={C.ink} />
      <circle cx={x + 8} cy={y} r={9} fill={`${C.derivative}aa`} stroke={C.ink} />
    </g>
  );
}
function H2O({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} fill={`${C.derivative}aa`} stroke={C.ink} />
      <circle cx={x - 10} cy={y + 7} r={6} fill="#fffef7" stroke={C.ink} />
      <circle cx={x + 10} cy={y + 7} r={6} fill="#fffef7" stroke={C.ink} />
    </g>
  );
}

export default function L19Limitante() {
  const [state, setState] = useNotebookState("fq4-19", INITIAL, validate);
  const result = state.checked ? checkMixture(state.h) : null;
  const solved = result?.ok === true;
  const r = mix(state.h);

  const pages: NotebookPage[] = [
    {
      title: "El reactivo que se acaba",
      beats: 2,
      tutor: {
        say: ["Si los reactivos no están en la proporción de la ecuación, uno se acaba antes: es el reactivo limitante."],
        doubts: [{ id: "bocadillos", label: "¿Un ejemplo cotidiano?", message: "Con 10 panes y 3 lonchas solo salen 3 bocadillos: el jamón limita y sobra pan." }],
      },
    },
    {
      title: "Rendimiento",
      beats: 2,
      tutor: {
        say: ["En la práctica casi nunca se obtiene todo lo que predice el cálculo."],
        doubts: [{ id: "por-que", label: "¿Por qué se pierde producto?", message: "Por reacciones secundarias, reactivos impuros o producto que se queda en los recipientes." }],
      },
    },
    {
      title: "Mezcla sin que sobre nada",
      done: solved,
      tutor: {
        say: ["Tienes 3 mol de O₂. Añade hidrógeno hasta que reaccionen los dos por completo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La ecuación pide 2 mol de H₂ por cada mol de O₂." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-19" title="Reactivo limitante y rendimiento" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; limitante y exceso">El reactivo que se acaba</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En 2 H₂ + O₂ → 2 H₂O, con 4 mol de H₂ y 4 mol de O₂: el H₂ solo gasta 2 mol de O₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El H₂ es el <strong>limitante</strong> y decide cuánto producto sale: 4 mol de agua. Sobran 2 mol de O₂, el reactivo <strong>en exceso</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hidrógeno limitante y oxígeno en exceso">
                    <rect x={16} y={12} width={448} height={134} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={268} height={20} rx={10} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={162} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      {hsub("MEZCLA INICIAL · 4 mol H₂ + 4 mol O₂")}
                    </text>
                    <text x={126} y={66} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.ink}>
                      {hsub("4 H₂")}
                    </text>
                    {[0, 1, 2, 3].map((i) => (
                      <H2 key={`h${i}`} x={68 + i * 40} y={100} />
                    ))}
                    <text x={346} y={66} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                      {hsub("4 O₂")}
                    </text>
                    {[0, 1, 2, 3].map((i) => (
                      <O2 key={`o${i}`} x={282 + i * 44} y={100} faded={beat >= 1 && i >= 2} />
                    ))}

                    {beat >= 1 && (
                      <g>
                        <rect x={16} y={160} width={448} height={146} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                        <rect x={28} y={170} width={240} height={20} rx={10} fill={`${C.tangent}1c`} stroke={`${C.tangent}55`} />
                        <text x={148} y={184} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.tangent}>
                          {hsub("SE FORMAN 4 mol H₂O")}
                        </text>
                        {[0, 1, 2, 3].map((i) => (
                          <H2O key={`w${i}`} x={82 + i * 48} y={232} />
                        ))}
                        <rect x={290} y={208} width={154} height={68} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                        <text x={367} y={232} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                          {hsub("H₂: limitante (se agota)")}
                        </text>
                        <text x={367} y={256} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          {hsub("O₂: sobran 2 mol")}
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
              <PageHeading eyebrow="Explicar; real frente a teórico">Rendimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{rendimiento} = \dfrac{\text{masa obtenida}}{\text{masa teórica}} \cdot 100" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si el cálculo da 36 g de agua y se recogen 27 g, el rendimiento es 27 / 36 · 100 = 75 %.</p>
                    <Note tone="blue">El cálculo teórico siempre se hace con el reactivo limitante.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barra de rendimiento del 75 por ciento">
                    <rect x={14} y={14} width={452} height={292} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={26} width={286} height={22} rx={11} fill={`${C.tangent}1c`} stroke={`${C.tangent}55`} />
                    <text x={171} y={41} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.tangent}>
                      RENDIMIENTO REAL FRENTE A TEÓRICO
                    </text>

                    <text x={80} y={110} fontSize={13} fontWeight={700} fill={C.ink}>
                      máximo teórico (100 %)
                    </text>
                    <text x={400} y={110} textAnchor="end" fontSize={13} fontWeight={700} fill={C.muted}>
                      36 g
                    </text>

                    <rect x={80} y={124} width={320} height={44} rx={8} fill="#faf6ec" stroke={C.ink} strokeWidth={1.4} />
                    {beat >= 1 && (
                      <>
                        <rect x={80} y={124} width={240} height={44} rx={8} fill={`${C.tangent}55`} stroke={C.tangent} strokeWidth={1.4} />
                        <rect x={320} y={124} width={80} height={44} rx={4} fill={`${C.derivative}1e`} />
                        <text x={200} y={151} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          27 g · 75 %
                        </text>
                        <text x={360} y={150} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                          −9 g
                        </text>
                      </>
                    )}

                    {[0, 25, 50, 75, 100].map((p) => {
                      const tx = 80 + (p / 100) * 320;
                      return (
                        <g key={p}>
                          <line x1={tx} x2={tx} y1={170} y2={178} stroke={C.muted} />
                          <text x={tx} y={192} textAnchor="middle" fontSize={10.5} fill={C.muted}>
                            {`${p}%`}
                          </text>
                        </g>
                      );
                    })}

                    {beat >= 1 && (
                      <g>
                        <rect x={60} y={222} width={360} height={54} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                        <text x={240} y={246} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          rendimiento = 27 / 36 · 100 = 75 %
                        </text>
                        <text x={240} y={265} textAnchor="middle" fontSize={11} fill={C.muted}>
                          las pérdidas se deben a impurezas o reacciones incompletas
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Mezcla sin que sobre nada</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En 2 H₂ + O₂ → 2 H₂O hay 3 mol de O₂. ¿Cuántos moles de H₂ hay que añadir para que reaccionen por completo los dos?</p>
                <p className="nb-caption">Pulsa +1 mol para añadir H₂. Pulsa una pareja de hidrógenos para retirarla. Cada dibujo representa 1 mol. El porcentaje indica cuánto se consume de cada mol de oxígeno.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: moles de hidrógeno para reaccionar con 3 moles de oxígeno">
                  <Mixture h={state.h} {...r} change={(h) => setState({ h, checked: false })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
