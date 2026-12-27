"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL5, V51, checkV1, field, v51Speed, v51Volt } from "./motores2";
import { V01_DOUBTS } from "./tema5-dudas";
import {
  LessFreqSaturationFigure,
  StartBrakeVfdFigure,
  VfFamilyFigure,
  VfdSpeedChallengeFigure,
} from "./tema5-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 5 · 1. Variador de frecuencia con U/f constante. */

type State = { f: number; checked: boolean };
const INITIAL: State = { f: 25, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.f === "number" && s.f >= V51.min && s.f <= V51.max ? { f: s.f, checked: s.checked === true } : INITIAL;
};

export default function V01Variador() {
  const [state, setState] = useNotebookState("me5-01", INITIAL, validate);
  const result = state.checked ? checkV1(state.f) : null;
  const solved = result?.ok === true;
  const n = v51Speed(state.f);

  const pages: NotebookPage[] = [
    { title: "Flujo constante: U/f", beats: 2, tutor: { doubts: V01_DOUBTS[0] } },
    { title: "Arrancar y frenar con el variador", beats: 2, tutor: { doubts: V01_DOUBTS[1] } },
    { title: "Menos frecuencia con la misma tensión", beats: 2, tutor: { doubts: V01_DOUBTS[2] } },
    { title: "Cómo se calcula: frecuencia y tensión del variador", tutor: { doubts: V01_DOUBTS[3] } },
    { title: "Reto: 1 050 r/min con carga", done: solved, tutor: { doubts: V01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="me5-01" title="Variador U/f" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cambiar la velocidad del campo">Flujo constante: U/f</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El variador cambia la frecuencia y, con ella, la velocidad del campo. Para que el flujo no cambie, baja la tensión en la misma proporción.</p>
                    <Formula tex={String.raw`n_1 = \frac{60\,f}{p},\qquad \Phi \propto \frac{U}{f} = \text{cte}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con el mismo flujo, para dar un par el rotor se retrasa del campo las mismas r/min a cualquier frecuencia. La característica se desplaza entera: <strong>rectas paralelas</strong>.</p>
                    <Formula tex={String.raw`M = M_n\,\frac{n_1 - n}{n_1 - n_n}`} />
                  </Reveal>
                </div>
                <div>
                  <VfFamilyFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que no se puede con la red fija">Arrancar y frenar con el variador</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para arrancar, el variador empieza con una frecuencia baja: el campo va despacio, el rotor parado solo se retrasa unas decenas de r/min y el motor da su par con corriente nominal, sin el pico del arranque directo.</p>
                    <Formula tex={String.raw`M_a = M_n\,\frac{n_1}{n_1 - n_n}\quad(n = 0)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se baja la frecuencia de golpe, el campo queda por detrás del rotor: <M tex="s < 0" />, el par es negativo y el motor frena devolviendo energía (frenado regenerativo).</p>
                    <Note tone="blue">Por encima de la frecuencia nominal el variador no puede dar más tensión: el flujo baja y el par máximo también.</Note>
                  </Reveal>
                </div>
                <div>
                  <StartBrakeVfdFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; por qué la tensión baja con la frecuencia">Menos frecuencia con la misma tensión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El flujo del motor es proporcional a U/f. Si se baja la frecuencia sin bajar la tensión (por ejemplo, un motor de 60 Hz en una red de 50 Hz de la misma tensión), el flujo sube: el núcleo pasa el codo, la corriente de vacío se dispara y el motor se calienta.</p>
                    <Formula tex={String.raw`\Phi \propto \frac{U}{f}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso el variador baja la tensión con la frecuencia. Y por eso arrancar bajando a la vez tensión y frecuencia da el par nominal, o más, con poca corriente: el flujo es el nominal y el rotor solo se retrasa unas decenas de r/min del campo.</p>
                  </Reveal>
                </div>
                <div>
                  <LessFreqSaturationFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: frecuencia y tensión del variador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: placa del motor (velocidad nominal) y par y velocidad que se piden. Se piden la frecuencia y la tensión del variador, también para arrancar.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me5-01-calculo"
                  steps={[
                    { tex: String.raw`\Delta n = n_{1n} - n_n`, reason: "Con flujo nominal el retraso del rotor solo depende del par: con el par nominal es el de la placa." },
                    { tex: String.raw`n_1 = n + \Delta n\,\frac{M}{M_n},\quad f = \frac{p\,n_1}{60}`, reason: "Con otro par el retraso es proporcional. Velocidad del campo que hace falta y frecuencia del variador." },
                    { tex: String.raw`U = U_n\,\frac{f}{f_n}`, reason: "La tensión baja en la misma proporción que la frecuencia, para mantener el flujo." },
                    { tex: String.raw`n = 0:\quad n_1 = \Delta n\,\frac{M}{M_n}`, reason: "Para arrancar basta un campo que gire a ese retraso: frecuencia muy baja, con par y corriente controlados." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: 1 050 r/min con carga</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El motor del ejemplo (4 polos, 400 V, 50 Hz, 1 425 r/min con par nominal) mueve una carga de par constante igual al 80 % del nominal. Ajusta el variador, en pasos de 0,5 Hz, para que gire a 1 050 r/min.</p>
                <p className="nb-caption">Arrastra la recta del motor por su punto de corte con el eje.</p>
                <p className="nb-caption">{`${es(state.f, 1)} Hz; ${es(v51Volt(state.f), 0)} V · campo a ${es(field(state.f), 0)} r/min · motor a ${es(n, 0)} r/min`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <VfdSpeedChallengeFigure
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
