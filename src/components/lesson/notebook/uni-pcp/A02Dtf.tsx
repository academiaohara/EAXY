"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { LEVEL3, PlanTable } from "./mpstable";
import { CH, CH_DEMAND, L2, L2_DEMAND, L2_NO_DTF, L2_ROW, chInventory, checkCh } from "./tema3-datos";
import { A02_DOUBTS } from "./tema3-dudas";

/** Planificación de la Producción; Tema 4; 2. Pedidos en firme y barrera de demanda (DTF). */

const r = String.raw;

type State = { lots: number[]; checked: boolean };
const INITIAL: State = { lots: CH.forecast.map(() => 0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.lots) && s.lots.length === CH.forecast.length && s.lots.every((v) => Number.isInteger(v) && v >= 0 && v <= CH.max);
  return ok ? { lots: s.lots!, checked: s.checked === true } : INITIAL;
};

export default function A02Dtf() {
  const [state, setState] = useNotebookState("pcp3-02", INITIAL, validate);
  const result = state.checked ? checkCh(state.lots) : null;
  const solved = result?.ok === true;
  const inv = chInventory(state.lots);

  const pages: NotebookPage[] = [
    { title: "Previsión y pedidos en firme", beats: 2, tutor: { doubts: A02_DOUBTS[0] } },
    { title: "La barrera de demanda (DTF)", beats: 3, tutor: { doubts: A02_DOUBTS[1] } },
    { title: "Cómo se calcula: demanda del MPS", tutor: { doubts: A02_DOUBTS[2] } },
    { title: "Reto: construye el MPS", done: solved, tutor: { doubts: A02_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp3-02" title="Pedidos en firme y DTF" level={LEVEL3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo previsto y lo ya vendido">Previsión y pedidos en firme</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Además de la previsión hay <strong>pedidos en firme</strong>: lo que los clientes ya han comprometido. Si en una semana superan la
                      previsión, la previsión se ha quedado corta.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por eso la demanda que usa el MPS es la mayor de las dos:</p>
                    <Formula tex={r`D_t = \max(\text{previsión}_t;\ PF_t)`} />
                    <Note tone="blue">En la semana 4 se han vendido 65, más que los 60 previstos: cuenta 65.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Previsión, pedidos en firme y demanda del MPS">
                  <PlanTable
                    x={20}
                    y={80}
                    rh={30}
                    hiCol={beat >= 1 ? 3 : undefined}
                    rows={[
                      { label: "Previsión", values: L2.forecast, tone: "data" },
                      { label: "Pedidos", values: L2.firm, tone: "data" },
                      { label: "Demanda", values: beat >= 1 ? L2_NO_DTF : L2_NO_DTF.map(() => null) },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo cercano ya no cambia">La barrera de demanda (DTF)</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las primeras semanas del plan están congeladas: ya no se aceptan pedidos nuevos ni cambios. Su final es la{" "}
                      <strong>barrera de demanda</strong> (DTF, demand time fence).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dentro de la barrera, lo que falta por vender de la previsión ya no se venderá: solo cuentan los pedidos.</p>
                    <Formula tex={r`D_t = PF_t \ (t \le DTF);\qquad D_t = \max(\text{prev}_t;\ PF_t) \ (t > DTF)`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Con <M tex="DTF = 2" /> la semana 2 cuenta {L2_DEMAND[1]} y no {L2_NO_DTF[1]}. Con {L2.i0} en stock y lotes de {L2.lot.q}, el MPS
                      queda {L2_ROW.mps.map((v) => v || "–").join("; ")}.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla con la barrera de demanda tras la semana 2">
                  <PlanTable
                    x={20}
                    y={60}
                    rh={30}
                    dtf={beat >= 0 ? L2.dtf : undefined}
                    hiCol={beat === 1 ? 1 : undefined}
                    upTo={beat >= 2 ? Infinity : 0}
                    rows={[
                      { label: "Previsión", values: L2.forecast, tone: "data" },
                      { label: "Pedidos", values: L2.firm, tone: "data" },
                      { label: "Demanda", values: beat >= 1 ? L2_DEMAND : L2_DEMAND.map(() => null), tone: "data" },
                      { label: "Inventario", values: L2_ROW.inv, start: L2.i0, zero: true },
                      { label: "MPS", values: L2_ROW.mps },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: demanda del MPS</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: previsión, pedidos en firme y DTF. Con la demanda se calcula el MPS como en la lección anterior.</p>
                  <p className="nb-caption">Sin DTF, se usa el máximo en todas las semanas.</p>
                </div>
                <WorkedSteps
                  id="pcp3-02-calculo"
                  steps={[
                    { tex: r`t \le DTF:\ D_t = PF_t`, reason: "Dentro de la barrera solo cuenta lo vendido." },
                    { tex: r`t > DTF:\ D_t = \max(\text{prev}_t;\ PF_t)`, reason: "Fuera, la previsión o lo vendido si ya la supera." },
                    { tex: r`MPS_t = \text{lote}(D_t - I_{t-1})`, reason: "Cuando el inventario no llega." },
                    { tex: r`I_t = I_{t-1} + MPS_t - D_t`, reason: "Inventario proyectado." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: construye el MPS</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Con <M tex={`DTF = ${CH.dtf}`} />, {CH.i0} en stock y lotes de {CH.lot}, pon los lotes del MPS para que el inventario nunca baje de 0 sin
                  fabricar antes de tiempo.
                </p>
                <p className="nb-caption">Pulsa una celda del MPS para sumar un lote; a la tercera vuelve a 0.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla del MPS con celdas que se pueden pulsar">
                <PlanTable
                  x={20}
                  y={60}
                  rh={30}
                  dtf={CH.dtf}
                  rows={[
                    { label: "Previsión", values: CH.forecast, tone: "data" },
                    { label: "Pedidos", values: CH.firm, tone: "data" },
                    { label: "Demanda", values: CH_DEMAND },
                    { label: "Inventario", values: inv, start: CH.i0, zero: true, bad: inv.flatMap((v, t) => (v < 0 ? [t] : [])) },
                    { label: "MPS", values: state.lots.map((l) => l * CH.lot), tone: "atp" },
                  ]}
                  onCell={(row, t) => {
                    if (row !== 4) return;
                    setState((s) => ({ lots: s.lots.map((l, k) => (k === t ? (l + 1) % (CH.max + 1) : l)), checked: false }));
                  }}
                  cellLabel={(row, t) => (row === 4 ? `Lotes del MPS en la semana ${t + 1}` : "")}
                />
                <text x={20} y={290} fontSize={11.5} fill={P.muted}>
                  Rojo: inventario por debajo de 0
                </text>
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
