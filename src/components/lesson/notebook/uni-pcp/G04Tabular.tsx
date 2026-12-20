"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { fmt } from "./capchart";
import { LEVEL2 } from "./agrchart";
import { PlanTable } from "./mpstable";
import { L4, L4_PLAN } from "./tema2-datos";
import { G04_DOUBTS } from "./tema2-dudas";

/** Planificación de la Producción; Tema 3; 5. Método tabular (what-if) con plantilla fija. */

const r = String.raw;
const f2 = (v: readonly number[]) => v.map((x) => fmt(x, 2));

/** Caja de una regla del plan. */
function Rule({ y, title, lines, color, stroke, on }: { y: number; title: string; lines: string[]; color: string; stroke: string; on: boolean }) {
  return (
    <g opacity={on ? 1 : 0.15} style={{ transition: "opacity 300ms" }}>
      <rect x={30} y={y} width={420} height={30 + lines.length * 20} rx={10} fill={color} stroke={stroke} />
      <text x={46} y={y + 21} fontSize={13.5} fontWeight={700} fill={stroke}>
        {title}
      </text>
      {lines.map((l, k) => (
        <text key={l} x={60} y={y + 42 + k * 20} fontSize={12.5} fill={P.ink}>
          {l}
        </text>
      ))}
    </g>
  );
}

export default function G04Tabular() {
  const pages: NotebookPage[] = [
    { title: "Una regla para cada caso", beats: 2, tutor: { doubts: G04_DOUBTS[0] } },
    { title: "Obreros que hacen falta", beats: 3, tutor: { doubts: G04_DOUBTS[1] } },
    { title: "Stock, subcontratación y coste", beats: 3, tutor: { doubts: G04_DOUBTS[2] } },
    { title: "Cómo se calcula: método tabular", tutor: { doubts: G04_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp2-04" title="Método tabular (what-if)" level={LEVEL2} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; probar una regla y ver qué cuesta">Una regla para cada caso</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En el método tabular se fija la plantilla ({L4.workers} obreros) y una regla para cuando falta o sobra gente. Se calcula el plan mes a
                      mes y su coste; luego se prueba otra regla y se comparan.
                    </p>
                    <p>
                      Dos familias: la <strong>A</strong> se puede almacenar ({L4.rateA} uds. por obrero y día) y la <strong>B</strong> no (
                      {L4.rateB} uds. por obrero y día).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="blue">La regla decide qué palanca se usa y con qué límite. Cambiar la regla es cambiar el plan.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reglas del plan cuando faltan o sobran obreros">
                  <Rule
                    y={40}
                    title="Si faltan obreros"
                    color="#f9d0cc"
                    stroke={P.red}
                    on={beat >= 0}
                    lines={[`Subcontratar B, hasta ${L4.maxSub} uds. al mes`, "El resto de B se queda sin servir"]}
                  />
                  <Rule
                    y={160}
                    title="Si sobran obreros"
                    color="#cfe3f7"
                    stroke={P.blue}
                    on={beat >= 1}
                    lines={[`Fabricar A para stock, hasta ${L4.maxStock} uds. al mes`, "El resto del tiempo, mantenimiento"]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; obreros de cada mes">Obreros que hacen falta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>A lo que pide la familia A se le resta el stock fabricado el mes anterior: eso ya está hecho.</p>
                    <Formula tex={r`A^{\text{real}}_t = A_t - S_{t-1}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los obreros necesarios suman lo que pide cada familia a su ritmo, con <em>d</em> los días del mes:</p>
                    <Formula tex={r`W_t = \tfrac{B_t}{${L4.rateB} \, d_t} + \tfrac{A^{\text{real}}_t}{${L4.rateA} \, d_t}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Con {L4.workers} obreros, en los meses 1 y 3 sobran ({fmt(L4_PLAN.need[0]!, 2)}) y en el mes 2 faltan ({fmt(L4_PLAN.need[1]!, 2)}).
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de necesidades y obreros de cada mes">
                  <PlanTable
                    x={20}
                    y={60}
                    rh={32}
                    upTo={beat >= 2 ? 3 : 0}
                    hiRow={beat === 0 ? 3 : beat === 1 ? 4 : undefined}
                    rows={[
                      { label: "Días (d)", values: L4.days, tone: "data" },
                      { label: "Necesita B", values: L4.needB, tone: "data" },
                      { label: "Necesita A", values: L4.needA, tone: "data" },
                      { label: "A real", values: L4_PLAN.realA, tone: "data" },
                      { label: "Obreros", values: f2(L4_PLAN.need), tone: "atp", bad: beat >= 2 ? [1] : [] },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; aplicar la regla">Stock, subcontratación y coste</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si sobran obreros, lo que harían de A va a stock, con el límite:</p>
                    <Formula tex={r`S_t = \min(${L4.maxStock};\ (${L4.workers} - W_t) \cdot ${L4.rateA} \, d_t)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si faltan, lo que dejan de hacer de B se subcontrata hasta {L4.maxSub}, y el resto no se sirve:</p>
                    <Formula tex={r`\text{falta}_t = (W_t - ${L4.workers}) \cdot ${L4.rateB} \, d_t`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Coste: stock {fmt(L4.cost.stock, 2)} € por unidad, subcontratar {fmt(L4.cost.sub, 2)} € y no servir {fmt(L4.cost.short, 2)} €. Total:{" "}
                      {fmt(L4_PLAN.costStock)} + {fmt(L4_PLAN.costSub)} + {fmt(L4_PLAN.costShort)} = {fmt(L4_PLAN.total)} €.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de stock, falta y subcontratación de cada mes">
                  <PlanTable
                    x={20}
                    y={60}
                    rh={32}
                    upTo={3}
                    hiRow={beat === 0 ? 1 : beat === 1 ? 3 : undefined}
                    rows={[
                      { label: "Obreros", values: f2(L4_PLAN.need), tone: "data" },
                      { label: "Stock A", values: L4_PLAN.stock },
                      { label: "Falta B", values: beat >= 1 ? L4_PLAN.lack : [] },
                      { label: "Subcontr.", values: beat >= 1 ? L4_PLAN.sub : [], tone: "atp" },
                      { label: "Sin servir", values: beat >= 1 ? L4_PLAN.lack.map((l, t) => l - L4_PLAN.sub[t]!) : [], bad: beat >= 1 ? [1] : [] },
                    ]}
                  />
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: método tabular</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: días, necesidades de cada familia, ritmo por obrero, plantilla, límites de la regla y costes.</p>
                <p className="nb-caption">Los cálculos se hacen mes a mes, en orden: el stock de un mes cambia el siguiente.</p>
              </div>
              <WorkedSteps
                id="pcp2-04-calculo"
                steps={[
                  { tex: r`A^{\text{real}}_t = A_t - S_{t-1}`, reason: "Restar lo fabricado para stock el mes anterior." },
                  { tex: r`W_t = \tfrac{B_t}{r_B \, d_t} + \tfrac{A^{\text{real}}_t}{r_A \, d_t}`, reason: "Obreros necesarios." },
                  { tex: r`W_t < W:\ S_t = \min(S_{\max};\ (W - W_t) \cdot r_A \, d_t)`, reason: "Sobran obreros: stock con límite." },
                  { tex: r`W_t > W:\ \text{subcontratar} = \min(C_{\max};\ (W_t - W) \cdot r_B \, d_t)`, reason: "Faltan: subcontratar con límite." },
                  { tex: r`\text{coste} = c_S \textstyle\sum S + c_C \sum C + c_R \sum \text{sin servir}`, reason: "Coste de la regla." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
