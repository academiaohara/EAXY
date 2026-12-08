"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IonBench, checkBench, validBench, type Bench, type Ion } from "./formula";

/** Física y Química 4.º ESO · 04 Formulación y nomenclatura · 3. Hidruros e hidrácidos. */

export const CATIONS: Ion[] = [{ sym: "Al", q: 3, name: "aluminio" }];
export const ANIONS: Ion[] = [
  { sym: "Cl", q: -1, name: "cloruro" },
  { sym: "H", q: -1, name: "hidruro" },
];
export const TARGET = { ci: 0, ai: 1 };

type State = { b: Bench; checked: boolean };
const INITIAL: State = { b: { ci: 0, ai: 0, nc: 1, na: 1 }, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return validBench(s.b, CATIONS.length, ANIONS.length) ? { b: s.b, checked: s.checked === true } : INITIAL;
};

export const checkHydride = (b: Bench) =>
  checkBench(CATIONS, ANIONS, b, TARGET, {
    cation: "El aluminio es el único catión del banco.",
    anion: "En un hidruro metálico, el hidrógeno actúa como anión: H⁻.",
    ok: "Conseguido: AlH₃, hidruro de aluminio (o trihidruro de aluminio). El hidrógeno actúa con −1 y el aluminio con +3.",
  });

export default function L13Hidruros() {
  const [state, setState] = useNotebookState("fq4-13", INITIAL, validate);
  const result = state.checked ? checkHydride(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Combinaciones con hidrógeno",
      beats: 2,
      tutor: {
        say: ["Los hidruros son compuestos binarios del hidrógeno con otro elemento."],
        doubts: [{ id: "d0", label: "¿Por qué el H es −1 en un hidruro metálico?", message: "Porque el metal es menos electronegativo que el hidrógeno: el metal cede electrones y el hidrógeno los gana." }],
      },
    },
    {
      title: "Cómo se nombran",
      beats: 2,
      tutor: {
        say: ["Los hidruros metálicos se llaman hidruro de (metal); los hidrácidos, (no metal)-uro de hidrógeno."],
        doubts: [{ id: "d1", label: "¿Y en agua?", message: "Disuelto en agua, el cloruro de hidrógeno se llama ácido clorhídrico; el sulfuro de dihidrógeno, ácido sulfhídrico." }],
      },
    },
    {
      title: "Formula el hidruro de aluminio",
      done: solved,
      tutor: {
        say: ["Formula el hidruro de aluminio con los iones del banco."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Al³⁺ y H⁻: ¿cuántos H⁻ compensan un Al³⁺?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-13" title="Hidruros e hidrácidos" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · metales y no metales">Combinaciones con hidrógeno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En los <strong>hidruros metálicos</strong> el hidrógeno actúa con −1: NaH, CaH₂, FeH₃.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con no metales de los grupos 13 a 15 se usan nombres comunes: agua, amoniaco, metano.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hidruros metálicos y no metálicos">
                    <text x={240} y={130} textAnchor="middle" fontSize={30} fill={C.ink}>
                      CaH₂ · NH₃ · CH₄
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        hidruro de calcio · amoniaco · metano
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
              <PageHeading eyebrow="Explicar · -uro de hidrógeno">Cómo se nombran</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hidruro metálico: hidruro de (metal), con romanos si hace falta: hidruro de hierro(III).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hidrácido (H con halógenos o con S): cloruro de hidrógeno, sulfuro de dihidrógeno. En agua, ácido clorhídrico, ácido sulfhídrico.</p>
                    <Note tone="blue">En agua, los hidrácidos son ácidos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Nombres de un hidrácido">
                    <text x={240} y={130} textAnchor="middle" fontSize={30} fill={C.ink}>
                      HCl
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={200} textAnchor="middle" fontSize={17} fill={C.derivative}>
                        cloruro de hidrógeno · ácido clorhídrico
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Formula el hidruro de aluminio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el hidruro de aluminio.</p>
                <p className="nb-caption">Pulsa el rótulo de un ion para cambiarlo y su fila para añadir iones. La barra compara las cargas.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: formular el hidruro de aluminio">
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
