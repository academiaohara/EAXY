"use client";

import { hsub } from "../svg-sub";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { fmt } from "./capchart";
import { mrpCost } from "./mrp";
import { LEVEL4, MrpTable } from "./mrptable";
import { L4_C, L4_COST, L4_C_INPUT, L4_C_POQ, L4_P, L4_P_INPUT } from "./tema4-datos";
import { M04_DOUBTS } from "./tema4-dudas";

/** Planificación de la Producción; Tema 6; 4. MRP en varios niveles y coste de la lotificación. */

const r = String.raw;
const L4L_COST = mrpCost(L4_C, L4_COST.cl, L4_COST.ch);
const POQ_COST = mrpCost(L4_C_POQ, L4_COST.cl, L4_COST.ch);
const EXTRA = POQ_COST.stock - L4L_COST.stock;

export default function M04Niveles() {
  const pages: NotebookPage[] = [
    { title: "Tablas en cascada", beats: 3, tutor: { doubts: M04_DOUBTS[0] } },
    { title: "¿Compensa juntar pedidos?", beats: 2, tutor: { doubts: M04_DOUBTS[1] } },
    { title: "Cómo se calcula: MRP completo", tutor: { doubts: M04_DOUBTS[2] } },
  ];

  return (
    <Notebook lessonId="pcp4-04" title="MRP en varios niveles" level={LEVEL4} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; los lanzamientos bajan">Tablas en cascada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      P se calcula primero: sus brutas son el MPS. Con {L4_P_INPUT.ex0} en existencias y suministro de {L4_P_INPUT.lt} periodo, lanza{" "}
                      {L4_P.lp.filter(Boolean).join("; ")}.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada P lleva 2 C. Las brutas de C son los lanzamientos de P por 2, en el mismo periodo.</p>
                    <Formula tex={r`NB_C = 2 \cdot LP_P`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      C tarda {L4_C_INPUT.lt} periodos y guarda {L4_C_INPUT.ss} de seguridad: lanza {L4_C.lp.filter(Boolean).join(" y ")} en los periodos 1 y 3.
                    </p>
                    <Note tone="blue">Un lote grande arriba se convierte en una bruta grande abajo: la lotificación de los padres pesa en los hijos.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla MRP de P y, debajo, la de su componente C">
                  <MrpTable x={10} y={18} w={460} title="P" nb={L4_P_INPUT.nb} row={L4_P} ex0={L4_P_INPUT.ex0} rh={19} hiRow={beat === 1 ? "LP" : undefined} />
                  {beat >= 1 && (
                    <MrpTable
                      x={10}
                      y={182}
                      w={460}
                      title="C (×2)"
                      nb={L4_C_INPUT.nb}
                      row={L4_C}
                      ex0={L4_C_INPUT.ex0}
                      rh={19}
                      show={beat >= 2 ? ["NB", "PP", "NN", "RP", "LP", "EX"] : ["NB"]}
                      hiRow={beat === 1 ? "NB" : undefined}
                    />
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lanzamientos frente a posesión">¿Compensa juntar pedidos?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con <M tex={r`c_L = ${L4_COST.cl}`} /> € y <M tex={r`c_h = ${fmt(L4_COST.ch).replace(",", "{,}")}`} /> € se prueba a juntar los
                      dos pedidos de C en uno.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Se ahorra un lanzamiento ({L4_COST.cl} €), pero las 50 unidades adelantadas se guardan 2 periodos: {EXTRA} unidades·periodo ·{" "}
                      {fmt(L4_COST.ch)} = {fmt(EXTRA * L4_COST.ch)} €.
                    </p>
                    <Note tone="green">Juntar ahorra {fmt(L4L_COST.total - POQ_COST.total)} €.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla MRP de C con un solo lote">
                  <MrpTable x={10} y={40} w={460} title={beat >= 1 ? "C con un solo lote" : "C lote a lote"} nb={L4_C_INPUT.nb} row={beat >= 1 ? L4_C_POQ : L4_C} ex0={L4_C_INPUT.ex0} rh={24} hiRow={beat >= 1 ? "EX" : undefined} />
                  <text x={10} y={250} fontSize={12.5} fill={P.ink}>
                    {hsub(beat >= 1
                      ? `1 · ${L4_COST.cl} + ${fmt(L4_COST.ch)} · ${POQ_COST.stock} = ${fmt(POQ_COST.total)} €`
                      : `2 · ${L4_COST.cl} + ${fmt(L4_COST.ch)} · ${L4L_COST.stock} = ${fmt(L4L_COST.total)} €`)}
                  </text>
                  <text x={10} y={272} fontSize={11} fill={P.muted}>
                    {hsub("lanzamientos · cL + ch · suma de existencias")}
                  </text>
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: MRP completo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: BOM, MPS, fichas de cada artículo y demanda externa. Se piden las tablas, los lanzamientos y, a veces, el coste.</p>
                <p className="nb-caption">Para comparar dos lotificaciones basta mirar la diferencia: lanzamientos ahorrados frente a unidades·periodo de más.</p>
              </div>
              <WorkedSteps
                id="pcp4-04-calculo"
                steps={[
                  { tex: r`\text{orden por nivel más bajo}`, reason: "Primero los productos finales, después cada componente." },
                  { tex: r`NB_h = \sum n \cdot LP_{\text{padre}} + D_h`, reason: "Brutas de cada hijo con los lanzamientos de sus padres." },
                  { tex: r`\text{tabla MRP con su lote}`, reason: "Netas, recepciones, lanzamientos y existencias de cada artículo." },
                  { tex: r`\Delta\text{coste} = \Delta n \cdot c_L + c_h \cdot \Delta \text{stock}`, reason: "Ahorro o sobrecoste de una lotificación frente a otra." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
