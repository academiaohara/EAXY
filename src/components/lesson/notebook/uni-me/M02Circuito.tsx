"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL3 } from "./motor";
import { M32, checkM2, fanTorque, lineCurrent, torque } from "./asincrona";
import { es } from "./transformador";
import { M02_DOUBTS } from "./tema3-dudas";
import {
  FanOperatingChallengeFigure,
  InductionCircuitFigure,
  TorqueSpeedCurveFigure,
} from "./tema3-figuras";

/** Máquinas Eléctricas · Tema 3 · 2. Circuito equivalente y curva par–velocidad. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 1300, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= M32.min && s.n <= M32.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};

export default function M02Circuito() {
  const [state, setState] = useNotebookState("me3-02", INITIAL, validate);
  const result = state.checked ? checkM2(state.n) : null;
  const solved = result?.ok === true;
  const m = torque(state.n);
  const load = fanTorque(state.n);
  const current = lineCurrent(state.n);

  const pages: NotebookPage[] = [
    { title: "Un transformador con el secundario girando", beats: 2, tutor: { doubts: M02_DOUBTS[0] } },
    { title: "La curva par–velocidad", beats: 3, tutor: { doubts: M02_DOUBTS[1] } },
    { title: "Cómo se calcula: par y corriente", tutor: { doubts: M02_DOUBTS[2] } },
    { title: "Reto: el punto de trabajo del ventilador", done: solved, tutor: { doubts: M02_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me3-02" title="Circuito equivalente y par" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el modelo de cada fase">Un transformador con el secundario girando</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Por fase, el motor es como un transformador: resistencia y reactancia del estátor, una rama magnetizante X<sub>μ</sub> que crea el campo, y el rotor reducido al estátor.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La diferencia está en el rotor: <strong>su resistencia aparece dividida por el deslizamiento</strong>.</p>
                    <Formula tex={String.raw`\frac{R_2'}{s} = R_2' + R_2'\,\frac{1-s}{s}`} />
                    <Note tone="blue">El primer sumando son las pérdidas del cobre del rotor; el segundo es la carga mecánica que mueve el eje.</Note>
                  </Reveal>
                </div>
                <div>
                  <InductionCircuitFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; del circuito al par">La curva par–velocidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se sustituye todo lo que queda a la izquierda del rotor por su equivalente de Thévenin (U<sub>th</sub>, R<sub>th</sub>, X<sub>th</sub>). La potencia que llega a <M tex={String.raw`R'_2/s`} />, dividida por la velocidad del campo, es el par.</p>
                    <Formula tex={String.raw`M = \frac{3\,U_{th}^2\,R_2'/s}{\omega_1\left[(R_{th} + R_2'/s)^2 + (X_{th} + X_2')^2\right]}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el arranque (<M tex="s = 1" />) el par es moderado y la corriente, muy alta: unas 5 a 8 veces la nominal.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Hay un par máximo</strong>; a la derecha de él la curva baja casi recta hasta el sincronismo. Ahí trabaja el motor.</p>
                  </Reveal>
                </div>
                <div>
                  <TorqueSpeedCurveFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: par y corriente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tensión, polos, frecuencia y parámetros por fase del circuito equivalente. Se piden el par y la corriente a una velocidad y en el arranque.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me3-02-calculo"
                  steps={[
                    { tex: String.raw`\vec U_{th} = \vec U_f\,\frac{jX_\mu}{R_1 + j(X_1 + X_\mu)},\quad Z_{th} = \frac{jX_\mu\,(R_1 + jX_1)}{R_1 + j(X_1 + X_\mu)}`, reason: "Thévenin de la red y la rama magnetizante vistas desde el rotor; U_f es la tensión de fase." },
                    { tex: String.raw`s = \frac{n_1 - n}{n_1},\quad \frac{R_2'}{s}`, reason: "La carga mecánica aparece como la resistencia R₂′/s." },
                    { tex: String.raw`M = \frac{3\,U_{th}^2\,R_2'/s}{\omega_1\left[(R_{th} + R_2'/s)^2 + (X_{th} + X_2')^2\right]}`, reason: "Par electromagnético, con ω₁ = 2π·n₁/60." },
                    { tex: String.raw`I_1 = \frac{U_f}{\left|Z_1 + Z_\mu \parallel Z_2'\right|}`, reason: "Corriente con todo el circuito, rama magnetizante incluida. En el arranque s = 1." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el punto de trabajo del ventilador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El motor del ejemplo mueve un ventilador, cuyo par crece con el cuadrado de la velocidad (línea discontinua). Lleva el motor a la velocidad en la que se queda estable.</p>
                <p className="nb-caption">Arrastra el punto sobre la curva del motor.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <p className="nb-caption">{`A ${es(state.n, 0)} r/min: motor ${plainRelation(m, 1)} N·m, ventilador ${plainRelation(load, 1)} N·m, corriente ${plainRelation(current, 1)} A.`}</p>
                <Feedback result={result} />
              </div>
              <div>
                <FanOperatingChallengeFigure
                  n={state.n}
                  m={m}
                  load={load}
                  current={current}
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
