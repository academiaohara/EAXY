"use client";

import type { ReactNode } from "react";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P, q } from "./dibujo";
import { LEVEL1, QUARTER, SeriesChart } from "./prevchart";
import { MULT_LN, MULT_SALES } from "./tema1-datos";
import { F05_DOUBTS } from "./tema1-dudas";

/** Planificación de la Producción; Tema 2; 7. Transformar la variable antes de la regresión (Box-Cox). */

const r = String.raw;
const COLORS = MULT_SALES.map((_, t) => QUARTER[t % 4]!);

/** Altura de cada año (máximo menos mínimo), para marcarla junto a la serie. */
const spans = (v: readonly number[]) => [0, 1, 2].map((y) => {
  const s = v.slice(y * 4, y * 4 + 4);
  return { lo: Math.min(...s), hi: Math.max(...s) };
});

function SpanMarks({ values, lo, hi, x, y, w, h }: { values: readonly number[]; lo: number; hi: number; x: number; y: number; w: number; h: number }) {
  const Y = (v: number) => q(y + h - ((v - lo) / (hi - lo)) * h);
  return (
    <g>
      {spans(values).map((s, k) => {
        const cx = q(x + ((k * 4 + 2) / 12) * w);
        return (
          <g key={k}>
            <line x1={cx} y1={Y(s.lo)} x2={cx} y2={Y(s.hi)} stroke={P.red} strokeWidth={2.4} opacity={0.55} />
            <line x1={cx - 6} y1={Y(s.lo)} x2={cx + 6} y2={Y(s.lo)} stroke={P.red} strokeWidth={2} opacity={0.55} />
            <line x1={cx - 6} y1={Y(s.hi)} x2={cx + 6} y2={Y(s.hi)} stroke={P.red} strokeWidth={2} opacity={0.55} />
          </g>
        );
      })}
    </g>
  );
}

/** Exponente dentro de un `<text>` de SVG: más pequeño y subido, sin «^». Lo que venga detrás tendría que bajar con `dy`. */
function Sup({ children }: { children: ReactNode }) {
  return (
    <tspan dx={1.5} dy={-7} fontSize="0.78em">
      {children}
    </tspan>
  );
}

/** Tabla corta de λ y su transformación (la potencia, con el exponente como superíndice). */
const LAMBDAS: { l: string; t: ReactNode; what: string }[] = [
  { l: "λ = 1", t: "y", what: "sin cambio" },
  { l: "λ = 0,5", t: "√y", what: "raíz cuadrada" },
  { l: "λ = 0,4", t: (
      <>
        y<Sup>0,4</Sup>
      </>
    ), what: "potencia" },
  { l: "λ = 0", t: "ln y", what: "logaritmo" },
];

export default function F05BoxCox() {
  const pages: NotebookPage[] = [
    { title: "Cuando las oscilaciones crecen", beats: 2, tutor: { doubts: F05_DOUBTS[0] } },
    { title: "La transformación de Box-Cox", beats: 2, tutor: { doubts: F05_DOUBTS[1] } },
    { title: "Deshacer el cambio", beats: 2, tutor: { doubts: F05_DOUBTS[2] } },
    { title: "Coeficientes con logaritmos", beats: 2, tutor: { doubts: F05_DOUBTS[3] } },
    { title: "Cómo se calcula: regresión transformada", tutor: { doubts: F05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="pcp1-05" title="Transformar la serie: Box-Cox" level={LEVEL1} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; temporadas que crecen con la serie">Cuando las oscilaciones crecen</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Estas ventas crecen un 10 % cada trimestre y la temporada no suma unidades fijas, sino un tanto por ciento. Cada año la diferencia
                      entre el trimestre fuerte y el flojo es mayor.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Una regresión lineal supone que las temporadas suman siempre lo mismo y que el error tiene el mismo tamaño en toda la serie. Aquí
                      no se cumple.
                    </p>
                    <Note tone="red">Las marcas rojas son la altura de cada año: crece en torno a un 50 % de un año al siguiente.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ventas con oscilaciones que crecen cada año">
                  <SeriesChart x={60} y={30} w={390} h={230} data={MULT_SALES} lo={0} hi={80} ticks={[0, 20, 40, 60, 80]} colors={COLORS} />
                  {beat >= 1 && <SpanMarks values={MULT_SALES} lo={0} hi={80} x={60} y={30} w={390} h={230} />}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; una potencia que iguala las oscilaciones">La transformación de Box-Cox</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se hace la regresión con la serie transformada en vez de con las ventas:</p>
                    <Formula tex={r`y^* = y^{\lambda}\ (\lambda \ne 0);\qquad y^* = \ln y\ (\lambda = 0)`} />
                    <p>Cuanto más pequeño es λ, más se aplastan los valores grandes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con el logaritmo, las oscilaciones de esta serie quedan del mismo tamaño todos los años, y la tendencia es una recta. Ya se puede
                      ajustar el modelo trimestral.
                    </p>
                    <Note tone="blue">Con λ = 1 la serie no cambia: no hacía falta transformar.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={beat >= 1 ? "Logaritmo de las ventas con oscilaciones iguales" : "Valores de lambda y su transformación"}>
                  {beat >= 1 ? (
                    <>
                      <SeriesChart x={60} y={30} w={390} h={230} data={MULT_LN} lo={2.5} hi={4.5} ticks={[2.5, 3, 3.5, 4, 4.5]} colors={COLORS} unit="ln y" />
                      <SpanMarks values={MULT_LN} lo={2.5} hi={4.5} x={60} y={30} w={390} h={230} />
                    </>
                  ) : (
                    LAMBDAS.map((l, k) => {
                      const y = 40 + k * 64;
                      return (
                        <g key={l.l}>
                          <rect x={70} y={y} width={340} height={48} rx={10} fill={k === 3 ? "#fde7c7" : "#ffffff"} stroke={k === 3 ? P.orange : P.grid} />
                          <text x={92} y={y + 30} fontSize={15} fontWeight={700} fill={P.ink}>
                            {l.l}
                          </text>
                          <text x={240} y={y + 30} fontSize={16} textAnchor="middle" fill={P.blue} fontWeight={700}>
                            {l.t}
                          </text>
                          <text x={392} y={y + 30} fontSize={13} textAnchor="end" fill={P.muted}>
                            {l.what}
                          </text>
                        </g>
                      );
                    })
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; volver a las unidades de venta">Deshacer el cambio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El modelo da la previsión de y*, no de las ventas. Hay que deshacer la transformación con la operación contraria:
                    </p>
                    <Formula tex={r`\hat{y} = (\hat{y}^*)^{1/\lambda};\qquad \hat{y} = e^{\hat{y}^*}\ (\lambda = 0)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por ejemplo, con λ = 0,4 y una previsión transformada de 6,2:</p>
                    <Formula tex={r`\hat{y} = 6{,}2^{1/0{,}4} = 6{,}2^{2{,}5} \approx 95{,}72`} />
                    <Note tone="red">Al elevar a 2,5, un error de una centésima en y* mueve la venta casi 0,4 unidades: se trabaja con cuatro decimales.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ida y vuelta de la transformación">
                  <defs>
                    <marker id="f05-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                      <path d="M0,0 L10,5 L0,10 z" fill={P.muted} />
                    </marker>
                  </defs>
                  {[
                    { x: 40, key: "y", label: "ventas y", color: P.ink },
                    {
                      x: 300,
                      key: "y*",
                      label: (
                        <>
                          y* = y<Sup>λ</Sup>
                        </>
                      ),
                      color: P.blue,
                    },
                  ].map((b) => (
                    <g key={b.key}>
                      <rect x={b.x} y={60} width={140} height={52} rx={10} fill="#ffffff" stroke={b.color} strokeWidth={1.8} />
                      <text x={b.x + 70} y={92} fontSize={15} textAnchor="middle" fontWeight={700} fill={b.color}>
                        {b.label}
                      </text>
                    </g>
                  ))}
                  <line x1={184} y1={78} x2={296} y2={78} stroke={P.muted} strokeWidth={1.6} markerEnd="url(#f05-arrow)" />
                  <text x={240} y={70} fontSize={12} textAnchor="middle" fill={P.muted}>
                    transformar
                  </text>
                  <rect x={300} y={180} width={140} height={52} rx={10} fill="#ffffff" stroke={P.blue} strokeWidth={1.8} />
                  <text x={370} y={212} fontSize={15} textAnchor="middle" fontWeight={700} fill={P.blue}>
                    modelo: ŷ*
                  </text>
                  <line x1={370} y1={114} x2={370} y2={176} stroke={P.muted} strokeWidth={1.6} markerEnd="url(#f05-arrow)" />
                  <text x={378} y={150} fontSize={12} fill={P.muted}>
                    regresión
                  </text>
                  <g opacity={beat >= 1 ? 1 : 0.25}>
                    <rect x={40} y={180} width={140} height={52} rx={10} fill="#fde7c7" stroke={P.orange} strokeWidth={2} />
                    <text x={110} y={212} fontSize={15} textAnchor="middle" fontWeight={700} fill={P.orange}>
                      ŷ = (ŷ*)<Sup>1/λ</Sup>
                    </text>
                    <line x1={296} y1={206} x2={184} y2={206} stroke={P.orange} strokeWidth={1.8} markerEnd="url(#f05-arrow)" />
                    <text x={240} y={198} fontSize={12} textAnchor="middle" fill={P.orange}>
                      deshacer
                    </text>
                  </g>
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; leer un modelo logarítmico">Coeficientes con logaritmos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con λ = 0 el modelo es lineal en ln y. Si un regresor x sube una unidad y lo demás no cambia:</p>
                    <Formula tex={r`\ln y' - \ln y = b_1 \;\Rightarrow\; \tfrac{y'}{y} = e^{b_1}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Para un coeficiente pequeño, ln(1 + x) ≈ x, así que las ventas suben un tanto por uno b₁. Con b₁ = 0,05, suben un 5 % (exacto:
                      5,13 %).
                    </p>
                    <Formula tex={r`\tfrac{y' - y}{y} \approx \ln \tfrac{y'}{y} = b_1`} />
                    <Note tone="blue">En un modelo logarítmico cada coeficiente es un tanto por ciento de cambio, no unidades.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un coeficiente logarítmico como tanto por ciento">
                  {[0, 1, 2, 3, 4].map((k) => {
                    const v = 100 * 1.05 ** k;
                    const h = q(v * 1.6);
                    return (
                      <g key={k} opacity={beat >= 1 || k < 2 ? 1 : 0.3}>
                        <rect x={60 + k * 80} y={q(270 - h)} width={50} height={h} fill="#cfe3f7" stroke={P.blue} />
                        <text x={85 + k * 80} y={q(262 - h)} fontSize={12} textAnchor="middle" fill={P.ink}>
                          {Math.round(v * 10) / 10}
                        </text>
                        <text x={85 + k * 80} y={290} fontSize={12} textAnchor="middle" fill={P.muted}>
                          {`x = ${k}`}
                        </text>
                      </g>
                    );
                  })}
                  <text x={240} y={314} fontSize={12.5} textAnchor="middle" fill={P.blue}>
                    Cada unidad más de x multiplica las ventas por 1,05.
                  </text>
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: regresión transformada</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: la serie, el λ elegido y la salida de la regresión hecha con y*.</p>
                <p className="nb-caption">Todos los cálculos intermedios con cuatro decimales.</p>
              </div>
              <WorkedSteps
                id="pcp1-05-calculo"
                steps={[
                  { tex: r`y^* = y^{\lambda} \text{ o } \ln y`, reason: "Columna nueva con la serie transformada." },
                  { tex: r`y^* = b_0 + b_1 T_1 + b_2 T_2 + b_3 T_3 + b_4\,t`, reason: "Regresión con y* como variable dependiente." },
                  { tex: r`\hat{y}^* = b_0 + b_j + b_4\,t`, reason: "Se sustituyen el periodo y la temporada." },
                  { tex: r`\hat{y} = (\hat{y}^*)^{1/\lambda} \text{ o } e^{\hat{y}^*}`, reason: "Se deshace la transformación." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
