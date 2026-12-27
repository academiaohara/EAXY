"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { LEVEL3, OptionTree, PlanTable } from "./mpstable";
import { L4, L4_COMMON, L4_COMMON_ATP, L4_OPT, L4_OPT_FORECAST } from "./tema3-datos";
import { A04_DOUBTS } from "./tema3-dudas";

/** Planificación de la Producción; Tema 4; 4. MPS de dos niveles en montaje a pedido. */

const r = String.raw;
const GROUPS = [
  { name: "Comunes", options: [] },
  { name: "Cabecero", options: [{ name: "Tipo 1", share: 0.7 }, { name: "Tipo 2", share: 0.3 }] },
  { name: "Patas", options: [{ name: "Tipo 1", share: 0.5 }, { name: "Tipo 2", share: 0.3 }, { name: "Tipo 3", share: 0.2 }] },
  { name: "Motor", options: [{ name: "Con motor", share: 0.4 }] },
];
const unsold = L4.forecast.map((f, t) => Math.max(0, f - L4.firm[t]!));

export default function A04DosNiveles() {
  const pages: NotebookPage[] = [
    { title: "Partes comunes y opciones", beats: 2, tutor: { doubts: A04_DOUBTS[0] } },
    { title: "Primer nivel: partes comunes", beats: 2, tutor: { doubts: A04_DOUBTS[1] } },
    { title: "Segundo nivel: una opción", beats: 3, tutor: { doubts: A04_DOUBTS[2] } },
    { title: "Cómo se calcula: MPS de dos niveles", tutor: { doubts: A04_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp3-04" title="MPS de dos niveles" level={LEVEL3} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; muchos productos, pocos módulos">Partes comunes y opciones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En <strong>montaje a pedido</strong> (AtO) se combinan módulos: cada cama lleva las partes comunes, un cabecero, unas patas… Programar
                      cada combinación sería imposible.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se programan dos niveles: las <strong>partes comunes</strong>, con la previsión del producto, y cada <strong>opción</strong>, con el
                      porcentaje de camas que la llevan.
                    </p>
                    <Note tone="blue">El 30 % de las camas llevan el cabecero tipo 2.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de un producto con partes comunes y opciones con su porcentaje">
                  <OptionTree x={10} y={40} w={460} groups={GROUPS} highlight={beat >= 1 ? [1, 1] : undefined} />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; como un MPS normal">Primer nivel: partes comunes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las partes comunes se programan como cualquier producto: demanda con pedidos y previsión, DTF de {L4.dtf} semanas y lotes de{" "}
                      {L4.lot.q}.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Lo que importa para el segundo nivel es lo que <strong>aún no está vendido</strong>: previsión menos pedidos, fuera de la barrera.
                    </p>
                    <Formula tex={r`\text{prev}_t - PF_t:\ ${unsold.slice(L4.dtf).join(";\\ ")}`} />
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="MPS y ATP de las partes comunes">
                  <PlanTable
                    x={20}
                    y={60}
                    rh={28}
                    dtf={L4.dtf}
                    hiRow={beat >= 1 ? 1 : undefined}
                    rows={[
                      { label: "Previsión", values: L4.forecast, tone: "data" },
                      { label: "Pedidos", values: L4.firm, tone: "data" },
                      { label: "Inventario", values: L4_COMMON.inv, start: L4.i0, zero: true },
                      { label: "MPS", values: L4_COMMON.mps },
                      { label: "ATP", values: L4_COMMON_ATP.atp, tone: "atp", zero: true },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; un porcentaje de lo no vendido">Segundo nivel: una opción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La previsión de la opción es su porcentaje de lo que falta por vender del producto, redondeado hacia arriba:</p>
                    <Formula tex={r`D^{op}_t = \lceil 0{,}3 \cdot (\text{prev}_t - PF_t) \rceil`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Dentro de la barrera es 0: ya no se venderá nada nuevo. Lo vendido de la opción son sus propios pedidos en firme, y la opción debe cubrir
                      las dos cosas:
                    </p>
                    <Formula tex={r`I_t = I_{t-1} + MPS_t - (D^{op}_t + PF^{op}_t)`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con lotes de {L4.optLot.q}, el MPS del cabecero tipo 2 queda {L4_OPT.mps.map((v) => v || "–").join("; ")}.</p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="MPS de la opción con su previsión calculada">
                  <PlanTable
                    x={20}
                    y={60}
                    rh={28}
                    dtf={L4.dtf}
                    upTo={beat >= 2 ? Infinity : 0}
                    rows={[
                      { label: "Previsión op.", values: beat >= 1 ? L4_OPT_FORECAST : L4_OPT_FORECAST.map((v, t) => (t < L4.dtf ? null : v)), tone: "data", zero: beat >= 1 },
                      { label: "Pedidos op.", values: L4.optFirm, tone: "data" },
                      { label: "Inventario", values: L4_OPT.inv, start: L4.optI0, zero: true },
                      { label: "MPS", values: L4_OPT.mps },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: MPS de dos niveles</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: previsión y pedidos del producto, porcentaje de la opción, sus pedidos, inventarios, lotes y DTF.</p>
                <p className="nb-caption">El ATP de las partes comunes se calcula igual que en un MPS normal.</p>
              </div>
              <WorkedSteps
                id="pcp3-04-calculo"
                steps={[
                  { tex: r`\text{comunes}:\ D_t = \max(\text{prev}_t;\ PF_t)`, reason: "Primer nivel con su DTF, inventario, MPS y ATP." },
                  { tex: r`D^{op}_t = \lceil \% \cdot (\text{prev}_t - PF_t) \rceil`, reason: "Previsión de la opción; 0 dentro de la barrera." },
                  { tex: r`I_t = I_{t-1} + MPS_t - (D^{op}_t + PF^{op}_t)`, reason: "La opción cubre su previsión y sus pedidos." },
                  { tex: r`MPS_t = \text{lote}(D^{op}_t + PF^{op}_t - I_{t-1})`, reason: "Cuando el inventario de la opción no llega." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
