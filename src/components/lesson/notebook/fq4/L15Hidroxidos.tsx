"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "./formula";

/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 5. Hidróxidos y oxoácidos. */

export const CATIONS: Ion[] = [
  { sym: "Fe", q: 2, name: "hierro(II)" },
  { sym: "Fe", q: 3, name: "hierro(III)" },
];
export const ANIONS: Ion[] = [
  { sym: "O", q: -2, name: "óxido" },
  { sym: "OH", q: -1, name: "hidróxido", poly: true },
];
export const TARGET = { ci: 1, ai: 1 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkHydroxide = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "Fíjate en el número romano: es el número de oxidación del hierro.",
    anion: "Un hidróxido lleva el ion hidróxido, OH⁻.",
    ok: "Conseguido: Fe(OH)₃, hidróxido de hierro(III). El OH va entre paréntesis porque hay más de uno.",
  });

export default function L15Hidroxidos() {
  const [state, setState] = useNotebookState("fq4-15", INITIAL, validate);
  const result = state.checked ? checkHydroxide(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Hidróxidos",
      beats: 2,
      tutor: {
        say: ["Un hidróxido une un metal con el ion hidróxido, OH⁻."],
        doubts: [{ id: "d0", label: "¿Por qué son bases?", message: "En agua liberan iones OH⁻, y la disolución queda con pH mayor que 7." }],
      },
    },
    {
      title: "Oxoácidos",
      beats: 2,
      tutor: {
        say: ["Un oxoácido tiene hidrógeno, un no metal y oxígeno."],
        doubts: [{ id: "d1", label: "¿De dónde salen?", message: "De sumar agua a un óxido ácido: SO₃ + H₂O → H₂SO₄." }],
      },
    },
    {
      title: "Formula el hidróxido de hierro(III)",
      done: solved,
      tutor: {
        say: ["Formula el hidróxido de hierro(III) con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fe³⁺ necesita tantos OH⁻ como su carga." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-15" title="Hidróxidos y oxoácidos" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · M(OH)ₙ">Hidróxidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La fórmula es M(OH)ₙ, con n el número de oxidación del metal: NaOH, Ca(OH)₂.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si hay más de un OH, va entre paréntesis. Se nombran hidróxido de (metal): hidróxido de calcio.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hidróxidos de sodio y de calcio">
                    <text x={240} y={130} textAnchor="middle" fontSize={30} fill={C.ink}>
                      NaOH · Ca(OH)₂
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        hidróxido de sodio · hidróxido de calcio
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
              <PageHeading eyebrow="Explicar · -oso, -ico">Oxoácidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Fórmula HₐXᵦO𝒸. En agua liberan H⁺: pH menor que 7.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Nombres tradicionales según el número de oxidación del no metal: hipo…oso, -oso, -ico, per…ico.</p>
                    <Note tone="blue">H₂SO₄: sulfúrico · HNO₃: nítrico · H₂CO₃: carbónico.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Oxoácidos del cloro">
                    <text x={240} y={130} textAnchor="middle" fontSize={30} fill={C.ink}>
                      HClO · HClO₂ · HClO₃ · HClO₄
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        hipocloroso · cloroso · clórico · perclórico
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Formula el hidróxido de hierro(III)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el hidróxido de hierro(III).</p>
                <p className="nb-caption">Pulsa el rótulo de un ion para cambiarlo y su fila para añadir iones. La barra compara las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formular el hidróxido de hierro(III)">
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
