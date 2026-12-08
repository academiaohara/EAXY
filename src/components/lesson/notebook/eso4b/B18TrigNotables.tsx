"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { UnitCircle } from "./trig-dibujo";
import { checkSeno12 } from "./trig";

export { checkSeno12 };

type State = { angle: number; checked: boolean };
const INITIAL: State = { angle: 70, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { angle: Math.round(num(s.angle, 70, 5, 85) / 5) * 5, checked: s.checked === true };
};

export default function B18TrigNotables() {
  const [state, setState] = useNotebookState("n4b-18", INITIAL, validate);
  const result = state.checked ? checkSeno12(state.angle) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "45°: la mitad de un cuadrado",
      beats: 3,
      tutor: {
        say: ["La diagonal de un cuadrado de lado 1 mide √2 y forma 45° con los lados."],
        doubts: [{ id: "racionalizar", label: "¿Por qué √2/2 y no 1/√2?", message: "Son el mismo número; √2/2 es la forma racionalizada." }],
      },
    },
    {
      title: "30° y 60°: medio triángulo equilátero",
      beats: 3,
      tutor: {
        say: ["La altura de un equilátero de lado 1 lo parte en dos triángulos de 30°, 60° y 90°."],
        doubts: [{ id: "altura", label: "¿Cuánto mide la altura?", message: "Por Pitágoras: √(1 − 1/4) = √3/2." }],
      },
    },
    {
      title: "La tabla que conviene recordar",
      beats: 3,
      tutor: {
        say: ["sen 30° = cos 60° = 1/2; sen 60° = cos 30° = √3/2; sen 45° = cos 45° = √2/2."],
        doubts: [{ id: "truco", label: "¿Un truco para recordarla?", message: "Los senos de 30°, 45° y 60° son √1/2, √2/2 y √3/2." }],
      },
    },
    {
      title: "Reto: sen α = 1/2",
      done: solved,
      tutor: {
        say: ["Arrastra P (salta de 5° en 5°) hasta el ángulo notable con sen α = 1/2."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El seno es la altura de P: tiene que estar a la mitad del radio." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-18" title="Razones de 30°, 45° y 60°" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · 45°">45°: la mitad de un cuadrado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un cuadrado de lado 1 partido por su diagonal.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Por Pitágoras, la diagonal mide √2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\operatorname{sen} 45^\circ = \cos 45^\circ = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\operatorname{tg} 45^\circ = 1" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de lado 1 con su diagonal">
                    <rect x={120} y={50} width={220} height={220} fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                    <line x1={120} y1={270} x2={340} y2={50} stroke={C.point} strokeWidth={2.4} />
                    <text x={230} y={292} textAnchor="middle" fontSize={15} fill={C.curve}>
                      1
                    </text>
                    <text x={352} y={165} fontSize={15} fill={C.curve}>
                      1
                    </text>
                    {beat >= 0 && (
                      <text x={222} y={150} textAnchor="end" fontSize={15} fontWeight={700} fill={C.point}>
                        √2
                      </text>
                    )}
                    <text x={162} y={262} fontSize={14} fontWeight={700} fill={C.secant}>
                      45°
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · 30° y 60°">30° y 60°: medio triángulo equilátero</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un triángulo equilátero de lado 1 partido por su altura.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Salen catetos de 1/2 y √3/2, e hipotenusa 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\operatorname{sen} 30^\circ = \dfrac{1}{2} \qquad \cos 30^\circ = \dfrac{\sqrt{3}}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\operatorname{sen} 60^\circ = \dfrac{\sqrt{3}}{2} \qquad \cos 60^\circ = \dfrac{1}{2}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo equilátero partido por la altura">
                    <polygon points="110,280 370,280 240,55" fill={`${C.curve}14`} stroke={C.curve} strokeWidth={2} />
                    {beat >= 0 && <line x1={240} y1={55} x2={240} y2={280} stroke={C.point} strokeWidth={2.4} strokeDasharray="6 4" />}
                    <text x={175} y={298} textAnchor="middle" fontSize={14} fill={C.curve}>
                      1/2
                    </text>
                    <text x={250} y={180} fontSize={14} fontWeight={700} fill={C.point}>
                      √3/2
                    </text>
                    <text x={160} y={160} textAnchor="end" fontSize={14} fill={C.curve}>
                      1
                    </text>
                    <text x={150} y={272} fontSize={13} fontWeight={700} fill={C.secant}>
                      60°
                    </text>
                    <text x={228} y={96} textAnchor="end" fontSize={13} fontWeight={700} fill={C.secant}>
                      30°
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · resumen">La tabla que conviene recordar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Los tres ángulos en la circunferencia de radio 1:</p>
                  <Reveal at={0} beat={beat}>
                    <p>30°: P a altura 1/2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>45°: P a altura √2/2 ≈ 0,71, igual que su abscisa.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>60°: P a altura √3/2 ≈ 0,87 y abscisa 1/2.</p>
                    <Note tone="green">Trabaja con los radicales hasta el final: el resultado queda exacto.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="30°, 45° y 60° en la circunferencia">
                    <UnitCircle angle={beat === 0 ? 30 : beat === 1 ? 45 : 60} />
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">sen α = 1/2</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra <strong>P</strong> (salta de 5° en 5°) hasta el ángulo con <strong>sen α = 1/2</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: seno 1/2" data-notebook-interactive="true">
                  <UnitCircle angle={state.angle} snap={5} color={solved ? C.tangent : C.point} onChange={(angle) => setState(() => ({ angle, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
