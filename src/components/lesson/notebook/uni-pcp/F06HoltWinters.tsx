"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P, q } from "./dibujo";
import { fmt } from "./capchart";
import { StepButton } from "./agrchart";
import { LEVEL1, QUARTER, SeriesChart } from "./prevchart";
import {
  CH_BETA,
  H_DEMO,
  H_NEXT,
  H_SALES,
  H_SE,
  H_SIMPLE,
  H_START,
  Q_SALES,
  W_FIT,
  checkBeta,
  holtOf,
  mseOf,
} from "./tema1-datos";
import { F06_DOUBTS } from "./tema1-dudas";

/** Planificación de la Producción; Tema 2; 4. Alisado con tendencia (Holt) y con estacionalidad (Winters). */

const r = String.raw;
const N = H_SALES.length;
const AX = { x: 60, y: 30, w: 390, h: 220, data: H_SALES, periods: N + 1, lo: 25, hi: 70, ticks: [30, 40, 50, 60, 70] } as const;
/** Coordenadas de la gráfica `AX` para dibujar encima (intervalo de la previsión). */
const AX_X = (t: number) => q(AX.x + ((t - 0.5) / AX.periods) * AX.w);
const AX_Y = (v: number) => q(AX.y + AX.h - ((v - AX.lo) / (AX.hi - AX.lo)) * AX.h);
const HALF = 1.96 * H_SE;

type State = { b: number; checked: boolean };
const INITIAL: State = { b: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Number.isInteger(s.b) && s.b! >= CH_BETA.min && s.b! <= CH_BETA.max ? { b: s.b!, checked: s.checked === true } : INITIAL;
};

export default function F06HoltWinters() {
  const [state, setState] = useNotebookState("pcp1-06", INITIAL, validate);
  const result = state.checked ? checkBeta(state.b) : null;
  const solved = result?.ok === true;
  const change = (d: 1 | -1) => setState((s) => ({ b: Math.min(CH_BETA.max, Math.max(CH_BETA.min, s.b + d)), checked: false }));

  const pages: NotebookPage[] = [
    { title: "El alisado simple se queda atrás", beats: 2, tutor: { doubts: F06_DOUBTS[0] } },
    { title: "Holt: nivel y tendencia", beats: 2, tutor: { doubts: F06_DOUBTS[1] } },
    { title: "Winters: el índice de temporada", beats: 2, tutor: { doubts: F06_DOUBTS[2] } },
    { title: "El intervalo de la previsión", beats: 2, tutor: { doubts: F06_DOUBTS[3] } },
    { title: "Cómo se calcula: Holt", tutor: { doubts: F06_DOUBTS[4] } },
    { title: "Reto: el mejor β", done: solved, tutor: { doubts: F06_DOUBTS[5] } },
  ];

  return (
    <Notebook lessonId="pcp1-06" title="Alisado con tendencia y estacionalidad" level={LEVEL1} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una serie que sube">El alisado simple se queda atrás</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El alisado simple prevé un nivel plano. Si la serie sube, cada previsión llega tarde: el error es casi siempre positivo y la
                      previsión va por debajo.
                    </p>
                    <Note tone="blue">Por eso, con tendencia, el α que menos se equivoca sale cerca de 1: se limita a copiar el último dato.</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Un arreglo es <strong>diferenciar</strong>: prever los cambios <M tex={r`D_t = Y_t - Y_{t-1}`} />, que ya no tienen tendencia, y
                      sumarlos al último dato.
                    </p>
                    <Formula tex={r`\hat{Y}_{t+1} = Y_t + \hat{D}_{t+1}`} />
                    <p>El otro es dar al alisado una segunda variable que recoja la pendiente.</p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Serie con tendencia y alisado simple que va por debajo">
                  <SeriesChart {...AX} lines={[{ values: H_SIMPLE, color: P.green, label: "alisado simple", dots: true }]} errorsOf={beat >= 1 ? undefined : 0} />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos alisados a la vez">Holt: nivel y tendencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El método de <strong>Holt</strong> alisa el nivel <M tex={r`\hat{X}_n`} /> con α y la tendencia <M tex={r`T_n`} /> con β:
                    </p>
                    <Formula tex={r`\hat{X}_n = \alpha Y_n + (1-\alpha)(\hat{X}_{n-1} + T_{n-1})`} />
                    <Formula tex={r`T_n = \beta(\hat{X}_n - \hat{X}_{n-1}) + (1-\beta)\,T_{n-1}`} />
                    <Formula tex={r`\hat{Y}_{n+k} = \hat{X}_n + k\,T_n`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Hay que dar <M tex={r`\hat{X}_0`} /> y <M tex={r`T_0`} />: la ordenada y la pendiente de una recta ajustada a los primeros datos.
                      Aquí salen {fmt(H_START[0], 2)} y {fmt(H_START[1], 2)}.
                    </p>
                    <Note tone="purple">Con β = 0 y T₀ = 0 la tendencia no existe y vuelve el alisado simple.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Serie con tendencia y previsión de Holt">
                  <SeriesChart
                    {...AX}
                    lines={[
                      { values: H_SIMPLE, color: P.green, label: "simple", dashed: true },
                      { values: H_DEMO.f, color: P.orange, label: "Holt; β = 0,3", dots: true },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; un tercer alisado">Winters: el índice de temporada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si además hay temporadas de p periodos, <strong>Winters</strong> alisa un índice <M tex={r`S_n`} /> por temporada con γ. El nivel se
                      calcula con el dato sin temporada:
                    </p>
                    <Formula tex={r`\hat{X}_n = \alpha\,\tfrac{Y_n}{S_{n-p}} + (1-\alpha)(\hat{X}_{n-1} + T_{n-1})`} />
                    <Formula tex={r`S_n = \gamma\,\tfrac{Y_n}{\hat{X}_n} + (1-\gamma)\,S_{n-p}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={r`\hat{Y}_{n+1} = (\hat{X}_n + T_n)\,S_{n+1-p}`} />
                    <p>Un índice de 1,1 dice que esa temporada vende un 10 % más que el nivel. La tendencia se alisa igual que en Holt.</p>
                    <Note tone="blue">Con trimestres p = 4; con meses, 12. Hacen falta índices de partida, sacados del primer año o de una regresión.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ventas trimestrales y previsión de Winters para el año siguiente">
                  <SeriesChart
                    x={60}
                    y={30}
                    w={390}
                    h={230}
                    data={Q_SALES}
                    periods={16}
                    lo={80}
                    hi={140}
                    ticks={[80, 100, 120, 140]}
                    colors={Q_SALES.map((_, t) => QUARTER[t % 4]!)}
                    lines={[
                      { values: W_FIT.f.slice(0, 12), color: P.purple, label: "Winters" },
                      ...(beat >= 1 ? [{ values: W_FIT.f.slice(11), from: 12, color: P.purple, dashed: true, dots: true }] : []),
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánto puede fallar">El intervalo de la previsión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con los errores pasados se calcula el <strong>error típico</strong>. Se divide entre n − 2 porque se han ajustado dos parámetros, α y
                      β:
                    </p>
                    <Formula tex={r`s = \sqrt{\tfrac{\sum (Y_t - \hat{Y}_t)^2}{n-2}}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para el periodo siguiente, el intervalo del 95 % es la previsión más y menos 1,96 errores típicos:</p>
                    <Formula tex={r`\hat{Y}_{n+1} \pm 1{,}96\,s`} />
                    <p>
                      Aquí: {fmt(H_NEXT, 1)} ± {fmt(HALF, 1)}. Para periodos más lejanos el intervalo se abre, porque el error de la tendencia se acumula.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Previsión de Holt para la semana siguiente con su intervalo del 95 %">
                  <SeriesChart {...AX} lines={[{ values: H_DEMO.f, color: P.orange, label: "Holt; β = 0,3" }]} errorsOf={beat >= 1 ? undefined : 0} />
                  {beat >= 1 && (
                    <g>
                      <line x1={AX_X(N + 1)} y1={AX_Y(H_NEXT + HALF)} x2={AX_X(N + 1)} y2={AX_Y(H_NEXT - HALF)} stroke={P.orange} strokeWidth={3} opacity={0.55} />
                      {[H_NEXT + HALF, H_NEXT - HALF].map((v) => (
                        <line key={v} x1={AX_X(N + 1) - 9} y1={AX_Y(v)} x2={AX_X(N + 1) + 9} y2={AX_Y(v)} stroke={P.orange} strokeWidth={2} />
                      ))}
                      <circle cx={AX_X(N + 1)} cy={AX_Y(H_NEXT)} r={5} fill={P.orange} />
                      <text x={AX_X(N + 1) - 14} y={AX_Y(H_NEXT - HALF) + 18} fontSize={12} textAnchor="end" fill={P.orange} fontWeight={600}>
                        95 %
                      </text>
                    </g>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: Holt</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: la serie, α y β, y los valores de partida del nivel y la tendencia.</p>
                  <p className="nb-caption">Con temporada se añade el índice de Winters y se multiplica la previsión por él.</p>
                </div>
                <WorkedSteps
                  id="pcp1-06-calculo"
                  steps={[
                    { tex: r`\hat{X}_0;\ T_0 \text{ de una recta inicial}`, reason: "Ordenada y pendiente de los primeros datos." },
                    { tex: r`\hat{Y}_n = \hat{X}_{n-1} + T_{n-1}`, reason: "Previsión del periodo, antes de conocer el dato." },
                    { tex: r`\hat{X}_n = \alpha Y_n + (1-\alpha)\,\hat{Y}_n`, reason: "Nivel corregido con el dato real." },
                    { tex: r`T_n = \beta(\hat{X}_n - \hat{X}_{n-1}) + (1-\beta)T_{n-1}`, reason: "Pendiente corregida con el cambio de nivel." },
                    { tex: r`\hat{Y}_{n+k} = \hat{X}_n + k\,T_n`, reason: "Hacia delante, la tendencia se suma k veces." },
                    { tex: r`s = \sqrt{\tfrac{\sum e_t^2}{n-2}};\ \hat{Y} \pm 1{,}96\,s`, reason: "Intervalo del 95 % para el periodo siguiente." },
                  ]}
                />
              </div>
            </>
          );
        const f = holtOf(state.b / 10).f;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el mejor β</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Con α = 0,5, busca el β con el que Holt se habría equivocado menos en estas doce semanas.</p>
                <p className="nb-caption">Cambia β con «−» y «+». Las líneas rojas son los errores; debajo está su error cuadrático medio, el ECM.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Serie, previsión de Holt con el beta elegido y sus errores">
                <SeriesChart {...AX} h={200} lines={[{ values: f, color: P.orange }]} errorsOf={0} />
                <text x={70} y={304} fontSize={13} textAnchor="end" fill={P.ink}>
                  β
                </text>
                <StepButton cx={92} cy={299} sign={-1} label="Beta una décima menos" onPress={() => change(-1)} />
                <text x={127} y={304} fontSize={15} textAnchor="middle" fontWeight={700} fill={P.orange}>
                  {fmt(state.b / 10, 1)}
                </text>
                <StepButton cx={162} cy={299} sign={1} label="Beta una décima más" onPress={() => change(1)} />
                <text x={440} y={304} fontSize={14} textAnchor="end" fill={P.red} fontWeight={700}>
                  {`ECM = ${fmt(mseOf(state.b / 10), 2)}`}
                </text>
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
