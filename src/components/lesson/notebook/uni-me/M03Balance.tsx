"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL3 } from "./motor";
import { M33, checkM3 } from "./asincrona";
import { es } from "./transformador";
import { M03_DOUBTS } from "./tema3-dudas";
import {
  AirgapSplitChallengeFigure,
  AirgapSplitFigure,
  PowerFlowFigure,
} from "./tema3-figuras";

/** Máquinas Eléctricas · Tema 3 · 3. Balance de potencias y rendimiento. */

type State = { cut: number; checked: boolean };
const INITIAL: State = { cut: 0.12, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.cut === "number" && s.cut >= M33.min && s.cut <= M33.max ? { cut: s.cut, checked: s.checked === true } : INITIAL;
};

export default function M03Balance() {
  const [state, setState] = useNotebookState("me3-03", INITIAL, validate);
  const result = state.checked ? checkM3(state.cut) : null;
  const solved = result?.ok === true;
  const pcu2 = state.cut * M33.pa;
  const pu = M33.pa - pcu2;

  const pages: NotebookPage[] = [
    { title: "De la red al eje", beats: 3, tutor: { doubts: M03_DOUBTS[0] } },
    { title: "La jaula se lleva s·Pa", beats: 2, tutor: { doubts: M03_DOUBTS[1] } },
    { title: "Cómo se calcula: balance de potencias", tutor: { doubts: M03_DOUBTS[2] } },
    { title: "Reto: reparte la potencia del entrehierro", done: solved, tutor: { doubts: M03_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me3-03" title="Balance de potencias" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; por dónde se va la potencia">De la red al eje</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>De lo que absorbe de la red, <M tex={String.raw`P_1 = \sqrt{3}\,U I\cos\varphi`} />, el estátor pierde en su cobre y en el hierro. <strong>Lo que cruza el entrehierro hacia el rotor es P<sub>a</sub></strong>.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El rotor pierde en su jaula P<sub>Cu2</sub>; el resto, la potencia mecánica interna P<sub>mi</sub>, mueve el eje.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Rozamientos y ventilación se llevan P<sub>mec</sub>. Lo que queda es la <strong>potencia útil P<sub>u</sub></strong>, la que pone la placa.</p>
                    <Formula tex={String.raw`\eta = \frac{P_u}{P_1}`} />
                  </Reveal>
                </div>
                <div>
                  <PowerFlowFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el deslizamiento reparte">La jaula se lleva s·Pa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La potencia del entrehierro se reparte entre las dos partes de <M tex={String.raw`R'_2/s`} />, en la proporción del deslizamiento.</p>
                    <Formula tex={String.raw`P_{Cu2} = s\,P_a,\qquad P_{mi} = (1-s)\,P_a`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El par es el mismo visto desde el campo o desde el eje:</p>
                    <Formula tex={String.raw`M = \frac{P_a}{\omega_1} = \frac{P_{mi}}{\omega}`} />
                    <Note tone="red">Por eso un motor con mucho deslizamiento se calienta: cada punto de s es un punto de P<sub>a</sub> que se quema en la jaula.</Note>
                  </Reveal>
                </div>
                <div>
                  <AirgapSplitFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: balance de potencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos de placa: potencia útil, tensión, velocidad, rendimiento y factor de potencia, y alguna pérdida. Se piden corriente, par y el reparto de potencias.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-03-calculo"
                  steps={[
                    { tex: String.raw`P_1 = \frac{P_u}{\eta} = \sqrt3\,U\,I\cos\varphi`, reason: "La potencia de placa es la útil; la absorbida da la corriente." },
                    { tex: String.raw`M_u = \frac{P_u}{2\pi\,n/60}`, reason: "Par útil en el eje." },
                    { tex: String.raw`P_{mi} = P_u + P_{mec}`, reason: "Potencia mecánica interna: la útil más las pérdidas mecánicas." },
                    { tex: String.raw`P_a = \frac{P_{mi}}{1 - s},\quad P_{Cu2} = s\,P_a`, reason: "La potencia del entrehierro se reparte: la fracción s se pierde en la jaula y el resto pasa a potencia mecánica." },
                    { tex: String.raw`P_1 = P_a + P_{Cu1} + P_{Fe}`, reason: "Del lado de la red se suman las pérdidas del estátor." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: reparte la potencia del entrehierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos gira a 1 440 r/min y por su entrehierro pasan 12 kW. Marca qué parte se pierde en la jaula y qué parte llega al eje.</p>
                <p className="nb-caption">Arrastra la frontera dentro de la lupa: muestra el último 20 % de la barra.</p>
                <p className="nb-caption">{`Jaula: ${es(pcu2, 0)} W · eje: ${es(pu, 0)} W`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <AirgapSplitChallengeFigure
                  cut={state.cut}
                  pcu2={pcu2}
                  pu={pu}
                  solved={solved}
                  onChangeCut={(cut) => setState((s) => (s.cut === cut ? s : { cut, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
