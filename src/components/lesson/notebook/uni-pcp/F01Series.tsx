"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading, WorkedSteps } from "../primitives";
import { P, q } from "./dibujo";
import { LEVEL1, QUARTER, SeriesChart } from "./prevchart";
import { Q_SALES, Q_TREND } from "./tema1-datos";
import { F01_DOUBTS } from "./tema1-dudas";

/** Planificación de la Producción; Tema 2; 1. Para qué se prevé y qué partes tiene una serie. */

const r = String.raw;
const TREND = Q_SALES.map((_, t) => Q_TREND[0] + Q_TREND[1] * (t + 1));

/** Del dato a la decisión: qué plan usa cada previsión. */
const USES = [
  { name: "Previsión", what: "Demanda esperada", color: "#fde7c7", stroke: P.orange },
  { name: "Plan agregado", what: "Familias; meses", color: "#ffffff", stroke: P.muted },
  { name: "MPS", what: "Productos; semanas", color: "#ffffff", stroke: P.muted },
  { name: "MRP", what: "Componentes; días", color: "#ffffff", stroke: P.muted },
];

/** Tres formas de serie y el método que les va. */
const SHAPES = [
  { title: "Estable", method: "Media móvil o alisado", pts: [5, 7, 4, 6, 5, 7, 5, 6], color: P.blue },
  { title: "Con tendencia y temporada", method: "Regresión", pts: [3, 6, 2, 5, 7, 10, 6, 9], color: P.green },
  { title: "Oscilaciones que crecen", method: "Transformar y luego regresión", pts: [4, 3, 5, 2, 7, 3, 10, 1], color: P.purple },
];

export default function F01Series() {
  const pages: NotebookPage[] = [
    { title: "Prever para planificar", beats: 2, tutor: { doubts: F01_DOUBTS[0] } },
    { title: "Tendencia y estacionalidad", beats: 3, tutor: { doubts: F01_DOUBTS[1] } },
    { title: "Qué método para cada serie", beats: 2, tutor: { doubts: F01_DOUBTS[2] } },
    { title: "Cómo se calcula: hacer una previsión", tutor: { doubts: F01_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp1-01" title="Series temporales y previsión" level={LEVEL1} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el primer dato de toda la planificación">Prever para planificar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Todos los planes de producción empiezan por una <strong>previsión de la demanda</strong>: cuánto se espera vender en cada periodo. Con
                      ella se decide la plantilla, el programa maestro y las compras.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una previsión basada en datos pasados es una <strong>serie temporal</strong>: ventas de cada semana, mes o trimestre. Se busca un patrón
                      en el pasado y se prolonga.
                    </p>
                    <Note tone="blue">Toda previsión se equivoca. Por eso, además de prever, se mide cuánto se equivoca.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La previsión alimenta el plan agregado, el MPS y el MRP">
                  <defs>
                    <marker id="f01-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                      <path d="M0,0 L10,5 L0,10 z" fill={P.muted} />
                    </marker>
                  </defs>
                  {USES.map((u, k) => {
                    const y = 24 + k * 72;
                    const dim = beat === 0 && k > 0;
                    return (
                      <g key={u.name} opacity={dim ? 0.35 : 1}>
                        <rect x={110} y={y} width={260} height={50} rx={10} fill={u.color} stroke={u.stroke} strokeWidth={k === 0 ? 2.2 : 1.2} />
                        <text x={240} y={y + 22} fontSize={14} fontWeight={700} textAnchor="middle" fill={k === 0 ? P.orange : P.ink}>
                          {u.name}
                        </text>
                        <text x={240} y={y + 40} fontSize={12} textAnchor="middle" fill={P.muted}>
                          {u.what}
                        </text>
                        {k < USES.length - 1 && <line x1={240} y1={y + 50} x2={240} y2={y + 70} stroke={P.muted} strokeWidth={1.5} markerEnd="url(#f01-arrow)" />}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; las partes de una serie">Tendencia y estacionalidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Estas son las ventas de tres años, trimestre a trimestre. A simple vista se ven dos patrones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>tendencia</strong>: de un año a otro las ventas suben, unas {Math.round(Q_TREND[1] * 4)} unidades al año.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      La <strong>estacionalidad</strong>: cada año se repite la forma. Los trimestres 1 y 4 venden más y el 3 menos.
                    </p>
                    <Note tone="purple">Lo que queda sin explicar es el ruido: no se puede prever, solo medir.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ventas trimestrales de tres años con su tendencia">
                  <SeriesChart
                    x={60}
                    y={30}
                    w={390}
                    h={230}
                    data={Q_SALES}
                    lo={80}
                    hi={130}
                    ticks={[80, 90, 100, 110, 120, 130]}
                    lines={beat >= 1 ? [{ values: TREND, color: P.orange, label: "tendencia", dashed: true }] : []}
                    colors={beat >= 2 ? Q_SALES.map((_, t) => QUARTER[t % 4]!) : undefined}
                  />
                  {/* Leyenda de colores: cuatro casillas de 92 de ancho, centradas bajo los 390 del eje. */}
                  {beat >= 2 &&
                    ["T1", "T2", "T3", "T4"].map((t, k) => {
                      const cx = 60 + (390 - 4 * 92) / 2 + k * 92 + 8;
                      return (
                        <g key={t}>
                          <circle cx={q(cx)} cy={304} r={4.5} fill={QUARTER[k]} />
                          <text x={q(cx + 10)} y={308} fontSize={12} fill={P.ink}>
                            {`trimestre ${k + 1}`}
                          </text>
                        </g>
                      );
                    })}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; mirar antes de calcular">Qué método para cada serie</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Lo primero es dibujar la serie. Si oscila alrededor de un nivel, basta con una <strong>media</strong> de los últimos datos. Si tiene
                      tendencia o temporada, hace falta un modelo que las recoja: la <strong>regresión</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Si las oscilaciones crecen con el nivel, antes de la regresión se <strong>transforma</strong> la serie para que tengan un tamaño
                      parecido.
                    </p>
                    <Note tone="blue">Cada lección del tema se ocupa de uno de estos casos, y la del error sirve para todos.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres formas de serie y el método que les corresponde">
                  {SHAPES.map((s, k) => {
                    const y = 20 + k * 100;
                    const on = k < 2 || beat >= 1;
                    const pts = s.pts.map((v, i) => `${q(40 + i * 24)},${q(y + 70 - v * 5.5)}`).join(" ");
                    return (
                      <g key={s.title} opacity={on ? 1 : 0.25}>
                        <rect x={24} y={y} width={432} height={84} rx={10} fill="#ffffff" stroke={P.grid} />
                        <polyline points={pts} fill="none" stroke={s.color} strokeWidth={2.2} />
                        <text x={240} y={y + 34} fontSize={14} fontWeight={700} fill={P.ink}>
                          {s.title}
                        </text>
                        <text x={240} y={y + 56} fontSize={13} fill={s.color}>
                          {s.method}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: hacer una previsión</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: la serie de ventas pasadas, periodo a periodo.</p>
                <p className="nb-caption">El método se prueba con el pasado antes de usarlo para el futuro.</p>
              </div>
              <WorkedSteps
                id="pcp1-01-calculo"
                steps={[
                  { tex: r`\text{dibujar } Y_t \text{ frente a } t`, reason: "Se ve si hay tendencia, temporada u oscilaciones que crecen." },
                  { tex: r`\text{elegir el método}`, reason: "Media o alisado si es estable; regresión si hay tendencia o temporada." },
                  { tex: r`\hat{Y}_t \text{ para los periodos pasados}`, reason: "Se calcula la previsión que habría dado el método." },
                  { tex: r`e_t = Y_t - \hat{Y}_t`, reason: "Se mide el error y se compara con otros métodos." },
                  { tex: r`\hat{Y}_{n+1};\ \hat{Y}_{n+2}`, reason: "Con el mejor método se prevén los periodos que vienen." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
