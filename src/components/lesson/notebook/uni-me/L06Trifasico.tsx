"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL } from "./dibujo";
import {
  DynChallengeFigure,
  ShortCircuitBarFigure,
  StarDeltaFigure,
} from "./L06TrifasicoFiguras";
import { L06_DOUBTS } from "./tema1-dudas";
import { T630, checkL6, lineCurrent, type Conn } from "./transformador";

export { Connection } from "./L06TrifasicoFiguras";

/** Máquinas Eléctricas · Tema 1 · 6. Trifásicos: conexiones y cortocircuito en bornes. */

type State = { hv: Conn; lv: Conn; checked: boolean };
const INITIAL: State = { hv: "Y", lv: "D", checked: false };
const conn = (v: unknown, d: Conn): Conn => (v === "Y" || v === "D" ? v : d);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { hv: conn(s.hv, "Y"), lv: conn(s.lv, "D"), checked: s.checked === true };
};

export default function L06Trifasico() {
  const [state, setState] = useNotebookState("me1-06", INITIAL, validate);
  const result = state.checked ? checkL6(state.hv, state.lv) : null;
  const solved = result?.ok === true;
  const i1 = lineCurrent(T630.sn, T630.u1);
  const i2 = lineCurrent(T630.sn, T630.u2);
  const set = (patch: Partial<State>) => setState((s) => ({ ...s, ...patch, checked: false }));

  const pages: NotebookPage[] = [
    { title: "Línea y bobina: estrella y triángulo", beats: 2, tutor: { doubts: L06_DOUBTS[0] } },
    { title: "Cortocircuito en bornes", beats: 2, tutor: { doubts: L06_DOUBTS[1] } },
    { title: "Cómo se calcula: corrientes de línea y de bobina", tutor: { doubts: L06_DOUBTS[2] } },
    { title: "Reto: conecta el Dyn", done: solved, tutor: { doubts: L06_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me1-06" title="Trifásicos: conexiones y cortocircuito" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que ve cada bobina">Línea y bobina: estrella y triángulo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Estrella (Y, y):</strong> cada bobina va entre una fase y el neutro. Su corriente es la de línea y su tensión, la de línea entre √3.</p>
                    <Formula tex={String.raw`I_{bob} = I_L,\quad U_{bob} = \frac{U_L}{\sqrt 3}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Triángulo (D, d):</strong> cada bobina va entre dos fases. Su tensión es la de línea y su corriente, la de línea entre √3.</p>
                    <Formula tex={String.raw`U_{bob} = U_L,\quad I_{bob} = \frac{I_L}{\sqrt 3}`} />
                    <Note tone="blue">La potencia es la misma con las dos: <M tex={String.raw`S = \sqrt{3}\,U_L I_L`} />.</Note>
                  </Reveal>
                </div>
                <div>
                  <StarDeltaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; solo la impedancia de cortocircuito limita la corriente">Cortocircuito en bornes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el secundario se cortocircuita con la tensión nominal en el primario, solo Z<sub>cc</sub> limita la corriente. Como U<sub>cc</sub> hace circular I<sub>n</sub>:</p>
                    <Formula tex={String.raw`I_{cc} = \frac{U_n}{Z_{cc}} = \frac{I_n}{\varepsilon_{cc}}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Vale para las corrientes de línea de los dos lados. Para la corriente que soporta cada bobina, se aplica después la conexión de ese lado.</p>
                    <Note tone="red">Con <M tex={String.raw`\varepsilon_{cc} = 6\,\%`} />, la corriente de cortocircuito es casi 17 veces la nominal.</Note>
                  </Reveal>
                </div>
                <div>
                  <ShortCircuitBarFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
<PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: corrientes de línea y de bobina</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia, tensiones de línea, conexión y tensión de cortocircuito. Se pide la corriente de línea o la de cada bobina, en servicio o en un cortocircuito.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-06-calculo"
                  steps={[
                    { tex: String.raw`I_{n} = \frac{S_n}{\sqrt3\,U_{n}}`, reason: "Corriente nominal de línea en cada lado, siempre con la tensión de línea." },
                    { tex: String.raw`I_{cc} = \frac{I_n}{\varepsilon_{cc}}`, reason: "Cortocircuito en bornes con red de potencia infinita: solo limita la impedancia de cortocircuito." },
                    { tex: String.raw`\text{triángulo: } I_{bob} = \frac{I_{L}}{\sqrt3},\quad U_{bob} = U_{L}`, reason: "En triángulo la bobina ve la tensión de línea y lleva la corriente de línea entre raíz de 3." },
                    { tex: String.raw`\text{estrella: } I_{bob} = I_{L},\quad U_{bob} = \frac{U_{L}}{\sqrt3}`, reason: "En estrella la bobina lleva la corriente de línea y ve la tensión de fase." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: conecta el Dyn</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El transformador de 630 kVA, 20 kV/400 V, tiene las bobinas de alta aisladas para 20 kV. En baja tiene que alimentar motores a 400 V y alumbrado a 230 V. Elige la conexión de cada lado.</p>
                <p className="nb-caption">Pulsa Y o D en cada devanado.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <DynChallengeFigure
                  hv={state.hv}
                  lv={state.lv}
                  i1={i1}
                  i2={i2}
                  onSetHv={(hv) => set({ hv })}
                  onSetLv={(lv) => set({ lv })}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
