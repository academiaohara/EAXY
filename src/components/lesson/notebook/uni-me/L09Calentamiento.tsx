"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL } from "./dibujo";
import {
  CoolingFigure,
  OverloadThermalCurveFigure,
  SummerChallengeFigure,
  ThermalClassesFigure,
} from "./L09CalentamientoFiguras";
import { L09_DOUBTS } from "./tema1-dudas";
import { checkL9 } from "./transformador";

/** Máquinas Eléctricas · Tema 1 · 9. Calentamiento y condiciones de servicio. */

const AMBIENT = 50;
type State = { c: number; checked: boolean };
const INITIAL: State = { c: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= 0.5 && s.c <= 1.3 ? Math.round(s.c * 100) / 100 : 1;
  return { c, checked: s.checked === true };
};

export default function L09Calentamiento() {
  const [state, setState] = useNotebookState("me1-09", INITIAL, validate);
  const result = state.checked ? checkL9(state.c, AMBIENT) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Lo que limita la potencia es la temperatura", beats: 3, tutor: { doubts: L09_DOUBTS[0] } },
    { title: "Ambiente, altitud y sobrecargas", beats: 2, tutor: { doubts: L09_DOUBTS[1] } },
    { title: "Refrigeración", beats: 2, tutor: { doubts: L09_DOUBTS[2] } },
    { title: "Cómo se calcula: carga admisible", tutor: { doubts: L09_DOUBTS[3] } },
    { title: "Reto: un verano de 50 °C", done: solved, tutor: { doubts: L09_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="me1-09" title="Calentamiento" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el aislamiento manda">Lo que limita la potencia es la temperatura</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La potencia nominal no es un límite eléctrico: es la carga con la que el aislamiento llega a su temperatura máxima. Cada <strong>clase térmica</strong> tiene la suya.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\theta_{\max} = \theta_{amb} + \Delta\theta + \Delta\theta_{pc}`} />
                    <p>La temperatura del punto más caliente es el ambiente, más el calentamiento medio, más un margen para el punto caliente.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El calentamiento crece con las pérdidas. En un modelo sencillo, en proporción a ellas:</p>
                    <Formula tex={String.raw`\Delta\theta = \Delta\theta_n\,\frac{P_0 + c^2 P_{cc}}{P_0 + P_{cc}}`} />
                    <Note tone="blue">Los valores nominales suponen 40 °C de ambiente y menos de 1 000 m de altitud.</Note>
                  </Reveal>
                </div>
                <div>
                  <ThermalClassesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuándo hay que rebajar la potencia">Ambiente, altitud y sobrecargas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Más ambiente:</strong> queda menos margen para el calentamiento, así que hay que reducir la carga. Con ambiente frío, se puede cargar algo por encima de la nominal.</p>
                    <p><strong>Más de 1 000 m:</strong> el aire es menos denso y refrigera peor; se reduce la potencia aunque el ambiente sea el normal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Sobrecargas cortas:</strong> la máquina tarda en calentarse (su constante de tiempo térmica es de minutos u horas), así que admite sobrecargas breves sin llegar al límite.</p>
                    <Note tone="red">Cada 6–10 °C por encima de la temperatura de su clase, el aislamiento dura aproximadamente la mitad.</Note>
                  </Reveal>
                </div>
                <div>
                  <OverloadThermalCurveFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; sacar el calor">Refrigeración</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El calor de las pérdidas hay que sacarlo. En los de aceite se indica con cuatro letras: el refrigerante interior y cómo circula, y el exterior y cómo circula. <strong>ONAN</strong>: aceite y aire, los dos en convección natural.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con ventiladores en los radiadores (<strong>ONAF</strong>) se evacua más calor con el mismo calentamiento, así que admite más corriente. Por eso una misma máquina puede llevar dos potencias en placa: la de ONAN y otra mayor con la ventilación forzada.</p>
                    <Note tone="red">Si la ventilación forzada falla, hay que bajar a la potencia de refrigeración natural o se pasa de la temperatura de su clase.</Note>
                  </Reveal>
                </div>
                <div>
                  <CoolingFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: carga admisible</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: clase térmica, calentamiento nominal y del punto caliente, pérdidas y temperatura ambiente (o altitud). Se pide la carga que admite.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me1-09-calculo"
                  steps={[
                    { tex: String.raw`\Delta\theta_{adm} = \theta_{clase} - \theta_{amb} - \Delta\theta_{pc}`, reason: "Margen de calentamiento: la temperatura de la clase menos el ambiente y el exceso del punto caliente." },
                    { tex: String.raw`\Delta\theta = \Delta\theta_n\,\frac{P_0 + c^2 P_{cc}}{P_0 + P_{cc}}`, reason: "El calentamiento es proporcional a las pérdidas totales." },
                    { tex: String.raw`\Delta\theta \le \Delta\theta_{adm} \;\Rightarrow\; c_{\max}`, reason: "Se despeja el índice de carga máximo." },
                    { tex: String.raw`S_{adm} = c_{\max}\,S_n`, reason: "Potencia que admite en esas condiciones." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un verano de 50 °C</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El mismo transformador de clase B está en una caseta que llega a 50 °C. Lleva su carga a la máxima que puede dar sin pasar de la temperatura de su clase.</p>
                <p className="nb-caption">Arrastra el punto del índice de carga.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SummerChallengeFigure
                  c={state.c}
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
