"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL } from "./dibujo";
import {
  LoadSharingFigure,
  ParallelChallengeFigure,
  ParallelConditionsFigure,
} from "./L07ParaleloFiguras";
import { L07_DOUBTS } from "./tema1-dudas";
import { checkL7 } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 7. Transformadores en paralelo. */

const SMAX = 1200;
const STEP = 10;
type State = { s: number; checked: boolean };
const INITIAL: State = { s: 500, checked: false };
const validate = (raw: unknown): State => {
  const v = (raw ?? {}) as Partial<State>;
  const s = typeof v.s === "number" && v.s >= 0 && v.s <= SMAX && v.s % STEP === 0 ? v.s : 500;
  return { s, checked: v.checked === true };
};

export default function L07Paralelo() {
  const [state, setState] = useNotebookState("me1-07", INITIAL, validate);
  const result = state.checked ? checkL7(state.s) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Condiciones para acoplar", beats: 2, tutor: { doubts: L07_DOUBTS[0] } },
    { title: "Cómo se reparten la carga", beats: 3, tutor: { doubts: L07_DOUBTS[1] } },
    { title: "Cómo se calcula: reparto en paralelo", tutor: { doubts: L07_DOUBTS[2] } },
    { title: "Reto: carga máxima del conjunto", done: solved, tutor: { doubts: L07_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me1-07" title="Transformadores en paralelo" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué tienen que tener en común">Condiciones para acoplar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para conectar dos transformadores en paralelo hacen falta:</p>
                    <ul>
                      <li>la misma relación de transformación, contando la toma de cada uno (si no, circula corriente entre ellos en vacío);</li>
                      <li>el mismo grupo de conexión (mismo desfase entre alta y baja).</li>
                    </ul>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Además, conviene que tengan <strong>tensiones de cortocircuito parecidas</strong>: si no, uno se sobrecarga antes y el otro se desaprovecha.</p>
                    <Note tone="red">Si las tomas no coinciden, hay corriente de circulación aunque no haya carga.</Note>
                  </Reveal>
                </div>
                <div>
                  <ParallelConditionsFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la misma caída de tensión para los dos">Cómo se reparten la carga</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los dos están conectados a las mismas barras de alta y de baja, así que <strong>los dos tienen la misma caída de tensión</strong>.</p>
                    <p>La caída de cada uno crece con lo cargado que va (su índice de carga <M tex="c" />) y con su tensión de cortocircuito. Con ángulos de cortocircuito parecidos:</p>
                    <Formula tex={String.raw`\Delta u \approx c\,\varepsilon_{cc}`} />
                    <p>Igualando la caída de A y la de B:</p>
                    <Formula tex={String.raw`c_A\,\varepsilon_{ccA} = c_B\,\varepsilon_{ccB}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Despejando el cociente de cargas:</p>
                    <Formula tex={String.raw`\frac{c_A}{c_B} = \frac{\varepsilon_{ccB}}{\varepsilon_{ccA}} = \frac{5}{4} = 1{,}25`} />
                    <p>A tiene menor <M tex="\varepsilon_{cc}" />: por cada unidad de carga cae menos tensión dentro de él. Para que su caída iguale a la de B tiene que ir más cargado, <strong>siempre un 25&nbsp;% más que B</strong>, sea cual sea la carga. Por eso A llega antes al 100&nbsp;%.</p>
                    <p>Con la carga de ejemplo, 700&nbsp;kVA, y <M tex="c_B = \frac{4}{5}\,c_A = 0{,}8\,c_A" />, lo que dan los dos suma la carga:</p>
                    <Formula tex={String.raw`400\,c_A + 600\cdot 0{,}8\,c_A = 700`} />
                    <p>Sale <M tex="c_A \approx 0{,}80" /> y <M tex="c_B \approx 0{,}64" />: A va al 80&nbsp;% y da unos 318&nbsp;kVA; B va al 64&nbsp;% y da unos 382&nbsp;kVA. B entrega más kVA porque es más grande, pero va menos cargado respecto a lo que puede dar.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si la carga sigue subiendo, A llega al 100&nbsp;% con B todavía por debajo. Ahí está <strong>la potencia máxima del conjunto</strong>: más carga sobrecargaría a A.</p>
                    <Formula tex={String.raw`S_{\max} = S_A + S_B\,\frac{\varepsilon_{ccA}}{\varepsilon_{ccB}}\quad(\varepsilon_{ccA} < \varepsilon_{ccB})`} />
                  </Reveal>
                </div>
                <div>
                  <LoadSharingFigure />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: reparto en paralelo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia y tensión de cortocircuito de cada transformador y potencia de la carga. Se pide lo que da cada uno y la potencia máxima del conjunto.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-07-calculo"
                  steps={[
                    { tex: String.raw`c_A\,\varepsilon_{ccA} = c_B\,\varepsilon_{ccB}`, reason: "En paralelo los dos tienen la misma caída de tensión." },
                    { tex: String.raw`c_A\,S_A + c_B\,S_B = S`, reason: "Entre los dos dan la potencia de la carga: dos ecuaciones, dos índices de carga." },
                    { tex: String.raw`S_{\max} = S_A + S_B\,\frac{\varepsilon_{ccA}}{\varepsilon_{ccB}}`, reason: "Potencia máxima: el de menor tensión de cortocircuito (aquí A) llega antes al 100 % y el otro se queda en la proporción de sus tensiones de cortocircuito." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: carga máxima del conjunto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">A (400 kVA, <M tex={String.raw`\varepsilon_{cc} = 4\,\%`} />) y B (600 kVA, <M tex={String.raw`\varepsilon_{cc} = 5\,\%`} />) trabajan en paralelo. Sube la carga hasta la máxima que pueden dar sin sobrecargar ninguno.</p>
                <p className="nb-caption">Arrastra el punto de la carga total.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ParallelChallengeFigure
                  s={state.s}
                  solved={solved}
                  onChangeS={(s) => setState((v) => (v.s === s ? v : { s, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
