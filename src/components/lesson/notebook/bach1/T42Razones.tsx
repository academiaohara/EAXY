"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleRay, CircleHandle, GonioCircle } from "./trig1b-dibujo";
import { checkCoseno35, norm360 } from "./trig1b";

export { checkCoseno35 };

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 30, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: norm360(num(s.a, 30, 0, 359)), checked: s.checked === true };
};

export default function T42Razones() {
  const [state, setState] = useNotebookState("n1b-42", INITIAL, validate);
  const result = state.checked ? checkCoseno35(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Seno, coseno y tangente",
      beats: 3,
      tutor: {
        say: ["En la circunferencia de radio 1, el punto P de ángulo α tiene coordenadas (cos α, sen α)."],
        doubts: [{ id: "triangulo", label: "¿Es lo mismo que en el triángulo?", message: "Sí: con hipotenusa 1, el cateto opuesto es sen α y el contiguo, cos α." }],
      },
    },
    {
      title: "Las relaciones fundamentales",
      beats: 3,
      tutor: {
        say: ["sen² α + cos² α = 1 (Pitágoras) y tg α = sen α / cos α."],
        doubts: [{ id: "notacion", label: "¿sen² α es sen(α²)?", message: "No: sen² α significa (sen α)²." }],
      },
    },
    {
      title: "Una consecuencia",
      beats: 3,
      tutor: {
        say: ["Dividiendo sen² + cos² = 1 entre cos² α sale 1 + tg² α = 1/cos² α: con la tangente se calcula el coseno."],
        doubts: [{ id: "signo", label: "¿Qué signo tomo?", message: "El del cuadrante del ángulo. En un ángulo agudo, todas positivas." }],
      },
    },
    {
      title: "Reto: cos α = 3/5",
      done: solved,
      tutor: {
        say: ["Gira P hasta un ángulo agudo con cos α = 3/5. Fíjate en cuánto mide entonces el seno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "3/5 = 0,6: el tramo azul horizontal tiene que medir 0,6 del radio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-42" title="Razones trigonométricas y relaciones fundamentales" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · razones", "Explicar · relaciones", "Explicar · con la tangente"][page]}>{["Seno, coseno y tangente", "Las relaciones fundamentales", "Una consecuencia"][page]}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>P = (cos α, sen α).</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Tramo azul: cos α. Tramo verde: sen α.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\operatorname{tg}\alpha = \dfrac{\operatorname{sen}\alpha}{\cos\alpha}" />
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen}^2\alpha + \cos^2\alpha = 1" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>cos α = 0,28 con α agudo:</p>
                        <Formula tex="\operatorname{sen}\alpha = \sqrt{1 - 0{,}0784} = 0{,}96" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\operatorname{tg}\alpha = \dfrac{0{,}96}{0{,}28} \approx 3{,}43" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="1 + \operatorname{tg}^2\alpha = \dfrac{1}{\cos^2\alpha}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>tg α = 2, α agudo: 1 + 4 = 1/cos² α.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\cos\alpha = \tfrac{1}{\sqrt 5} \approx 0{,}447" />
                        <Note tone="green">Y sen α = tg α · cos α ≈ 0,894.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Seno y coseno en la circunferencia goniométrica">
                    <GonioCircle marks="none" />
                    <AngleRay a={[40, 74, 63][page]!} color={C.point} sin cosine name="P" />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">cos α = 3/5</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Gira P (de grado en grado) hasta un ángulo <strong>agudo</strong> con <strong>cos α = 3/5</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: coseno 3/5" data-notebook-interactive="true">
                  <GonioCircle marks="none" axisTicks />
                  <AngleRay a={state.a} color={ink} sin cosine />
                  <CircleHandle a={state.a} label="Punto de la circunferencia" color={ink} onChange={(a) => setState(() => ({ a, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
