"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Scale, num } from "../fq2/movimiento";

/** Física y Química 4.º ESO · 05 Reacciones químicas · 1. Mol, masa molar y volumen de un gas. */

/** Reto: inflar un globo en condiciones normales con 16 g de O₂ (M = 32 g/mol): 0,5 mol → 11,2 L. */
export const MASS_O2 = 16;
export const M_O2 = 32;
export const MOLAR_V = 22.4;
/** El volumen se elige en pasos de 5,6 L (un cuarto de mol en CN); se guarda el número de pasos. */
export const STEP_L = 5.6;

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= 0 && s.k <= 6;
  return { k: ok ? (s.k as number) : 5, checked: s.checked === true };
};

/** Moles a partir de la masa (n = m / M) y volumen de un gas en CN (V = n · 22,4). */
export const molesOf = (m: number, M: number) => m / M;
export const volumeCN = (n: number) => Math.round(n * MOLAR_V * 1000) / 1000;
/** Volumen de un gas ideal (L): V = n R T / P. */
export const idealVolume = (n: number, T: number, P = 1) => Math.round(((n * 0.082 * T) / P) * 1000) / 1000;

export function checkBalloon(k: number) {
  const V = volumeCN(k / 4);
  const need = volumeCN(molesOf(MASS_O2, M_O2));
  if (V === need) return { ok: true, message: "Conseguido: n = 16 / 32 = 0,5 mol de O₂, y en condiciones normales 0,5 · 22,4 = 11,2 L." };
  return { ok: false, message: `${num(V)} L en condiciones normales son ${num(V)} / 22,4 = ${num(k / 4)} mol, es decir ${num((k / 4) * M_O2)} g de O₂. Tienes 16 g.` };
}

export default function L17MolGases() {
  const [state, setState] = useNotebookState("fq4-17", INITIAL, validate);
  const result = state.checked ? checkBalloon(state.k) : null;
  const solved = result?.ok === true;
  const V = state.k * STEP_L;
  const r = 22 + Math.sqrt(V) * 14;

  const pages: NotebookPage[] = [
    {
      title: "El mol",
      beats: 2,
      tutor: {
        say: ["El mol es la unidad de cantidad de sustancia: 6,022 · 10²³ partículas."],
        doubts: [{ id: "misma", label: "¿Un mol de todo pesa lo mismo?", message: "No: tiene el mismo número de partículas, pero cada sustancia tiene su masa molar. Un mol de H₂ son 2 g; uno de O₂, 32 g." }],
      },
    },
    {
      title: "Gases",
      beats: 2,
      tutor: {
        say: ["En los gases, el volumen depende del número de moles, de la presión y de la temperatura."],
        doubts: [{ id: "avogadro", label: "¿Qué dice la ley de Avogadro?", message: "Volúmenes iguales de gases distintos, a la misma presión y temperatura, tienen el mismo número de moléculas." }],
      },
    },
    {
      title: "Infla el globo de oxígeno",
      done: solved,
      tutor: {
        say: ["Metes 16 g de oxígeno en un globo, en condiciones normales. Ínflalo hasta el volumen que ocupa ese gas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Primero, moles: n = m / M con M(O₂) = 32 g/mol. Después, 22,4 L por cada mol." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-17" title="Mol, masa molar y volumen de un gas" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · contar partículas">El mol</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>masa molar</strong> M (g/mol) es la masa de 1 mol y coincide con la masa molecular: M(H₂O) = 18 g/mol.</p>
                    <Formula tex="n = \dfrac{m}{M} \qquad N = n \cdot N_A" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>36 g de agua son 36 / 18 = 2 mol, es decir 2 · 6,022 · 10²³ moléculas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mol de agua y un mol de oxígeno">
                    <rect x={90} y={150} width={90} height={80} rx={8} fill={`${C.curve}33`} stroke={C.ink} />
                    <text x={135} y={255} textAnchor="middle" fontSize={13} fill={C.ink}>
                      1 mol H₂O · 18 g
                    </text>
                    {beat >= 1 && (
                      <>
                        <rect x={290} y={120} width={90} height={110} rx={8} fill={`${C.derivative}33`} stroke={C.ink} />
                        <text x={335} y={255} textAnchor="middle" fontSize={13} fill={C.ink}>
                          1 mol O₂ · 32 g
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
              <PageHeading eyebrow="Explicar · PV = nRT">Gases</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P \cdot V = n \cdot R \cdot T \qquad R = 0{,}082\ \tfrac{\text{atm·L}}{\text{mol·K}}" />
                    <p>Con T en kelvin: K = °C + 273.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En condiciones normales (0 °C y 1 atm), 1 mol de cualquier gas ocupa 22,4 L.</p>
                    <Note tone="blue">A 300 K y 1 atm, 1 mol ocupa 0,082 · 300 = 24,6 L.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mol de gas en condiciones normales">
                    <rect x={160} y={70} width={160} height={160} fill={`${C.curve}18`} stroke={C.ink} />
                    <text x={240} y={160} textAnchor="middle" fontSize={16} fill={C.ink}>
                      {beat >= 1 ? "22,4 L" : "1 mol"}
                    </text>
                    <text x={240} y={255} textAnchor="middle" fontSize={12} fill={C.muted}>
                      0 °C · 1 atm
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Infla el globo de oxígeno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Metes 16 g de oxígeno (O₂) en un globo, a 0 °C y 1 atm. ¿Qué volumen ocupa?</p>
                <p className="nb-caption">Arrastra el punto de la escala de volumen: el globo se infla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: volumen de 16 gramos de oxígeno en condiciones normales">
                  <ellipse cx={240} cy={140} rx={r * 0.85} ry={r} fill={solved ? `${C.tangent}55` : `${C.derivative}44`} stroke={solved ? C.tangent : C.derivative} strokeWidth={2} />
                  <path d={`M240,${140 + r} l-6,10 h12 z`} fill={C.derivative} />
                  <path d={`M240,${150 + r} q-10,20 4,40`} fill="none" stroke={C.ink} />
                  <text x={240} y={145} textAnchor="middle" fontSize={14} fill={C.ink}>
                    O₂ · 16 g
                  </text>
                  <Scale
                    x0={110}
                    y={295}
                    width={240}
                    min={0}
                    max={33.6}
                    step={STEP_L}
                    value={V}
                    label="V"
                    unit="L"
                    color={C.derivative}
                    onChange={(v) => {
                      const k = Math.round(v / STEP_L);
                      setState((s) => (s.k === k ? s : { k, checked: false }));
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
