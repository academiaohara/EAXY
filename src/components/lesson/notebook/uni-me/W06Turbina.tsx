"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { plainRelation } from "../format";
import { LEVEL4 } from "./capacidad";
import { W46, checkW6, cp, tsr, windPower } from "./generadores2";
import { W06_DOUBTS } from "./tema4-dudas";
import {
  CpLambdaFigure,
  CpOptimumChallengeFigure,
  WindPowerCubicFigure,
} from "./tema4-figuras";
import { es } from "./transformador";

/** Máquinas Eléctricas · Tema 4 · 6. Turbina eólica: potencia del viento, velocidad específica y multiplicadora. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: 25, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return typeof s.n === "number" && s.n >= W46.min && s.n <= W46.max ? { n: s.n, checked: s.checked === true } : INITIAL;
};

export default function W06Turbina() {
  const [state, setState] = useNotebookState("me4-06", INITIAL, validate);
  const result = state.checked ? checkW6(state.n) : null;
  const solved = result?.ok === true;
  const l = tsr(state.n);
  const c = cp(l);

  const pages: NotebookPage[] = [
    { title: "La potencia del viento", beats: 2, tutor: { doubts: W06_DOUBTS[0] } },
    { title: "Velocidad específica y multiplicadora", beats: 2, tutor: { doubts: W06_DOUBTS[1] } },
    { title: "Cómo se calcula: potencia, palas y multiplicadora", tutor: { doubts: W06_DOUBTS[2] } },
    { title: "Reto: el mejor rendimiento", done: solved, tutor: { doubts: W06_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me4-06" title="Turbina eólica" level={LEVEL4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que hay en el viento">La potencia del viento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El aire que cruza el área barrida por las palas lleva una potencia que <strong>crece con el cubo de su velocidad</strong>: el doble de viento, ocho veces más potencia.</p>
                    <Formula tex={String.raw`P = \tfrac12\,\rho\,A\,v^3\,C_p,\qquad A = \pi R^2`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La turbina solo puede sacar una parte, el <strong>coeficiente de potencia C<sub>p</sub></strong>. Nunca pasa de <M tex={String.raw`16/27 \approx 0{,}593`} /> (límite de Betz); una buena pala llega a 0,45–0,50.</p>
                    <Note tone="blue"><M tex={String.raw`\rho \approx 1{,}225\text{ kg/m}^3`} /> al nivel del mar.</Note>
                  </Reveal>
                </div>
                <div>
                  <WindPowerCubicFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; girar al ritmo del viento">Velocidad específica y multiplicadora</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>C<sub>p</sub> depende de cuánto corre la punta de la pala respecto al viento: la <strong>velocidad específica λ</strong>. Cada pala tiene un λ óptimo, en torno a 7–8.</p>
                    <Formula tex={String.raw`\lambda = \frac{\omega\,R}{v}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para seguir el óptimo, la turbina tiene que girar más deprisa cuanto más viento hay: velocidad variable, por eso se usa el DFIG. Las palas giran a pocas decenas de r/min; la multiplicadora sube la velocidad hasta la del generador.</p>
                    <Formula tex={String.raw`i = \frac{n_{gen}}{n_{turbina}}`} />
                  </Reveal>
                </div>
                <div>
                  <CpLambdaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: potencia, palas y multiplicadora</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: radio de las palas, viento, velocidad específica, coeficiente de potencia y velocidad del generador. Se piden la potencia, la velocidad de las palas y la relación de la multiplicadora.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me4-06-calculo"
                  steps={[
                    { tex: String.raw`P = \tfrac12\,\rho\,\pi R^2\,v^3\,C_p`, reason: "Potencia que la turbina saca del viento; ρ es la densidad del aire." },
                    { tex: String.raw`\omega = \frac{\lambda\,v}{R},\quad n = \frac{60\,\omega}{2\pi}`, reason: "Velocidad de las palas para trabajar con la velocidad específica λ." },
                    { tex: String.raw`i = \frac{n_{gen}}{n_{palas}}`, reason: "Relación de la multiplicadora." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el mejor rendimiento</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una turbina de palas de 50 m recibe viento de 10 m/s. Ajusta la velocidad de las palas, en pasos de 0,5 r/min, para sacar la máxima potencia.</p>
                <p className="nb-caption">Arrastra el punto sobre la curva de la pala.</p>
                <p className="nb-caption">{`${es(state.n, 1)} r/min · λ\u00A0${plainRelation(l, 2)}; Cp\u00A0${plainRelation(c, 3)} · ${plainRelation(windPower(state.n) / 1e6, 2)} MW`}</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CpOptimumChallengeFigure
                  n={state.n}
                  l={l}
                  c={c}
                  powerMw={windPower(state.n) / 1e6}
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
