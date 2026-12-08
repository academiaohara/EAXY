"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { EMPTY_MOLECULE, MoleculeBuilder, MoleculeDrawing, VALENCE, bondsOf, missing, moleculeStatus, template, validMolecule, type Molecule } from "../interactivos/Moleculas";

/** Física y Química 4.º ESO · 06 Química del carbono · 1. El carbono y sus enlaces. */

const METHANE = template([["C", 0, 0], ["H", -40, 0], ["H", 40, 0], ["H", 0, -36], ["H", 0, 36]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]);
const ETHYNE = template([["H", -70, 0], ["C", -22, 0], ["C", 22, 0], ["H", 70, 0]], [[0, 1, 1], [1, 2, 3], [2, 3, 1]]);
const BUTANE = template(
  [["C", -75, 0], ["C", -25, 0], ["C", 25, 0], ["C", 75, 0]],
  [[0, 1, 1], [1, 2, 1], [2, 3, 1]],
);
const METHYLPROPANE = template(
  [["C", -50, 10], ["C", 0, 10], ["C", 50, 10], ["C", 0, -38]],
  [[0, 1, 1], [1, 2, 1], [1, 3, 1]],
);

type State = { mol: Molecule; checked: boolean };
const INITIAL: State = { mol: EMPTY_MOLECULE, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validMolecule(s.mol) ? { mol: s.mol, checked: s.checked === true } : INITIAL;
};

const plural = (n: number) => `${n} ${n === 1 ? "enlace" : "enlaces"}`;

/** Reto: construir el eteno, C₂H₄ (H₂C=CH₂). */
export function checkEthene(m: Molecule) {
  const st = moleculeStatus(m);
  if (m.atoms.length === 0) return { ok: false, message: "La mesa está vacía: pon los átomos desde la bandeja." };
  if (st.formula !== "C₂H₄") return { ok: false, message: `En la mesa hay ${st.formula}; el eteno tiene dos carbonos y cuatro hidrógenos.` };
  if (!st.connected) return { ok: false, message: "Los seis átomos tienen que formar una sola molécula: únelos." };
  const notes = [
    ...new Set([
      ...st.lacking.map((a) => `Al ${a.el} le ${missing(m, a.id) === 1 ? "falta 1 enlace" : `faltan ${missing(m, a.id)} enlaces`}.`),
      ...st.over.map((a) => `Al ${a.el} le sobran enlaces: tiene ${plural(bondsOf(m, a.id))} y necesita ${VALENCE[a.el]}.`),
    ]),
  ];
  if (notes.length > 0) return { ok: false, message: notes.join(" ") };
  return { ok: true, message: "Conseguido: H₂C=CH₂. Cada carbono tiene sus 4 enlaces: dos con hidrógenos y un doble enlace con el otro carbono." };
}

export default function L23Carbono() {
  const [state, setState] = useNotebookState("fq4-23", INITIAL, validate);
  const result = state.checked ? checkEthene(state.mol) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro enlaces",
      beats: 2,
      tutor: {
        say: ["El carbono tiene 4 electrones de valencia y forma siempre 4 enlaces covalentes."],
        doubts: [{ id: "cadenas", label: "¿Por qué hay tantos compuestos?", message: "Porque los carbonos se unen entre sí formando cadenas largas, ramificadas o cerradas, con enlaces simples, dobles o triples." }],
      },
    },
    {
      title: "Isómeros",
      beats: 2,
      tutor: {
        say: ["Dos compuestos con la misma fórmula molecular pueden tener los átomos unidos de forma distinta."],
        doubts: [{ id: "propiedades", label: "¿Se comportan igual?", message: "No: el butano hierve a −0,5 °C y el metilpropano a −12 °C. La forma de la molécula cambia sus propiedades." }],
      },
    },
    {
      title: "Construye el eteno",
      done: solved,
      tutor: {
        say: ["Construye el eteno, C₂H₄, con los átomos de la bandeja."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Con dos hidrógenos cada carbono, aún le faltan 2 enlaces: los dos carbonos tienen que compartirlos." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-23" title="El carbono y sus enlaces" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tetravalencia">Cuatro enlaces</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el metano, CH₄, el carbono se une a cuatro hidrógenos con enlaces simples.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>También puede formar enlaces dobles y triples. En el etino, H−C≡C−H, cada carbono suma 1 + 3 = 4 enlaces.</p>
                    <Note tone="blue">Simple, doble o triple: la suma por carbono siempre es 4.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Metano y etino">
                    <MoleculeDrawing value={METHANE} x={beat >= 1 ? 120 : 240} y={150} scale={1.1} />
                    {beat >= 1 && <MoleculeDrawing value={ETHYNE} x={340} y={150} scale={0.95} color={C.tangent} />}
                    <text x={beat >= 1 ? 120 : 240} y={240} textAnchor="middle" fontSize={14} fill={C.ink}>
                      CH₄
                    </text>
                    {beat >= 1 && (
                      <text x={340} y={240} textAnchor="middle" fontSize={14} fill={C.ink}>
                        C₂H₂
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
              <PageHeading eyebrow="Explicar · misma fórmula, otra estructura">Isómeros</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El C₄H₁₀ puede ser una cadena lineal: el <strong>butano</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>O una cadena ramificada: el <strong>metilpropano</strong>. Son isómeros.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Esqueletos del butano y del metilpropano">
                    <MoleculeDrawing value={BUTANE} x={240} y={100} />
                    <text x={240} y={140} textAnchor="middle" fontSize={13} fill={C.muted}>
                      butano
                    </text>
                    {beat >= 1 && (
                      <>
                        <MoleculeDrawing value={METHYLPROPANE} x={240} y={220} color={C.tangent} />
                        <text x={240} y={265} textAnchor="middle" fontSize={13} fill={C.muted}>
                          metilpropano
                        </text>
                      </>
                    )}
                    <text x={240} y={300} textAnchor="middle" fontSize={12} fill={C.muted}>
                      Solo se dibujan los carbonos; los hidrógenos completan los 4 enlaces.
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el eteno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye la molécula de eteno, C₂H₄.</p>
                <p className="nb-caption">Pulsa un elemento de la bandeja para ponerlo. Pulsa dos átomos seguidos para unirlos; vuelve a pulsarlos para subir el enlace a doble o triple.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir el eteno">
                  <MoleculeBuilder value={state.mol} onChange={(mol) => setState({ mol, checked: false })} palette={["C", "H", "O"]} maxAtoms={8} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
