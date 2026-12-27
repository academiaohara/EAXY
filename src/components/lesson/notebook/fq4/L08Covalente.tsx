"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { EMPTY_MOLECULE, MoleculeBuilder, missing, moleculeStatus, validMolecule, type Molecule } from "../interactivos/Moleculas";
import { Geometry, Lewis } from "./enlaces";
import { hsub } from "../svg-sub";
import { Atom } from "./laboratorio";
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

/** Reserva huecos alrededor del N sin desplazar los átomos que ya movió el alumno. */
function placeAtom(previous: Molecule, next: Molecule): Molecule {
  if (next.atoms.length !== previous.atoms.length + 1) return next;
  const atom = next.atoms.find(a => !previous.atoms.some(p => p.id === a.id));
  if (!atom) return next;
  const positions = atom.el === "N" ? [[240, 83]] : [[130, 142], [240, 190], [350, 142]];
  const spot = positions.find(([x,y]) => previous.atoms.every(a => Math.hypot(a.x - x, a.y - y) > 48));
  if (!spot) return next;
  return { ...next, atoms: next.atoms.map(a => a.id === atom.id ? {...a, x:spot[0], y:spot[1]} : a) };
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
    <Notebook lessonId="fq4-08" title="Enlace covalente, estructuras de Lewis y geometría" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pares compartidos">Compartir electrones</PageHeading>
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
                    <rect x={16} y={12} width={448} height={138} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={296} height={20} rx={10} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                    <text x={176} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      ENLACE DOBLE · 2 pares compartidos
                    </text>
                    <Atom x={432} y={40} w={32} h={32} />

                    <Lewis />
                    <rect x={256} y={58} width={192} height={76} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                    <text x={268} y={80} fontSize={13} fontWeight={700} fill={C.ink}>
                      O=O · oxígeno
                    </text>
                    <text x={268} y={102} fontSize={11.5} fill={C.ink}>
                      {hsub("2 pares enlazantes (4 e⁻)")}
                    </text>
                    <text x={268} y={122} fontSize={11} fontWeight={600} fill={C.muted}>
                      ΔEN = 0 → apolar
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={16} y={162} width={448} height={144} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                        <rect x={28} y={172} width={186} height={20} rx={10} fill={`${C.secant}24`} stroke={`${C.secant}66`} />
                        <text x={121} y={186} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.secant}>
                          ENLACE TRIPLE · N≡N
                        </text>
                        <Lewis nitrogen />
                        <text x={130} y={292} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                          N≡N · 3 pares (apolar)
                        </text>

                        <line x1={244} x2={244} y1={176} y2={294} stroke="#d9d0be" strokeWidth={1.2} />

                        <rect x={258} y={172} width={190} height={20} rx={10} fill={`${C.derivative}1c`} stroke={`${C.derivative}55`} />
                        <text x={353} y={186} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                          ENLACE POLAR · HCl
                        </text>
                        <line x1={314} x2={382} y1={240} y2={240} stroke={C.ink} strokeWidth={2.5} />
                        <line x1={328} x2={366} y1={224} y2={224} stroke={C.derivative} strokeWidth={1.8} />
                        <line x1={336} x2={336} y1={220} y2={228} stroke={C.derivative} strokeWidth={1.8} />
                        <polygon points="372,224 363,220 363,228" fill={C.derivative} />
                        <circle cx={304} cy={240} r={15} fill={`${C.muted}25`} stroke={C.ink} strokeWidth={1.5} />
                        <text x={304} y={245} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                          H
                        </text>
                        <circle cx={394} cy={240} r={21} fill={`${C.tangent}25`} stroke={C.tangent} strokeWidth={1.6} />
                        <text x={394} y={245} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.tangent}>
                          Cl
                        </text>
                        <text x={304} y={217} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.curve}>
                          δ+
                        </text>
                        <text x={394} y={213} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.derivative}>
                          δ−
                        </text>
                        <text x={352} y={292} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                          ΔEN = 0,96 → polar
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
              <PageHeading eyebrow="Explicar; modelo RPECV">Geometría y polaridad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cuatro pares alrededor del átomo central, con ángulos ideales de 109,5°: <strong>tetraédrica</strong> si los cuatro enlazan (CH₄).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con un par solitario, <strong>piramidal</strong> (NH₃); con dos, <strong>angular</strong> (H₂O, 104,5°).</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Una molécula es <strong>polar</strong> si tiene enlaces polares y es asimétrica: los dipolos no se anulan.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Geometrías del metano, el amoniaco y el agua">
                    <Geometry beat={beat} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Construye el amoniaco</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye una molécula de amoniaco, NH₃, de forma que cada átomo tenga los enlaces que necesita.</p>
                <p className="nb-caption">Pulsa un elemento de la bandeja para ponerlo en la mesa. Pulsa dos átomos seguidos para unirlos; repetir la pareja hace el enlace doble o triple. Arrastra los átomos, o llévalos a la bandeja para quitarlos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: construir la molécula de amoniaco">
                  <MoleculeBuilder value={state.mol} onChange={(mol) => setState({ mol:placeAtom(state.mol,mol), checked: false })} palette={["N", "H", "C", "O"]} maxAtoms={7} done={solved} />
                  {solved && state.mol.atoms.filter(a => a.el === "N").map(a => (
                    <g key={a.id} pointerEvents="none" fill={C.ink} transform={`translate(${a.x} ${a.y < 34 ? a.y+29 : a.y-29})`}>
                      <circle cx={-5} r={3.5}/><circle cx={5} r={3.5}/>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
