"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { P } from "./dibujo";
import { DataTable, Gantt, LEVEL6, type GanttFrame } from "./gantt";
import { measures, schedule } from "./seq";
import { L1_JOBS } from "./tema6-datos";
import { S01_DOUBTS } from "./tema6-dudas";

/** Planificación de la Producción; Tema 7; 1. Notación y medidas de un programa. */

const r = String.raw;
const SEQ = [0, 1, 2, 3];
const SCHED = schedule(L1_JOBS, SEQ);
const MEAS = measures(L1_JOBS, SEQ);

/** Los tres tipos de taller con dos trabajos y tres máquinas: flow shop de permutación, flow shop general y job shop. */
function ShopFigure({ beat }: { beat: number }) {
  const shops = [
    { title: "⟨2; 3; P; …⟩", rows: [[[0, 0, 2], [1, 2, 5]], [[0, 2, 5], [1, 5, 7]], [[0, 5, 7], [1, 7, 9]]] },
    { title: "⟨2; 3; F; …⟩", rows: [[[0, 0, 2], [1, 2, 5]], [[1, 5, 7], [0, 7, 9]], [[1, 7, 9], [0, 9, 11]]] },
    { title: "⟨2; 3; G; …⟩", rows: [[[0, 0, 2], [1, 6, 9]], [[1, 0, 3], [0, 3, 5]], [[0, 5, 7], [1, 9, 11]]] },
  ];
  const names = ["Flow shop de permutación", "Flow shop", "Job shop"];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres talleres: flow shop de permutación, flow shop y job shop">
      {shops.map((s, k) => (
        <g key={k} opacity={beat >= k ? 1 : 0.15} style={{ transition: "opacity 400ms" }} transform={`translate(0 ${k * 100})`}>
          <text x={20} y={22} fontSize={13} fontWeight={700} fill={P.ink}>
            {s.title}
          </text>
          <text x={20} y={40} fontSize={11.5} fill={P.muted}>
            {names[k]}
          </text>
          <Gantt
            f={{ x: 230, y: 8, w: 220, rowH: 24, tmax: 12, step: 2 }}
            rows={s.rows.map((bars, m) => ({ label: `M${m + 1}`, bars: bars.map(([job, start, end]) => ({ job: job!, start: start!, end: end! })) }))}
          />
        </g>
      ))}
    </svg>
  );
}

const F1: GanttFrame = { x: 70, y: 150, w: 370, rowH: 36, tmax: 12, step: 1 };

function MeasureFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Gantt de cuatro trabajos con llegadas, fines y fechas de entrega">
      <DataTable
        x={70}
        y={14}
        cols={["J1", "J2", "J3", "J4"]}
        cw={46}
        rows={[
          { label: "t", values: L1_JOBS.map((j) => j.t) },
          { label: "r", values: L1_JOBS.map((j) => j.r ?? 0) },
          { label: "d", values: L1_JOBS.map((j) => j.d ?? 0) },
        ]}
      />
      <Gantt
        f={F1}
        rows={[{ label: "M", bars: SCHED }]}
        upTo={beat >= 0 ? 4 : 0}
        ends={beat >= 1 ? SCHED.map((s) => ({ job: s.job, t: s.end })) : []}
        due={beat >= 2 ? L1_JOBS.map((j, i) => ({ job: i, t: j.d ?? 0 })) : []}
        highlight={beat >= 3 ? MEAS.T.map((t, i) => (t > 0 ? i : -1)).filter((i) => i >= 0) : []}
      />
      {beat >= 3 && (
        <text x={240} y={300} fontSize={12.5} textAnchor="middle" fill={P.red}>
          {`Llegan tarde J2 (T = ${MEAS.T[1]}) y J4 (T = ${MEAS.T[3]})`}
        </text>
      )}
    </svg>
  );
}

export default function S01Notacion() {
  const pages: NotebookPage[] = [
    { title: "Qué es secuenciar", beats: 3, tutor: { doubts: S01_DOUBTS[0] } },
    { title: "Las medidas de un programa", beats: 4, tutor: { doubts: S01_DOUBTS[1] } },
    { title: "Cómo se calcula: medidas de un Gantt", tutor: { doubts: S01_DOUBTS[2] } },
  ];

  return (
    <Notebook lessonId="pcp6-01" title="Notación y medidas" level={LEVEL6} pages={pages} onReset={() => {}}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el orden de los trabajos en el taller">Qué es secuenciar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Secuenciar es decidir en qué orden pasan n trabajos por m máquinas. Un problema se escribe con cuatro datos:{" "}
                      <M tex={r`\langle n;\ m;\ \text{taller};\ \text{objetivo} \rangle`} />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En un <strong>flow shop</strong> (F) todos los trabajos recorren las máquinas en el mismo orden. Si además cada máquina los atiende en el mismo
                      orden, es de <strong>permutación</strong> (P): basta con decidir una secuencia.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      En un <strong>job shop</strong> (G) cada trabajo tiene su propia ruta, y cada máquina su propio orden.
                    </p>
                    <Note tone="blue">El objetivo va en el cuarto hueco: por ejemplo ⟨10; 2; F; Cmax⟩ es acabar cuanto antes diez trabajos en dos máquinas en línea.</Note>
                  </Reveal>
                </div>
                <div>
                  <ShopFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué se mide en el Gantt">Las medidas de un programa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cada trabajo tiene su duración t<sub>i</sub>, el instante en que llega r<sub>i</sub> y su fecha de entrega d<sub>i</sub>. Un trabajo no puede
                      empezar antes de llegar: J4 llega en 8 y la máquina, libre desde 7, lo espera.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Del Gantt se lee el fin C<sub>i</sub> de cada uno. El <strong>tiempo de flujo</strong> es lo que pasa en el taller:{" "}
                      <M tex={r`F_i = C_i - r_i`} />. El último fin es el <strong>makespan</strong>, <M tex={r`C_{\max}`} />.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      El <strong>retraso</strong> compara con la entrega: <M tex={r`L_i = C_i - d_i`} />, negativo si llega antes. La <strong>tardanza</strong> solo
                      cuenta lo que se pasa: <M tex={r`T_i = \max(0;\ L_i)`} />.
                    </p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>
                      Con eso se definen los objetivos: <M tex={r`\sum C_i`} />, <M tex={r`T_{\max}`} />, <M tex={r`\sum T_i`} /> o el número de trabajos retrasados,{" "}
                      <M tex={r`\sum R_i`} /> (R<sub>i</sub> = 1 si llega tarde).
                    </p>
                  </Reveal>
                </div>
                <div>
                  <MeasureFigure beat={beat} />
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: medidas de un Gantt</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Datos: t, r y d de cada trabajo y el orden en que se hacen. Se piden C, F, L y T de cada uno y los objetivos.</p>
                <p className="nb-caption">Los problemas de este tipo están en los ejercicios del tema.</p>
              </div>
              <WorkedSteps
                id="pcp6-01-calculo"
                steps={[
                  { tex: r`\text{inicio}_i = \max(C_{\text{anterior}};\ r_i)`, reason: "Se recorre la secuencia: cada trabajo empieza cuando la máquina queda libre y él ya ha llegado." },
                  { tex: r`C_i = \text{inicio}_i + t_i`, reason: "Su fin es el inicio más su duración. Conviene dibujar el Gantt." },
                  { tex: r`F_i = C_i - r_i;\quad L_i = C_i - d_i`, reason: "Flujo y retraso de cada trabajo." },
                  { tex: r`T_i = \max(0;\ L_i);\quad R_i = 1 \text{ si } T_i > 0`, reason: "Tardanza y si llega tarde." },
                  { tex: r`C_{\max};\ \sum C_i;\ T_{\max};\ \sum T_i;\ \sum R_i`, reason: "Los objetivos se obtienen sumando o tomando el máximo." },
                ]}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
