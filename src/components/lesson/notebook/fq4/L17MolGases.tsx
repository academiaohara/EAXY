"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { num } from "../fq2/movimiento";
import { Balloon } from "./laboratorio";
import { GasPump, MoleSamples } from "./reacciones";

/** Física y Química 4.º ESO · 05 Reacciones químicas · 1. Mol, masa molar y volumen de un gas. */

/** Reto: inflar un globo en condiciones normales con 16 g de O₂ (M = 32 g/mol): 0,5 mol → 11,2 L. */
export const MASS_O2 = 16;
export const M_O2 = 32;
export const MOLAR_V = 22.4;
/** El volumen se elige en pasos de 5,6 L (un cuarto de mol en CN); se guarda el número de pasos. */
export const STEP_L = 5.6;

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= 0 && s.k <= 6;
  return { k: ok ? (s.k as number) : 0, checked: s.checked === true };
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
    <Notebook lessonId="fq4-17" title="Mol, masa molar y volumen de un gas" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; contar partículas">El mol</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La <strong>masa molar</strong> M (g/mol) es la masa de 1 mol y su valor numérico coincide con el de la masa molecular en u: M(H₂O) = 18 g/mol.</p>
                    <Formula tex="n = \dfrac{m}{M} \qquad N = n \cdot N_A" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>36 g de agua son 36 / 18 = 2 mol, es decir 2 · 6,022 · 10²³ moléculas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mol de agua y un mol de oxígeno">
                    <MoleSamples show={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; PV = nRT">Gases</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P \cdot V = n \cdot R \cdot T \qquad R = 0{,}082\ \tfrac{\text{atm·L}}{\text{mol·K}}" />
                    <p>Con T en kelvin: T (K) = t (°C) + 273,15.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En condiciones normales (0 °C y 1 atm), 1 mol de gas ideal ocupa aproximadamente 22,4 L.</p>
                    <Note tone="blue">A 300 K y 1 atm, 1 mol ocupa 0,082 · 300 = 24,6 L.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un mol de gas en condiciones normales">
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={250} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={153} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      VOLUMEN MOLAR DE UN GAS
                    </text>
                    <Balloon x={426} y={56} w={36} h={42} />

                    <polygon points="104,108 142,78 272,78 234,108" fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.3} strokeLinejoin="round" />
                    <polygon points="234,108 272,78 272,208 234,238" fill={`${C.curve}18`} stroke={C.ink} strokeWidth={1.3} strokeLinejoin="round" />
                    <rect x={104} y={108} width={130} height={130} fill={`${C.curve}14`} stroke={C.ink} strokeWidth={1.5} />
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <circle key={i} cx={128 + ((i * 37) % 86)} cy={128 + ((i * 29) % 92)} r={4} fill={C.curve} opacity={0.7} />
                    ))}
                    <rect x={126} y={154} width={86} height={34} rx={8} fill="#fffef7" stroke={C.curve} />
                    <text x={169} y={177} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.curve}>
                      {beat >= 1 ? "22,4 L" : "1 mol"}
                    </text>

                    <rect x={300} y={106} width={144} height={54} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={372} y={129} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                      Condiciones normales
                    </text>
                    <text x={372} y={148} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                      0 °C (273 K) · 1 atm
                    </text>

                    <rect x={300} y={174} width={144} height={58} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={372} y={198} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                      A 300 K y 1 atm
                    </text>
                    <text x={372} y={218} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                      {beat >= 1 ? "1 mol → 24,6 L" : "P · V = n · R · T"}
                    </text>

                    <text x={240} y={276} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.muted}>
                      {beat >= 1 ? "Gas ideal en CN · aproximadamente 22,4 L por mol" : "T siempre en kelvin: T (K) = t (°C) + 273,15"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Infla el globo de oxígeno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Metes 16 g de oxígeno (O₂) en un globo, a 0 °C y 1 atm. ¿Qué volumen ocupa?</p>
                <p className="nb-caption">Pulsa la bomba para inflar el globo. Si te pasas, abre la válvula. Cada pulsación añade o retira 5,6 L en condiciones normales.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: volumen de 16 gramos de oxígeno en condiciones normales">
                  <GasPump k={state.k} step={STEP_L} change={(k) => setState({ k, checked: false })} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
