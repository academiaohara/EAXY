"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { Gantt, LEVEL6, jobColor, seqText, type GanttFrame, type GanttRow } from "./gantt";
import { jackson, jobShop } from "./seq";
import { L7_ROUTES } from "./tema6-datos";
import { S07_DOUBTS } from "./tema6-dudas";

/** Planificación de la Producción; Tema 7; 7. Job shop de dos máquinas: Jackson. */

const r = String.raw;
const JK = jackson(L7_ROUTES);
const SHOP = jobShop(L7_ROUTES, [JK.m1, JK.m2]);
const routeText = (i: number) => L7_ROUTES[i]!.ops.map((o) => `M${o.m + 1} ${o.t}`).join(" → ");

/** Rutas de los trabajos agrupadas por tipo. */
function RoutesFigure({ beat }: { beat: number }) {
  const groups = [
    { name: "M1 → M2", ids: JK.g12, color: P.blue },
    { name: "M2 → M1", ids: JK.g21, color: P.orange },
    { name: "Solo M1", ids: JK.g1, color: P.purple },
    { name: "Solo M2", ids: JK.g2, color: P.green },
  ];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rutas de seis trabajos en dos máquinas, agrupadas por tipo">
      {beat < 1
        ? L7_ROUTES.map((_, i) => (
            <g key={i}>
              <rect x={70} y={30 + i * 40} width={44} height={26} rx={6} fill={jobColor(i)} stroke={P.ink} />
              <text x={92} y={48 + i * 40} fontSize={12.5} textAnchor="middle" fontWeight={700} fill={P.ink}>
                {`J${i + 1}`}
              </text>
              <text x={130} y={48 + i * 40} fontSize={13} fill={P.ink}>
                {routeText(i)}
              </text>
            </g>
          ))
        : groups.map((g, k) => (
            <g key={g.name} transform={`translate(${(k % 2) * 230 + 20} ${Math.floor(k / 2) * 150 + 20})`}>
              <rect width={210} height={130} rx={10} fill="#ffffff" stroke={g.color} strokeWidth={1.6} />
              <text x={12} y={24} fontSize={13} fontWeight={700} fill={g.color}>
                {g.name}
              </text>
              {(beat >= 2 && k === 0 ? JK.j12 : beat >= 2 && k === 1 ? JK.j21 : g.ids).map((i, n) => (
                <g key={i}>
                  <rect x={12} y={38 + n * 30} width={36} height={22} rx={5} fill={jobColor(i)} stroke={P.ink} />
                  <text x={30} y={53 + n * 30} fontSize={11.5} textAnchor="middle" fontWeight={700} fill={P.ink}>
                    {`J${i + 1}`}
                  </text>
                  <text x={58} y={53 + n * 30} fontSize={12} fill={P.ink}>
                    {routeText(i)}
                  </text>
                </g>
              ))}
              {beat >= 2 && k < 2 && (
                <text x={198} y={24} fontSize={10.5} textAnchor="end" fill={P.muted}>
                  ordenado por Johnson
                </text>
              )}
            </g>
          ))}
    </svg>
  );
}

function ShopFigure({ beat }: { beat: number }) {
  const rows: GanttRow[] = [0, 1].map((m) => ({ label: `M${m + 1}`, bars: SHOP.ops.filter((o) => o.m === m) }));
  const f: GanttFrame = { x: 50, y: 120, w: 400, rowH: 46, tmax: 22, step: 2 };
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gantt del job shop programado con Jackson">
      <text x={50} y={34} fontSize={12.5} fill={P.ink}>
        <tspan fontWeight={700}>M1: </tspan>
        {`J¹² – J¹ – J²¹ = ${seqText(JK.m1)}`}
      </text>
      <text x={50} y={58} fontSize={12.5} fill={P.ink}>
        <tspan fontWeight={700}>M2: </tspan>
        {`J²¹ – J² – J¹² = ${seqText(JK.m2)}`}
      </text>
      <Gantt f={f} rows={rows} upTo={beat >= 1 ? 99 : 0} />
      {beat >= 2 && (
        <text x={250} y={300} fontSize={13} textAnchor="middle" fill={P.green} fontWeight={600}>
          {`Cmax = ${SHOP.Cmax}`}
        </text>
      )}
    </svg>
  );
}

export default function S07Jackson() {
  const pages: NotebookPage[] = [
    { title: "Cuatro tipos de trabajo", beats: 3, tutor: { doubts: S07_DOUBTS[0] } },
    { title: "El orden de cada máquina", beats: 3, tutor: { doubts: S07_DOUBTS[1] } },
    { title: "Cómo se calcula: Jackson", tutor: { doubts: S07_DOUBTS[2] } },
  ];

  return (
    <Notebook lessonId="pcp6-07" title="Job shop: Jackson" level={LEVEL6} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ⟨n; 2; G; Cmax⟩">Cuatro tipos de trabajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En un job shop de dos máquinas cada trabajo tiene su ruta: unos van de M1 a M2, otros de M2 a M1 y otros usan una sola máquina.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Jackson los separa en cuatro grupos: <M tex={r`J^{12}`} />, <M tex={r`J^{21}`} />, <M tex={r`J^{1}`} /> y <M tex={r`J^{2}`} />.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Los grupos de dos máquinas se ordenan por Johnson, cada uno con su primera máquina como «M1» de la regla. Los de una sola máquina, en cualquier
                      orden.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <RoutesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; unir los grupos">El orden de cada máquina</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      M1 empieza por <M tex={r`J^{12}`} /> (así pasan pronto a M2), sigue con <M tex={r`J^{1}`} /> y acaba con <M tex={r`J^{21}`} />, que antes tienen
                      que pasar por M2.
                    </p>
                    <p>
                      M2, al revés: <M tex={r`J^{21}`} />, <M tex={r`J^{2}`} /> y <M tex={r`J^{12}`} />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Al dibujar el Gantt, cada operación empieza cuando su máquina está libre y el trabajo ha acabado su operación anterior.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El programa de Jackson es óptimo para <M tex={r`C_{\max}`} />: aquí 21.
                    </p>
                    <Note tone="blue">Con fechas de entrega, del mismo Gantt se leen C, L y T de cada trabajo.</Note>
                  </Reveal>
                </div>
                <div>
                  <ShopFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: Jackson</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: la ruta y los tiempos de cada trabajo en dos máquinas. Se piden el orden de cada máquina y el makespan.</p>
                <p className="nb-caption">Si en un grupo de dos máquinas hay un solo trabajo, no hace falta Johnson.</p>
              </div>
              <WorkedSteps
                id="pcp6-07-calculo"
                steps={[
                  { tex: r`J^{12};\ J^{21};\ J^{1};\ J^{2}`, reason: "Se agrupan los trabajos según su ruta." },
                  { tex: r`J^{12}, J^{21} \text{ por Johnson}`, reason: "Cada grupo de dos máquinas se ordena con Johnson (su primera máquina hace de M1)." },
                  { tex: r`\text{M1: } J^{12} - J^{1} - J^{21}`, reason: "Orden de la máquina 1." },
                  { tex: r`\text{M2: } J^{21} - J^{2} - J^{12}`, reason: "Orden de la máquina 2." },
                  { tex: r`\text{inicio} = \max(\text{máquina libre};\ \text{trabajo libre})`, reason: "Se dibuja el Gantt y se lee el makespan." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
