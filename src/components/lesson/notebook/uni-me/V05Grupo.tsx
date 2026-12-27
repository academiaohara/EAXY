"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL5, V55, checkV5, field, v55Power, v55Torque } from "./motores2";
import { V05_DOUBTS } from "./tema5-dudas";
import {
  MgSetChallengeFigure,
  MgSetSchemeFigure,
  MgSetTorqueFigure,
} from "./tema5-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 5. Grupo motor de inducción con variador → generador síncrono en la red. */

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 33.5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.f === "number" && s.f >= V55.min && s.f <= V55.max ? { f: s.f, checked: s.checked === true } : INITIAL;
};

export default function V05Grupo() {
  const [state, setState] = useNotebookState("me5-05", INITIAL, validate);
  const result = state.checked ? checkV5(state.f) : null;
  const solved = result?.ok === true;
  const m = v55Torque(state.f);
  const n1 = field(state.f);

  const pages: NotebookPage[] = [
    { title: "Un motor que mueve un generador", beats: 2, tutor: { doubts: V05_DOUBTS[0] } },
    { title: "La frecuencia fija el par", beats: 2, tutor: { doubts: V05_DOUBTS[1] } },
    { title: "Cómo se calcula: el grupo motor–generador", tutor: { doubts: V05_DOUBTS[2] } },
    { title: "Reto: medio par a la red", done: solved, tutor: { doubts: V05_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me5-05" title="Grupo motor–generador" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un banco de ensayo típico">Un motor que mueve un generador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un motor de inducción con variador mueve, por el mismo eje, un generador síncrono conectado a la red. <strong>La red fija la velocidad del generador</strong>, y con ella la de todo el grupo.</p>
                    <Formula tex={String.raw`n = \frac{60\,f_{red}}{p_{gen}}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La excitación del generador decide su reactiva, como en el Tema 2. <strong>La activa la decide el motor</strong>: el par que da en el eje es lo que el generador convierte en potencia hacia la red.</p>
                  </Reveal>
                </div>
                <div>
                  <MgSetSchemeFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el variador como acelerador">La frecuencia fija el par</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Como la velocidad no cambia, el variador mueve la recta del motor y el punto de trabajo sube o baja por la vertical de la velocidad del grupo. El par crece con lo que el campo del motor adelanta al grupo.</p>
                    <Formula tex={String.raw`M = M_n\,\frac{n_1 - n}{n_1 - n_n},\qquad P = M\,\frac{2\pi n}{60}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la frecuencia baja tanto que el campo del motor va más despacio que el grupo, el par se vuelve negativo: el generador pasa a motor y el motor de inducción a generador.</p>
                    <Note tone="red">El par está limitado por el nominal del motor: la recta no se puede llevar más allá.</Note>
                  </Reveal>
                </div>
                <div>
                  <MgSetTorqueFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el grupo motor–generador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: polos del motor y del generador, frecuencia de la red y placa del motor. Se piden la frecuencia del variador y la potencia que llega a la red.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-05-calculo"
                  steps={[
                    { tex: String.raw`n = \frac{60\,f_{red}}{p_g}`, reason: "La red fija la velocidad del generador síncrono y, con ella, la del grupo." },
                    { tex: String.raw`n_1 = n + \Delta n\,\frac{M}{M_n},\quad f = \frac{p_m\,n_1}{60}`, reason: "El campo del motor tiene que ir por delante del rotor el retraso que corresponde a su par." },
                    { tex: String.raw`P = M\,\frac{2\pi\,n}{60}`, reason: "Potencia que recibe el generador y, sin pérdidas, la red." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: medio par a la red</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos, 30 kW, 1 460 r/min, con variador, mueve un generador síncrono de 6 polos conectado a una red de 50 Hz. Pon el variador, en pasos de 0,5 Hz, para que el motor dé la mitad de su par nominal.</p>
                <p className="nb-caption">Arrastra la recta del motor por su corte con el eje.</p>
                <p className="nb-caption">{`${es(state.f, 1)} Hz; campo del motor a ${es(n1, 0)} r/min · par ${plainRelation(m, 2)}·Mn · a la red ${plainRelation(v55Power(state.f), 1)} kW`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MgSetChallengeFigure
                  f={state.f}
                  solved={solved}
                  onChangeF={(f) => setState((s) => (s.f === f ? s : { f, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
