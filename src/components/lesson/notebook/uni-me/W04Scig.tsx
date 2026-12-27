"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL4 } from "./capacidad";
import { W44, checkW4, scigPower, scigSlip } from "./generadores2";
import { W04_DOUBTS } from "./tema4-dudas";
import {
  ScigMotorGenCurveFigure,
  ScigPowerChallengeFigure,
  ScigReactiveFlowFigure,
} from "./tema4-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 4. Generador de inducción de jaula (SCIG). */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1490, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= W44.min && s.n <= W44.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};

export default function W04Scig() {
  const [state, setState] = useNotebookState("me4-04", INITIAL, validate);
  const result = state.checked ? checkW4(state.n) : null;
  const solved = result?.ok === true;
  const p = scigPower(state.n);

  const pages: NotebookPage[] = [
    { title: "Más rápido que el campo", beats: 2, tutor: { doubts: W04_DOUBTS[0] } },
    { title: "La reactiva la pone la red", beats: 2, tutor: { doubts: W04_DOUBTS[1] } },
    { title: "Cómo se calcula: generador de jaula", tutor: { doubts: W04_DOUBTS[2] } },
    { title: "Reto: 1 MW a la red", done: solved, tutor: { doubts: W04_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me4-04" title="Generador de inducción de jaula" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el motor de inducción al revés">Más rápido que el campo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si la turbina hace girar el rotor por encima del sincronismo, el deslizamiento es negativo: el rotor adelanta al campo, el par se opone al giro y la máquina entrega potencia activa a la red.</p>
                    <Formula tex={String.raw`s = \frac{n_1 - n}{n_1} < 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La curva par–velocidad sigue más allá de n₁, simétrica a la del motor. En la zona de trabajo es casi una recta: la potencia crece con lo que el rotor adelanta al campo.</p>
                    <Note tone="blue">Es la máquina de los primeros aerogeneradores: velocidad casi fija, sin convertidor.</Note>
                  </Reveal>
                </div>
                <div>
                  <ScigMotorGenCurveFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; no tiene excitación propia">La reactiva la pone la red</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La jaula no tiene devanado de excitación: el campo lo crea la corriente magnetizante que llega del estátor. Por eso el generador de inducción <strong>siempre absorbe reactiva</strong>, genere poco o mucho.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esa reactiva se compensa con una batería de condensadores en bornes, para que la red no la tenga que dar.</p>
                    <Formula tex={String.raw`Q_C = P\,\tan\varphi`} />
                    <Note tone="red">Por eso las centrales que sostienen la red usan generadores síncronos: el de inducción no puede regular su reactiva ni la tensión, solo consumirla.</Note>
                  </Reveal>
                </div>
                <div>
                  <ScigReactiveFlowFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: generador de jaula</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: polos, frecuencia, un punto de trabajo (potencia y velocidad) y su factor de potencia. Se pide la velocidad con otra potencia y la compensación de reactiva.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-04-calculo"
                  steps={[
                    { tex: String.raw`s_n = \frac{n_1 - n_n}{n_1} < 0`, reason: "Deslizamiento del punto conocido: negativo, porque genera." },
                    { tex: String.raw`\frac{s}{s_n} = \frac{P}{P_n},\quad n = n_1\,(1 - s)`, reason: "En la zona lineal la potencia es proporcional al deslizamiento." },
                    { tex: String.raw`Q = P\,\tan\varphi`, reason: "Reactiva que absorbe; la batería de condensadores en bornes la tiene que dar." },
                    { tex: String.raw`C = \frac{Q}{3\,\omega\,U_C^2}`, reason: "Capacidad de cada condensador del banco, con U_C la tensión que ve cada uno: la de línea si van en triángulo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: 1 MW a la red</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El generador del ejemplo (2 MW a 1 530 r/min, 4 polos, 50 Hz) tiene que entregar 1 MW. Lleva la turbina a su velocidad.</p>
                <p className="nb-caption">Arrastra el punto sobre la recta de la máquina.</p>
                <p className="nb-caption">{`A ${es(state.n, 0)} r/min: s\u00A0${plainRelation(scigSlip(state.n) * 100, 2)}\u00A0% · ${p >= 0 ? "entrega" : "consume"} ${plainRelation(Math.abs(p), 2)} MW`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ScigPowerChallengeFigure
                  n={state.n}
                  p={p}
                  solved={solved}
                  onChangeN={(nv) => setState((s) => (s.n === nv ? s : { n: nv, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
