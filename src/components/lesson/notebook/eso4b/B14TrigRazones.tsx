"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { GridLines } from "../naturales-1eso/geo";
import { RightTri } from "./trig-dibujo";
import { checkTangente } from "./trig";

export { checkTangente };

type State = { b: number; a: number; checked: boolean };
const INITIAL: State = { b: 6, a: 6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { b: Math.round(num(s.b, 6, 1, 15)), a: Math.round(num(s.a, 6, 1, 10)), checked: s.checked === true };
};

const U = 24,
  X0 = 50,
  Y0 = 284;

export default function B14TrigRazones() {
  const [state, setState] = useNotebookState("n4b-14", INITIAL, validate);
  const result = state.checked ? checkTangente(state.b, state.a) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los lados según el ángulo",
      beats: 3,
      tutor: {
        say: ["La hipotenusa es el lado más largo, frente al ángulo recto. Opuesto y contiguo dependen del ángulo agudo que mires."],
        doubts: [{ id: "contiguo", label: "¿Qué es el contiguo?", message: "El cateto que forma el ángulo α junto con la hipotenusa." }],
      },
    },
    {
      title: "Seno, coseno y tangente",
      beats: 3,
      tutor: {
        say: ["Son cocientes entre dos lados: por eso no tienen unidades."],
        doubts: [{ id: "uno", label: "¿Pueden ser mayores que 1?", message: "El seno y el coseno no, porque la hipotenusa es el lado mayor. La tangente sí." }],
      },
    },
    {
      title: "El otro ángulo agudo",
      beats: 3,
      tutor: {
        say: ["Para el otro ángulo agudo, β, opuesto y contiguo se intercambian."],
        doubts: [{ id: "complementarios", label: "¿Qué relación hay entre α y β?", message: "Suman 90°: sen β = cos α y cos β = sen α." }],
      },
    },
    {
      title: "Reto: tg α = 3/4",
      done: solved,
      tutor: {
        say: ["Arrastra el vértice B para construir un triángulo rectángulo con tg α = 3/4."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "La tangente es opuesto entre contiguo: por cada 4 casillas de contiguo, 3 de opuesto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-14" title="Razones trigonométricas de un ángulo agudo" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · nombres de los lados">Los lados según el ángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Triángulo rectángulo de lados 3, 4 y 5 cm.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Hipotenusa</strong>: el lado más largo, 5 cm, frente al ángulo recto.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Cateto opuesto</strong> a α: el que está enfrente, 3 cm.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      <strong>Cateto contiguo</strong> a α: el que forma α con la hipotenusa, 4 cm.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo 3, 4, 5 con sus lados nombrados">
                    <RightTri b={4} a={3} u={60} x0={80} y0={270} labels={{ c: "hipotenusa 5", a: beat >= 1 ? "opuesto 3" : undefined, b: beat >= 2 ? "contiguo 4" : undefined }} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · razones">Seno, coseno y tangente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con el mismo triángulo 3, 4, 5:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{sen}\alpha = \dfrac{\text{opuesto}}{\text{hipotenusa}} = \dfrac{3}{5}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\cos\alpha = \dfrac{\text{contiguo}}{\text{hipotenusa}} = \dfrac{4}{5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\operatorname{tg}\alpha = \dfrac{\text{opuesto}}{\text{contiguo}} = \dfrac{3}{4} = 0{,}75" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lados que intervienen en cada razón">
                    <RightTri
                      b={4}
                      a={3}
                      u={60}
                      x0={80}
                      y0={270}
                      color={beat === 0 ? C.tangent : beat === 1 ? C.curve : C.secant}
                      labels={{ a: beat !== 1 ? "3" : undefined, b: beat >= 1 ? "4" : undefined, c: beat <= 1 ? "5" : undefined }}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · el otro ángulo">El otro ángulo agudo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Desde el ángulo β, arriba, se ve el triángulo al revés.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Para β, el opuesto es 4 y el contiguo es 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\operatorname{sen}\beta = \dfrac{4}{5} = \cos\alpha \qquad \cos\beta = \dfrac{3}{5} = \operatorname{sen}\alpha" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Error frecuente: usar siempre «el de abajo» como contiguo. Depende del ángulo que se mire.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Opuesto y contiguo para el ángulo β">
                    <RightTri b={4} a={3} u={60} x0={80} y0={270} labels={{ b: beat >= 0 ? "opuesto a β: 4" : "4", a: beat >= 0 ? "contiguo a β: 3" : "3", c: "5" }} />
                    <text x={312} y={112} fontSize={14} fontWeight={700} fill={C.point}>
                      β
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const Bx = X0 + state.b * U;
        const By = Y0 - state.a * U;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">tg α = 3/4</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra el vértice <strong>B</strong> para construir un triángulo rectángulo en el que <strong>tg α = 3/4</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: triángulo con tangente 3/4" data-notebook-interactive="true">
                  <g pointerEvents="none">
                    <GridLines u={U} ox={X0} oy={Y0} cols={16} rows={11} />
                  </g>
                  <RightTri b={state.b} a={state.a} u={U} x0={X0} y0={Y0} color={ink} />
                  <text x={Bx + 10} y={By - 6} fontSize={14} fontWeight={700} fill={ink} pointerEvents="none">
                    B
                  </text>
                  <DraggablePoint
                    x={Bx}
                    y={By}
                    label="Vértice B"
                    color={ink}
                    step={U}
                    onMove={(mx, my) =>
                      setState(() => ({
                        b: Math.max(1, Math.min(15, Math.round((mx - X0) / U))),
                        a: Math.max(1, Math.min(10, Math.round((Y0 - my) / U))),
                        checked: false,
                      }))
                    }
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
