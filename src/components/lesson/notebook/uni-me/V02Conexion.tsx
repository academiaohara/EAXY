"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL5, V52, checkV2, flux, v52Current, v52Speed, type Conn } from "./motores2";
import { V02_DOUBTS } from "./tema5-dudas";
import {
  FanQuadraticFigure,
  VfdFanChallengeFigure,
  VfdStarDeltaRampFigure,
} from "./tema5-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 2. Variador con estrella o triángulo y cargas de par cuadrático. */

type State = { conn: Conn; f: number; checked: boolean };
const INITIAL: State = { conn: "Y", f: 50, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const conn = s.conn === "D" ? "D" : "Y";
  return typeof s.f === "number" && s.f >= V52.min && s.f <= V52.max ? { conn, f: s.f, checked: s.checked === true } : { ...INITIAL, conn };
};

const outVolt = (f: number, c: Conn) => Math.min(400, (c === "Y" ? 8 : 4.6) * f);
const NAME: Record<Conn, string> = { Y: "estrella", D: "triángulo" };

export default function V02Conexion() {
  const [state, setState] = useNotebookState("me5-02", INITIAL, validate);
  const result = state.checked ? checkV2(state.conn, state.f) : null;
  const solved = result?.ok === true;
  const n = v52Speed(state.f, state.conn);

  const pages: NotebookPage[] = [
    { title: "Estrella o triángulo detrás del variador", beats: 2, tutor: { doubts: V02_DOUBTS[0] } },
    { title: "Cargas de par cuadrático", beats: 2, tutor: { doubts: V02_DOUBTS[1] } },
    { title: "Cómo se calcula: ventiladores con variador", tutor: { doubts: V02_DOUBTS[2] } },
    { title: "Reto: el ventilador a 2 325 r/min", done: solved, tutor: { doubts: V02_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me5-02" title="Variador, conexión y ventiladores" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánta tensión pide cada bobina">Estrella o triángulo detrás del variador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un motor de 230/400 V pide 230 V por bobina a 50 Hz. Con un variador que da 400 V de línea, en estrella mantiene el flujo hasta 50 Hz; por encima ya no puede subir la tensión y el flujo baja: <strong>debilitamiento de campo</strong>.</p>
                    <Formula tex={String.raw`\Phi \propto \frac{U}{f}:\quad f > f_{base} \;\Rightarrow\; \Phi = \Phi_n\,\frac{f_{base}}{f}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En triángulo cada bobina recibe la tensión de línea. A 50 Hz el variador da 230 V, y llega a sus 400 V a unos 87 Hz: hasta ahí el flujo es el nominal y el motor da su par nominal a más velocidad.</p>
                    <Formula tex={String.raw`f_{base} = 50\cdot\frac{400}{230} \approx 87\ \text{Hz},\qquad P = \sqrt3\,P_n`} />
                  </Reveal>
                </div>
                <div>
                  <VfdStarDeltaRampFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; bombas y ventiladores">Cargas de par cuadrático</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un ventilador o una bomba centrífuga piden un par que crece con el cuadrado de la velocidad, y una potencia con el cubo. Bajar un poco la velocidad ahorra mucha energía.</p>
                    <Formula tex={String.raw`M \propto n^2,\qquad P \propto n^3`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El punto de trabajo es el corte de la parábola con la recta del motor. Con el variador la recta se desplaza y el punto sube o baja por la parábola.</p>
                    <Note tone="purple">Sin variador, un motor Dahlander da dos velocidades: al cambiar la conexión del devanado el número de polos pasa a la mitad.</Note>
                  </Reveal>
                </div>
                <div>
                  <FanQuadraticFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: ventiladores con variador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: un punto de trabajo del ventilador o la bomba (velocidad y potencia) y la nueva velocidad. Se piden el par, la potencia y la frecuencia; y la conexión del motor.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-02-calculo"
                  steps={[
                    { tex: String.raw`\frac{M'}{M} = \left(\frac{n'}{n}\right)^2,\quad \frac{P'}{P} = \left(\frac{n'}{n}\right)^3`, reason: "Carga de par cuadrático: el par va con el cuadrado de la velocidad y la potencia con el cubo." },
                    { tex: String.raw`f' \approx f\,\frac{n'}{n}`, reason: "Con deslizamiento pequeño, la frecuencia baja casi en la misma proporción que la velocidad." },
                    { tex: String.raw`f_{base} = f_n\,\frac{U_{var}}{U_{bob}}`, reason: "Si cada bobina del motor recibe menos tensión de la que da el variador (triángulo de 230 V con 400 V), el flujo nominal se mantiene hasta esa frecuencia, unos 87 Hz." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el ventilador a 2 325 r/min</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Un motor de 4 polos, 230/400 V, da su par nominal a 1 425 r/min. Su variador da como mucho 400 V. Tiene que mover un ventilador que pide el par nominal a 2 325 r/min, con flujo y corriente nominales. Escoge la conexión y la frecuencia.</p>
                <p className="nb-caption">Pulsa el selector de conexión y arrastra la recta del motor por su corte con el eje.</p>
                <p className="nb-caption">{`${NAME[state.conn]} · ${es(state.f, 0)} Hz; ${es(outVolt(state.f, state.conn), 0)} V · flujo ${es(flux(state.f, state.conn) * 100, 0)} % · ${es(n, 0)} r/min · corriente ${es(v52Current(state.f, state.conn), 2)}·In`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <VfdFanChallengeFigure
                  conn={state.conn}
                  f={state.f}
                  solved={solved}
                  onToggleConn={() => setState((s) => ({ ...s, conn: s.conn === "Y" ? "D" : "Y", checked: false }))}
                  onChangeF={(f) => setState((s) => (s.f === f ? s : { ...s, f, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
