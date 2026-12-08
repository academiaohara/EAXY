"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { AtomBall } from "./ciencia";
import { EMPTY_MOLECULE, MoleculeBuilder, bondsOf, missing, moleculeStatus, validMolecule, type Molecule } from "../interactivos/Moleculas";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 3. El enlace covalente. */

/** Enlaces que forma cada átomo para completar su capa. */
export const VALENCE: Record<string, number> = { H: 1, O: 2, N: 3, C: 4, Cl: 1, F: 1 };

/** Reto: construir la molécula de CO₂ (O=C=O) con el constructor de moléculas. */
type State = { mol: Molecule; checked: boolean };
const INITIAL: State = { mol: EMPTY_MOLECULE, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  // Lo guardado con el reto anterior (carriles) no es una molécula: se empieza de cero, sin corregir.
  return validMolecule(s.mol) ? { mol: s.mol, checked: s.checked === true } : INITIAL;
};

const plural = (n: number) => `${n} ${n === 1 ? "enlace" : "enlaces"}`;

export function checkCO2(m: Molecule) {
  const st = moleculeStatus(m);
  if (m.atoms.length === 0) return { ok: false, message: "La mesa está vacía: pon los átomos de la molécula desde la bandeja." };
  if (st.formula !== "CO₂") return { ok: false, message: `En la mesa hay ${st.formula}; el CO₂ tiene un átomo de carbono y dos de oxígeno.` };
  if (!st.connected) return { ok: false, message: "Los tres átomos tienen que formar una sola molécula: únelos." };
  const notes = [
    ...new Set([
    ...st.lacking.map((a) => `Al ${a.el} le ${missing(m, a.id) === 1 ? "falta 1 enlace" : `faltan ${missing(m, a.id)} enlaces`}.`),
    ...st.over.map((a) => `Al ${a.el} le sobran enlaces: tiene ${plural(bondsOf(m, a.id))} y necesita ${VALENCE[a.el]}.`),
    ]),
  ];
  if (notes.length > 0) return { ok: false, message: notes.join(" ") };
  return { ok: true, message: "Conseguido: O=C=O. El carbono forma 4 enlaces (dos dobles) y cada oxígeno, 2. Se comparten 4 pares de electrones." };
}

/** Enlace de orden n entre dos puntos horizontales: n rayas paralelas. */
function Bond({ x1, x2, y, n, color = C.ink }: { x1: number; x2: number; y: number; n: number; color?: string }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const dy = (i - (n - 1) / 2) * 9;
        return <line key={i} x1={x1} x2={x2} y1={y + dy} y2={y + dy} stroke={color} strokeWidth={3} strokeLinecap="round" />;
      })}
    </g>
  );
}

export default function L12Covalente() {
  const [state, setState] = useNotebookState("fq3-12", INITIAL, validate);
  const result = state.checked ? checkCO2(state.mol) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Compartir electrones",
      beats: 2,
      tutor: {
        say: ["Entre no metales nadie cede ni gana: los átomos comparten pares de electrones."],
        doubts: [{ id: "raya", label: "¿Qué significa la raya?", message: "Cada raya es un par de electrones compartido, que cuenta para los dos átomos." }],
      },
    },
    {
      title: "Cuántos enlaces forma cada átomo",
      beats: 2,
      tutor: {
        say: ["Cada átomo forma tantos enlaces como electrones le faltan para completar su capa: 8, o 2 en el hidrógeno."],
        doubts: [{ id: "propiedades", label: "¿Cómo son estas sustancias?", message: "Las moleculares suelen ser gases, líquidos o sólidos blandos con puntos de fusión bajos." }],
      },
    },
    {
      title: "Construye el dióxido de carbono",
      done: solved,
      tutor: {
        say: ["Construye la molécula de CO₂ para que cada átomo forme los enlaces que necesita."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El carbono necesita 4 enlaces y tiene dos vecinos; cada oxígeno necesita 2 y solo tiene un vecino." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-12" title="El enlace covalente" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · pares compartidos">Compartir electrones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos átomos de hidrógeno comparten sus electrones: cada uno «ve» dos, como el helio. Es un <strong>enlace covalente</strong> simple.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el agua, el oxígeno comparte un par con cada hidrógeno. Se forman <strong>moléculas</strong>.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Moléculas de hidrógeno y de agua">
                    <Bond x1={130} x2={190} y={90} n={1} />
                    <AtomBall x={120} y={90} el="H" r={22} />
                    <AtomBall x={200} y={90} el="H" r={22} />
                    <circle cx={160} cy={78} r={4} fill={C.curve} />
                    <circle cx={160} cy={102} r={4} fill={C.curve} />
                    <text x={160} y={140} textAnchor="middle" fontSize={14} fill={C.ink}>
                      H–H
                    </text>
                    {beat >= 1 && (
                      <g>
                        <line x1={320} y1={200} x2={280} y2={240} stroke={C.ink} strokeWidth={3} />
                        <line x1={320} y1={200} x2={360} y2={240} stroke={C.ink} strokeWidth={3} />
                        <AtomBall x={320} y={200} el="O" r={26} />
                        <AtomBall x={276} y={246} el="H" r={18} />
                        <AtomBall x={364} y={246} el="H" r={18} />
                        <text x={320} y={295} textAnchor="middle" fontSize={14} fill={C.ink}>
                          H–O–H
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
              <PageHeading eyebrow="Explicar · lo que falta hasta 8">Cuántos enlaces forma cada átomo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>H: 1 enlace · O: 2 · N: 3 · C: 4 · F y Cl: 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si dos átomos comparten dos o tres pares, el enlace es <strong>doble</strong> o <strong>triple</strong>. En el N₂, cada nitrógeno forma sus 3 enlaces con el otro: N≡N.</p>
                    <Note tone="blue">Electrones de valencia + enlaces = 8 (o 2 en el H).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Enlaces de cada átomo y molécula de nitrógeno">
                    {Object.entries(VALENCE)
                      .slice(0, 4)
                      .map(([el, n], i) => (
                        <g key={el}>
                          <AtomBall x={80 + i * 100} y={80} el={el} r={22} />
                          <text x={80 + i * 100} y={130} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {plural(n)}
                          </text>
                        </g>
                      ))}
                    {beat >= 1 && (
                      <g>
                        <Bond x1={210} x2={270} y={220} n={3} />
                        <AtomBall x={200} y={220} el="N" r={26} />
                        <AtomBall x={280} y={220} el="N" r={26} />
                        <text x={240} y={280} textAnchor="middle" fontSize={14} fill={C.ink}>
                          N≡N · enlace triple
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el dióxido de carbono</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye una molécula de dióxido de carbono, CO₂, de forma que cada átomo tenga los enlaces que necesita.</p>
                <p className="nb-caption">Pulsa un elemento de la bandeja para ponerlo en la mesa. Pulsa dos átomos seguidos para unirlos; repetir la pareja hace el enlace doble o triple. Arrastra los átomos para colocarlos, o a la bandeja para quitarlos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: construir la molécula de dióxido de carbono">
                  <MoleculeBuilder value={state.mol} onChange={(mol) => setState({ mol, checked: false })} palette={["C", "O", "H", "N"]} maxAtoms={6} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
