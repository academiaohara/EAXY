"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL4 } from "./capacidad";
import { W43, checkW3, w43Delta } from "./generadores2";
import { W03_DOUBTS } from "./tema4-dudas";
import {
  SafePowerChallengeFigure,
  TwoLinesCurveFigure,
  WeakGridDiagramFigure,
} from "./tema4-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 3. Perder una línea; red aislada o débil. */

type State = { p: number; checked: boolean };
const INITIAL: State = { p: 0.6, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.p === "number" && s.p >= W43.min && s.p <= W43.max ? { p: s.p, checked: s.checked === true } : INITIAL;
};

export default function W03Lineas() {
  const [state, setState] = useNotebookState("me4-03", INITIAL, validate);
  const result = state.checked ? checkW3(state.p) : null;
  const solved = result?.ok === true;
  const d2 = w43Delta(state.p, 2);
  const d1 = w43Delta(state.p, 1);

  const pages: NotebookPage[] = [
    { title: "Dos líneas y una de reserva", beats: 2, tutor: { doubts: W03_DOUBTS[0] } },
    { title: "Red aislada o débil", beats: 2, tutor: { doubts: W03_DOUBTS[1] } },
    { title: "Cómo se calcula: perder una línea", tutor: { doubts: W03_DOUBTS[2] } },
    { title: "Reto: la turbina al límite seguro", done: solved, tutor: { doubts: W03_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me4-03" title="Perder una línea y redes débiles" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la reactancia sube de golpe">Dos líneas y una de reserva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un generador unido a la red por dos líneas en paralelo ve la mitad de la reactancia de una línea. Si una se abre por una falta, <strong>la reactancia total sube y la curva P–δ baja</strong>.</p>
                    <Formula tex={String.raw`P_{\max} = \frac{E_0\,U}{X_g + X_L/2} \;\to\; \frac{E_0\,U}{X_g + X_L}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La turbina sigue dando la misma P. El generador se reacomoda con un δ mayor; si P supera la nueva potencia máxima, pierde el sincronismo.</p>
                    <Note tone="red">Aquí solo se mira la estabilidad estática; la transitoria (criterio de las áreas) queda fuera del núcleo.</Note>
                  </Reveal>
                </div>
                <div>
                  <TwoLinesCurveFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando la red no es infinita">Red aislada o débil</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un grupo electrógeno que alimenta solo una instalación forma una red aislada: su regulador de velocidad fija la frecuencia y su excitación fija la tensión. Ya no hay red que las imponga.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Una red débil tiene poca potencia de cortocircuito</strong>: su reactancia equivalente es grande y la tensión del punto de conexión sube y baja con lo que inyecta el generador. Suele limitar la potencia por tensión, no por calentamiento.</p>
                    <Formula tex={String.raw`X_{red} = \frac{U^2}{S_{cc}},\qquad U_{conexión} = U_{red} + jX_{red}\,I`} />
                  </Reveal>
                </div>
                <div>
                  <WeakGridDiagramFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: perder una línea</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: reactancias del generador, el transformador y las líneas, excitación y potencia. Se pide si sigue en sincronismo al abrir una línea.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-03-calculo"
                  steps={[
                    { tex: String.raw`X = X_g + X_t + X_{L1}\parallel X_{L2}`, reason: "Reactancia total antes de la falta, con las líneas en paralelo." },
                    { tex: String.raw`\sin\delta = \frac{P\,X}{E_0\,U}`, reason: "Ángulo de carga antes de la falta." },
                    { tex: String.raw`X' = X_g + X_t + X_{L}`, reason: "Con una línea abierta solo queda la otra: la reactancia sube." },
                    { tex: String.raw`P'_{\max} = \frac{E_0\,U}{X'}`, reason: "Si la potencia pasa de este máximo, al abrir la línea pierde el sincronismo; si no, el nuevo ángulo sale de sen δ′ = P·X′/(E₀·U)." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la turbina al límite seguro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El generador del ejemplo debe aguantar la pérdida de una línea sin perder el sincronismo. Sube la turbina todo lo que se pueda, en pasos de 0,05.</p>
                <p className="nb-caption">Arrastra hacia arriba o abajo la recta de potencia de la turbina.</p>
                <p className="nb-caption">{`P\u00A0=\u00A0${es(state.p)}; dos líneas: ${d2 === null ? "pierde el sincronismo" : `δ\u00A0${plainRelation(d2, 1)}°`}; una línea: ${d1 === null ? "pierde el sincronismo" : `δ\u00A0${plainRelation(d1, 1)}°`}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SafePowerChallengeFigure
                  p={state.p}
                  d2={d2}
                  d1={d1}
                  solved={solved}
                  onChangeP={(pv) => setState((s) => (s.p === pv ? s : { p: pv, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
