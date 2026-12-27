"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL3 } from "./motor";
import { M31, checkM1, rotorFreq, slip } from "./asincrona";
import { M01_DOUBTS } from "./tema3-dudas";
import {
  DistributedMmfFigure,
  RotatingFieldFigure,
  RotorSlipFigure,
  SlipChallengeFigure,
  TwoWaysFieldFigure,
} from "./tema3-figuras";

/** Máquinas Eléctricas · Tema 3 · 1. Campo giratorio y deslizamiento. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1350, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= M31.min && s.n <= M31.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};

export default function M01Campo() {
  const [state, setState] = useNotebookState("me3-01", INITIAL, validate);
  const result = state.checked ? checkM1(state.n) : null;
  const solved = result?.ok === true;
  const s = slip(Math.round((60 * M31.f) / M31.pairs), state.n);
  const f2 = rotorFreq(state.n);

  const pages: NotebookPage[] = [
    { title: "Un campo que gira solo", beats: 3, tutor: { doubts: M01_DOUBTS[0] } },
    { title: "El rotor se queda atrás", beats: 2, tutor: { doubts: M01_DOUBTS[1] } },
    { title: "Dos formas de crear un campo giratorio", beats: 2, tutor: { doubts: M01_DOUBTS[2] } },
    { title: "Devanados distribuidos y armónicos", beats: 2, tutor: { doubts: M01_DOUBTS[3] } },
    { title: "Cómo se calcula: deslizamiento y frecuencia del rotor", tutor: { doubts: M01_DOUBTS[4] } },
    { title: "Reto: 2 Hz en el rotor", done: solved, tutor: { doubts: M01_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="me3-01" title="Campo giratorio y deslizamiento" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres bobinas y tres corrientes">Un campo que gira solo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El estátor tiene tres bobinas separadas 120° en el espacio. Alimentadas con corrientes trifásicas, desfasadas 120° en el tiempo, cada una crea un campo que late.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La suma de los tres no late: tiene siempre el mismo tamaño y <strong>gira</strong>. En un tercio de periodo avanza un tercio de vuelta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`n_1 = \frac{60\,f}{p}\ \text{(r/min)}`} />
                    <Note tone="blue">Si se cruzan dos fases cualesquiera, el campo gira al revés: así se invierte el sentido de un motor.</Note>
                  </Reveal>
                </div>
                <div>
                  <RotatingFieldFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; sin diferencia de velocidad no hay par">El rotor se queda atrás</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El campo corta las barras de la jaula e induce en ellas corrientes; el campo tira de esas corrientes y arrastra el rotor. Si el rotor alcanzara el campo, dejaría de cortarlo y no habría par.</p>
                    <Formula tex={String.raw`s = \frac{n_1 - n}{n_1}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El rotor ve pasar el campo a <M tex={String.raw`n_1 - n`} />: sus corrientes tienen una frecuencia mucho menor que la de red.</p>
                    <Formula tex={String.raw`f_2 = s\,f`} />
                    <Note tone="purple">En marcha normal s vale entre el 1 % y el 6 %. En el arranque, <M tex="s = 1" /> y <M tex={String.raw`f_2 = f`} />.</Note>
                  </Reveal>
                </div>
                <div>
                  <RotorSlipFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; bobinas fijas o un imán que gira">Dos formas de crear un campo giratorio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Con bobinas fijas:</strong> tres bobinas desfasadas 120° en el espacio, alimentadas con tres corrientes desfasadas 120° en el tiempo. El campo gira sin que se mueva nada, a <M tex={String.raw`n_1 = 60\,f/p`} />. Es lo que hace el estátor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Moviendo un imán:</strong> un imán, o un electroimán alimentado con continua, que se hace girar mecánicamente. Es el rotor de una síncrona. La máquina da par cuando los dos campos giran a la misma velocidad.</p>
                    <Note tone="blue">En el motor de inducción el rotor no crea su campo con continua: lo induce el del estátor, y por eso necesita deslizamiento.</Note>
                  </Reveal>
                </div>
                <div>
                  <TwoWaysFieldFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; repartir el devanado">Devanados distribuidos y armónicos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una fase no es una sola bobina: se reparte en varias ranuras por polo y con el paso acortado. Así la fuerza magnetomotriz en el entrehierro, que con una sola bobina sería rectangular, se acerca a una senoide.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Lo que queda son armónicos de espacio (quinto, séptimo…), y salen de la forma del devanado. La corriente solo cambia la amplitud: con más corriente crecen la fundamental y los armónicos en la misma proporción.</p>
                    <Note tone="blue">El porcentaje de armónicos de espacio no depende de la carga: se reduce con el diseño del devanado.</Note>
                  </Reveal>
                </div>
                <div>
                  <DistributedMmfFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: deslizamiento y frecuencia del rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: polos, frecuencia y velocidad del motor (o su deslizamiento). Se piden la velocidad del campo, el deslizamiento y la frecuencia del rotor.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-01-calculo"
                  steps={[
                    { tex: String.raw`n_1 = \frac{60\,f}{p}`, reason: "Velocidad del campo giratorio, con p pares de polos." },
                    { tex: String.raw`s = \frac{n_1 - n}{n_1}`, reason: "Deslizamiento: lo que se queda atrás el rotor, en fracción de la velocidad del campo." },
                    { tex: String.raw`f_2 = s\,f`, reason: "Frecuencia de las corrientes del rotor: muy baja en marcha normal." },
                    { tex: String.raw`n = n_1\,(1 - s)`, reason: "Al revés, con el deslizamiento se saca la velocidad. Si se cruzan dos fases, el campo cambia de sentido." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: 2 Hz en el rotor</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos está conectado a una red de 50 Hz. Con su carga, las corrientes de la jaula son de 2 Hz. Pon el rotor a su velocidad.</p>
                <p className="nb-caption">Arrastra la velocidad del rotor sobre el eje.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((st) => ({ ...st, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <SlipChallengeFigure
                  n={state.n}
                  s={s}
                  f2={f2}
                  solved={solved}
                  onChangeN={(n) => setState((st) => (st.n === n ? st : { n, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
