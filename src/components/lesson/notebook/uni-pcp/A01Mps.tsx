"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { LEVEL3, PlanTable } from "./mpstable";
import { L1, L1_LT_ROW, L1_ROW } from "./tema3-datos";
import { A01_DOUBTS } from "./tema3-dudas";

/** Planificación de la Producción; Tema 4; 1. El programa maestro (MPS). */

const r = String.raw;
const LEVELS = [
  { name: "Plan agregado", text: "familias; meses" },
  { name: "MPS", text: "productos; semanas" },
  { name: "MRP", text: "componentes; semanas" },
];
const ENVIRONMENTS = [
  { name: "Contra almacén (MtS)", text: "se programan los productos finales" },
  { name: "Montaje a pedido (AtO)", text: "se programan módulos y opciones" },
  { name: "Contra pedido (MtO)", text: "se programan los pedidos (la cartera)" },
];

export default function A01Mps() {
  const pages: NotebookPage[] = [
    { title: "Qué es el programa maestro", beats: 2, tutor: { doubts: A01_DOUBTS[0] } },
    { title: "Inventario proyectado y MPS", beats: 7, tutor: { doubts: A01_DOUBTS[1] } },
    { title: "Cuando fabricar lleva tiempo", beats: 2, tutor: { doubts: A01_DOUBTS[2] } },
    { title: "Cómo se calcula: MPS", tutor: { doubts: A01_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp3-01" title="El programa maestro" level={LEVEL3} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué, cuánto y cuándo">Qué es el programa maestro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El <strong>programa maestro de producción</strong> (MPS) dice cuántas unidades de cada producto final se terminan en cada periodo,
                      normalmente semanas.
                    </p>
                    <p>Baja el plan agregado (familias, meses) a productos concretos, y es el dato de partida del MRP.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Lo que se programa depende de cómo se sirve al cliente:</p>
                    <Note tone="blue">Contra almacén, productos; montaje a pedido, módulos y opciones; contra pedido, la cartera de pedidos.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Del plan agregado al MPS y al MRP, y los tres entornos de producción">
                  {LEVELS.map((l, k) => (
                    <g key={l.name}>
                      <rect x={30 + k * 150} y={30} width={120} height={50} rx={6} fill={k === 1 ? "#fde7c7" : "#bfe6e6"} stroke={k === 1 ? P.orange : P.ink} strokeWidth={k === 1 ? 2 : 1.2} />
                      <text x={90 + k * 150} y={52} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.ink}>
                        {l.name}
                      </text>
                      <text x={90 + k * 150} y={70} textAnchor="middle" fontSize={11} fill={P.muted}>
                        {l.text}
                      </text>
                      {k < 2 && <path d={`M${152 + k * 150} 55 h24 l-6 -5 m6 5 l-6 5`} fill="none" stroke={P.ink} strokeWidth={1.4} />}
                    </g>
                  ))}
                  {beat >= 1 &&
                    ENVIRONMENTS.map((e, k) => (
                      <g key={e.name}>
                        <rect x={60} y={130 + k * 56} width={360} height={42} rx={6} fill="#ffffff" stroke={P.muted} />
                        <text x={76} y={148 + k * 56} fontSize={13} fontWeight={700} fill={P.ink}>
                          {e.name}
                        </text>
                        <text x={76} y={164 + k * 56} fontSize={12} fill={P.muted}>
                          {e.text}
                        </text>
                      </g>
                    ))}
                </svg>
              </div>
            </>
          );
        if (page === 1) {
          const t = Math.max(0, beat - 1);
          return (
            <>
              <PageHeading eyebrow="Explicar; que nunca falte">Inventario proyectado y MPS</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El MPS se calcula para que el inventario proyectado no baje nunca de 0. En cada semana:</p>
                    <Formula tex={r`I_t = I_{t-1} + MPS_t - D_t`} />
                    <p>
                      Si lo que queda (<M tex={r`I_{t-1}`} />) no cubre la demanda, se fabrica lo que falta, redondeado al lote.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Semana {t + 1}: quedan {t === 0 ? L1.i0 : L1_ROW.inv[t - 1]} y se piden {L1.demand[t]}.{" "}
                      {L1_ROW.mps[t] ? `No llega: se fabrica un lote de ${L1_ROW.mps[t]}.` : "Llega: no se fabrica."} Quedan {L1_ROW.inv[t]}.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de previsión, inventario proyectado y MPS semana a semana">
                  <text x={20} y={40} fontSize={12} fill={P.muted}>
                    {`Lotes de ${L1.lot.q}; inventario inicial ${L1.i0}`}
                  </text>
                  <PlanTable
                    x={20}
                    y={80}
                    rh={30}
                    upTo={beat >= 1 ? t + 1 : 0}
                    hiCol={beat >= 1 ? t : undefined}
                    rows={[
                      { label: "Previsión", values: L1.demand, tone: "data" },
                      { label: "Inventario", values: L1_ROW.inv, start: L1.i0, zero: true },
                      { label: "MPS", values: L1_ROW.mps },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; empezar antes para terminar a tiempo">Cuando fabricar lleva tiempo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El MPS es lo que se <strong>termina</strong> en cada semana. Si fabricar un lote dura una semana, hay que empezarlo la semana anterior.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se calcula igual y después se adelanta cada lote el tiempo de fabricación. El inventario no cambia.</p>
                    <Note tone="purple">Es el mismo desfase que el lanzamiento del MRP.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="MPS terminado y lotes empezados una semana antes">
                  <PlanTable
                    x={20}
                    y={70}
                    rh={30}
                    hiRow={beat >= 1 ? 3 : undefined}
                    rows={[
                      { label: "Previsión", values: L1.demand, tone: "data" },
                      { label: "Inventario", values: L1_LT_ROW.inv, start: L1.i0, zero: true },
                      { label: "Se termina", values: L1_LT_ROW.mps },
                      { label: "Se empieza", values: beat >= 1 ? L1_LT_ROW.start : L1_LT_ROW.start.map(() => null) },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: MPS</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: demanda de cada periodo, inventario inicial y lote. Se piden el inventario proyectado y el MPS.</p>
                <p className="nb-caption">«En lotes de 100» son múltiplos de 100; «lote mínimo de 60» es cualquier cantidad desde 60.</p>
              </div>
              <WorkedSteps
                id="pcp3-01-calculo"
                steps={[
                  { tex: r`\text{falta} = D_t - I_{t-1}`, reason: "Lo que no cubre el inventario que queda." },
                  { tex: r`MPS_t = \text{lote}(\text{falta}) \text{ si falta} > 0`, reason: "Múltiplo del lote o, como poco, el mínimo; si no falta nada, 0." },
                  { tex: r`I_t = I_{t-1} + MPS_t - D_t`, reason: "Inventario proyectado al final del periodo." },
                  { tex: r`\text{empezar} = MPS_t \text{ en } t - TS`, reason: "Si fabricar lleva tiempo, se empieza antes." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
