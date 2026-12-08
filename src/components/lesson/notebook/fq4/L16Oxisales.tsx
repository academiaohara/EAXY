"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "./formula";

/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 6. Oxisales. */

export const CATIONS: Ion[] = [{ sym: "Ca", q: 2, name: "calcio" }];
export const ANIONS: Ion[] = [
  { sym: "PO₃", q: -3, name: "fosfito", poly: true },
  { sym: "PO₄", q: -3, name: "fosfato", poly: true },
];
export const TARGET = { ci: 0, ai: 1 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkOxisalt = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "El calcio es el único catión del banco.",
    anion: "El sufijo -ato viene de un ácido -ico (fosfórico, H₃PO₄); -ito viene de un ácido -oso.",
    ok: "Conseguido: Ca₃(PO₄)₂, fosfato de calcio. 3 · (+2) = 2 · (+3), y el fosfato va entre paréntesis.",
  });

export default function L16Oxisales() {
  const [state, setState] = useNotebookState("fq4-16", INITIAL, validate);
  const result = state.checked ? checkOxisalt(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sales de oxoácidos",
      beats: 2,
      tutor: {
        say: ["Una oxisal resulta de sustituir el hidrógeno de un oxoácido por un metal."],
        doubts: [{ id: "d0", label: "¿Qué conserva el oxoanión?", message: "Su carga: lo que queda del ácido al quitarle los hidrógenos. Del H₂SO₄ sale el SO₄²⁻." }],
      },
    },
    {
      title: "Fórmula y nombre",
      beats: 2,
      tutor: {
        say: ["Se intercambian las cargas del metal y del oxoanión, con paréntesis si el oxoanión se repite."],
        doubts: [{ id: "d1", label: "¿Ejemplos de casa?", message: "NaClO, hipoclorito de sodio (lejía); CaCO₃, carbonato de calcio (caliza y mármol)." }],
      },
    },
    {
      title: "Formula el fosfato de calcio",
      done: solved,
      tutor: {
        say: ["Formula el fosfato de calcio con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Fosfato viene de ácido fosfórico. Ca²⁺ y el oxoanión 3−: busca el múltiplo común de 2 y 3." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-16" title="Oxisales" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · -ito y -ato">Sales de oxoácidos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El nombre del oxoanión cambia el sufijo del ácido: -oso → -ito, -ico → -ato.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ácido sulfúrico → sulfato; ácido nitroso → nitrito; ácido carbónico → carbonato.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Del ácido a la oxisal">
                    <text x={240} y={130} textAnchor="middle" fontSize={30} fill={C.ink}>
                      H₂SO₄ → Na₂SO₄
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        ácido sulfúrico → sulfato de sodio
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
              <PageHeading eyebrow="Explicar · paréntesis">Fórmula y nombre</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El oxoanión va entre paréntesis si su subíndice es mayor que 1: Fe₂(SO₄)₃.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Nombre: (oxoanión) de (metal), con romanos si el metal tiene varios: sulfato de hierro(III).</p>
                    <Note tone="blue">KNO₃, nitrato de potasio: un abono.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sulfato de hierro(III)">
                    <text x={240} y={130} textAnchor="middle" fontSize={30} fill={C.ink}>
                      Fe₂(SO₄)₃
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        sulfato de hierro(III)
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Formula el fosfato de calcio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el fosfato de calcio.</p>
                <p className="nb-caption">Pulsa el rótulo de un ion para cambiarlo y su fila para añadir iones. La barra compara las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formular el fosfato de calcio">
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
