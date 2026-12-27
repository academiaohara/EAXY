"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL2 } from "./fasores";
import { L24, checkS4 } from "./sincrona";
import { G04_DOUBTS } from "./tema2-dudas";
import {
  LinePhasorFigure,
  LineReactiveFlowFigure,
  TerminalVoltageChallengeFigure,
} from "./tema2-figuras";

/** Máquinas Eléctricas · Tema 2 · 4. Generador conectado a través de un transformador y una línea. */

type State = { ex: number; checked: boolean };
const INITIAL: State = { ex: 1.4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.ex === "number" && s.ex >= L24.min && s.ex <= L24.max ? { ex: s.ex, checked: s.checked === true } : INITIAL;
};

export default function G04Linea() {
  const [state, setState] = useNotebookState("me2-04", INITIAL, validate);
  const result = state.checked ? checkS4(state.ex) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Lo que hay entre el generador y la red", beats: 2, tutor: { doubts: G04_DOUBTS[0] } },
    { title: "La reactiva que se queda por el camino", beats: 2, tutor: { doubts: G04_DOUBTS[1] } },
    { title: "Cómo se calcula: tensión y reactiva en bornes", tutor: { doubts: G04_DOUBTS[2] } },
    { title: "Reto: 1,05 p.u. en bornes", done: solved, tutor: { doubts: G04_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me2-04" title="Generador, transformador y línea" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; más reactancia en serie">Lo que hay entre el generador y la red</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El transformador elevador y la línea son, sobre todo, <strong>reactancias en serie</strong>. Se suman a la síncrona: <M tex={String.raw`X = X_s + X_{ext}`} />.</p>
                    <Formula tex={String.raw`P = \frac{E_0\,U_{red}}{X_s + X_{ext}}\,\sin\delta`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La tensión en bornes del generador está entre las dos: su punta cae sobre la caída <M tex={String.raw`jX\cdot I`} />, a la fracción <M tex={String.raw`X_{ext}/X`} /> desde U.</p>
                    <Formula tex={String.raw`\vec U_b = \vec U_{red} + jX_{ext}\,\vec I`} />
                  </Reveal>
                </div>
                <div>
                  <LinePhasorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; las reactancias consumen reactiva">La reactiva que se queda por el camino</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La activa llega entera a la red (sin resistencias). La reactiva no: la reactancia exterior consume <M tex={String.raw`X_{ext}\,I^2`} />.</p>
                    <Formula tex={String.raw`Q_b = Q_{red} + X_{ext}\,I^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso <strong>el factor de potencia en bornes del generador es peor</strong> que el que ve la red, y la tensión en bornes sube por encima de la de red cuando se cede reactiva.</p>
                    <Note tone="blue">Una red de potencia de cortocircuito finita se trata igual: su reactancia equivalente es <M tex={String.raw`X = U^2/S_{cc}`} />.</Note>
                  </Reveal>
                </div>
                <div>
                  <LineReactiveFlowFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: tensión y reactiva en bornes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia y factor de potencia medidos en la red, reactancia del transformador o la línea y reactancia síncrona. Se piden la tensión y la reactiva en bornes y E₀.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-04-calculo"
                  steps={[
                    { tex: String.raw`\vec I = \frac{P - jQ}{U_{red}}`, reason: "Corriente a partir de lo que se mide en la red, con la red como referencia (Q positiva si la red la recibe)." },
                    { tex: String.raw`\vec U_b = \vec U_{red} + jX_t\,\vec I`, reason: "Tensión en bornes: la de la red más la caída en el transformador o la línea." },
                    { tex: String.raw`Q_b = Q_{red} + X_t\,I^2`, reason: "La reactiva en bornes incluye la que consume la reactancia del camino." },
                    { tex: String.raw`\vec E_0 = \vec U_{red} + j\,(X_s + X_t)\,\vec I`, reason: "Desde la red se suman todas las reactancias en serie." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: 1,05 p.u. en bornes</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un generador de <M tex="X_s = 1{,}25" /> p.u. entrega <M tex="P = 0{,}8" /> a una red de 1 p.u. a través de un transformador y una línea que suman 0,25 p.u. Ajusta la excitación para que en sus bornes haya 1,05 p.u.</p>
                <p className="nb-caption">Arrastra la punta de E₀. La flecha naranja es la tensión en bornes.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <TerminalVoltageChallengeFigure
                  ex={state.ex}
                  solved={solved}
                  onChangeEx={(ex) => setState((s) => (s.ex === ex ? s : { ex, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
