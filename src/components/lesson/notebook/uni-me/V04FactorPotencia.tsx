"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL5, V54, checkV4, v54Fp } from "./motores2";
import { V04_DOUBTS } from "./tema5-dudas";
import {
  CompensatorTriangleFigure,
  InductiveTriangleFigure,
  PowerFactorChallengeFigure,
} from "./tema5-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 4. Corregir el factor de potencia de una instalación con un motor síncrono. */

type State = { q: number; checked: boolean };
const INITIAL: State = { q: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.q === "number" && s.q >= V54.min && s.q <= V54.max ? { q: s.q, checked: s.checked === true } : INITIAL;
};

export default function V04FactorPotencia() {
  const [state, setState] = useNotebookState("me5-04", INITIAL, validate);
  const result = state.checked ? checkV4(state.q) : null;
  const solved = result?.ok === true;
  const over = Math.hypot(V54.p2, state.q) > V54.s2 + 1e-9;

  const pages: NotebookPage[] = [
    { title: "Una instalación inductiva", beats: 2, tutor: { doubts: V04_DOUBTS[0] } },
    { title: "El motor síncrono como compensador", beats: 2, tutor: { doubts: V04_DOUBTS[1] } },
    { title: "Cómo se calcula: compensar con un motor síncrono", tutor: { doubts: V04_DOUBTS[2] } },
    { title: "Reto: el mejor factor de potencia", done: solved, tutor: { doubts: V04_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me5-04" title="Corregir el factor de potencia" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que cuesta la reactiva">Una instalación inductiva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los motores de inducción <strong>absorben reactiva para magnetizarse</strong>. La instalación pide más corriente que la que necesitaría para su potencia activa.</p>
                    <Formula tex={String.raw`S = \sqrt{P^2 + Q^2},\qquad \cos\varphi = \frac{P}{S}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esa corriente de más calienta cables y transformadores, y la compañía la penaliza. Se compensa con algo que ceda reactiva cerca de las cargas: condensadores o un motor síncrono sobreexcitado.</p>
                  </Reveal>
                </div>
                <div>
                  <InductiveTriangleFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; trabajar y compensar a la vez">El motor síncrono como compensador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un motor síncrono que mueve su carga puede, además, <strong>ceder reactiva si se sobreexcita</strong>. Al subir E₀ la reactiva cedida crece y el factor de potencia de toda la instalación mejora.</p>
                    <Formula tex={String.raw`Q_{total} = Q_{inst} - Q_{motor}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El límite lo pone su placa: la potencia aparente del motor no puede pasar de la nominal. Cuanta más activa mueve, menos reactiva puede dar.</p>
                    <Formula tex={String.raw`Q_{motor,\max} = \sqrt{S_n^2 - P_{motor}^2}`} />
                    <Note tone="blue">Sin carga en el eje solo cede reactiva: es un condensador síncrono, regulable con la excitación.</Note>
                  </Reveal>
                </div>
                <div>
                  <CompensatorTriangleFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: compensar con un motor síncrono</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: potencia y factor de potencia de la instalación, potencia del motor síncrono y factor de potencia que se quiere. Se piden la reactiva del motor y su tamaño.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-04-calculo"
                  steps={[
                    { tex: String.raw`Q_{inst} = P_{inst}\,\tan\varphi_{inst}`, reason: "Reactiva que consume la instalación." },
                    { tex: String.raw`Q_{obj} = (P_{inst} + P_m)\,\tan\varphi_{obj}`, reason: "Reactiva que puede quedar con el factor de potencia objetivo; cero si es 1." },
                    { tex: String.raw`Q_m = Q_{inst} - Q_{obj}`, reason: "Lo que tiene que ceder el motor síncrono sobreexcitado." },
                    { tex: String.raw`S_m = \sqrt{P_m^2 + Q_m^2},\quad \cos\varphi_m = \frac{P_m}{S_m}`, reason: "Potencia aparente del motor y su factor de potencia, capacitivo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el mejor factor de potencia</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una instalación consume 600 kW con fp 0,75 inductivo. Se le añade un motor síncrono de 250 kVA que absorbe 150 kW. Ajusta su excitación, en pasos de 10 kvar, para dejar el mejor factor de potencia posible sin sobrecargar el motor.</p>
                <p className="nb-caption">Arrastra arriba o abajo la punta de la flecha del motor.</p>
                <p className="nb-caption">{`motor: ${state.q >= 0 ? "cede" : "absorbe"} ${es(Math.abs(state.q), 0)} kvar; ${es(Math.hypot(V54.p2, state.q), 0)} kVA · fp total ${plainRelation(v54Fp(state.q), 3)}`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PowerFactorChallengeFigure
                  qVal={state.q}
                  solved={solved}
                  over={over}
                  onChangeQ={(qv) => setState((s) => (s.q === qv ? s : { q: qv, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
