"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleRay, CircleHandle, GonioCircle } from "./trig1b-dibujo";
import { ALPHA46, checkDoble, norm360 } from "./trig1b";

export { checkDoble };

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 60, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: norm360(num(s.a, 60, 0, 359)), checked: s.checked === true };
};

const A08 = (Math.acos(0.8) * 180) / Math.PI;

export default function T46Doble() {
  const [state, setState] = useNotebookState("n1b-46", INITIAL, validate);
  const result = state.checked ? checkDoble(state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Ángulo doble",
      beats: 3,
      tutor: {
        say: ["Son las fórmulas de la suma con β = α: sen 2α = 2 sen α cos α y cos 2α = cos² α − sen² α."],
        doubts: [{ id: "doble", label: "¿sen 2α = 2 sen α?", message: "No: con α = 90°, sen 180° = 0 pero 2 sen 90° = 2." }],
      },
    },
    {
      title: "Un ejemplo",
      beats: 3,
      tutor: {
        say: ["Conocidos sen α y cos α, las razones de 2α salen directamente de las fórmulas."],
        doubts: [{ id: "signo", label: "¿Puede cambiar de cuadrante?", message: "Sí: si α está cerca de 90°, 2α pasa del segundo cuadrante." }],
      },
    },
    {
      title: "Ángulo mitad",
      beats: 3,
      tutor: {
        say: ["Despejando de cos 2β = 1 − 2 sen² β salen las razones de α/2 a partir de cos α."],
        doubts: [{ id: "signo", label: "¿Qué signo tiene la raíz?", message: "El del cuadrante en el que está α/2." }],
      },
    },
    {
      title: "Reto: coloca 2α",
      done: solved,
      tutor: {
        say: ["El radio naranja es α, con cos α = 3/5. Gira el punto verde hasta 2α."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "cos 2α = 9/25 − 16/25 = −7/25: 2α está un poco más allá de 90°." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-46" title="Razones del ángulo doble y del ángulo mitad" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · doble", "Explicar · ejemplo", "Explicar · mitad"][page]}>{["Ángulo doble", "Un ejemplo", "Ángulo mitad"][page]}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen} 2\alpha = 2\operatorname{sen}\alpha\cos\alpha" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\cos 2\alpha = \cos^2\alpha - \operatorname{sen}^2\alpha" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\operatorname{tg} 2\alpha = \dfrac{2\operatorname{tg}\alpha}{1 - \operatorname{tg}^2\alpha}" />
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <p className="nb-lead">cos α = 0,8 y sen α = 0,6.</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen} 2\alpha = 2 \cdot 0{,}6 \cdot 0{,}8 = 0{,}96" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\cos 2\alpha = 0{,}64 - 0{,}36 = 0{,}28" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">α ≈ 36,87° y 2α ≈ 73,74°: sigue en el primer cuadrante.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen}\tfrac{\alpha}{2} = \pm\sqrt{\tfrac{1 - \cos\alpha}{2}}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\cos\tfrac{\alpha}{2} = \pm\sqrt{\tfrac{1 + \cos\alpha}{2}}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\cos 15^\circ = \sqrt{\tfrac{1 + \cos 30^\circ}{2}} \approx 0{,}966" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un ángulo y su doble">
                    <GonioCircle />
                    {page === 0 && (
                      <>
                        <AngleRay a={35} color={C.curve} name="α" sin cosine />
                        {beat >= 0 && <AngleRay a={70} color={C.point} name="2α" arcR={48} />}
                      </>
                    )}
                    {page === 1 && (
                      <>
                        <AngleRay a={A08} color={C.curve} name="α" />
                        {beat >= 1 && <AngleRay a={2 * A08} color={C.point} name="2α" arcR={48} sin cosine />}
                      </>
                    )}
                    {page === 2 && (
                      <>
                        <AngleRay a={30} color={C.curve} name="30°" arcR={48} />
                        {beat >= 2 && <AngleRay a={15} color={C.point} name="15°" />}
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = C.tangent;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Coloca 2α</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El radio naranja es <strong>α</strong>, con cos α = 3/5. Gira el punto verde (de grado en grado) hasta el ángulo <strong>2α</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: colocar el ángulo doble" data-notebook-interactive="true">
                  <GonioCircle axisTicks marks="none" />
                  <AngleRay a={ALPHA46} color={C.secant} name="α" arcR={24} />
                  <AngleRay a={state.a} color={ink} arcR={44} cosine />
                  <CircleHandle a={state.a} label="Punto de 2α" color={ink} onChange={(a) => setState(() => ({ a, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
