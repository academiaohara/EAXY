"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { LoadChart, fmt } from "./capchart";
import { LEVEL2 } from "./agrchart";
import { L5, L5_RRP } from "./tema2-datos";
import { G05_DOUBTS } from "./tema2-dudas";

/** Planificación de la Producción; Tema 3; 6. Viabilidad del plan con la lista de recursos (RRP). */

const r = String.raw;
const LINE1 = L5.lines[0];
const pct = (v: number) => `${Math.round(v * 100)} %`;

export default function G05Recursos() {
  const pages: NotebookPage[] = [
    { title: "La unidad media de una línea", beats: 2, tutor: { doubts: G05_DOUBTS[0] } },
    { title: "Carga frente a disponible", beats: 3, tutor: { doubts: G05_DOUBTS[1] } },
    { title: "Cómo se calcula: lista de recursos", tutor: { doubts: G05_DOUBTS[2] } },
  ];

  return (
    <Notebook lessonId="pcp2-05" title="Viabilidad: lista de recursos" level={LEVEL2} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una línea, varias familias">La unidad media de una línea</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Antes de aprobar el plan agregado se comprueba que los recursos llegan: es la <strong>planificación de recursos</strong> (RRP), con
                      una <strong>lista de recursos</strong> por línea.
                    </p>
                    <p>Cada familia consume horas de cada recurso, y el mix dice qué parte de la línea es cada familia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La unidad media de la línea consume la media ponderada por el mix:</p>
                    <Formula tex={r`u_k = \textstyle\sum_i \text{mix}_i \cdot h_{ik}`} />
                    <p>
                      En la {LINE1.name}: {fmt(L5_RRP.perUnit[0]![0]!, 2)} h de mano de obra y {fmt(L5_RRP.perUnit[0]![1]!, 2)} h de prensa por unidad.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Lista de recursos de la línea 1 con su mix">
                  <g fontSize={13}>
                    {["Familia", "Mix", "Mano de obra", "Prensa"].map((h, k) => (
                      <g key={h}>
                        <rect x={[30, 150, 230, 350][k]} y={50} width={[120, 80, 120, 100][k]} height={32} fill="#bfe6e6" stroke={P.muted} />
                        <text x={[30, 150, 230, 350][k]! + [60, 40, 60, 50][k]!} y={71} textAnchor="middle" fontWeight={700} fill={P.ink}>
                          {h}
                        </text>
                      </g>
                    ))}
                    {LINE1.families.map((f, i) => {
                      const y = 82 + i * 32;
                      const cells = [`${i + 1}`, pct(f.mix), `${fmt(f.use[0]!, 2)} h`, f.use[1] ? `${fmt(f.use[1], 2)} h` : "–"];
                      return cells.map((c, k) => (
                        <g key={`${i}-${k}`}>
                          <rect x={[30, 150, 230, 350][k]} y={y} width={[120, 80, 120, 100][k]} height={32} fill={k === 1 ? "#fdf1c7" : "#ffffff"} stroke={P.muted} />
                          <text x={[30, 150, 230, 350][k]! + [60, 40, 60, 50][k]!} y={y + 21} textAnchor="middle" fill={P.ink}>
                            {c}
                          </text>
                        </g>
                      ));
                    })}
                    {beat >= 1 && (
                      <g>
                        <rect x={30} y={186} width={200} height={34} fill="#cfe3f7" stroke={P.blue} />
                        <text x={130} y={208} textAnchor="middle" fontWeight={700} fill={P.blue}>
                          Unidad media
                        </text>
                        <rect x={230} y={186} width={120} height={34} fill="#cfe3f7" stroke={P.blue} />
                        <text x={290} y={208} textAnchor="middle" fontWeight={700} fill={P.blue}>
                          {`${fmt(L5_RRP.perUnit[0]![0]!, 2)} h`}
                        </text>
                        <rect x={350} y={186} width={100} height={34} fill="#cfe3f7" stroke={P.blue} />
                        <text x={400} y={208} textAnchor="middle" fontWeight={700} fill={P.blue}>
                          {`${fmt(L5_RRP.perUnit[0]![1]!, 2)} h`}
                        </text>
                      </g>
                    )}
                  </g>
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ¿cabe el plan?">Carga frente a disponible</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El plan pide {L5.lines.map((l) => `${l.qty} uds. de la ${l.name.toLowerCase()}`).join(" y ")}. La carga de cada recurso es la suma de
                      las dos líneas:
                    </p>
                    <Formula tex={r`\text{carga}_k = \textstyle\sum_j Q_j \cdot u_{jk}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Mano de obra: {fmt(L5_RRP.total[0]!)} h de {L5.available[0]} ({pct(L5_RRP.ratio[0]!)}). Prensa: {fmt(L5_RRP.total[1]!)} h de{" "}
                      {L5.available[1]} ({pct(L5_RRP.ratio[1]!)}).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">
                      La prensa se pasa un {pct(L5_RRP.ratio[1]! - 1)}: poco, se puede cubrir con horas extra. Si el exceso fuera grande, habría que cambiar
                      el plan agregado o conseguir más recurso.
                    </Note>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carga de cada recurso como porcentaje de lo disponible">
                  <LoadChart
                    x={80}
                    y={50}
                    w={340}
                    h={220}
                    loads={L5_RRP.ratio.map((v) => v * 100)}
                    cap={100}
                    max={130}
                    title="Carga / disponible (%)"
                    labels={L5.resources}
                    upTo={beat >= 1 ? 2 : 0}
                  />
                  <text x={424} y={50 + 220 - (100 / 130) * 220 - 6} fontSize={11.5} textAnchor="end" fill={P.red}>
                    100 %
                  </text>
                </svg>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: lista de recursos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: unidades de cada línea en el plan, mix de familias, horas de cada recurso por familia y horas disponibles.</p>
                <p className="nb-caption">Una familia que se subcontrata cuenta en el mix con consumo 0.</p>
              </div>
              <WorkedSteps
                id="pcp2-05-calculo"
                steps={[
                  { tex: r`u_{jk} = \textstyle\sum_i \text{mix}_i \cdot h_{ik}`, reason: "Unidad media de cada línea en cada recurso." },
                  { tex: r`\text{carga}_k = \textstyle\sum_j Q_j \cdot u_{jk}`, reason: "Carga total de cada recurso." },
                  { tex: r`\tfrac{\text{carga}_k}{\text{disponible}_k}`, reason: "Por debajo de 1 cabe; algo por encima, horas extra; muy por encima, cambiar el plan." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
