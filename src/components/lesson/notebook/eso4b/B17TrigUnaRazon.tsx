"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { UnitCircle } from "./trig-dibujo";
import { checkTgMedio } from "./trig";

export { checkTgMedio };

type State = { angle: number; checked: boolean };
const INITIAL: State = { angle: 45, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { angle: Math.round(num(s.angle, 45, 1, 89)), checked: s.checked === true };
};

export default function B17TrigUnaRazon() {
  const [state, setState] = useNotebookState("n4b-17", INITIAL, validate);
  const result = state.checked ? checkTgMedio(state.angle) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Conocido el coseno",
      beats: 3,
      tutor: {
        say: ["Con cos α se saca sen α de sen² + cos² = 1, y después tg α = sen/cos."],
        doubts: [{ id: "redondeo", label: "¿Redondeo antes o después?", message: "Al final. Si redondeas a mitad, el error se arrastra." }],
      },
    },
    {
      title: "Seno desde el coseno",
      beats: 3,
      tutor: {
        say: ["Con cos α = 0,8 sale sen α = 0,6: el triángulo 3, 4, 5 escalado a hipotenusa 1."],
        doubts: [{ id: "exacto", label: "¿Siempre sale exacto?", message: "No: con cos α = 0,63 sale una raíz que hay que redondear." }],
      },
    },
    {
      title: "Conocida la tangente",
      beats: 3,
      tutor: {
        say: ["Si tg α = 2, sen α = 2 cos α. Se sustituye en la relación fundamental y queda una ecuación en cos α."],
        doubts: [{ id: "forma", label: "¿Por qué 1/√5 = √5/5?", message: "Se racionaliza: se multiplica arriba y abajo por √5." }],
      },
    },
    {
      title: "Reto: tg α = 1/2",
      done: solved,
      tutor: {
        say: ["Arrastra P hasta que la recta OP corte la vertical x = 1 a altura 0,5."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "En la vertical de la derecha, el 0,5 está a mitad del radio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-17" title="Conocida una razón, calcular las otras" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · del coseno a las demás">Conocido el coseno</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">cos α = 0,63, α agudo.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{sen}\alpha = \sqrt{1 - 0{,}63^2} = \sqrt{0{,}6031} \approx 0{,}78" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\operatorname{tg}\alpha = \dfrac{\sqrt{0{,}6031}}{0{,}63} \approx 1{,}23" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">En la circunferencia: el coseno es la abscisa de P; el seno y la tangente se leen como alturas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulo con coseno 0,63">
                    <UnitCircle angle={51} tangent={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · un caso exacto">Seno desde el coseno</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">cos α = 0,8</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{sen}\alpha = \sqrt{1 - 0{,}64} = \sqrt{0{,}36} = 0{,}6" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\operatorname{tg}\alpha = \dfrac{0{,}6}{0{,}8} = 0{,}75" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Es el triángulo 3, 4, 5 dividido entre 5: 0,6; 0,8 y 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulo con coseno 0,8">
                    <UnitCircle angle={37} tangent={beat >= 1} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · desde la tangente">Conocida la tangente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">tg α = 2, α agudo.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{sen}\alpha = 2\cos\alpha \;\Rightarrow\; 4\cos^2\alpha + \cos^2\alpha = 1" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\cos\alpha = \dfrac{1}{\sqrt{5}} = \dfrac{\sqrt{5}}{5} \approx 0{,}447" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\operatorname{sen}\alpha = \dfrac{2\sqrt{5}}{5} \approx 0{,}894" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulo de tangente 2">
                    <UnitCircle angle={63} />
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">tg α = 1/2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra <strong>P</strong> hasta que la recta OP corte la vertical x = 1 a altura <strong>0,5</strong>: entonces tg α = 1/2.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: tangente 1/2" data-notebook-interactive="true">
                  <UnitCircle angle={state.angle} tangent showSin={false} showCos={false} color={solved ? C.tangent : C.point} onChange={(angle) => setState(() => ({ angle, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
