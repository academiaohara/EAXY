"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "./formula";

/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 2. Óxidos. */

export const CATIONS: Ion[] = [
  { sym: "Fe", q: 2, name: "hierro(II)" },
  { sym: "Fe", q: 3, name: "hierro(III)" },
];
export const ANIONS: Ion[] = [{ sym: "O", q: -2, name: "óxido" }];
/** Reto: óxido de hierro(III), Fe₂O₃. */
export const TARGET = { ci: 1, ai: 0 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkOxide = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "Fíjate en el número romano del nombre: es el número de oxidación con que actúa el hierro.",
    anion: "Un óxido lleva oxígeno con −2.",
    ok: "Conseguido: Fe₂O₃. Con Stock, óxido de hierro(III); con prefijos, trióxido de dihierro.",
  });

export default function L12Oxidos() {
  const [state, setState] = useNotebookState("fq4-12", INITIAL, validate);
  const result = state.checked ? checkOxide(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combinaciones con oxígeno",
      beats: 2,
      tutor: {
        say: ["Un óxido es un compuesto binario de un elemento con oxígeno, que actúa con −2."],
        doubts: [{ id: "tipos", label: "¿Óxidos básicos o ácidos?", message: "Los de metales son básicos; los de no metales, ácidos: con agua dan bases o ácidos." }],
      },
    },
    {
      title: "Cómo se nombran",
      beats: 2,
      tutor: {
        say: ["Hay dos formas de nombrarlos: con prefijos (sistemática) o con el número de oxidación en romanos (Stock)."],
        doubts: [{ id: "romanos", label: "¿Siempre se ponen los romanos?", message: "Solo si el elemento tiene más de un número de oxidación: óxido de sodio, pero óxido de hierro(III)." }],
      },
    },
    {
      title: "Formula el óxido de hierro(III)",
      done: solved,
      tutor: {
        say: ["Formula el óxido de hierro(III) con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fe³⁺ y O²⁻: busca el número más pequeño que sea múltiplo de 3 y de 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-12" title="Óxidos" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · intercambiar los números">Combinaciones con oxígeno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe el elemento y el oxígeno, y se intercambian sus números de oxidación como subíndices.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se puede, se simplifica: C (+4) y O (−2) dan C₂O₄ → CO₂.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Intercambio de números de oxidación">
                    <text x={170} y={150} textAnchor="middle" fontSize={40} fill={C.ink}>
                      C
                    </text>
                    <text x={290} y={150} textAnchor="middle" fontSize={40} fill={C.ink}>
                      O
                    </text>
                    <text x={170} y={100} textAnchor="middle" fontSize={16} fill={C.derivative}>
                      +4
                    </text>
                    <text x={290} y={100} textAnchor="middle" fontSize={16} fill={C.curve}>
                      −2
                    </text>
                    <path d="M180,105 C220,140 260,150 300,165 M280,105 C240,140 200,150 180,165" fill="none" stroke={C.muted} strokeDasharray="4 4" />
                    {beat >= 1 && (
                      <text x={240} y={240} textAnchor="middle" fontSize={26} fill={C.tangent}>
                        C₂O₄ → CO₂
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
              <PageHeading eyebrow="Explicar · sistemática y Stock">Cómo se nombran</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Sistemática</strong>: prefijos mono-, di-, tri-… para cada elemento. CO₂: dióxido de carbono.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Stock</strong>: óxido de (elemento), con su número de oxidación en romanos si tiene varios.</p>
                    <Formula tex="\text{CuO: óxido de cobre(II)}" />
                    <Note tone="blue">Se admiten nombres comunes: agua, monóxido de carbono.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nombres sistemático y de Stock">
                    <text x={240} y={120} textAnchor="middle" fontSize={30} fill={C.ink}>
                      Cu₂O
                    </text>
                    <text x={240} y={170} textAnchor="middle" fontSize={15} fill={C.curve}>
                      monóxido de dicobre
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={205} textAnchor="middle" fontSize={15} fill={C.derivative}>
                        óxido de cobre(I)
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Formula el óxido de hierro(III)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el óxido de hierro(III).</p>
                <p className="nb-caption">Pulsa el rótulo de un ion para cambiarlo y su fila para añadir iones. La barra compara las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formular el óxido de hierro(III)">
                  <IonBench cations={CATIONS} anions={ANIONS} value={state.b} onChange={(b) => setState({ b, checked: false })} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
