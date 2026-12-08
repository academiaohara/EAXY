"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { EMPTY_MOLECULE, MoleculeBuilder, MoleculeDrawing, missing, moleculeStatus, validMolecule, type Molecule } from "../interactivos/Moleculas";
import { MOL } from "../interactivos/Reaccion";

/** Física y Química 4.º ESO · 03 Enlace químico · 2. Enlace covalente, estructuras de Lewis y geometría. */

/** Reto: construir el amoniaco, NH₃. */
type State = { mol: Molecule; checked: boolean };
const INITIAL: State = { mol: EMPTY_MOLECULE, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validMolecule(s.mol) ? { mol: s.mol, checked: s.checked === true } : INITIAL;
};

/** Pares solitarios del átomo central: (electrones de valencia − enlaces) / 2. */
export const lonePairs = (valenceElectrons: number, bonds: number) => (valenceElectrons - bonds) / 2;

/** Geometría según pares enlazantes y solitarios alrededor del átomo central (modelo RPECV). */
export function geometry(bonding: number, lone: number) {
  if (bonding + lone === 4) return lone === 0 ? "tetraédrica" : lone === 1 ? "piramidal" : "angular";
  if (bonding === 2 && lone === 0) return "lineal";
  return "otra";
}

export function checkAmmonia(m: Molecule) {
  const st = moleculeStatus(m);
  if (m.atoms.length === 0) return { ok: false, message: "La mesa está vacía: pon los átomos desde la bandeja." };
  if (st.formula !== "NH₃") return { ok: false, message: `En la mesa hay ${st.formula}; el amoniaco tiene un nitrógeno y tres hidrógenos.` };
  if (!st.connected) return { ok: false, message: "Los cuatro átomos tienen que formar una sola molécula." };
  const notes = [
    ...new Set([
      ...st.lacking.map((a) => `Al ${a.el} le ${missing(m, a.id) === 1 ? "falta 1 enlace" : `faltan ${missing(m, a.id)} enlaces`}.`),
      ...st.over.map((a) => `Al ${a.el} le sobran enlaces.`),
    ]),
  ];
  if (notes.length > 0) return { ok: false, message: notes.join(" ") };
  return { ok: true, message: `Conseguido: N con tres enlaces simples. Le queda ${lonePairs(5, 3)} par solitario, así que la molécula es ${geometry(3, 1)} y polar.` };
}

export default function L08Covalente() {
  const [state, setState] = useNotebookState("fq4-08", INITIAL, validate);
  const result = state.checked ? checkAmmonia(state.mol) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Compartir electrones",
      beats: 2,
      tutor: {
        say: ["Entre no metales de electronegatividad parecida, los átomos comparten pares de electrones."],
        doubts: [{ id: "lewis", label: "¿Cómo se dibuja una estructura de Lewis?", message: "Se suman los electrones de valencia, se pone el átomo central (el menos electronegativo, nunca el H), se une a los demás y se reparten los pares hasta completar los octetos." }],
      },
    },
    {
      title: "Geometría y polaridad",
      beats: 3,
      tutor: {
        say: ["Los pares de electrones alrededor del átomo central se repelen y se colocan lo más lejos posible."],
        doubts: [{ id: "co2", label: "¿Por qué el CO₂ es apolar?", message: "Sus enlaces C=O son polares, pero la molécula es lineal y simétrica: los dos dipolos se anulan." }],
      },
    },
    {
      title: "Construye el amoniaco",
      done: solved,
      tutor: {
        say: ["Construye la molécula de amoniaco, NH₃, con los enlaces que necesita cada átomo."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El nitrógeno tiene 5 electrones de valencia: le faltan 3 para el octeto, uno por cada hidrógeno." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-08" title="Enlace covalente, estructuras de Lewis y geometría" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pares compartidos">Compartir electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un par compartido es un enlace sencillo; dos, doble; tres, triple. Los pares que no se comparten son <strong>pares solitarios</strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la diferencia de electronegatividad es menor de 0,4, el enlace es apolar; entre 0,4 y 1,7, polar: el átomo más electronegativo se queda con carga parcial δ−.</p>
                    <Note tone="blue">HCl: 3,16 − 2,20 = 0,96. Covalente polar, con δ− en el cloro.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Moléculas de oxígeno y de nitrógeno con enlaces doble y triple">
                    <MoleculeDrawing value={MOL.O2} x={240} y={110} scale={1.3} />
                    <text x={240} y={160} textAnchor="middle" fontSize={13} fill={C.ink}>
                      O=O · doble
                    </text>
                    {beat >= 1 && (
                      <>
                        <MoleculeDrawing value={MOL.N2} x={240} y={220} scale={1.3} />
                        <text x={240} y={270} textAnchor="middle" fontSize={13} fill={C.ink}>
                          N≡N · triple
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
              <PageHeading eyebrow="Explicar · modelo RPECV">Geometría y polaridad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuatro pares alrededor del átomo central: <strong>tetraédrica</strong> si los cuatro enlazan (CH₄).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con un par solitario, <strong>piramidal</strong> (NH₃); con dos, <strong>angular</strong> (H₂O).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Una molécula es <strong>polar</strong> si tiene enlaces polares y es asimétrica: los dipolos no se anulan.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Metano y agua en el plano">
                    <MoleculeDrawing value={MOL.CH4} x={130} y={150} scale={1.1} />
                    <text x={130} y={230} textAnchor="middle" fontSize={13} fill={C.ink}>
                      CH₄ · tetraédrica
                    </text>
                    {beat >= 1 && (
                      <>
                        <MoleculeDrawing value={MOL.H2O} x={340} y={150} scale={1.2} />
                        <text x={340} y={230} textAnchor="middle" fontSize={13} fill={C.ink}>
                          H₂O · angular
                        </text>
                      </>
                    )}
                    {beat >= 2 && (
                      <text x={340} y={110} textAnchor="middle" fontSize={13} fill={C.derivative}>
                        δ− en el O: polar
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el amoniaco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye una molécula de amoniaco, NH₃, de forma que cada átomo tenga los enlaces que necesita.</p>
                <p className="nb-caption">Pulsa un elemento de la bandeja para ponerlo en la mesa. Pulsa dos átomos seguidos para unirlos; repetir la pareja hace el enlace doble o triple. Arrastra los átomos, o llévalos a la bandeja para quitarlos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir la molécula de amoniaco">
                  <MoleculeBuilder value={state.mol} onChange={(mol) => setState({ mol, checked: false })} palette={["N", "H", "C", "O"]} maxAtoms={7} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
