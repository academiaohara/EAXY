"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { MOL, ReactionBench, balanceStatus, equation, validCounts, type Counts, type Species } from "../interactivos/Reaccion";
import { template } from "../interactivos/Moleculas";

/** Física y Química 4.º ESO · 05 Reacciones químicas · 4. Reacciones de combustión. */

/** Eteno, CH₂=CH₂, con el centro en (0, 0). */
export const ETHENE = template(
  [
    ["C", -20, 0],
    ["C", 20, 0],
    ["H", -44, -24],
    ["H", -44, 24],
    ["H", 44, -24],
    ["H", 44, 24],
  ],
  [
    [0, 1, 2],
    [0, 2, 1],
    [0, 3, 1],
    [1, 4, 1],
    [1, 5, 1],
  ],
);

/** Reto: ajustar la combustión del eteno, C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O. */
export const COMBUSTION: Species[] = [
  { key: "C2H4", side: "R", label: "C₂H₄", mol: ETHENE },
  { key: "O2", side: "R", label: "O₂", mol: MOL.O2 },
  { key: "CO2", side: "P", label: "CO₂", mol: MOL.CO2 },
  { key: "H2O", side: "P", label: "H₂O", mol: MOL.H2O },
];
const METHANE: Species[] = [
  { key: "CH4", side: "R", label: "CH₄", mol: MOL.CH4 },
  { key: "O2", side: "R", label: "O₂", mol: MOL.O2 },
  { key: "CO2", side: "P", label: "CO₂", mol: MOL.CO2 },
  { key: "H2O", side: "P", label: "H₂O", mol: MOL.H2O },
];
const KEYS = COMBUSTION.map((s) => s.key);

type State = { counts: Counts; checked: boolean };
const INITIAL: State = { counts: { C2H4: 1, O2: 1, CO2: 1, H2O: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validCounts(s.counts, KEYS) ? { counts: s.counts, checked: s.checked === true } : INITIAL;
};

export function checkEthene(counts: Counts) {
  const st = balanceStatus(COMBUSTION, counts);
  if (st.empty) return { ok: false, message: "Cada sustancia necesita al menos una molécula." };
  if (!st.balanced)
    return {
      ok: false,
      message: st.rows
        .filter((r) => r.left !== r.right)
        .map((r) => `Hay ${r.left} ${r.el} a la izquierda y ${r.right} a la derecha.`)
        .join(" "),
    };
  if (!st.minimal) return { ok: false, message: `${equation(COMBUSTION, counts)} está ajustada, pero se puede simplificar: usa los enteros más pequeños.` };
  return { ok: true, message: "Conseguido: C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O. Hay 2 C, 4 H y 6 O a cada lado." };
}

export default function L20Combustion() {
  const [state, setState] = useNotebookState("fq4-20", INITIAL, validate);
  const result = state.checked ? checkEthene(state.counts) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combustible y comburente",
      beats: 2,
      tutor: {
        say: ["Una combustión es la reacción rápida de una sustancia con el oxígeno, que desprende energía en forma de calor y luz."],
        doubts: [{ id: "incompleta", label: "¿Y si falta oxígeno?", message: "La combustión es incompleta: se forma monóxido de carbono, CO, un gas muy tóxico, y hollín." }],
      },
    },
    {
      title: "Hidrocarburos que arden",
      beats: 2,
      tutor: {
        say: ["Al arder, un hidrocarburo da siempre dióxido de carbono y agua."],
        doubts: [{ id: "orden", label: "¿Por dónde empiezo a ajustar?", message: "Por el carbono, después el hidrógeno y, al final, el oxígeno: el O₂ es el único que no aparece en otra sustancia." }],
      },
    },
    {
      title: "Ajusta la combustión del eteno",
      done: solved,
      tutor: {
        say: ["El eteno, C₂H₄, arde con oxígeno y da CO₂ y H₂O. Ajusta la ecuación en el banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "2 C piden 2 CO₂; 4 H piden 2 H₂O. Cuenta los O que hay a la derecha." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-20" title="Reacciones de combustión" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el triángulo del fuego">Combustible y comburente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hay reacciones de síntesis (A + B → AB), de descomposición (AB → A + B), de sustitución y de combustión.</p>
                    <p>En una combustión hacen falta tres cosas: un <strong>combustible</strong> (lo que arde), un <strong>comburente</strong> (el oxígeno) y energía de activación (una chispa, una llama).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se quita cualquiera de las tres, el fuego se apaga: por eso se echa arena o se cierra el gas.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo del fuego">
                    <path d="M240,60 L370,260 L110,260 Z" fill={`${C.derivative}18`} stroke={C.derivative} strokeWidth={2} />
                    <text x={240} y={48} textAnchor="middle" fontSize={14} fill={C.ink}>
                      energía de activación
                    </text>
                    <text x={110} y={285} textAnchor="middle" fontSize={14} fill={C.ink}>
                      combustible
                    </text>
                    <text x={370} y={285} textAnchor="middle" fontSize={14} fill={C.ink}>
                      oxígeno
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={15} fill={C.tangent}>
                        sin un lado, no hay fuego
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · CO₂ y H₂O">Hidrocarburos que arden</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{hidrocarburo} + \text{O}_2 \rightarrow \text{CO}_2 + \text{H}_2\text{O}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El metano del gas natural: CH₄ + 2 O₂ → CO₂ + 2 H₂O.</p>
                    <Note tone="blue">El CO₂ que se emite es un gas de efecto invernadero.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Combustión del metano">
                    <ReactionBench species={METHANE} counts={beat >= 1 ? { CH4: 1, O2: 2, CO2: 1, H2O: 2 } : { CH4: 1, O2: 1, CO2: 1, H2O: 1 }} interactive={false} done={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Ajusta la combustión del eteno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Ajusta la combustión del eteno: C₂H₄ + O₂ → CO₂ + H₂O.</p>
                <p className="nb-caption">Pulsa «+ fórmula» para añadir una molécula y pulsa una molécula para quitarla. Abajo se cuentan los átomos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar la combustión del eteno">
                  <ReactionBench species={COMBUSTION} counts={state.counts} onChange={(counts) => setState({ counts, checked: false })} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
