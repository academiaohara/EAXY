"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { EMPTY_MOLECULE, MoleculeBuilder, MoleculeDrawing, VALENCE, bondsOf, missing, moleculeStatus, template, validMolecule, type Molecule } from "../interactivos/Moleculas";

import { hsub } from "../svg-sub";
import { Bottle, arrange } from "./organica";
/** Física y Química 4.º ESO · 06 Química del carbono · 3. Grupos funcionales. */

const METHANOL = template([["C", -37, 0], ["O", 30, 0], ["H", 84, 0], ["H", -37, -54], ["H", -37, 54], ["H", -91, 0]], [[0, 1, 1], [1, 2, 1], [0, 3, 1], [0, 4, 1], [0, 5, 1]]);
const ACETIC = template(
  [["C", -63, 0], ["C", 5, 0], ["O", 5, -63], ["O", 65, 24], ["H", 119, 24], ["H", -117, 0], ["H", -63, -54], ["H", -63, 54]],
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
    <Notebook lessonId="fq4-25" title="Grupos funcionales" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cadena + grupo funcional">El grupo que da carácter</PageHeading>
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
                    <g pointerEvents="none">
                      <rect x={32} y={28} width={416} height={264} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                      {beat >= 1 && <circle cx={230 + 57 * 1.2} cy={146} r={63} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />}
                      <MoleculeDrawing value={METHANOL} x={230} y={146} scale={1.2} />
                      <rect x={76} y={232} width={142} height={28} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                      <text x={147} y={251} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.ink}>
                        {hsub("metanol · CH₃OH")}
                      </text>
                      {beat >= 1 && (
                        <>
                          <rect x={234} y={232} width={164} height={28} rx={14} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.65} strokeWidth={1.3} />
                          <text x={316} y={251} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={C.tangent}>
                            grupo alcohol: −OH
                          </text>
                        </>
                      )}
                    </g>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; terminaciones">Familias principales</PageHeading>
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
                      <g pointerEvents="none">
                        <rect x={112} y={20} width={256} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <text x={240} y={36} textAnchor="middle" fontSize={12} fill={C.muted}>
                          Grupos oxigenados más frecuentes
                        </text>
                        {[
                          { group: "−OH", family: "alcoholes", ex: "CH₃−OH", color: C.tangent },
                          { group: "−CHO", family: "aldehídos", ex: "H−CHO", color: C.curve },
                          { group: "−CO−", family: "cetonas", ex: "CH₃−CO−CH₃", color: C.derivative },
                        ].map((item, i) => {
                          const x = 22 + i * 150;
                          return (
                            <g key={item.group}>
                              <rect x={x} y={62} width={136} height={206} rx={14} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.4} />
                              <rect x={x + 18} y={84} width={100} height={46} rx={10} fill="#fffef7" stroke={item.color} strokeOpacity={0.5} strokeWidth={1.5} />
                              <text x={x + 68} y={114} textAnchor="middle" fontSize={20} fontWeight={700} fill={item.color}>
                                {item.group}
                              </text>
                              <text x={x + 68} y={168} textAnchor="middle" fontSize={14.5} fontWeight={600} fill={C.ink}>
                                {item.family}
                              </text>
                              <rect x={x + 14} y={196} width={108} height={28} rx={14} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.1} />
                              <text x={x + 68} y={215} textAnchor="middle" fontSize={12} fill={C.muted}>
                                {hsub(item.ex)}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    ) : (
                      <g pointerEvents="none">
                        <rect x={22} y={28} width={436} height={264} rx={16} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                        <rect x={155} y={47} width={176} height={154} rx={26} fill={`${C.tangent}12`} stroke={C.tangent} strokeDasharray="5 4" />
                        <MoleculeDrawing value={ACETIC} x={182} y={146} scale={1.06} />
                        <rect x={338} y={76} width={102} height={134} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.2} />
                        <Bottle x={389} y={132} vinegar />
                        <text x={389} y={196} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                          CH₃COOH (ac)
                        </text>
                        <rect x={92} y={236} width={296} height={30} rx={15} fill="#fffef7" stroke={C.tangent} strokeOpacity={0.55} strokeWidth={1.4} />
                        <text x={240} y={256} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.tangent}>
                          {hsub("ácido etanoico · CH₃−COOH")}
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
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el etanol</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye la molécula de etanol, C₂H₆O.</p>
                <p className="nb-caption">Pulsa los elementos de la bandeja y une los átomos por parejas. Repite una pareja para crear un enlace doble. Puedes arrastrar cada átomo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: construir el etanol">
                  <MoleculeBuilder value={state.mol} onChange={(mol) => setState({ mol:arrange(state.mol,mol,"ethanol"), checked: false })} palette={["C", "H", "O"]} maxAtoms={10} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
