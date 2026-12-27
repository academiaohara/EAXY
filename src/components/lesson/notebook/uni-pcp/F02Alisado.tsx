"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { fmt } from "./capchart";
import { StepButton } from "./agrchart";
import { LEVEL1, SeriesChart } from "./prevchart";
import { CH_ALPHA, L2_FIRST, L2_MA3, L2_SALES, checkAlpha, madOf, smooth } from "./tema1-datos";
import { F02_DOUBTS } from "./tema1-dudas";

/** Planificación de la Producción; Tema 2; 2. Previsión ingenua, media móvil y alisado exponencial. */

const r = String.raw;
const N = L2_SALES.length;
const AX = { x: 60, y: 30, w: 390, h: 220, data: L2_SALES, periods: N + 1, lo: 35, hi: 60, ticks: [35, 40, 45, 50, 55, 60] } as const;

type State = { a: number; checked: boolean };
const INITIAL: State = { a: 9, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Number.isInteger(s.a) && s.a! >= CH_ALPHA.min && s.a! <= CH_ALPHA.max ? { a: s.a!, checked: s.checked === true } : INITIAL;
};

export default function F02Alisado() {
  const [state, setState] = useNotebookState("pcp1-02", INITIAL, validate);
  const result = state.checked ? checkAlpha(state.a) : null;
  const solved = result?.ok === true;
  const change = (d: 1 | -1) => setState((s) => ({ a: Math.min(CH_ALPHA.max, Math.max(CH_ALPHA.min, s.a + d)), checked: false }));

  const pages: NotebookPage[] = [
    { title: "La previsión ingenua y la media móvil", beats: 2, tutor: { doubts: F02_DOUBTS[0] } },
    { title: "Alisado exponencial", beats: 2, tutor: { doubts: F02_DOUBTS[1] } },
    { title: "Qué hace α", beats: 2, tutor: { doubts: F02_DOUBTS[2] } },
    { title: "Cómo se calcula: medias y alisado", tutor: { doubts: F02_DOUBTS[3] } },
    { title: "Reto: el mejor α", done: solved, tutor: { doubts: F02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="pcp1-02" title="Media móvil y alisado exponencial" level={LEVEL1} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; series sin tendencia">La previsión ingenua y la media móvil</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Esta demanda semanal oscila alrededor de un nivel que cambia en la semana 6. Lo más simple es la <strong>previsión ingenua</strong>:
                      se prevé lo que se vendió la semana anterior.
                    </p>
                    <Formula tex={r`\hat{Y}_{t+1} = Y_t`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>media móvil</strong> de n periodos promedia los n últimos datos. Así el ruido de una semana pesa menos.
                    </p>
                    <Formula tex={r`\hat{Y}_{t+1} = \tfrac{Y_t + Y_{t-1} + Y_{t-2}}{3}`} />
                    <Note tone="blue">Con n = 3 la media tarda unas semanas en subir al nuevo nivel.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Demanda semanal y su media móvil de tres semanas">
                  <SeriesChart
                    {...AX}
                    lines={beat >= 1 ? [{ values: L2_MA3, from: 4, color: P.blue, label: "media móvil de 3", dots: true }] : [{ values: L2_SALES, from: 2, color: P.muted, label: "ingenua", dashed: true }]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; corregir con el último error">Alisado exponencial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>alisado exponencial</strong> corrige la previsión anterior con una parte α de su error, con α entre 0 y 1:
                    </p>
                    <Formula tex={r`\hat{Y}_{t+1} = \hat{Y}_t + \alpha\,(Y_t - \hat{Y}_t)`} />
                    <p>
                      Hay que dar la primera previsión; aquí, {L2_FIRST}. Con α = 0,4 la segunda es 40 + 0,4 · (44 − 40) = {fmt(smooth(0.4)[1]!, 2)}.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Reordenando, es una media de todos los datos con pesos que se reducen hacia atrás:</p>
                    <Formula tex={r`\hat{Y}_{t+1} = \alpha Y_t + (1-\alpha)\,\hat{Y}_t`} />
                    <Note tone="purple">Solo hace falta guardar la última previsión y el último dato.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Demanda semanal y alisado exponencial con alfa 0,4">
                  <SeriesChart {...AX} lines={[{ values: smooth(0.4), color: P.orange, label: "α = 0,4", dots: true }]} />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; estabilidad frente a rapidez">Qué hace α</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con un α <strong>pequeño</strong> la previsión casi no se mueve: filtra el ruido, pero tarda mucho en llegar al nivel nuevo.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con un α <strong>grande</strong> sigue enseguida el último dato, también el ruido. Se parece a la previsión ingenua, que es α = 1.
                    </p>
                    <Note tone="blue">El α bueno es el que menos se habría equivocado con los datos pasados.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Alisado con alfa 0,1 y con alfa 0,9">
                  <SeriesChart
                    {...AX}
                    lines={[{ values: smooth(0.1), color: P.green, label: "α = 0,1" }, ...(beat >= 1 ? [{ values: smooth(0.9), color: P.purple, label: "α = 0,9" }] : [])]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: medias y alisado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: la serie, el número de periodos de la media o el α, y la primera previsión del alisado.</p>
                  <p className="nb-caption">El último cálculo de cada fórmula ya es la previsión del periodo siguiente.</p>
                </div>
                <WorkedSteps
                  id="pcp1-02-calculo"
                  steps={[
                    { tex: r`\text{ingenua}:\ \hat{Y}_{t+1} = Y_t`, reason: "Sirve de referencia para comparar." },
                    { tex: r`\text{media móvil}:\ \hat{Y}_{t+1} = \tfrac{1}{n}\textstyle\sum_{k=t-n+1}^{t} Y_k`, reason: "Solo desde el periodo n + 1." },
                    { tex: r`\text{alisado}:\ \hat{Y}_{t+1} = \hat{Y}_t + \alpha\,(Y_t - \hat{Y}_t)`, reason: "Periodo a periodo, desde la primera previsión." },
                    { tex: r`\text{DMA} = \tfrac{1}{n}\textstyle\sum |Y_t - \hat{Y}_t|`, reason: "Se repite con varios α y se queda el de menor error." },
                  ]}
                />
              </div>
            </>
          );
        const f = smooth(state.a / 10);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el mejor α</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Busca el α con el que el alisado se habría equivocado menos de media en estas doce semanas.</p>
                <p className="nb-caption">Cambia α con «−» y «+». Las líneas rojas son los errores; debajo está su media sin signo, la DMA.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Demanda semanal, alisado con el alfa elegido y sus errores">
                <SeriesChart {...AX} h={200} lines={[{ values: f, color: P.orange }]} errorsOf={0} />
                <text x={70} y={304} fontSize={13} textAnchor="end" fill={P.ink}>
                  α
                </text>
                <StepButton cx={92} cy={299} sign={-1} label="Alfa una décima menos" onPress={() => change(-1)} />
                <text x={127} y={304} fontSize={15} textAnchor="middle" fontWeight={700} fill={P.orange}>
                  {fmt(state.a / 10, 1)}
                </text>
                <StepButton cx={162} cy={299} sign={1} label="Alfa una décima más" onPress={() => change(1)} />
                <text x={440} y={304} fontSize={14} textAnchor="end" fill={P.red} fontWeight={700}>
                  {`DMA = ${fmt(madOf(state.a / 10), 2)}`}
                </text>
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
