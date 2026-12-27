"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL4 } from "./capacidad";
import { W45, checkW5, dfigSlip, dfigSplit } from "./generadores2";
import { W05_DOUBTS } from "./tema4-dudas";
import {
  DfigFreqChallengeFigure,
  DfigRotorFlowFigure,
  DfigSchemeFigure,
} from "./tema4-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 5. Generador de inducción doblemente alimentado (DFIG). */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1500, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= W45.min && s.n <= W45.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};
const f2 = (n: number) => Math.abs(dfigSlip(n)) * W45.f;

export default function W05Dfig() {
  const [state, setState] = useNotebookState("me4-05", INITIAL, validate);
  const result = state.checked ? checkW5(state.n) : null;
  const solved = result?.ok === true;
  const s = dfigSlip(state.n);
  const split = dfigSplit(state.n);

  const pages: NotebookPage[] = [
    { title: "Un convertidor en el rotor", beats: 2, tutor: { doubts: W05_DOUBTS[0] } },
    { title: "Cuánta potencia pasa por el rotor", beats: 2, tutor: { doubts: W05_DOUBTS[1] } },
    { title: "Cómo se calcula: el convertidor del rotor", tutor: { doubts: W05_DOUBTS[2] } },
    { title: "Reto: el rotor a 10 Hz", done: solved, tutor: { doubts: W05_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me4-05" title="Generador doblemente alimentado" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; velocidad variable con un convertidor pequeño">Un convertidor en el rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El estátor se conecta directamente a la red. El rotor, bobinado y con anillos, se alimenta con un convertidor que le da corrientes de la frecuencia del deslizamiento.</p>
                    <Formula tex={String.raw`f_2 = |s|\,f`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Así la turbina puede girar más deprisa o más despacio que el sincronismo (unos ±30 %) y aprovechar mejor el viento, mientras el estátor sigue a 50 Hz.</p>
                    <Note tone="blue">El convertidor solo maneja la potencia del rotor, una fracción de la total: es más barato que un convertidor para toda la máquina.</Note>
                  </Reveal>
                </div>
                <div>
                  <DfigSchemeFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el deslizamiento reparte">Cuánta potencia pasa por el rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el estátor entrega P<sub>s</sub>, por el rotor pasa <M tex={String.raw`s\,P_s`} />. Por encima del sincronismo (<M tex="s < 0" />) el rotor también entrega potencia a la red; por debajo (<M tex="s > 0" />) la toma.</p>
                    <Formula tex={String.raw`P_r = -s\,P_s,\qquad P_{total} = (1 - s)\,P_s`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La tensión que tiene que dar el convertidor también es proporcional a |s|: la tensión del rotor parado por el deslizamiento.</p>
                    <Formula tex={String.raw`U_r \approx |s|\,U_{r0}`} />
                  </Reveal>
                </div>
                <div>
                  <DfigRotorFlowFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el convertidor del rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: polos, frecuencia, velocidad, potencia del estátor y tensión del rotor parado. Se piden la potencia, la frecuencia y la tensión del convertidor.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-05-calculo"
                  steps={[
                    { tex: String.raw`s = \frac{n_1 - n}{n_1}`, reason: "Negativo por encima del sincronismo (supersíncrono) y positivo por debajo." },
                    { tex: String.raw`P_r = -s\,P_s,\quad P_{total} = P_s\,(1 - s)`, reason: "Por encima del sincronismo el rotor también entrega potencia; por debajo, la absorbe de la red." },
                    { tex: String.raw`f_2 = |s|\,f,\quad U_r = |s|\,U_{r0}`, reason: "El convertidor trabaja a la frecuencia y la tensión del rotor; U_r0 es la del rotor parado." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el rotor a 10 Hz</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un DFIG de 4 polos, 50 Hz. Pon la turbina a la velocidad en la que el convertidor del rotor trabaja a 10 Hz <strong>entregando</strong> potencia a la red.</p>
                <p className="nb-caption">Arrastra el punto sobre la línea de la frecuencia del rotor.</p>
                <p className="nb-caption">{`A ${es(state.n, 0)} r/min: s\u00A0${plainRelation(s, 3)}; rotor a ${plainRelation(f2(state.n), 1)} Hz · por el rotor ${plainRelation(split.rotor * 100, 0)} % de la potencia del estátor`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <DfigFreqChallengeFigure
                  n={state.n}
                  s={s}
                  rotorFrac={split.rotor}
                  solved={solved}
                  onChangeN={(nv) => setState((st) => (st.n === nv ? st : { n: nv, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
