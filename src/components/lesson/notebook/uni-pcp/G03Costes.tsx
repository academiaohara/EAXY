"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { SplitBar } from "./capchart";
import { LEVEL2, MonthRow, WorkforceChart } from "./agrchart";
import { CH3, L2, L2_CHASE, L2_LEVEL, L3, L3_CHASE_COST, L3_LEVEL_COST, checkCh3, mixedPlan } from "./tema2-datos";
import { G03_DOUBTS } from "./tema2-dudas";

/** Planificación de la Producción; Tema 3; 4. El coste de un plan y el plan mixto. */

const r = String.raw;
const eur = (v: number) => `${v.toLocaleString("es-ES")} €`;
const COLORS = { wages: "#a9cbef", hiring: "#b9e0c2", firing: "#f4b7b2", holding: "#f6e39a" } as const;
const PARTS = [
  { key: "wages", label: "Salarios" },
  { key: "hiring", label: "Contratar" },
  { key: "firing", label: "Despedir" },
  { key: "holding", label: "Stock" },
] as const;
type Cost = typeof L3_LEVEL_COST;

/** Coste de un plan como barra apilada con su total. */
function CostBar({ y, title, cost, scale }: { y: number; title: string; cost: Cost; scale: number }) {
  return (
    <g>
      <text x={30} y={y - 8} fontSize={13} fontWeight={700} fill={P.ink}>
        {title}
      </text>
      <SplitBar x={30} y={y} w={(cost.total / scale) * 360} h={30} total={cost.total} parts={PARTS.map((p) => ({ value: cost[p.key], color: COLORS[p.key] }))} />
      <text x={30 + (cost.total / scale) * 360 + 8} y={y + 20} fontSize={13} fontWeight={700} fill={P.blue}>
        {eur(cost.total)}
      </text>
    </g>
  );
}

type State = { workers: number[]; checked: boolean };
const INITIAL: State = { workers: L2.demand.map(() => L2.w0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.workers) && s.workers.length === L2.demand.length && s.workers.every((v) => Number.isInteger(v) && v >= CH3.min && v <= CH3.max);
  return ok ? { workers: s.workers!, checked: s.checked === true } : INITIAL;
};

export default function G03Costes() {
  const [state, setState] = useNotebookState("pcp2-03", INITIAL, validate);
  const result = state.checked ? checkCh3(state.workers) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Qué cuesta un plan", beats: 2, tutor: { doubts: G03_DOUBTS[0] } },
    { title: "Nivelar frente a perseguir", beats: 2, tutor: { doubts: G03_DOUBTS[1] } },
    { title: "Cómo se calcula: coste del plan", tutor: { doubts: G03_DOUBTS[2] } },
    { title: "Reto: un plan mixto", done: solved, tutor: { doubts: G03_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp2-03" title="El coste de un plan" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cada palanca tiene su precio">Qué cuesta un plan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Para comparar planes se suma lo que cuesta cada uno en todo el horizonte. Con plantilla y stock, los costes son:</p>
                    <Formula tex={r`\text{coste} = c_W \textstyle\sum W_t + c_H \sum H_t`} />
                    <Formula tex={r`+\ c_F \textstyle\sum F_t + c_I \sum I_t`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se usan horas extra, subcontratación o retrasos, se añade un término más por cada uno, con su coste por hora o por unidad.</p>
                    <Note tone="blue">El stock se cobra sobre el de final de cada mes; los salarios, por obrero y mes.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de costes del plan">
                  {[
                    { k: "Salario", v: `${eur(L3.wage)} por obrero y mes`, c: COLORS.wages },
                    { k: "Contratar", v: `${eur(L3.hire)} por obrero`, c: COLORS.hiring },
                    { k: "Despedir", v: `${eur(L3.fire)} por obrero`, c: COLORS.firing },
                    { k: "Mantener stock", v: `${eur(L3.hold)} por unidad y mes`, c: COLORS.holding },
                  ].map((row, k) => (
                    <g key={row.k}>
                      <rect x={40} y={50 + k * 56} width={400} height={44} rx={8} fill={row.c} stroke={P.muted} />
                      <text x={56} y={50 + k * 56 + 27} fontSize={14} fontWeight={700} fill={P.ink}>
                        {row.k}
                      </text>
                      <text x={424} y={50 + k * 56 + 27} fontSize={13.5} textAnchor="end" fill={P.ink}>
                        {row.v}
                      </text>
                    </g>
                  ))}
                  <text x={40} y={290} fontSize={12} fill={P.muted}>
                    {`Al empezar hay ${L2.w0} obreros.`}
                  </text>
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el mismo semestre, dos planes">Nivelar frente a perseguir</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Nivelar con {L2_LEVEL.min} obreros paga más salarios y mucho stock, pero solo contrata a 2 al principio: {eur(L3_LEVEL_COST.total)}.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Perseguir ({L2_CHASE.join("; ")}) ahorra salarios y stock, pero despide a 8 y contrata a 5: {eur(L3_CHASE_COST.total)}.
                    </p>
                    <Note tone="purple">Con estos costes gana perseguir, pero por poco. Un plan mixto puede quedarse con lo mejor de cada uno.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coste de nivelar y de perseguir, por partidas">
                  <CostBar y={70} title={`Nivelar (${L2_LEVEL.min} obreros)`} cost={L3_LEVEL_COST} scale={L3_LEVEL_COST.total} />
                  {beat >= 1 && <CostBar y={160} title="Perseguir" cost={L3_CHASE_COST} scale={L3_LEVEL_COST.total} />}
                  {PARTS.map((p, k) => (
                    <g key={p.key}>
                      <rect x={30 + k * 105} y={250} width={14} height={14} fill={COLORS[p.key]} stroke={P.muted} />
                      <text x={50 + k * 105} y={262} fontSize={12} fill={P.ink}>
                        {p.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: coste del plan</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: plantilla de cada mes, plantilla de partida, stock de cada mes y costes unitarios.</p>
                  <p className="nb-caption">Si el plan deja roturas, se añade su coste por unidad no servida.</p>
                </div>
                <WorkedSteps
                  id="pcp2-03-calculo"
                  steps={[
                    { tex: r`H_t = \max(0;\ W_t - W_{t-1});\ F_t = \max(0;\ W_{t-1} - W_t)`, reason: "Cambios de plantilla, desde la de partida." },
                    { tex: r`I_t = I_{t-1} + W_t \cdot r \cdot \text{días}_t - D_t`, reason: "Stock al final de cada mes." },
                    { tex: r`\text{coste} = c_W \textstyle\sum W_t + c_H \sum H_t + c_F \sum F_t + c_I \sum I_t`, reason: "Cada partida por su coste." },
                    { tex: r`\text{plan elegido} = \min \text{coste}`, reason: "Entre los planes sin roturas." },
                  ]}
                />
              </div>
            </>
          );
        const { inv, cost } = mixedPlan(state.workers);
        const short = inv.some((v) => v < 0);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: un plan mixto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Construye un plan sin roturas que cueste como mucho {eur(CH3.budget)}: menos que nivelar y que perseguir.
                </p>
                <p className="nb-caption">Cambia la plantilla de cada mes con «+» y «−». Debajo ves el stock y el coste.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Plantilla de cada mes con botones para cambiarla">
                <WorkforceChart
                  x={70}
                  y={40}
                  w={390}
                  h={170}
                  workers={state.workers}
                  max={CH3.max}
                  w0={L2.w0}
                  onStep={(t, d) =>
                    setState((s) => ({ workers: s.workers.map((v, k) => (k === t ? Math.min(CH3.max, Math.max(CH3.min, v + d)) : v)), checked: false }))
                  }
                />
                <MonthRow x={70} y={276} w={390} label="Stock" values={inv} />
                <text x={70} y={306} fontSize={13} fontWeight={700} fill={short ? P.red : cost.total <= CH3.budget ? P.green : P.ink}>
                  {short ? `Coste: ${eur(cost.total)}; con roturas no vale` : `Coste: ${eur(cost.total)}`}
                </text>
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
