"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { FormulaLab, Acid } from "./formulacion";
import { checkBench, validBench, type Bench, type Ion } from "./formula";
import { hsub } from "../svg-sub";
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
    anion: "En un hidruro metálico, al hidrógeno se le asigna −1. Elige la ficha H⁻.",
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
        doubts: [{ id: "d0", label: "¿Por qué el H es −1 en un hidruro metálico?", message: "El hidrógeno es más electronegativo que el metal y se le asignan los electrones del enlace." }],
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
    <Notebook lessonId="fq4-13" title="Hidruros e hidrácidos" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; metales y no metales">Combinaciones con hidrógeno</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En los <strong>hidruros metálicos</strong> el hidrógeno actúa con −1: NaH, CaH₂, LiH.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Algunas combinaciones con no metales tienen nombres comunes, como agua, amoniaco y metano.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Hidruros metálicos y no metálicos">
                    <rect x={16} y={12} width={448} height={138} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={270} height={20} rx={10} fill={`${C.derivative}1a`} stroke={`${C.derivative}55`} />
                    <text x={163} y={36} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.derivative}>
                      HIDRUROS METÁLICOS · H actúa con −1
                    </text>

                    {[
                      { f: "NaH", n: "hidruro de sodio" },
                      { f: "CaH₂", n: "hidruro de calcio" },
                      { f: "LiH", n: "hidruro de litio" },
                    ].map((item, i) => (
                      <g key={item.f}>
                        <rect x={28 + i * 144} y={54} width={136} height={80} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                        <text x={96 + i * 144} y={88} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.ink}>
                          {hsub(item.f)}
                        </text>
                        <text x={96 + i * 144} y={116} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                          {item.n}
                        </text>
                      </g>
                    ))}

                    {beat >= 1 && (
                      <g>
                        <rect x={16} y={162} width={448} height={144} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                        <rect x={28} y={172} width={290} height={20} rx={10} fill={`${C.curve}1c`} stroke={`${C.curve}55`} />
                        <text x={173} y={186} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                          CON NO METALES · nombres comunes
                        </text>

                        {[
                          { f: "H₂O", n: "agua" },
                          { f: "NH₃", n: "amoniaco" },
                          { f: "CH₄", n: "metano" },
                        ].map((item, i) => (
                          <g key={item.f}>
                            <rect x={28 + i * 144} y={204} width={136} height={84} rx={9} fill="#faf6ec" stroke="#d9d0be" />
                            <text x={96 + i * 144} y={240} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.ink}>
                              {hsub(item.f)}
                            </text>
                            <text x={96 + i * 144} y={268} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.curve}>
                              {item.n}
                            </text>
                          </g>
                        ))}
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
              <PageHeading eyebrow="Explicar; -uro de hidrógeno">Cómo se nombran</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El nombre del metal sigue a «hidruro de». Si el metal tiene varios números de oxidación, se indica el que corresponde en números romanos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hidrácido (H con halógenos o con S): cloruro de hidrógeno, sulfuro de dihidrógeno. En agua, ácido clorhídrico, ácido sulfhídrico.</p>
                    <Note tone="blue">En agua, el HCl cede un protón a una molécula de H₂O y forma H₃O⁺ y Cl⁻.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cloruro de hidrógeno gaseoso y ácido clorhídrico en agua">
                    <Acid show={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Formula el hidruro de aluminio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Formula el hidruro de aluminio.</p>
                <p className="nb-caption">Busca la pieza del hidruro y completa los huecos del aluminio. Pulsa arriba para elegir o añadir una pieza. Pulsa una repetida para retirarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: formular el hidruro de aluminio">
                  <FormulaLab mode="hydride" cations={CATIONS} anions={ANIONS} value={state.b} onChange={(b) => setState({ b, checked: false })} done={solved} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
