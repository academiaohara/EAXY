"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "./formula";

/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 4. Sales binarias. */

export const CATIONS: Ion[] = [{ sym: "Mg", q: 2, name: "magnesio" }];
export const ANIONS: Ion[] = [
  { sym: "NO₃", q: -1, name: "nitrato", poly: true },
  { sym: "N", q: -3, name: "nitruro" },
];
export const TARGET = { ci: 0, ai: 1 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkSalt = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "El magnesio es el único catión del banco.",
    anion: "«Nitruro» es el anión de un solo átomo de nitrógeno, N³⁻; el nitrato es un ion poliatómico.",
    ok: "Conseguido: Mg₃N₂, nitruro de magnesio. 3 · (+2) = 2 · (+3): seis cargas a cada lado.",
  });

export default function L14SalesBinarias() {
  const [state, setState] = useNotebookState("fq4-14", INITIAL, validate);
  const result = state.checked ? checkSalt(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Metal y no metal",
      beats: 2,
      tutor: {
        say: ["Una sal binaria une un metal y un no metal, que actúa con su número de oxidación negativo."],
        doubts: [{ id: "d0", label: "¿Qué números negativos usan?", message: "F, Cl, Br, I: −1. S, Se: −2. N, P: −3." }],
      },
    },
    {
      title: "Nomenclatura de las sales",
      beats: 2,
      tutor: {
        say: ["El no metal termina en -uro y después va «de» y el metal."],
        doubts: [{ id: "d1", label: "¿Y si el metal tiene varios?", message: "Se añade en romanos: cloruro de hierro(III), sulfuro de cobre(I)." }],
      },
    },
    {
      title: "Formula el nitruro de magnesio",
      done: solved,
      tutor: {
        say: ["Formula el nitruro de magnesio con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mg²⁺ y N³⁻: busca el múltiplo común más pequeño de 2 y 3." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-14" title="Sales binarias" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · intercambiar cargas">Metal y no metal</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se escribe primero el metal y después el no metal, y se intercambian las cargas, simplificando.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Na⁺ y Cl⁻ dan NaCl; Al³⁺ y S²⁻ dan Al₂S₃.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sales binarias">
                    <text x={240} y={130} textAnchor="middle" fontSize={30} fill={C.ink}>
                      NaCl · Al₂S₃
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        2 · (+3) = 3 · (+2)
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
              <PageHeading eyebrow="Explicar · terminación -uro">Nomenclatura de las sales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cloruro, bromuro, yoduro, fluoruro, sulfuro, nitruro, fosfuro.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Stock: cloruro de hierro(III). Sistemática: tricloruro de hierro.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nombres de una sal binaria">
                    <text x={240} y={130} textAnchor="middle" fontSize={30} fill={C.ink}>
                      FeCl₃
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        cloruro de hierro(III) · tricloruro de hierro
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Formula el nitruro de magnesio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el nitruro de magnesio.</p>
                <p className="nb-caption">Pulsa el rótulo de un ion para cambiarlo y su fila para añadir iones. La barra compara las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formular el nitruro de magnesio">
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
