"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { EMPTY_MOLECULE, MoleculeBuilder, MoleculeDrawing, VALENCE, bondsOf, missing, moleculeStatus, template, validMolecule, type Molecule } from "../interactivos/Moleculas";

import { hsub } from "../svg-sub";
import { Atom } from "./laboratorio";
import { arrange } from "./organica";
/** Física y Química 4.º ESO · 06 Química del carbono · 1. El carbono y sus enlaces. */

const METHANE = template([["C", 0, 0], ["H", -57, 0], ["H", 57, 0], ["H", 0, -56], ["H", 0, 56]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]);
const ETHYNE = template([["H", -92, 0], ["C", -36, 0], ["C", 36, 0], ["H", 92, 0]], [[0, 1, 1], [1, 2, 3], [2, 3, 1]]);
const BUTANE = template(
  [["C", -101, 0], ["C", -34, 0], ["C", 34, 0], ["C", 101, 0]],
  [[0, 1, 1], [1, 2, 1], [2, 3, 1]],
);
const METHYLPROPANE = template(
  [["C", -70, 20], ["C", 0, 20], ["C", 70, 20], ["C", 0, -40]],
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
    <Notebook lessonId="fq4-23" title="El carbono y sus enlaces" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; tetravalencia">Cuatro enlaces</PageHeading>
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
                    {beat === 0 ? (
                      <g pointerEvents="none">
                        <rect x={44} y={32} width={392} height={252} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.6} />
                        <rect x={286} y={48} width={132} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={352} y={64} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.curve}>
                          4 enlaces por C
                        </text>
                        <Atom x={102} y={88} w={54} h={54} />
                        <MoleculeDrawing value={METHANE} x={240} y={146} scale={1.15} />
                        <rect x={162} y={232} width={156} height={28} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={240} y={251} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.ink}>
                          {hsub("CH₄ · metano")}
                        </text>
                      </g>
                    ) : (
                      <g pointerEvents="none">
                        <rect x={122} y={12} width={236} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={240} y={28} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                          Siempre 4 enlaces alrededor de cada carbono
                        </text>
                        <rect x={22} y={46} width={206} height={238} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                        <Atom x={62} y={84} w={42} h={42} />
                        <MoleculeDrawing value={METHANE} x={125} y={150} scale={0.96} />
                        <rect x={60} y={236} width={130} height={28} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={125} y={255} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
                          {hsub("CH₄ · simple")}
                        </text>
                        <rect x={252} y={46} width={206} height={238} rx={14} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.55} strokeWidth={1.6} />
                        <MoleculeDrawing value={ETHYNE} x={355} y={150} scale={0.9} color={C.tangent} />
                        <rect x={290} y={236} width={130} height={28} rx={14} fill="#faf6ec" stroke={C.tangent} strokeOpacity={0.45} strokeWidth={1.2} />
                        <text x={355} y={255} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.tangent}>
                          {hsub("C₂H₂ · triple")}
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
              <PageHeading eyebrow="Explicar; misma fórmula, otra estructura">Isómeros</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={120} y={10} width={240} height={22} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={240} y={25} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.ink}>
                        {hsub("Isómeros con fórmula C₄H₁₀")}
                      </text>
                      <rect x={28} y={38} width={424} height={110} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      <rect x={338} y={48} width={100} height={20} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                      <text x={388} y={62} textAnchor="middle" fontSize={11} fill={C.muted}>
                        cadena lineal
                      </text>
                      <MoleculeDrawing value={BUTANE} x={228} y={88} />
                      <text x={240} y={136} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.ink}>
                        butano
                      </text>
                      {beat >= 1 && (
                        <>
                          <rect x={28} y={158} width={424} height={124} rx={14} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.5} strokeWidth={1.6} />
                          <rect x={320} y={168} width={118} height={20} rx={10} fill="#faf6ec" stroke={C.tangent} strokeOpacity={0.45} strokeWidth={1.1} />
                          <text x={379} y={182} textAnchor="middle" fontSize={11} fill={C.tangent}>
                            cadena ramificada
                          </text>
                          <MoleculeDrawing value={METHYLPROPANE} x={228} y={220} scale={0.88} color={C.tangent} />
                          <text x={240} y={268} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.tangent}>
                            metilpropano
                          </text>
                        </>
                      )}
                      <text x={240} y={304} textAnchor="middle" fontSize={11.5} fill={C.muted}>
                        Solo se dibujan los carbonos; los hidrógenos completan los 4 enlaces.
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el eteno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye la molécula de eteno, C₂H₄.</p>
                <p className="nb-caption">Pulsa un elemento para colocarlo y dos átomos para unirlos. Repite una pareja para cambiar el enlace. Arrastra un átomo a la bandeja para quitarlo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: construir el eteno">
                  <MoleculeBuilder value={state.mol} onChange={(mol) => setState({ mol:arrange(state.mol,mol,"ethene"), checked: false })} palette={["C", "H", "O"]} maxAtoms={8} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
