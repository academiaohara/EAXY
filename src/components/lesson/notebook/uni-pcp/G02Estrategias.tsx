"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { fmt } from "./capchart";
import { CumChart, LEVEL2, MonthRow, StepButton, StockChart, WorkforceChart } from "./agrchart";
import { hireFire, productionOf } from "./agregado";
import { CH2, L2, L2_AVG_INV, L2_CHASE, L2_CHASE_INV, L2_LEVEL, L2_LEVEL_INV, checkCh2, cumulative, levelInventory } from "./tema2-datos";
import { G02_DOUBTS } from "./tema2-dudas";

/** Planificación de la Producción; Tema 3; 3. Nivelar la plantilla o perseguir la demanda. */

const r = String.raw;
const CUM_D = cumulative(L2.demand);
const MAX = 20000;
const cumProd = (w: number) => cumulative(productionOf(L2.demand.map(() => w), L2.days, L2.rate));
const CHASE_HF = hireFire(L2.w0, L2_CHASE);

type State = { w: number; checked: boolean };
const INITIAL: State = { w: 10, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return Number.isInteger(s.w) && s.w! >= CH2.min && s.w! <= CH2.max ? { w: s.w!, checked: s.checked === true } : INITIAL;
};

export default function G02Estrategias() {
  const [state, setState] = useNotebookState("pcp2-02", INITIAL, validate);
  const result = state.checked ? checkCh2(state.w) : null;
  const solved = result?.ok === true;
  const change = (d: 1 | -1) => setState((s) => ({ w: Math.min(CH2.max, Math.max(CH2.min, s.w + d)), checked: false }));

  const pages: NotebookPage[] = [
    { title: "La demanda acumulada", beats: 2, tutor: { doubts: G02_DOUBTS[0] } },
    { title: "Nivelar sin roturas", beats: 2, tutor: { doubts: G02_DOUBTS[1] } },
    { title: "Perseguir la demanda", beats: 2, tutor: { doubts: G02_DOUBTS[2] } },
    { title: "Cómo se calcula: nivelar y perseguir", tutor: { doubts: G02_DOUBTS[3] } },
    { title: "Reto: la plantilla fija", done: solved, tutor: { doubts: G02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="pcp2-02" title="Nivelar o perseguir la demanda" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la misma plantilla todos los meses">La demanda acumulada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Una familia vende {L2.demand.join("; ")} unidades en seis meses. Cada obrero hace {L2.rate} unidades al día y no hay stock inicial.
                    </p>
                    <p>
                      <strong>Nivelar</strong> es mantener la misma plantilla todo el horizonte. La recta de producción acumulada sube igual cada día.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Repartiendo el total entre todos los días:</p>
                    <Formula tex={r`W = \tfrac{\sum D}{r \cdot \sum \text{días}} = \tfrac{14\,600}{10 \cdot 122} \approx ${fmt(L2_LEVEL.average, 2)}`} />
                    <Note tone="red">Con 12 obreros la recta queda por debajo de la demanda en los meses 3, 4 y 5: faltaría producto.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Demanda acumulada y producción acumulada con 12 obreros">
                  <CumChart x={60} y={30} w={390} h={240} demand={CUM_D} max={MAX} lines={[{ values: cumProd(12), color: P.blue, label: "12 obreros" }]} upTo={beat >= 1 ? 1 : 0} />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cubrir cada mes, no solo el total">Nivelar sin roturas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con 12 obreros el stock baja de 0 en los meses 3, 4 y 5. Para que nunca falte, la producción acumulada tiene que llegar a la demanda
                      acumulada al final de cada mes:
                    </p>
                    <Formula tex={r`W \ge \max_t \tfrac{\sum_{k \le t} D_k}{r \cdot \sum_{k \le t} \text{días}_k}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      El mes que manda es el 4: 11 200/(10 · 82) ≈ 13,66, así que hacen falta {L2_LEVEL.min} obreros. El stock sube en los meses flojos y
                      termina en {L2_LEVEL_INV.at(-1)} unidades.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Stock al final de cada mes con 12 y con 14 obreros">
                  <StockChart
                    x={60}
                    y={40}
                    w={390}
                    h={210}
                    lo={-2000}
                    hi={3000}
                    values={beat >= 1 ? L2_LEVEL_INV : L2_AVG_INV}
                    title={`Stock al final de cada mes con ${beat >= 1 ? L2_LEVEL.min : 12} obreros`}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; la plantilla sigue a la demanda">Perseguir la demanda</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Perseguir</strong> es tener cada mes los obreros justos para lo que se vende, redondeando hacia arriba:
                    </p>
                    <Formula tex={r`W_t = \tfrac{D_t}{r \cdot \text{días}_t} \ \to \text{ hacia arriba}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Partiendo de {L2.w0} obreros, hay que contratar {CHASE_HF.hire.reduce((a, b) => a + b, 0)} y despedir{" "}
                      {CHASE_HF.fire.reduce((a, b) => a + b, 0)} a lo largo del semestre, pero el stock casi no existe.
                    </p>
                    <Note tone="purple">Nivelar acumula stock; perseguir paga cambios de plantilla. Lo normal es un plan mixto entre los dos.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Obreros de cada mes al perseguir la demanda">
                  <WorkforceChart x={70} y={30} w={380} h={200} workers={L2_CHASE} max={18} w0={L2.w0} />
                  {beat >= 1 && (
                    <>
                      <MonthRow x={70} y={270} w={380} label="Contratar" values={CHASE_HF.hire} color={P.green} />
                      <MonthRow x={70} y={290} w={380} label="Despedir" values={CHASE_HF.fire} color={P.red} />
                      <MonthRow x={70} y={310} w={380} label="Stock" values={L2_CHASE_INV} />
                    </>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: nivelar y perseguir</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: demanda y días de cada mes, unidades por obrero y día, stock inicial y plantilla de partida.</p>
                  <p className="nb-caption">Con stock inicial, se resta de la demanda acumulada.</p>
                </div>
                <WorkedSteps
                  id="pcp2-02-calculo"
                  steps={[
                    { tex: r`\text{nivelar}:\ W = \max_t \tfrac{\text{demanda acumulada}_t - I_0}{r \cdot \text{días acumulados}_t}`, reason: "Hacia arriba: ningún mes queda corto." },
                    { tex: r`I_t = I_{t-1} + W \cdot r \cdot \text{días}_t - D_t`, reason: "Stock al final de cada mes." },
                    { tex: r`\text{perseguir}:\ W_t = \tfrac{D_t}{r \cdot \text{días}_t}`, reason: "Hacia arriba, cada mes por separado." },
                    { tex: r`H_t = \max(0;\ W_t - W_{t-1});\ F_t = \max(0;\ W_{t-1} - W_t)`, reason: "Contrataciones y despidos." },
                  ]}
                />
              </div>
            </>
          );
        const inv = levelInventory(state.w);
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la plantilla fija</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Elige la plantilla fija más pequeña con la que nunca falte producto en los seis meses.</p>
                <p className="nb-caption">Cambia los obreros con «−» y «+». Las barras rojas son meses en los que falta producto.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Stock de cada mes con la plantilla elegida">
                <StockChart x={60} y={40} w={390} h={200} lo={-1600} hi={2800} values={inv} title="Stock al final de cada mes" />
                <text x={150} y={309} fontSize={13} textAnchor="end" fill={P.ink}>
                  Plantilla fija
                </text>
                <StepButton cx={180} cy={304} sign={-1} label="Un obrero menos" onPress={() => change(-1)} />
                <text x={215} y={309} fontSize={15} textAnchor="middle" fontWeight={700} fill={P.blue}>
                  {state.w}
                </text>
                <StepButton cx={250} cy={304} sign={1} label="Un obrero más" onPress={() => change(1)} />
                <text x={268} y={309} fontSize={13} fill={P.ink}>
                  obreros
                </text>
              </svg>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
