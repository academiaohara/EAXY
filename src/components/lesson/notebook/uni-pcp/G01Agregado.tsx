"use client";

import { hsub } from "../svg-sub";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { LEVEL2 } from "./agrchart";
import { G01_DOUBTS } from "./tema2-dudas";

/** Planificación de la Producción; Tema 3; 2. Qué es el plan agregado y con qué se ajusta. */

const r = String.raw;

/** Niveles de planificación, de más agregado a más detallado. */
const LEVELS = [
  { name: "Plan de negocio", what: "Ventas en dinero", when: "años" },
  { name: "Plan agregado", what: "Familias; plantilla y stock", when: "meses" },
  { name: "MPS", what: "Productos finales", when: "semanas" },
  { name: "MRP", what: "Componentes", when: "días" },
];

/** Palancas para cuadrar capacidad y demanda. */
const LEVERS = [
  { title: "Cambiar la capacidad", color: "#cfe3f7", stroke: P.blue, items: ["Contratar o despedir", "Horas extra", "Subcontratar", "Turnos"] },
  { title: "Absorber la diferencia", color: "#fdf1c7", stroke: P.amber, items: ["Fabricar para stock", "Servir con retraso", "Dejar sin servir"] },
  { title: "Cambiar la demanda", color: "#e3d3ef", stroke: P.purple, items: ["Precio y promociones", "Productos de temporada baja"] },
];

/** Dos familias en una unidad común: horas. */
const FAM = [
  { name: "Familia A", qty: 1200, h: 0.5 },
  { name: "Familia B", qty: 300, h: 2 },
];
const HOURS = FAM.reduce((s, f) => s + f.qty * f.h, 0);

export default function G01Agregado() {
  const pages: NotebookPage[] = [
    { title: "Familias y meses", beats: 2, tutor: { doubts: G01_DOUBTS[0] } },
    { title: "Con qué se ajusta el plan", beats: 3, tutor: { doubts: G01_DOUBTS[1] } },
    { title: "Una unidad común", beats: 2, tutor: { doubts: G01_DOUBTS[2] } },
    { title: "Cómo se calcula: el plan agregado", tutor: { doubts: G01_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp2-01" title="Qué es el plan agregado" level={LEVEL2} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el plan de los próximos meses">Familias y meses</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      La planificación baja por niveles: cada uno concreta el anterior, con más detalle y menos horizonte. El <strong>plan agregado</strong>{" "}
                      decide, para los próximos meses, cuánto fabricar de cada <strong>familia</strong> y con qué recursos.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sus decisiones son de capacidad: cuántos obreros, cuántas horas extra, cuánto stock acumular o cuánto subcontratar.</p>
                    <Note tone="blue">El plan agregado no dice qué modelo se fabrica cada semana: eso lo hace el MPS, dentro de lo que el plan permite.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Niveles de planificación, del plan de negocio al MRP">
                  {LEVELS.map((l, k) => {
                    const hi = beat >= 1 && k === 1;
                    const y = 30 + k * 70;
                    return (
                      <g key={l.name}>
                        <rect x={60} y={y} width={240} height={48} rx={10} fill={hi ? "#fde7c7" : "#ffffff"} stroke={hi ? P.orange : P.muted} strokeWidth={hi ? 2.2 : 1.2} />
                        <text x={180} y={y + 21} fontSize={14} fontWeight={700} textAnchor="middle" fill={hi ? P.orange : P.ink}>
                          {l.name}
                        </text>
                        <text x={180} y={y + 39} fontSize={12} textAnchor="middle" fill={P.muted}>
                          {l.what}
                        </text>
                        <text x={320} y={y + 30} fontSize={12.5} fill={P.blue}>
                          {`en ${l.when}`}
                        </text>
                        {k < LEVELS.length - 1 && <line x1={180} y1={y + 48} x2={180} y2={y + 70} stroke={P.muted} strokeWidth={1.5} markerEnd="url(#g01-arrow)" />}
                      </g>
                    );
                  })}
                  <defs>
                    <marker id="g01-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                      <path d="M0,0 L10,5 L0,10 z" fill={P.muted} />
                    </marker>
                  </defs>
                  <text x={420} y={300} fontSize={11.5} textAnchor="end" fill={P.muted}>
                    más detalle, menos horizonte
                  </text>
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres maneras de cuadrar">Con qué se ajusta el plan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La demanda sube y baja de un mes a otro. Para cubrirla se puede mover la capacidad: más obreros, más horas o fabricar fuera.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>O mantener la capacidad y absorber la diferencia: fabricar antes para stock, servir tarde o, en el peor caso, perder la venta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>También se puede actuar sobre la demanda, para llenar los meses flojos.</p>
                    <Note tone="purple">Cada palanca tiene su coste. El mejor plan es la combinación más barata que cubre la demanda.</Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres grupos de palancas del plan agregado">
                  {LEVERS.map((g, k) => {
                    const y = [20, 132, 228][k]!;
                    const h = 26 + g.items.length * 20;
                    return (
                      <g key={g.title} opacity={beat >= k ? 1 : 0.15} style={{ transition: "opacity 300ms" }}>
                        <rect x={40} y={y} width={400} height={h} rx={10} fill={g.color} stroke={g.stroke} />
                        <text x={56} y={y + 20} fontSize={13.5} fontWeight={700} fill={g.stroke}>
                          {g.title}
                        </text>
                        {g.items.map((it, j) => (
                          <text key={it} x={72} y={y + 40 + j * 20} fontSize={12.5} fill={P.ink}>
                            {`– ${it}`}
                          </text>
                        ))}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar cosas distintas">Una unidad común</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Para planificar varias familias juntas hay que pasarlas a una misma unidad, normalmente las horas de trabajo que consume cada una.
                    </p>
                    <Formula tex={r`\text{carga} = \textstyle\sum_i q_i \cdot h_i`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con {HOURS} h en un mes de 20 días a 8 h por obrero, hacen falta {HOURS}/160 = 7,5 obreros. Así el plan habla de obreros, no de
                      piezas.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos familias pasadas a horas de trabajo">
                  {FAM.map((f, k) => {
                    const y = 60 + k * 70;
                    return (
                      <g key={f.name}>
                        <text x={40} y={y + 22} fontSize={13.5} fontWeight={700} fill={P.ink}>
                          {f.name}
                        </text>
                        <text x={150} y={y + 22} fontSize={13} fill={P.ink}>
                          {`${f.qty} uds. × ${String(f.h).replace(".", ",")} h`}
                        </text>
                        <rect x={300} y={y + 4} width={(f.qty * f.h) / 5} height={26} fill={k === 0 ? "#a9cbef" : "#f5c59a"} stroke={P.muted} opacity={beat >= 0 ? 1 : 0} />
                        <text x={300 + (f.qty * f.h) / 10} y={y + 22} fontSize={12} textAnchor="middle" fill={P.ink}>
                          {`${f.qty * f.h} h`}
                        </text>
                      </g>
                    );
                  })}
                  <line x1={40} y1={204} x2={440} y2={204} stroke={P.muted} />
                  <text x={40} y={230} fontSize={13.5} fontWeight={700} fill={P.blue}>
                    {`Carga del mes: ${HOURS} h`}
                  </text>
                  {beat >= 1 && (
                    <text x={40} y={262} fontSize={13.5} fontWeight={700} fill={P.orange}>
                      {hsub(`${HOURS} h / (20 · 8 h) = 7,5 obreros`)}
                    </text>
                  )}
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el plan agregado</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: previsión por familia y mes, consumo de cada familia y costes de cada palanca. Se pide un plan y su coste.</p>
                <p className="nb-caption">Las lecciones siguientes desarrollan cada paso.</p>
              </div>
              <WorkedSteps
                id="pcp2-01-calculo"
                steps={[
                  { tex: r`\text{carga}_t = \textstyle\sum_i q_{it} \cdot h_i`, reason: "Pasar la previsión a una unidad común." },
                  { tex: r`W_t = \tfrac{\text{carga}_t}{\text{horas por obrero}_t}`, reason: "Obreros que pide cada mes." },
                  { tex: r`\text{elegir: nivelar, perseguir o mixto}`, reason: "Cómo cubrir los meses fuertes y flojos." },
                  { tex: r`\text{coste} = \text{salarios} + \text{cambios} + \text{stock} + \text{otros}`, reason: "Comparar planes por su coste total." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
