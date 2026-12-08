"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Rail } from "../fq2/atomo";
import { AtomBall, formula } from "./ciencia";

/** Física y Química 3.º ESO · 03 Elementos y compuestos químicos · 6. Nomenclatura de compuestos sencillos. */

const PREFIX = ["", "mono", "di", "tri", "tetra", "penta", "hexa"];
/** Reto: construir el pentaóxido de dinitrógeno, N₂O₅. */
export const TARGET = { n: 2, o: 5 };

type State = { n: number; o: number; checked: boolean };
const INITIAL: State = { n: 1, o: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const okN = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= 0 && s.n <= 4;
  const okO = typeof s.o === "number" && Number.isInteger(s.o) && s.o >= 0 && s.o <= 6;
  return { n: okN ? (s.n as number) : 1, o: okO ? (s.o as number) : 1, checked: s.checked === true };
};

/** Nombre con prefijos de un óxido de nitrógeno NₙOₒ («monóxido de nitrógeno», «pentaóxido de dinitrógeno»…). */
export function oxideName(n: number, o: number) {
  if (n === 0 || o === 0) return "";
  const ox = o === 1 ? "monóxido" : `${PREFIX[o]}óxido`;
  return `${ox} de ${n > 1 ? PREFIX[n] : ""}nitrógeno`;
}

export function checkName(n: number, o: number) {
  if (n === 0 || o === 0) return { ok: false, message: "Un óxido de nitrógeno necesita átomos de nitrógeno y de oxígeno." };
  if (n === TARGET.n && o === TARGET.o) return { ok: true, message: "Conseguido: N₂O₅. «Penta» son 5 oxígenos y «di», 2 nitrógenos." };
  return { ok: false, message: `Has formado ${formula([["N", n], ["O", o]])}, que se llama «${oxideName(n, o)}». Buscas el pentaóxido de dinitrógeno.` };
}

export default function L15Nomenclatura() {
  const [state, setState] = useNotebookState("fq3-15", INITIAL, validate);
  const result = state.checked ? checkName(state.n, state.o) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Compuestos iónicos",
      beats: 2,
      tutor: {
        say: ["La nomenclatura es el conjunto de reglas, iguales en todo el mundo, para nombrar las sustancias y escribir su fórmula."],
        doubts: [{ id: "iupac", label: "¿Quién pone las reglas?", message: "La IUPAC, la Unión Internacional de Química Pura y Aplicada." }],
      },
    },
    {
      title: "Compuestos con prefijos",
      beats: 2,
      tutor: {
        say: ["Cuando se unen dos no metales, los prefijos dicen cuántos átomos hay de cada uno."],
        doubts: [{ id: "comun", label: "¿Y el agua o el amoniaco?", message: "Tienen nombre común aceptado: H₂O agua, NH₃ amoniaco, CH₄ metano." }],
      },
    },
    {
      title: "Construye el pentaóxido",
      done: solved,
      tutor: {
        say: ["Construye la molécula de pentaóxido de dinitrógeno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "mono 1 · di 2 · tri 3 · tetra 4 · penta 5. El prefijo va pegado al nombre del elemento que cuenta." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq3-15" title="Nomenclatura de compuestos sencillos" level="Física y Química · 3.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · anión de metal">Compuestos iónicos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En los compuestos de metal y no metal se nombra primero el anión, acabado en <strong>-uro</strong> (cloruro, sulfuro) u <strong>óxido</strong>, y después «de» y el metal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>NaCl, cloruro de sodio · MgO, óxido de magnesio · Al₂S₃, sulfuro de aluminio.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nombre del cloruro de sodio">
                    <text x={240} y={110} textAnchor="middle" fontSize={44} fill={C.ink}>
                      NaCl
                    </text>
                    <text x={240} y={180} textAnchor="middle" fontSize={20} fill={C.ink}>
                      <tspan fill={C.tangent}>cloruro</tspan> de <tspan fill={C.point}>sodio</tspan>
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={250} textAnchor="middle" fontSize={20} fill={C.ink}>
                        Al₂S₃ · <tspan fill={C.secant}>sulfuro</tspan> de <tspan fill={C.point}>aluminio</tspan>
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
              <PageHeading eyebrow="Explicar · mono, di, tri…">Compuestos con prefijos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con dos no metales: mono- (1), di- (2), tri- (3), tetra- (4), penta- (5). El «mono» del primer elemento se omite.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>CO, monóxido de carbono · CO₂, dióxido de carbono · SO₃, trióxido de azufre.</p>
                    <Note tone="blue">El HCl disuelto en agua es el ácido clorhídrico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Monóxido y dióxido de carbono">
                    <AtomBall x={180} y={90} el="C" r={22} />
                    <AtomBall x={220} y={90} el="O" r={22} />
                    <text x={200} y={140} textAnchor="middle" fontSize={15} fill={C.ink}>
                      CO · monóxido de carbono
                    </text>
                    {beat >= 1 && (
                      <g>
                        <AtomBall x={160} y={210} el="O" r={22} />
                        <AtomBall x={200} y={210} el="C" r={22} />
                        <AtomBall x={240} y={210} el="O" r={22} />
                        <text x={200} y={260} textAnchor="middle" fontSize={15} fill={C.ink}>
                          CO₂ · dióxido de carbono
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
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Construye el pentaóxido</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye una molécula de pentaóxido de dinitrógeno.</p>
                <p className="nb-caption">Arrastra los puntos de los dos carriles. La fórmula se escribe sola.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: molécula de pentaóxido de dinitrógeno">
                  {Array.from({ length: state.n }, (_, i) => (
                    <AtomBall key={`n${i}`} x={70 + i * 40} y={60} el="N" r={16} />
                  ))}
                  {Array.from({ length: state.o }, (_, i) => (
                    <AtomBall key={`o${i}`} x={70 + i * 40} y={110} el="O" r={16} />
                  ))}
                  <text x={390} y={100} textAnchor="middle" fontSize={34} fill={solved ? C.tangent : C.ink}>
                    {formula([["N", state.n], ["O", state.o]]) || "—"}
                  </text>
                  <Rail x0={130} y={250} width={160} value={state.n} max={4} label="nitrógeno" color={C.curve} onChange={(n) => setState((s) => (s.n === n ? s : { ...s, n, checked: false }))} />
                  <Rail x0={130} y={290} width={240} value={state.o} max={6} label="oxígeno" color={C.derivative} onChange={(o) => setState((s) => (s.o === o ? s : { ...s, o, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
