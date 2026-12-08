"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { UnitCircle } from "./trig-dibujo";
import { checkCoseno } from "./trig";

export { checkCoseno };

type State = { angle: number; checked: boolean };
const INITIAL: State = { angle: 60, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { angle: Math.round(num(s.angle, 60, 1, 89)), checked: s.checked === true };
};

export default function B16TrigRelaciones() {
  const [state, setState] = useNotebookState("n4b-16", INITIAL, validate);
  const result = state.checked ? checkCoseno(state.angle) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "sen² α + cos² α = 1",
      beats: 3,
      tutor: {
        say: ["En la circunferencia de radio 1, el seno y el coseno son los catetos y el radio es la hipotenusa: Pitágoras."],
        doubts: [{ id: "radio", label: "¿Por qué radio 1?", message: "Con hipotenusa 1, sen α = opuesto/1 = opuesto: el seno se lee directamente como una altura." }],
      },
    },
    {
      title: "tg α = sen α / cos α",
      beats: 3,
      tutor: {
        say: ["La tangente es opuesto entre contiguo; dividiendo los dos entre la hipotenusa sale sen entre cos."],
        doubts: [{ id: "grande", label: "¿Por qué la tangente puede ser grande?", message: "Cuando α se acerca a 90°, el coseno se hace muy pequeño y el cociente crece." }],
      },
    },
    {
      title: "Calcular el coseno",
      beats: 3,
      tutor: {
        say: ["Si conoces el seno de un ángulo agudo, el coseno sale de la relación fundamental."],
        doubts: [{ id: "signo", label: "¿Por qué la raíz positiva?", message: "Porque α es agudo: P está en el primer cuadrante y su coseno es positivo." }],
      },
    },
    {
      title: "Reto: cos α = 0,8",
      done: solved,
      tutor: {
        say: ["Arrastra P por la circunferencia hasta que cos α = 0,8."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El coseno es la abscisa de P: el tramo azul sobre el eje horizontal." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-16" title="Relaciones trigonométricas fundamentales" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · relación fundamental">sen² α + cos² α = 1</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">P está en la circunferencia de radio 1.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El tramo verde (vertical) es sen α y el azul (horizontal), cos α.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Forman un triángulo rectángulo de hipotenusa 1. Por Pitágoras:</p>
                    <Formula tex="\operatorname{sen}^2\alpha + \cos^2\alpha = 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Con α = 37°: 0,6² + 0,8² = 0,36 + 0,64 = 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seno y coseno en la circunferencia de radio 1">
                    <UnitCircle angle={37} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · tangente">tg α = sen α / cos α</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En el triángulo de la circunferencia:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{tg}\alpha = \dfrac{\operatorname{sen}\alpha}{\cos\alpha}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Y se ve como una altura: donde la recta OP corta la vertical x = 1.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\operatorname{tg} 37^\circ \approx \dfrac{0{,}6}{0{,}8} = 0{,}75" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La tangente sobre la vertical x = 1">
                    <UnitCircle angle={37} tangent={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · una razón da las otras">Calcular el coseno</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">sen α = 0,28 con α agudo.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\cos^2\alpha = 1 - 0{,}28^2 = 1 - 0{,}0784 = 0{,}9216" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\cos\alpha = \sqrt{0{,}9216} = 0{,}96" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\operatorname{tg}\alpha = \dfrac{0{,}28}{0{,}96} \approx 0{,}29" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulo con seno 0,28">
                    <UnitCircle angle={16} tangent={beat >= 2} />
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">cos α = 0,8</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra <strong>P</strong> por la circunferencia de radio 1 hasta que <strong>cos α = 0,8</strong>. Mira cuánto vale entonces el seno.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: coseno 0,8" data-notebook-interactive="true">
                  <UnitCircle angle={state.angle} color={solved ? C.tangent : C.point} onChange={(angle) => setState(() => ({ angle, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
