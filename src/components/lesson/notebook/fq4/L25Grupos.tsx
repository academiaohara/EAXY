"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { EMPTY_MOLECULE, MoleculeBuilder, MoleculeDrawing, VALENCE, bondsOf, missing, moleculeStatus, template, validMolecule, type Molecule } from "../interactivos/Moleculas";

/** Física y Química 4.º ESO · 06 Química del carbono · 3. Grupos funcionales. */

const METHANOL = template([["C", -20, 0], ["O", 30, 0], ["H", 62, 0], ["H", -20, -36], ["H", -20, 36], ["H", -56, 0]], [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]]);
const ACETIC = template(
  [["C", -40, 0], ["C", 10, 0], ["O", 10, -40], ["O", 56, 14], ["H", 86, 14], ["H", -76, 0], ["H", -40, -36], ["H", -40, 36]],
  [[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1]],
);

type State = { mol: Molecule; checked: boolean };
const INITIAL: State = { mol: EMPTY_MOLECULE, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validMolecule(s.mol) ? { mol: s.mol, checked: s.checked === true } : INITIAL;
};

const plural = (n: number) => `${n} ${n === 1 ? "enlace" : "enlaces"}`;
/** ¿Tiene el oxígeno un hidrógeno unido (grupo −OH)? */
export const hasOH = (m: Molecule) =>
  m.bonds.some((bd) => {
    const els = [bd.a, bd.b].map((id) => m.atoms.find((a) => a.id === id)?.el).sort().join("");
    return els === "HO";
  });

/** Reto: construir el etanol, CH₃−CH₂−OH (C₂H₆O). */
export function checkEthanol(m: Molecule) {
  const st = moleculeStatus(m);
  if (m.atoms.length === 0) return { ok: false, message: "La mesa está vacía: pon los átomos desde la bandeja." };
  if (st.formula !== "C₂H₆O") return { ok: false, message: `En la mesa hay ${st.formula}; el etanol es C₂H₆O: dos carbonos, seis hidrógenos y un oxígeno.` };
  if (!st.connected) return { ok: false, message: "Los nueve átomos tienen que formar una sola molécula: únelos." };
  const notes = [
    ...new Set([
      ...st.lacking.map((a) => `Al ${a.el} le ${missing(m, a.id) === 1 ? "falta 1 enlace" : `faltan ${missing(m, a.id)} enlaces`}.`),
      ...st.over.map((a) => `Al ${a.el} le sobran enlaces: tiene ${plural(bondsOf(m, a.id))} y necesita ${VALENCE[a.el]}.`),
    ]),
  ];
  if (notes.length > 0) return { ok: false, message: notes.join(" ") };
  if (!hasOH(m)) return { ok: false, message: "Es C₂H₆O, pero has construido el dimetiléter, CH₃−O−CH₃: un isómero. Un alcohol lleva el grupo −OH." };
  return { ok: true, message: "Conseguido: CH₃−CH₂−OH. El grupo −OH unido a la cadena lo convierte en un alcohol." };
}

export default function L25Grupos() {
  const [state, setState] = useNotebookState("fq4-25", INITIAL, validate);
  const result = state.checked ? checkEthanol(state.mol) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El grupo que da carácter",
      beats: 2,
      tutor: {
        say: ["Un grupo funcional es un átomo o grupo de átomos que da a la molécula sus propiedades químicas."],
        doubts: [{ id: "familia", label: "¿Qué es una familia?", message: "El conjunto de compuestos con el mismo grupo funcional: alcoholes, ácidos, aminas… Reaccionan de forma parecida." }],
      },
    },
    {
      title: "Familias principales",
      beats: 2,
      tutor: {
        say: ["Cada familia tiene su terminación en el nombre."],
        doubts: [{ id: "hervir", label: "¿Por qué el etanol hierve a 78 °C y el propano a −42 °C?", message: "Por el −OH: los alcoholes forman enlaces de hidrógeno entre sus moléculas." }],
      },
    },
    {
      title: "Construye el etanol",
      done: solved,
      tutor: {
        say: ["Construye el etanol, C₂H₆O, el alcohol de las bebidas."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Une los dos carbonos; después pon el oxígeno en un extremo y ponle un hidrógeno." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-25" title="Grupos funcionales" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · cadena + grupo funcional">El grupo que da carácter</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si en el metano se cambia un H por un −OH, sale el metanol: un alcohol.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La cadena de carbonos es el esqueleto; el grupo funcional decide cómo reacciona.</p>
                    <Note tone="blue">Con la misma fórmula, un grupo distinto da otro compuesto: son isómeros de función.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="El metanol y su grupo −OH">
                    <MoleculeDrawing value={METHANOL} x={230} y={150} scale={1.2} />
                    {beat >= 1 && <circle cx={230 + 46 * 1.2} cy={150} r={48} fill="none" stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />}
                    {beat >= 1 && (
                      <text x={286} y={225} textAnchor="middle" fontSize={14} fill={C.tangent}>
                        −OH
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
              <PageHeading eyebrow="Explicar · terminaciones">Familias principales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Alcoholes −OH (-ol): etanol. Aldehídos −CHO (-al): etanal. Cetonas −CO− (-ona): propanona.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ácidos carboxílicos −COOH (ácido …-oico): ácido etanoico, el del vinagre. Aminas −NH₂ (-amina): metilamina.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ácido etanoico">
                    {beat === 0 ? (
                      <text x={240} y={160} textAnchor="middle" fontSize={24} fill={C.ink}>
                        −OH · −CHO · −CO−
                      </text>
                    ) : (
                      <>
                        <MoleculeDrawing value={ACETIC} x={230} y={150} scale={1.1} />
                        <text x={240} y={250} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          ácido etanoico · CH₃−COOH
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el etanol</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye la molécula de etanol, C₂H₆O.</p>
                <p className="nb-caption">Pulsa un elemento de la bandeja para ponerlo. Pulsa dos átomos seguidos para unirlos; arrastra un átomo para recolocarlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir el etanol">
                  <MoleculeBuilder value={state.mol} onChange={(mol) => setState({ mol, checked: false })} palette={["C", "H", "O"]} maxAtoms={10} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
