"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { LEVEL4, MrpTable, type MrpRowKey } from "./mrptable";
import { L2_INPUT, L2_LATE_INPUT, L2_LATE_ROW, L2_ROW } from "./tema4-datos";
import { M02_DOUBTS } from "./tema4-dudas";

/** Planificación de la Producción; Tema 6; 2. La tabla del MRP de un artículo. */

const r = String.raw;
const ROWS: { key: MrpRowKey; text: string }[] = [
  { key: "NB", text: "Necesidades brutas: lo que hay que entregar en el periodo (MPS o explosión)." },
  { key: "PP", text: "Pedidos pendientes: recepciones ya lanzadas que llegan ese periodo." },
  { key: "NN", text: "Necesidades netas: lo que falta, contando existencias, pendientes y stock de seguridad." },
  { key: "RP", text: "Recepción prevista: la neta corregida con el tipo de lote." },
  { key: "LP", text: "Lanzamiento: la recepción adelantada el tiempo de suministro." },
  { key: "EX", text: "Existencias al final del periodo." },
];

export default function M02Tabla() {
  const pages: NotebookPage[] = [
    { title: "Las filas de la tabla", beats: 2, tutor: { doubts: M02_DOUBTS[0] } },
    { title: "Netas y existencias, periodo a periodo", beats: 7, tutor: { doubts: M02_DOUBTS[1] } },
    { title: "Pedidos atrasados", beats: 2, tutor: { doubts: M02_DOUBTS[2] } },
    { title: "Cómo se calcula: tabla MRP", tutor: { doubts: M02_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp4-02" title="La tabla del MRP" level={LEVEL4} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; seis filas por artículo">Las filas de la tabla</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cada artículo tiene su ficha: nivel, stock de seguridad (SS), tiempo de suministro (TS), tipo de lote, existencias iniciales (EX₀) y pedidos
                      pendientes. Con ella se rellena una tabla por periodos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <ul>
                      {ROWS.map((row) => (
                        <li key={row.key}>
                          <strong>{row.key}</strong>; {row.text}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla MRP vacía con sus seis filas">
                  <MrpTable x={20} y={60} w={440} nb={L2_INPUT.nb} pp={L2_INPUT.pp} row={L2_ROW} ex0={L2_INPUT.ex0} show={beat >= 1 ? ["NB", "PP"] : []} rh={26} />
                  <text x={20} y={30} fontSize={12} fill={P.muted}>
                    {`SS = ${L2_INPUT.ss}; TS = ${L2_INPUT.lt}; lote a lote; existencias iniciales ${L2_INPUT.ex0}`}
                  </text>
                </svg>
              </div>
            </>
          );
        if (page === 1) {
          const t = Math.max(0, beat - 1);
          return (
            <>
              <PageHeading eyebrow="Explicar; dos fórmulas que se repiten">Netas y existencias, periodo a periodo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las netas comparan lo que se necesita (brutas más seguridad) con lo que ya se tiene (pendientes más existencias del periodo anterior):</p>
                    <Formula tex={r`NN_t = NB_t + SS - (PP_t + EX_{t-1})`} />
                    <p className="nb-caption">Si sale negativa, la neta es 0.</p>
                    <Formula tex={r`EX_t = EX_{t-1} + PP_t + RP_t - NB_t`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Periodo {t + 1}: NN = {L2_ROW.nn[t]}; EX = {L2_ROW.ex[t]}.
                      {L2_ROW.rp[t] ? ` Se recibe ${L2_ROW.rp[t]} y se lanza ${L2_INPUT.lt} periodos antes.` : " No hace falta pedir."}
                    </p>
                    <Note tone="blue">Con lote a lote, cuando se pide, las existencias quedan justo en el stock de seguridad.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla MRP rellenada periodo a periodo">
                  <MrpTable x={20} y={60} w={440} nb={L2_INPUT.nb} pp={L2_INPUT.pp} row={L2_ROW} ex0={L2_INPUT.ex0} upTo={beat >= 1 ? t + 1 : 0} lt={L2_INPUT.lt} show={["NB", "PP", "NN", "RP", "LP", "EX"]} hiCol={beat >= 1 ? t : undefined} rh={26} />
                  <text x={20} y={30} fontSize={12} fill={P.muted}>
                    {`SS = ${L2_INPUT.ss}; TS = ${L2_INPUT.lt}; lote a lote; existencias iniciales ${L2_INPUT.ex0}`}
                  </text>
                </svg>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando no da tiempo">Pedidos atrasados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El lanzamiento va <strong>TS periodos antes</strong> que la recepción. Si la recepción cae en los primeros periodos, el lanzamiento tendría
                      que haber sido antes del periodo 1.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con 10 de existencias y sin pedido pendiente, faltan {L2_LATE_ROW.late} unidades que ya no llegan a tiempo: es un <strong>pedido
                      atrasado</strong>.
                    </p>
                    <Note tone="red">Hay que acortar el suministro (urgente), usar el stock de seguridad o mover el MPS.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla MRP con recepciones en los periodos 1 y 2 que no se pueden lanzar a tiempo">
                  <MrpTable x={20} y={60} w={440} nb={L2_LATE_INPUT.nb} row={L2_LATE_ROW} ex0={L2_LATE_INPUT.ex0} hiRow={beat >= 1 ? "LP" : undefined} rh={26} />
                  {beat >= 1 && (
                    <text x={20} y={260} fontSize={12.5} fill={P.red} fontWeight={700}>
                      {`Atrasado: ${L2_LATE_ROW.rp[0]} + ${L2_LATE_ROW.rp[1]} = ${L2_LATE_ROW.late} unidades antes del periodo 1`}
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: tabla MRP</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: brutas, pendientes, EX₀, SS, TS y tipo de lote. Se pide la tabla completa y los lanzamientos.</p>
                <p className="nb-caption">Si el stock inicial está por debajo del de seguridad, la primera neta ya lo repone.</p>
              </div>
              <WorkedSteps
                id="pcp4-02-calculo"
                steps={[
                  { tex: r`NN_t = \max\{0;\ NB_t + SS - (PP_t + EX_{t-1})\}`, reason: "Lo que falta en el periodo t." },
                  { tex: r`RP_t = \text{lote}(NN_t)`, reason: "Se corrige con el tipo de lote (lote a lote, mínimo, agrupado)." },
                  { tex: r`LP_{t - TS} = RP_t`, reason: "Se lanza el tiempo de suministro antes; si cae antes de 1, está atrasado." },
                  { tex: r`EX_t = EX_{t-1} + PP_t + RP_t - NB_t`, reason: "Existencias al final, que pasan al periodo siguiente." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
