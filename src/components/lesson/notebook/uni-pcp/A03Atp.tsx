"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { LEVEL3, PlanTable } from "./mpstable";
import { L1, L1_ROW, L3_ATP, L3_ATP_BIG, L3_FIRM, L3_FIRM_BIG } from "./tema3-datos";
import { A03_DOUBTS } from "./tema3-dudas";

/** Planificación de la Producción; Tema 4; 3. Disponible para prometer (ATP). */

const r = String.raw;

export default function A03Atp() {
  const pages: NotebookPage[] = [
    { title: "Lo que se puede prometer", beats: 4, tutor: { doubts: A03_DOUBTS[0] } },
    { title: "Cuando los pedidos superan el MPS", beats: 2, tutor: { doubts: A03_DOUBTS[1] } },
    { title: "Cómo se calcula: ATP", tutor: { doubts: A03_DOUBTS[2] } },
  ];

  return (
    <Notebook lessonId="pcp3-03" title="Disponible para prometer (ATP)" level={LEVEL3} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0) {
          const shown = [0, 1, 3, 4].slice(0, beat === 0 ? 0 : beat === 1 ? 1 : beat === 2 ? 2 : 4);
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que aún no está vendido">Lo que se puede prometer</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cuando llama un cliente, ventas necesita saber cuánto puede prometerle y para cuándo. Es el <strong>ATP</strong> (available to
                      promise): lo que se fabrica menos lo que ya está vendido.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En el periodo 1 cuenta también el inventario inicial. Se restan los pedidos hasta el siguiente MPS:</p>
                    <Formula tex={r`ATP_1 = I_0 + MPS_1 - \textstyle\sum PF`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En cada periodo con MPS, lo mismo sin inventario:</p>
                    <Formula tex={r`ATP_t = MPS_t - \textstyle\sum_{t}^{\text{sig. MPS}-1} PF`} />
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <Note tone="blue">Semana 2: 100 − (40 + 30) = 30. Se pueden prometer 30 más para las semanas 2 o 3.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de pedidos en firme, MPS y ATP">
                  <PlanTable
                    x={20}
                    y={80}
                    rh={30}
                    rows={[
                      { label: "Pedidos", values: L3_FIRM, tone: "data" },
                      { label: "MPS", values: L1_ROW.mps, start: L1.i0, tone: "data" },
                      { label: "ATP", values: L3_ATP.atp.map((v, t) => (shown.includes(t) ? v : null)), tone: "atp", zero: true },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; se tira de lo anterior">Cuando los pedidos superan el MPS</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Entra un pedido de 120 para la semana 4. El ATP de la semana 4 sale negativo: {L3_ATP_BIG.raw[3]}. Ese lote no basta y hay que usar
                      unidades fabricadas antes.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se corrige de atrás adelante: el negativo se resta del ATP anterior, que baja de {L3_ATP_BIG.raw[1]} a {L3_ATP_BIG.atp[1]}, y el de la
                      semana 4 queda en 0.
                    </p>
                    <Note tone="red">Si no hay ATP anterior suficiente, el pedido no se puede servir con este MPS.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="ATP negativo y su corrección con el ATP anterior">
                  <PlanTable
                    x={20}
                    y={80}
                    rh={30}
                    hiCol={beat >= 1 ? 1 : 3}
                    rows={[
                      { label: "Pedidos", values: L3_FIRM_BIG, tone: "data" },
                      { label: "MPS", values: L1_ROW.mps, start: L1.i0, tone: "data" },
                      { label: "ATP", values: L3_ATP_BIG.raw, tone: "atp", zero: true, bad: [3] },
                      { label: "Corregido", values: beat >= 1 ? L3_ATP_BIG.atp : L3_ATP_BIG.atp.map(() => null), tone: "atp", zero: true },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: ATP</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: inventario inicial, MPS y pedidos en firme. Se pide el ATP de cada periodo con MPS (y del primero).</p>
                <p className="nb-caption">El ATP usa solo pedidos en firme, nunca la previsión.</p>
              </div>
              <WorkedSteps
                id="pcp3-03-calculo"
                steps={[
                  { tex: r`ATP_1 = I_0 + MPS_1 - \textstyle\sum PF`, reason: "Pedidos desde el 1 hasta el periodo antes del siguiente MPS." },
                  { tex: r`ATP_t = MPS_t - \textstyle\sum PF`, reason: "En cada periodo con MPS, con sus pedidos hasta el siguiente MPS." },
                  { tex: r`ATP_t < 0 \Rightarrow ATP_{\text{ant}} \mathrel{-}= |ATP_t|`, reason: "Un negativo se cubre con el ATP anterior, de atrás adelante." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
