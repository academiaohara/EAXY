"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P, q } from "./dibujo";
import { fmt } from "./capchart";
import { ErrorBars, LEVEL1, SeriesChart, SignalChart } from "./prevchart";
import { firstOut } from "./prevision";
import { L3_ALPHA, L3_ERR, L3_FORECAST, L3_LIMIT, L3_MEASURES, L3_SALES, L3_ST, L3_THEIL } from "./tema1-datos";
import { F03_DOUBTS } from "./tema1-dudas";

/** Planificación de la Producción; Tema 2; 3. El error de la previsión: DMA, ECM, MAPE, señal de seguimiento y U de Theil. */

const r = String.raw;
const OUT = firstOut(L3_ST, L3_LIMIT);

/** Escala de la U de Theil, de 0 a 2. */
function TheilScale({ u, beat }: { u: number; beat: number }) {
  const x0 = 50;
  const w = 380;
  const X = (v: number) => q(x0 + (Math.min(2, v) / 2) * w);
  return (
    <g>
      <rect x={x0} y={150} width={w / 2} height={26} fill="#dcefe2" stroke={P.green} />
      <rect x={x0 + w / 2} y={150} width={w / 2} height={26} fill="#fbe0dc" stroke={P.red} />
      <text x={X(0.5)} y={168} fontSize={12.5} textAnchor="middle" fill={P.green}>
        mejor que la ingenua
      </text>
      <text x={X(1.5)} y={168} fontSize={12.5} textAnchor="middle" fill={P.red}>
        peor que la ingenua
      </text>
      {[0, 1, 2].map((v) => (
        <text key={v} x={X(v)} y={196} fontSize={12} textAnchor="middle" fill={P.muted}>
          {v}
        </text>
      ))}
      <text x={x0 + w} y={214} fontSize={11} textAnchor="end" fill={P.muted}>
        U de Theil
      </text>
      <line x1={X(0)} y1={110} x2={X(0)} y2={148} stroke={P.green} strokeWidth={2} />
      <text x={X(0) + 4} y={106} fontSize={12} fill={P.green}>
        sin error
      </text>
      {beat >= 1 && (
        <g>
          <line x1={X(u)} y1={120} x2={X(u)} y2={184} stroke={P.ink} strokeWidth={2.4} />
          <text x={X(u)} y={112} fontSize={13} textAnchor="middle" fontWeight={700} fill={P.ink}>
            {`U = ${fmt(u, 2)}`}
          </text>
        </g>
      )}
    </g>
  );
}

export default function F03Error() {
  const pages: NotebookPage[] = [
    { title: "El error de cada periodo", beats: 2, tutor: { doubts: F03_DOUBTS[0] } },
    { title: "DMA, ECM y MAPE", beats: 3, tutor: { doubts: F03_DOUBTS[1] } },
    { title: "La señal de seguimiento", beats: 2, tutor: { doubts: F03_DOUBTS[2] } },
    { title: "La U de Theil", beats: 2, tutor: { doubts: F03_DOUBTS[3] } },
    { title: "Cómo se calcula: el error", tutor: { doubts: F03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="pcp1-03" title="Medir el error de la previsión" level={LEVEL1} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que separa la previsión del dato">El error de cada periodo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Esta serie se prevé con alisado exponencial, α = {fmt(L3_ALPHA, 1)}. El <strong>error</strong> de cada periodo es lo vendido menos lo
                      previsto:
                    </p>
                    <Formula tex={r`e_t = Y_t - \hat{Y}_t`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Positivo: se vendió más de lo previsto. Negativo: menos. Al final de la serie todos los errores son positivos y crecen.</p>
                    <Note tone="red">Las ventas suben y el alisado va siempre por detrás: la previsión se queda corta.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={beat >= 1 ? "Error de cada periodo" : "Serie y alisado con sus errores"}>
                  {beat >= 1 ? (
                    <ErrorBars x={50} y={50} w={400} h={220} values={L3_ERR} lim={11} title="Error de cada periodo" />
                  ) : (
                    <SeriesChart x={60} y={30} w={390} h={230} data={L3_SALES} periods={L3_SALES.length} lo={45} hi={70} ticks={[45, 50, 55, 60, 65, 70]} lines={[{ values: L3_FORECAST.slice(0, -1), color: P.orange, label: "previsión" }]} errorsOf={0} />
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; un número para todo el error">DMA, ECM y MAPE</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>desviación media absoluta</strong> (DMA) es la media de los errores sin signo. Está en las mismas unidades que las ventas.
                    </p>
                    <Formula tex={r`\text{DMA} = \tfrac{1}{n}\textstyle\sum |e_t|`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El <strong>error cuadrático medio</strong> (ECM) eleva cada error al cuadrado: un error grande pesa mucho más que dos pequeños.
                    </p>
                    <Formula tex={r`\text{ECM} = \tfrac{1}{n}\textstyle\sum e_t^2`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El <strong>MAPE</strong> da el error en tanto por ciento de las ventas; así se comparan series de distinto tamaño.</p>
                    <Formula tex={r`\text{MAPE} = \tfrac{1}{n}\textstyle\sum \left|\tfrac{e_t}{Y_t}\right|`} />
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medidas del error de la serie">
                  {[
                    { name: "DMA", value: fmt(L3_MEASURES.mad, 2), unit: "uds." },
                    { name: "ECM", value: fmt(L3_MEASURES.mse, 2), unit: "uds.²" },
                    { name: "MAPE", value: fmt(L3_MEASURES.mape * 100, 1), unit: "%" },
                    { name: "Sesgo", value: fmt(L3_MEASURES.bias, 2), unit: "uds." },
                  ].map((m, k) => {
                    const on = k < 3 ? beat >= k : beat >= 2;
                    const y = 34 + k * 66;
                    return (
                      <g key={m.name} opacity={on ? 1 : 0.2}>
                        <rect x={80} y={y} width={320} height={50} rx={10} fill={k === 3 ? "#fbe0dc" : "#ffffff"} stroke={k === 3 ? P.red : P.grid} />
                        <text x={104} y={y + 31} fontSize={15} fontWeight={700} fill={P.ink}>
                          {m.name}
                        </text>
                        <text x={376} y={y + 31} fontSize={17} textAnchor="end" fontWeight={700} fill={k === 3 ? P.red : P.blue}>
                          {`${m.value} ${m.unit}`}
                        </text>
                      </g>
                    );
                  })}
                  {beat >= 2 && (
                    <text x={240} y={308} fontSize={12} textAnchor="middle" fill={P.red}>
                      El sesgo, media con signo, lejos de 0: siempre se queda corta.
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; avisar cuando la previsión se desvía">La señal de seguimiento</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La <strong>señal de seguimiento</strong> suma los errores con signo hasta cada periodo y la divide entre la DMA hasta ese periodo:
                    </p>
                    <Formula tex={r`ST_t = \tfrac{\sum_{k \le t} e_k}{\text{DMA}_t}`} />
                    <p>Si los errores se compensan, se queda cerca de 0. Si van siempre hacia el mismo lado, crece.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se fija un límite, aquí ±{L3_LIMIT}. En el periodo {OUT + 1} la señal vale {fmt(L3_ST[OUT]!, 2)}: hay que revisar el modelo antes
                      de prever el periodo {OUT + 2}.
                    </p>
                    <Note tone="red">No dice cuánto se equivoca, sino que se equivoca siempre hacia el mismo lado.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Señal de seguimiento con sus límites">
                  <SignalChart x={60} y={30} w={390} h={240} values={L3_ST} limit={L3_LIMIT} max={8} upTo={beat >= 1 ? L3_ST.length : OUT} />
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; compararse con la previsión más simple">La U de Theil</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Un modelo solo merece la pena si mejora a la previsión ingenua. La <strong>U de Theil</strong> divide su ECM entre el de la ingenua
                      y saca la raíz:
                    </p>
                    <Formula tex={r`U = \sqrt{\tfrac{\text{ECM}}{\sum_{t \ge 2} (Y_t - Y_{t-1})^2 / (n-1)}}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Aquí ECM = {fmt(L3_THEIL.mse, 2)} y la ingenua tiene {fmt(L3_THEIL.naive, 2)}, así que U ≈ {fmt(L3_THEIL.u, 2)}: con la serie
                      subiendo, repetir el último dato habría acertado más.
                    </p>
                    <Note tone="blue">U menor que 1: el modelo mejora a la ingenua. U de 1 o más: no aporta nada.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escala de la U de Theil">
                  <TheilScale u={L3_THEIL.u} beat={beat} />
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el error</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: las ventas y la previsión de cada periodo, y el límite de la señal.</p>
                <p className="nb-caption">La DMA de la señal es la de los periodos 1 a t, no la de toda la serie.</p>
              </div>
              <WorkedSteps
                id="pcp1-03-calculo"
                steps={[
                  { tex: r`e_t = Y_t - \hat{Y}_t`, reason: "Error de cada periodo, con su signo." },
                  { tex: r`\text{DMA}_t = \tfrac{1}{t}\textstyle\sum_{k \le t} |e_k|`, reason: "DMA acumulada hasta cada periodo." },
                  { tex: r`ST_t = \tfrac{\sum_{k \le t} e_k}{\text{DMA}_t}`, reason: "Si pasa del límite, se revisa el modelo." },
                  { tex: r`U = \sqrt{\text{ECM} / \text{ECM}_{\text{ingenua}}}`, reason: "Menor que 1: mejora a la ingenua." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
