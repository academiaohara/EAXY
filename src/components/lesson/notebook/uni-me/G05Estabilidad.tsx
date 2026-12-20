"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL2 } from "./fasores";
import { L25, checkS5 } from "./sincrona";
import { G05_DOUBTS } from "./tema2-dudas";
import {
  MinExcitationChallengeFigure,
  PowerAngleCurveFigure,
  SyncMotorPhasorFigure,
} from "./tema2-figuras";

/** Máquinas Eléctricas · Tema 2 · 5. De generador a motor y límite de estabilidad. */

type State = { ex: number; checked: boolean };
const INITIAL: State = { ex: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.ex === "number" && s.ex >= L25.min && s.ex <= L25.max ? { ex: s.ex, checked: s.checked === true } : INITIAL;
};

export default function G05Estabilidad() {
  const [state, setState] = useNotebookState("me2-05", INITIAL, validate);
  const result = state.checked ? checkS5(state.ex) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "La curva potencia–ángulo", beats: 3, tutor: { doubts: G05_DOUBTS[0] } },
    { title: "Funcionando como motor", beats: 2, tutor: { doubts: G05_DOUBTS[1] } },
    { title: "Cómo se calcula: límite de estabilidad y motor", tutor: { doubts: G05_DOUBTS[2] } },
    { title: "Reto: la mínima excitación", done: solved, tutor: { doubts: G05_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me2-05" title="Motor y límite de estabilidad" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; hasta dónde puede tirar la turbina">La curva potencia–ángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con E₀ y U fijas, la potencia solo depende de δ y sigue un seno.</p>
                    <Formula tex={String.raw`P = P_{\max}\sin\delta,\qquad P_{\max} = \frac{E_0\,U}{X}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la turbina empuja más, δ crece y la potencia eléctrica sube con ella: el generador sigue en sincronismo mientras <M tex={String.raw`\delta < 90^\circ`} />.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Más allá de 90°, más ángulo da menos potencia: el rotor se acelera y pierde el sincronismo. Es el <strong>límite de estabilidad estática</strong>.</p>
                    <Note tone="red">Con poca excitación, P<sub>máx</sub> baja y el margen se estrecha.</Note>
                  </Reveal>
                </div>
                <div>
                  <PowerAngleCurveFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la misma máquina al revés">Funcionando como motor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si la turbina deja de empujar y el eje arrastra una carga, E₀ queda por detrás de U: <M tex={String.raw`\delta < 0`} /> y la máquina absorbe potencia activa. Es un motor síncrono.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La excitación sigue mandando sobre la reactiva: sobreexcitado (<M tex={String.raw`E_0\cos\delta > U`} />) cede reactiva a la red aunque consuma activa.</p>
                    <Note tone="blue">Sin carga en el eje (<M tex="P = 0" />) y sobreexcitado, solo cede reactiva: es un condensador síncrono.</Note>
                  </Reveal>
                </div>
                <div>
                  <SyncMotorPhasorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: límite de estabilidad y motor</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensión de red, reactancia síncrona, potencia y excitación. Se pide la excitación mínima, el margen hasta el límite o el ángulo y la reactiva como motor.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-05-calculo"
                  steps={[
                    { tex: String.raw`P_{\max} = \frac{E_0\,U}{X_s}`, reason: "La potencia máxima se da con δ = 90°." },
                    { tex: String.raw`E_{0,\min} = \frac{P\,X_s}{U}`, reason: "Excitación mínima para una P: la que pone a la máquina justo en el límite." },
                    { tex: String.raw`\sin\delta = \frac{P\,X_s}{E_0\,U},\quad P < 0 \;\Rightarrow\; \delta < 0`, reason: "Como motor la potencia es negativa y E₀ va detrás de U." },
                    { tex: String.raw`Q = \frac{E_0\,U\cos\delta - U^2}{X_s}`, reason: "La reactiva se calcula igual: un motor sobreexcitado también cede reactiva." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la mínima excitación</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un generador de <M tex="X_s = 1{,}25" /> p.u. da <M tex="P = 0{,}6" /> a una red de 1 p.u. Baja la excitación todo lo posible sin que pierda el sincronismo.</p>
                <p className="nb-caption">Arrastra la punta de E₀ sobre la recta de potencia constante.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MinExcitationChallengeFigure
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
