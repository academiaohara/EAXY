"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { RightTri } from "./trig-dibujo";
import { checkHipotenusa } from "./trig";

export { checkHipotenusa };

type State = { k: number; checked: boolean };
const INITIAL: State = { k: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { k: Math.round(num(s.k, 1, 1, 3)), checked: s.checked === true };
};

const U = 20,
  X0 = 60,
  Y0 = 280;

export default function B15TrigIndependiente() {
  const [state, setState] = useNotebookState("n4b-15", INITIAL, validate);
  const result = state.checked ? checkHipotenusa(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Mismo ángulo, mismas razones",
      beats: 3,
      tutor: {
        say: ["Dos triángulos rectángulos con el mismo ángulo agudo son semejantes: sus lados son proporcionales."],
        doubts: [{ id: "por-que", label: "¿Por qué son semejantes?", message: "Tienen el ángulo recto y α iguales: dos ángulos iguales bastan." }],
      },
    },
    {
      title: "Las razones son del ángulo",
      beats: 3,
      tutor: {
        say: ["Por eso se habla del seno de 34°, sin decir de qué triángulo: es el mismo en todos."],
        doubts: [{ id: "tabla", label: "¿De dónde sale el valor?", message: "Se puede medir en cualquier triángulo; la calculadora lo da directamente." }],
      },
    },
    {
      title: "Aplicar la propiedad",
      beats: 3,
      tutor: {
        say: ["Si conoces una razón de α, puedes calcular un lado de cualquier triángulo con ese ángulo."],
        doubts: [{ id: "ejemplo", label: "¿Un ejemplo?", message: "sen α = 0,6 e hipotenusa 10: el opuesto mide 10 · 0,6 = 6." }],
      },
    },
    {
      title: "Reto: hipotenusa 10",
      done: solved,
      tutor: {
        say: ["Desliza B por el lado del ángulo α hasta que la hipotenusa mida 10. El ángulo no cambia."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "El triángulo pequeño es 4, 3, 5. Para hipotenusa 10, todo se multiplica por 2." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-15" title="Las razones no dependen del triángulo" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0 || page === 1)
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · semejanza" : "Explicar · razones del ángulo"}>
                {page === 0 ? "Mismo ángulo, mismas razones" : "Las razones son del ángulo"}
              </PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 ? (
                    <>
                      <p className="nb-lead">Tres triángulos rectángulos con el mismo ángulo α.</p>
                      <Reveal at={0} beat={beat}>
                        <p>Lados 4, 3, 5; 8, 6, 10 y 12, 9, 15.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\dfrac{3}{5} = \dfrac{6}{10} = \dfrac{9}{15} = 0{,}6" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Los lados cambian; los cocientes entre ellos, no.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <p className="nb-lead">Dos triángulos rectángulos con un ángulo de 34°.</p>
                      <Reveal at={0} beat={beat}>
                        <p>Son semejantes: uno es el otro ampliado.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Al dividir opuesto entre hipotenusa en los dos, la razón de semejanza se simplifica.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\operatorname{sen} 34^\circ \approx 0{,}559 \text{ en los dos}" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulos rectángulos semejantes encajados">
                    {[3, 2, 1].map((k) => (beat >= 0 || k === 1 ? <RightTri key={k} b={4 * k} a={3 * k} u={U} x0={X0} y0={Y0} color={[C.curve, C.point, C.tangent][k - 1]} /> : null))}
                    {page === 0 &&
                      [1, 2, 3].map((k) => (
                        <text key={k} x={X0 + 80 * k + 6} y={Y0 - 60 * k + 4} fontSize={12} fontWeight={700} fill={[C.curve, C.point, C.tangent][k - 1]}>
                          {`${4 * k}, ${3 * k}, ${5 * k}`}
                        </text>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un cálculo">Aplicar la propiedad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En un triángulo rectángulo, sen α = 0,6 y la hipotenusa mide 10.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\operatorname{sen}\alpha = \dfrac{\text{opuesto}}{10} = 0{,}6" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{opuesto} = 10 \cdot 0{,}6 = 6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con Pitágoras, el contiguo mide √(100 − 36) = 8.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo de hipotenusa 10">
                    <RightTri b={8} a={6} u={U * 1.4} x0={X0} y0={Y0} labels={{ c: "10", a: beat >= 1 ? "6" : "?", b: beat >= 2 ? "8" : undefined }} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const Bx = X0 + 4 * state.k * U;
        const By = Y0 - 3 * state.k * U;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Hipotenusa 10</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El ángulo α es el del triángulo 4, 3, 5. Desliza <strong>B</strong> por la recta hasta que la <strong>hipotenusa mida 10</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: triángulo semejante de hipotenusa 10" data-notebook-interactive="true">
                  <line x1={X0} y1={Y0} x2={X0 + 16 * U} y2={Y0 - 12 * U} stroke={C.muted} strokeDasharray="5 4" pointerEvents="none" />
                  <RightTri b={4 * state.k} a={3 * state.k} u={U} x0={X0} y0={Y0} color={ink} labels={{ b: String(4 * state.k), a: String(3 * state.k) }} />
                  <text x={Bx + 10} y={By - 6} fontSize={14} fontWeight={700} fill={ink} pointerEvents="none">
                    B
                  </text>
                  <DraggablePoint
                    x={Bx}
                    y={By}
                    label="Vértice B sobre la recta"
                    color={ink}
                    step={4 * U}
                    onMove={(mx) => setState(() => ({ k: Math.max(1, Math.min(3, Math.round((mx - X0) / (4 * U)))), checked: false }))}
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
