"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { num } from "../fq2/movimiento";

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
    <Notebook lessonId="fq4-19" title="Reactivo limitante y rendimiento" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · limitante y exceso">El reactivo que se acaba</PageHeading>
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
                    {[0, 1, 2, 3].map((i) => (
                      <H2 key={`h${i}`} x={80 + i * 40} y={110} />
                    ))}
                    {[0, 1, 2, 3].map((i) => (
                      <O2 key={`o${i}`} x={290 + i * 44} y={110} faded={beat >= 1 && i >= 2} />
                    ))}
                    {beat >= 1 && (
                      <>
                        {[0, 1, 2, 3].map((i) => (
                          <H2O key={`w${i}`} x={110 + i * 44} y={220} />
                        ))}
                        <text x={355} y={160} textAnchor="middle" fontSize={13} fill={C.muted}>
                          sobran 2 O₂
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · real frente a teórico">Rendimiento</PageHeading>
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
                    <rect x={90} y={140} width={300} height={40} rx={6} fill="#fffef7" stroke={C.ink} />
                    {beat >= 1 && <rect x={90} y={140} width={225} height={40} rx={6} fill={`${C.tangent}66`} />}
                    <text x={90} y={125} fontSize={13} fill={C.ink}>
                      teórico: 36 g
                    </text>
                    {beat >= 1 && (
                      <text x={202} y={210} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        obtenido: 27 g · 75 %
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Mezcla sin que sobre nada</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">En 2 H₂ + O₂ → 2 H₂O hay 3 mol de O₂. ¿Cuántos moles de H₂ hay que añadir para que reaccionen por completo los dos?</p>
                <p className="nb-caption">Arrastra el punto del carril de H₂. Las moléculas apagadas son las que sobran.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: moles de hidrógeno para reaccionar con 3 moles de oxígeno">
                  <text x={40} y={60} fontSize={13} fill={C.muted}>
                    reactivos
                  </text>
                  {Array.from({ length: state.h }, (_, i) => (
                    <H2 key={`h${i}`} x={60 + i * 34} y={90} faded={i >= r.water} />
                  ))}
                  {Array.from({ length: O2_MOL }, (_, i) => (
                    <O2 key={`o${i}`} x={340 + i * 44} y={90} faded={i >= O2_MOL - r.leftO2} />
                  ))}
                  <text x={40} y={150} fontSize={13} fill={C.muted}>
                    productos
                  </text>
                  {Array.from({ length: r.water }, (_, i) => (
                    <H2O key={`w${i}`} x={70 + i * 44} y={185} />
                  ))}
                  <Rail x0={120} y={270} width={240} value={state.h} max={8} label="H₂ (mol)" color={solved ? C.tangent : C.ink} onChange={(h) => setState((s) => (s.h === h ? s : { h, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
