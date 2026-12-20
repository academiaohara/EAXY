"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL } from "./dibujo";
import {
  EfficiencyCurveFigure,
  LossesCurveFigure,
  MaxEfficiencyChallengeFigure,
} from "./L05RendimientoFiguras";
import { L05_DOUBTS } from "./tema1-dudas";
import { T100, checkL5, efficiency } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 5. Rendimiento. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= 0.1 && s.c <= 1.2 ? Math.round(s.c * 100) / 100 : 1;
  return { c, checked: s.checked === true };
};

export default function L05Rendimiento() {
  const [state, setState] = useNotebookState("me1-05", INITIAL, validate);
  const result = state.checked ? checkL5(state.c) : null;
  const solved = result?.ok === true;
  const cu = state.c * state.c * T100.pcc;

  const pages: NotebookPage[] = [
    { title: "Pérdidas fijas y variables", beats: 2, tutor: { doubts: L05_DOUBTS[0] } },
    { title: "Dónde está el máximo", beats: 2, tutor: { doubts: L05_DOUBTS[1] } },
    { title: "Cómo se calcula: rendimiento", tutor: { doubts: L05_DOUBTS[2] } },
    { title: "Reto: el punto de máximo rendimiento", done: solved, tutor: { doubts: L05_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me1-05" title="Rendimiento" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos tipos de pérdidas">Pérdidas fijas y variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las pérdidas en el hierro dependen de la tensión, que es casi constante: son <strong>fijas</strong> e iguales a P₀, las del ensayo de vacío.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las del cobre dependen del cuadrado de la corriente: son <strong>variables</strong>, <M tex={String.raw`c^2 P_{cc}`} />.</p>
                    <Formula tex={String.raw`\eta = \frac{c\,S_n\cos\varphi}{c\,S_n\cos\varphi + P_0 + c^2 P_{cc}}`} />
                  </Reveal>
                </div>
                <div>
                  <LossesCurveFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando las dos pérdidas se igualan">Dónde está el máximo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con poca carga, las pérdidas fijas pesan mucho. Con mucha carga, crecen las del cobre. Entre medias hay un máximo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Está donde las pérdidas variables igualan a las fijas:</p>
                    <Formula tex={String.raw`c_{opt}^2\,P_{cc} = P_0 \;\Rightarrow\; c_{opt} = \sqrt{\frac{P_0}{P_{cc}}}`} />
                    <Note tone="blue">No depende del factor de potencia: con cualquier cos φ el máximo cae en la misma carga.</Note>
                  </Reveal>
                </div>
                <div>
                  <EfficiencyCurveFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: rendimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia nominal, pérdidas de vacío P₀ y de cortocircuito P_cc, carga y factor de potencia. Se pide el rendimiento, lo que absorbe de la red o el rendimiento máximo.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-05-calculo"
                  steps={[
                    { tex: String.raw`c = \frac{S}{S_n},\quad P_2 = c\,S_n\cos\varphi`, reason: "Índice de carga y potencia activa entregada." },
                    { tex: String.raw`P_{Cu} = c^2\,P_{cc}`, reason: "Las pérdidas en el cobre van con el cuadrado de la carga; las del hierro, P₀, son fijas." },
                    { tex: String.raw`P_1 = P_2 + P_0 + c^2 P_{cc},\quad \eta = \frac{P_2}{P_1}`, reason: "Lo que absorbe de la red es lo que entrega más las pérdidas." },
                    { tex: String.raw`c_{opt} = \sqrt{\frac{P_0}{P_{cc}}}`, reason: "El rendimiento es máximo cuando el cobre pierde lo mismo que el hierro." },
                    { tex: String.raw`\eta_{\max} = \frac{c_{opt}\,S_n\cos\varphi}{c_{opt}\,S_n\cos\varphi + 2P_0}`, reason: "En ese punto las pérdidas totales son el doble de las de vacío." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el punto de máximo rendimiento</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Lleva el transformador de 100 kVA a la carga con la que rinde más. Solo ves sus dos pérdidas: la curva aparece cuando aciertes.</p>
                <p className="nb-caption">Arrastra el punto de la carga sobre el eje.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MaxEfficiencyChallengeFigure
                  c={state.c}
                  cu={cu}
                  eta={efficiency(state.c)}
                  solved={solved}
                  onChangeC={(c) => setState((s) => (s.c === c ? s : { c, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
