"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL5, V56, checkV6 } from "./motores2";
import { V06_DOUBTS } from "./tema5-dudas";
import {
  DqAxesRotorFigure,
  DqPlaneTorqueFigure,
  MtpaChallengeFigure,
} from "./tema5-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 6. Control vectorial: flujo con I_d, par con I_q. */

type State = { id: number; iq: number; checked: boolean };
const INITIAL: State = { id: 0.6, iq: 0.6, checked: false };
const inRange = (v: unknown, a: number, b: number): v is number => typeof v === "number" && v >= a - 1e-9 && v <= b + 1e-9;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return inRange(s.id, V56.dMin, V56.dMax) && inRange(s.iq, V56.qMin, V56.qMax) ? { id: s.id, iq: s.iq, checked: s.checked === true } : INITIAL;
};

export default function V06Vectorial() {
  const [state, setState] = useNotebookState("me5-06", INITIAL, validate);
  const result = state.checked ? checkV6(state.id, state.iq) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Unos ejes que giran con el rotor", beats: 2, tutor: { doubts: V06_DOUBTS[0] } },
    { title: "Flujo con Id, par con Iq", beats: 2, tutor: { doubts: V06_DOUBTS[1] } },
    { title: "Cómo se calcula: corrientes d y q", tutor: { doubts: V06_DOUBTS[2] } },
    { title: "Reto: máximo par por amperio", done: solved, tutor: { doubts: V06_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me5-06" title="Control vectorial" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; mirar desde el rotor">Unos ejes que giran con el rotor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las tres corrientes del estátor crean un único vector de corriente que gira. Visto desde unos ejes que giran con el flujo del rotor, ese vector queda quieto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se descompone en dos partes: I<sub>d</sub>, en la dirección del flujo, e I<sub>q</sub>, perpendicular a él. El variador las controla por separado, midiendo la posición del rotor.</p>
                    <Formula tex={String.raw`\vec I = I_d + j\,I_q`} />
                  </Reveal>
                </div>
                <div>
                  <DqAxesRotorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; como un motor de continua">Flujo con Id, par con Iq</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un motor síncrono de imanes el flujo ya lo ponen los imanes. El par solo depende de I<sub>q</sub>; I<sub>d</sub> no da par y solo carga el estátor.</p>
                    <Formula tex={String.raw`M = \tfrac32\,p\,\Psi\,I_q`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con <M tex="I_d = 0" /> cada amperio da el máximo par posible: <strong>máximo par por amperio</strong>. En el motor de inducción se fija I<sub>d</sub> para mantener el flujo y el par se controla con I<sub>q</sub>, como con la corriente del inducido de un motor de continua.</p>
                    <Note tone="blue">Un I<sub>d</sub> negativo debilita el flujo: sirve para girar por encima de la velocidad nominal.</Note>
                  </Reveal>
                </div>
                <div>
                  <DqPlaneTorqueFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: corrientes d y q</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: pares de polos, flujo de los imanes y par pedido. Se piden la corriente de par y la corriente total.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-06-calculo"
                  steps={[
                    { tex: String.raw`M = \tfrac32\,p\,\Psi\,I_q`, reason: "En un motor de imanes sin diferencia de inductancias, el par solo depende de I_q." },
                    { tex: String.raw`I_q = \frac{M}{\tfrac32\,p\,\Psi}`, reason: "Corriente de par necesaria; p son los pares de polos." },
                    { tex: String.raw`I = \sqrt{I_d^2 + I_q^2}`, reason: "Con I_d = 0 la corriente es la mínima para ese par: máximo par por amperio. I_d negativa solo para debilitar el flujo a alta velocidad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: máximo par por amperio</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de imanes da un par (en p.u.) igual a su I<sub>q</sub>. Coloca el vector de corriente, en pasos de 0,1, para dar un par de 0,8 con la menor corriente posible.</p>
                <p className="nb-caption">Arrastra la punta del vector de corriente.</p>
                <p className="nb-caption">{`Id ${es(state.id, 1)}; Iq ${es(state.iq, 1)}; par ${es(state.iq, 1)}; corriente ${plainRelation(Math.hypot(state.id, state.iq), 2)}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <MtpaChallengeFigure
                  id={state.id}
                  iq={state.iq}
                  solved={solved}
                  onChange={(id, iq) => setState((s) => (s.id === id && s.iq === iq ? s : { id, iq, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
