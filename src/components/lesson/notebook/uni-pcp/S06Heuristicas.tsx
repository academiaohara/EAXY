"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { DataTable, Gantt, LEVEL6, flowRows, seqText, type GanttFrame } from "./gantt";
import { cds, flowShop, neh, palmer } from "./seq";
import { L6_JOBS } from "./tema6-datos";
import { S06_DOUBTS } from "./tema6-dudas";

/** Planificación de la Producción; Tema 7; 6. Heurísticas de flow shop: CDS, Palmer y NEH. */

const r = String.raw;
const CDS = cds(L6_JOBS);
const PAL = palmer(L6_JOBS);
const NEH = neh(L6_JOBS);
const COLS = L6_JOBS.map((_, i) => `J${i + 1}`);
const BASE = [
  { label: "M1", values: L6_JOBS.map((t) => t[0]!) },
  { label: "M2", values: L6_JOBS.map((t) => t[1]!) },
  { label: "M3", values: L6_JOBS.map((t) => t[2]!) },
];
const F: GanttFrame = { x: 50, y: 196, w: 400, rowH: 28, tmax: 36, step: 4 };

function ResultGantt({ seq, color = P.green }: { seq: number[]; color?: string }) {
  return (
    <>
      <Gantt f={F} rows={flowRows(L6_JOBS, seq)} />
      <text x={250} y={314} fontSize={12.5} textAnchor="middle" fill={color} fontWeight={600}>
        {`${seqText(seq)}; Cmax = ${flowShop(L6_JOBS, seq).Cmax}`}
      </text>
    </>
  );
}

function CdsFigure({ beat }: { beat: number }) {
  const k = Math.min(beat, 1);
  const c = CDS[k]!;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="CDS: problemas ficticios de dos máquinas para cada k">
      <DataTable
        x={50}
        y={6}
        cols={COLS}
        cw={56}
        rows={[...BASE, { label: `a (k=${k + 1})`, values: c.two.map((t) => t[0]!) }, { label: `b (k=${k + 1})`, values: c.two.map((t) => t[1]!) }]}
      />
      {beat >= 2 && (
        <text x={50} y={176} fontSize={12} fill={P.muted}>
          {`k = 1: Cmax = ${CDS[0]!.Cmax}; k = 2: Cmax = ${CDS[1]!.Cmax}. Se queda el menor.`}
        </text>
      )}
      <ResultGantt seq={c.seq} color={beat >= 2 && k === 1 ? P.green : P.blue} />
    </svg>
  );
}

function PalmerFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Palmer: índice de pendiente de cada trabajo">
      <DataTable x={50} y={6} cols={COLS} cw={56} rows={[...BASE, ...(beat >= 1 ? [{ label: "I", values: PAL.index }] : [])]} hiCells={beat >= 1 ? COLS.map((_, j) => [3, j] as [number, number]) : []} />
      {beat >= 2 && <ResultGantt seq={PAL.seq} />}
    </svg>
  );
}

function NehFigure({ beat }: { beat: number }) {
  const shown = NEH.steps.slice(0, beat + 1);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="NEH: inserción de cada trabajo en la mejor posición">
      <text x={20} y={22} fontSize={12} fill={P.muted}>
        {`Orden por tiempo total: ${seqText(NEH.order)}`}
      </text>
      {shown.map((s, i) => (
        <g key={i}>
          <text x={20} y={50 + i * 66} fontSize={12} fill={P.ink} fontWeight={600}>
            {`Se inserta J${s.job + 1}`}
          </text>
          {s.tried.map((t, k) => {
            const best = t.seq.join() === s.seq.join();
            return (
              <text key={k} x={30 + (k % 3) * 150} y={68 + i * 66 + Math.floor(k / 3) * 17} fontSize={11} fill={best ? P.green : P.muted} fontWeight={best ? 700 : 400}>
                {`${t.seq.map((j) => j + 1).join("-")}: ${t.Cmax}`}
              </text>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export default function S06Heuristicas() {
  const pages: NotebookPage[] = [
    { title: "CDS: varios Johnson", beats: 3, tutor: { doubts: S06_DOUBTS[0] } },
    { title: "Palmer: el índice de pendiente", beats: 3, tutor: { doubts: S06_DOUBTS[1] } },
    { title: "NEH: insertar en el mejor hueco", beats: 4, tutor: { doubts: S06_DOUBTS[2] } },
    { title: "Cómo se calcula: CDS, Palmer y NEH", tutor: { doubts: S06_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp6-06" title="Heurísticas de flow shop" level={LEVEL6} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ⟨n; m; F; Cmax⟩">CDS: varios Johnson</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con m máquinas no hay regla exacta sencilla. El método <strong>CDS</strong> (Campbell, Dudek y Smith) reduce el taller a dos máquinas ficticias de
                      m − 1 maneras: <M tex={r`a_i = \sum_{j=1}^{k} t_{ij}`} /> y <M tex={r`b_i = \sum_{j=m-k+1}^{m} t_{ij}`} />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Con k = 1 se usan la primera y la última máquina; con k = 2, las dos primeras y las dos últimas. A cada par se le aplica Johnson.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Cada secuencia se programa en el taller real de m máquinas y se elige la de menor <M tex={r`C_{\max}`} />: aquí la de k = 2, con 34.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <CdsFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; los que crecen, delante">Palmer: el índice de pendiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Palmer adelanta los trabajos cuyo tiempo crece de la primera máquina a la última: así las primeras máquinas se liberan pronto.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Su índice pesa cada máquina según su posición: <M tex={r`I_i = -\sum_{j=1}^{m} (m + 1 - 2j)\,t_{ij}`} />. Con tres máquinas,{" "}
                      <M tex={r`I_i = 2\,t_{i3} - 2\,t_{i1}`} />.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se ordena de mayor a menor índice. Es la heurística más rápida, pero la que menos garantías da.</p>
                    <Note tone="blue">El signo depende de cómo se escriba la fórmula; lo importante es que vayan delante los que acaban más largos que empiezan.</Note>
                  </Reveal>
                </div>
                <div>
                  <PalmerFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; construir la secuencia por inserción">NEH: insertar en el mejor hueco</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>NEH</strong> (Nawaz, Enscore y Ham) ordena los trabajos por tiempo total de mayor a menor y empieza con los dos primeros en su mejor orden.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada trabajo siguiente se prueba en todas las posiciones de la secuencia parcial y se deja en la que da menor makespan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si dos posiciones empatan, se toma la primera (o se indica el criterio).</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>
                      Al final sale {seqText(NEH.seq)} con <M tex={r`C_{\max} = 34`} />. Suele ser la mejor de las tres heurísticas.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <NehFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: CDS, Palmer y NEH</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: tiempos de n trabajos en m máquinas en línea. Se pide una buena secuencia y su makespan.</p>
                <p className="nb-caption">Las tres son heurísticas: dan buenas secuencias, no necesariamente la óptima.</p>
              </div>
              <WorkedSteps
                id="pcp6-06-calculo"
                steps={[
                  { tex: r`a_i = \sum_{j \le k} t_{ij};\ b_i = \sum_{j > m-k} t_{ij}`, reason: "CDS: para k = 1, …, m − 1 se forman dos máquinas ficticias y se aplica Johnson." },
                  { tex: r`I_i = -\sum_j (m + 1 - 2j)\,t_{ij}`, reason: "Palmer: se ordena de mayor a menor índice." },
                  { tex: r`\text{NEH: } \sum_j t_{ij} \downarrow`, reason: "NEH: se ordenan por tiempo total y se insertan uno a uno en la mejor posición." },
                  { tex: r`C_{\max} \text{ en el taller real}`, reason: "Cada secuencia candidata se programa en las m máquinas reales." },
                  { tex: r`\min C_{\max}`, reason: "Se elige la mejor de las candidatas." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
