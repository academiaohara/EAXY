"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleRay, CircleHandle, GonioCircle } from "./trig1b-dibujo";
import { checkSumaProducto, norm360 } from "./trig1b";

export { checkSumaProducto };

type State = { mid: number; half: number; checked: boolean };
const INITIAL: State = { mid: 60, half: 15, checked: false };
const s15 = (v: number) => norm360(Math.round(v / 15) * 15);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { mid: s15(num(s.mid, 60, 0, 359)), half: s15(num(s.half, 15, 0, 359)), checked: s.checked === true };
};

export default function T47Identidades() {
  const [state, setState] = useNotebookState("n1b-47", INITIAL, validate);
  const result = state.checked ? checkSumaProducto(state.mid, state.half) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "De suma a producto",
      beats: 3,
      tutor: {
        say: ["Una suma de senos o de cosenos se puede escribir como un producto: aparecen la semisuma y la semidiferencia de los ángulos."],
        doubts: [{ id: "para-que", label: "¿Para qué sirve?", message: "Los productos se igualan a 0 con facilidad: ayuda a resolver ecuaciones y a simplificar." }],
      },
    },
    {
      title: "Las cuatro fórmulas",
      beats: 3,
      tutor: {
        say: ["Salen de sumar y restar las fórmulas de sen(α ± β) y cos(α ± β)."],
        doubts: [{ id: "signo", label: "¿Por qué hay un signo menos?", message: "En cos A − cos B aparece −2 sen sen: el coseno decrece en el primer cuadrante." }],
      },
    },
    {
      title: "Demostrar una identidad",
      beats: 3,
      tutor: {
        say: ["Para demostrar una identidad se transforma un miembro hasta llegar al otro, sin pasar términos de un lado a otro."],
        doubts: [{ id: "lado", label: "¿Por qué lado empiezo?", message: "Por el más complicado: es más fácil simplificar que complicar." }],
      },
    },
    {
      title: "Reto: sen 75° + sen 15°",
      done: solved,
      tutor: {
        say: ["Los radios naranjas son 75° y 15°. Coloca la semisuma y la semidiferencia de los dos ángulos para escribir la suma como producto."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Semisuma: (A + B)/2. Semidiferencia: (A − B)/2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-47" title="Identidades y transformación de sumas en productos" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · idea", "Explicar · fórmulas", "Explicar · identidades"][page]}>{["De suma a producto", "Las cuatro fórmulas", "Demostrar una identidad"][page]}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen} A + \operatorname{sen} B = 2\operatorname{sen}\tfrac{A + B}{2}\cos\tfrac{A - B}{2}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>sen 105° + sen 15°: semisuma 60°, semidiferencia 45°.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="= 2 \cdot \tfrac{\sqrt3}{2} \cdot \tfrac{\sqrt2}{2} = \tfrac{\sqrt6}{2}" />
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen} A - \operatorname{sen} B = 2\cos\tfrac{A + B}{2}\operatorname{sen}\tfrac{A - B}{2}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\cos A + \cos B = 2\cos\tfrac{A + B}{2}\cos\tfrac{A - B}{2}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\cos A - \cos B = -2\operatorname{sen}\tfrac{A + B}{2}\operatorname{sen}\tfrac{A - B}{2}" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <p className="nb-lead">Demostrar que (sen α + cos α)² = 1 + sen 2α.</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\operatorname{sen}^2\alpha + 2\operatorname{sen}\alpha\cos\alpha + \cos^2\alpha" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="= 1 + 2\operatorname{sen}\alpha\cos\alpha" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="= 1 + \operatorname{sen} 2\alpha \;\checkmark" />
                        <Note tone="green">Se ha transformado el miembro izquierdo hasta llegar al derecho.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulos, semisuma y semidiferencia">
                    <GonioCircle />
                    {page === 0 ? (
                      <>
                        <AngleRay a={105} color={C.secant} arc={false} name="A" />
                        <AngleRay a={15} color={C.secant} arc={false} name="B" />
                        {beat >= 1 && <AngleRay a={60} color={C.point} name="60°" arcR={40} />}
                        {beat >= 1 && <AngleRay a={45} color={C.curve} name="45°" arcR={24} />}
                      </>
                    ) : (
                      <AngleRay a={40} color={C.point} sin cosine />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">sen 75° + sen 15°</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Los radios naranjas marcan 75° y 15°. Coloca (de 15° en 15°) la <strong>semisuma</strong> y la <strong>semidiferencia</strong> para escribir sen 75° + sen 15° como producto.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: semisuma y semidiferencia" data-notebook-interactive="true">
                  <GonioCircle />
                  <AngleRay a={75} color={C.secant} arc={false} name="75°" />
                  <AngleRay a={15} color={C.secant} arc={false} name="15°" />
                  <AngleRay a={state.mid} color={solved ? C.tangent : C.point} arcR={40} />
                  <AngleRay a={state.half} color={solved ? C.tangent : C.curve} arcR={24} />
                  <CircleHandle a={state.mid} label="Semisuma" color={C.point} snap={15} onChange={(mid) => setState((s) => ({ ...s, mid, checked: false }))} />
                  <CircleHandle a={state.half} label="Semidiferencia" color={C.curve} snap={15} onChange={(half) => setState((s) => ({ ...s, half, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
