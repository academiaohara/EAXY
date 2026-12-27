"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL3 } from "./motor";
import { M34, checkM4, linearTorque } from "./asincrona";
import { es } from "./transformador";
import { M04_DOUBTS } from "./tema3-dudas";
import {
  LinearRegionFigure,
  LowVoltageChallengeFigure,
  VoltageDropLinesFigure,
} from "./tema3-figuras";

/** Máquinas Eléctricas · Tema 3 · 4. Característica lineal y cambio de tensión. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1480, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= M34.min && s.n <= M34.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};

export default function M04Lineal() {
  const [state, setState] = useNotebookState("me3-04", INITIAL, validate);
  const result = state.checked ? checkM4(state.n) : null;
  const solved = result?.ok === true;
  const m = linearTorque(state.n, M34.k);

  const pages: NotebookPage[] = [
    { title: "Cerca del sincronismo, una recta", beats: 2, tutor: { doubts: M04_DOUBTS[0] } },
    { title: "Si baja la tensión", beats: 2, tutor: { doubts: M04_DOUBTS[1] } },
    { title: "Cómo se calcula: velocidad con otra carga u otra tensión", tutor: { doubts: M04_DOUBTS[2] } },
    { title: "Reto: la tensión cae al 80 %", done: solved, tutor: { doubts: M04_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me3-04" title="Característica lineal y tensión" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la aproximación de los problemas">Cerca del sincronismo, una recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con deslizamientos pequeños, <M tex={String.raw`R'_2/s`} /> es mucho mayor que el resto del circuito y la fórmula del par se simplifica: <strong>el par es proporcional al deslizamiento</strong>.</p>
                    <Formula tex={String.raw`M \approx k\,U^2\,s \quad\Rightarrow\quad \frac{M}{M_n} = \frac{s}{s_n}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La corriente que va al rotor también crece casi en proporción a s. Con la placa basta para saber velocidad y corriente con otra carga.</p>
                    <Note tone="purple">Vale entre el vacío y algo más que la carga nominal; lejos de ahí hay que usar el circuito completo.</Note>
                  </Reveal>
                </div>
                <div>
                  <LinearRegionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el par va con el cuadrado de la tensión">Si baja la tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A igual deslizamiento, <strong>el par cae con el cuadrado de la tensión</strong>: con el 90 % de tensión, el 81 % del par. La recta gira alrededor del sincronismo.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El nuevo punto de trabajo depende de la carga. Con par constante (una cinta, un elevador) el deslizamiento crece como <M tex={String.raw`1/U^2`} />. Con un ventilador, el par pedido baja algo con la velocidad y el cambio es menor.</p>
                    <Note tone="red">Más deslizamiento es más corriente y más pérdidas en la jaula: una tensión baja calienta el motor.</Note>
                  </Reveal>
                </div>
                <div>
                  <VoltageDropLinesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: velocidad con otra carga u otra tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: un punto de funcionamiento (par y velocidad, por ejemplo el nominal) y la nueva carga o la nueva tensión. Se pide la nueva velocidad.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-04-calculo"
                  steps={[
                    { tex: String.raw`s_n = \frac{n_1 - n_n}{n_1}`, reason: "Deslizamiento del punto conocido." },
                    { tex: String.raw`\frac{s}{s_n} = \frac{M}{M_n}`, reason: "Cerca del sincronismo el par es proporcional al deslizamiento." },
                    { tex: String.raw`s' = s\,\frac{M'}{M}\left(\frac{U}{U'}\right)^2`, reason: "El par va con el cuadrado de la tensión: con menos tensión, el mismo par pide más deslizamiento." },
                    { tex: String.raw`n = n_1\,(1 - s)`, reason: "De vuelta a la velocidad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la tensión cae al 80 %</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos da su par nominal a 1 452 r/min. Mueve una carga de par constante igual al nominal y la tensión de la red cae al 80 %. Lleva el motor a su nueva velocidad.</p>
                <p className="nb-caption">Arrastra el punto sobre la recta del 80 % de tensión.</p>
                <p className="nb-caption">{`A ${es(state.n, 0)} r/min el motor da el ${plainRelation(m * 100, 0)} % del par nominal.`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LowVoltageChallengeFigure
                  n={state.n}
                  m={m}
                  solved={solved}
                  onChangeN={(n) => setState((s) => (s.n === n ? s : { n, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
