"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { DataTable, Gantt, JobQueue, LEVEL6, seqText, type GanttFrame } from "./gantt";
import { edd, measures, mooreHodgson, schedule, spt, wspt, type Job } from "./seq";
import { L2_CHALLENGE, L2_JOBS, L2_MH, checkL2 } from "./tema6-datos";
import { S02_DOUBTS } from "./tema6-dudas";

/** Planificación de la Producción; Tema 7; 2. Reglas de prioridad en una máquina. */

const r = String.raw;
const fmt = (v: number) => String(Math.round(v * 100) / 100).replace(".", ",");

/** Tabla de datos arriba y, debajo, el Gantt de la secuencia que da la regla con su medida. */
function RuleFigure({
  jobs,
  seq,
  rows,
  hiRow,
  caption,
  beat,
  showDue = false,
  late = [],
}: {
  jobs: readonly Job[];
  seq: number[];
  rows: { label: string; values: (string | number)[] }[];
  hiRow?: number;
  caption: string;
  beat: number;
  showDue?: boolean;
  late?: number[];
}) {
  const sched = schedule(jobs, seq);
  const tmax = Math.ceil(sched[sched.length - 1]!.end / 2) * 2 + 2;
  const f: GanttFrame = { x: 60, y: 168, w: 390, rowH: 40, tmax, step: 2 };
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={caption}>
      <DataTable
        x={60}
        y={10}
        cols={jobs.map((_, i) => `J${i + 1}`)}
        cw={Math.min(56, 380 / jobs.length)}
        rows={rows}
        hiCells={hiRow === undefined ? [] : jobs.map((_, j) => [hiRow, j] as [number, number])}
      />
      <Gantt
        f={f}
        rows={[{ label: "M", bars: sched }]}
        upTo={beat >= 1 ? seq.length : 0}
        ends={beat >= 1 ? sched.map((s) => ({ job: s.job, t: s.end })) : []}
        due={showDue && beat >= 1 ? jobs.map((j, i) => ({ job: i, t: j.d ?? 0 })) : []}
        highlight={beat >= 2 ? late : []}
      />
      {beat >= 2 && (
        <text x={240} y={312} fontSize={13} textAnchor="middle" fill={P.blue} fontWeight={600}>
          {caption}
        </text>
      )}
    </svg>
  );
}

const SPT = spt(L2_JOBS);
const WSPT = wspt(L2_JOBS);
const EDD = edd(L2_JOBS);
const MH = mooreHodgson(L2_MH);
const lateOf = (jobs: readonly Job[], seq: number[]) => measures(jobs, seq).T.map((t, i) => (t > 0 ? i : -1)).filter((i) => i >= 0);

function ChallengeFigure({ seq, onAdd, onUndo }: { seq: number[]; onAdd: (j: number) => void; onUndo: () => void }) {
  const sched = schedule(L2_CHALLENGE, seq);
  const m = measures(L2_CHALLENGE, seq);
  const late = seq.filter((j) => m.T[j]! > 0);
  const f: GanttFrame = { x: 50, y: 150, w: 400, rowH: 40, tmax: 22, step: 2 };
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Programa los trabajos en la máquina en el orden que deje menos retrasados">
      <DataTable
        x={50}
        y={6}
        cols={L2_CHALLENGE.map((_, i) => `J${i + 1}`)}
        cw={56}
        rows={[
          { label: "t", values: L2_CHALLENGE.map((j) => j.t) },
          { label: "d", values: L2_CHALLENGE.map((j) => j.d ?? 0) },
        ]}
      />
      <JobQueue x={50} y={92} jobs={L2_CHALLENGE.length} placed={seq} onAdd={onAdd} onUndo={onUndo} />
      <Gantt
        f={f}
        rows={[{ label: "M", bars: sched }]}
        due={seq.map((j) => ({ job: j, t: L2_CHALLENGE[j]!.d ?? 0 }))}
        highlight={late}
      />
      <text x={250} y={312} fontSize={12.5} textAnchor="middle" fill={late.length ? P.red : P.muted}>
        {seq.length ? `Retrasados: ${late.length}` : "La máquina está vacía"}
      </text>
    </svg>
  );
}

type State = { seq: number[]; checked: boolean };
const INITIAL: State = { seq: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok =
    Array.isArray(s.seq) &&
    s.seq.every((j) => Number.isInteger(j) && j >= 0 && j < L2_CHALLENGE.length) &&
    new Set(s.seq).size === s.seq.length;
  return ok ? { seq: s.seq!, checked: s.checked === true } : INITIAL;
};

export default function S02Reglas() {
  const [state, setState] = useNotebookState("pcp6-02", INITIAL, validate);
  const result = state.checked ? checkL2(state.seq) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "SPT: lo más corto primero", beats: 3, tutor: { doubts: S02_DOUBTS[0] } },
    { title: "WSPT: con pesos", beats: 3, tutor: { doubts: S02_DOUBTS[1] } },
    { title: "EDD: la entrega más cercana", beats: 3, tutor: { doubts: S02_DOUBTS[2] } },
    { title: "Moore-Hodgson: menos retrasados", beats: 3, tutor: { doubts: S02_DOUBTS[3] } },
    { title: "Cómo se calcula: qué regla para qué objetivo", tutor: { doubts: S02_DOUBTS[4] } },
    { title: "Reto: los menos retrasados", done: solved, tutor: { doubts: S02_DOUBTS[5] } },
  ];

  const mSpt = measures(L2_JOBS, SPT);
  const mWspt = measures(L2_JOBS, WSPT);
  const mEdd = measures(L2_JOBS, EDD);

  return (
    <Notebook lessonId="pcp6-02" title="Reglas de prioridad en una máquina" level={LEVEL6} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; minimizar la suma de los fines">SPT: lo más corto primero</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      En una máquina, el último trabajo acaba siempre en <M tex={r`\sum t_i`} />: el orden no cambia <M tex={r`C_{\max}`} />. Lo que cambia es cuándo
                      acaba cada uno.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La regla <strong>SPT</strong> (shortest processing time) hace primero el más corto. Cada trabajo retrasa a todos los que van detrás, así que
                      conviene que los que retrasan a muchos sean breves.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      SPT da el mínimo de <M tex={r`\sum C_i`} />, del flujo medio y de la espera media: aquí <M tex={`\\sum C_i = ${mSpt.sumC}`} />, frente a 57 en el
                      orden J1…J5.
                    </p>
                    <Note tone="blue">Si los trabajos llegan en instantes distintos, cada vez que la máquina queda libre se elige el más corto entre los que ya han llegado.</Note>
                  </Reveal>
                </div>
                <div>
                  <RuleFigure
                    jobs={L2_JOBS}
                    seq={SPT}
                    beat={beat}
                    hiRow={0}
                    rows={[{ label: "t", values: L2_JOBS.map((j) => j.t) }]}
                    caption={`SPT ${seqText(SPT)}; ΣC = ${mSpt.sumC}`}
                  />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando unos trabajos importan más">WSPT: con pesos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Si cada trabajo tiene un peso w<sub>i</sub> (urgencia, valor, coste por hora de espera), el objetivo pasa a ser <M tex={r`\sum w_i\,C_i`} />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La regla <strong>WSPT</strong> ordena por el cociente <M tex={r`t_i / w_i`} /> de menor a mayor: primero lo que da más peso por cada hora de máquina.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      J3 es el más largo, pero pesa 3: su cociente es 2 y pasa delante. Así <M tex={`\\sum w_i C_i = ${mWspt.sumWC}`} />, frente a {mSpt.sumWC} con SPT.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <RuleFigure
                    jobs={L2_JOBS}
                    seq={WSPT}
                    beat={beat}
                    hiRow={2}
                    rows={[
                      { label: "t", values: L2_JOBS.map((j) => j.t) },
                      { label: "w", values: L2_JOBS.map((j) => j.w ?? 1) },
                      { label: "t/w", values: L2_JOBS.map((j) => fmt(j.t / (j.w ?? 1))) },
                    ]}
                    caption={`WSPT ${seqText(WSPT)}; ΣwC = ${mWspt.sumWC}`}
                  />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; minimizar el peor retraso">EDD: la entrega más cercana</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cuando importan las fechas de entrega, la regla <strong>EDD</strong> (earliest due date) hace primero el que hay que entregar antes.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      EDD da el mínimo del retraso máximo <M tex={r`L_{\max}`} /> y de la tardanza máxima <M tex={r`T_{\max}`} />: aquí{" "}
                      <M tex={`T_{\\max} = ${mEdd.Tmax}`} />, frente a {mSpt.Tmax} con SPT.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Pero no minimiza cuántos llegan tarde: con EDD llegan tarde {mEdd.late}, y con SPT solo {mSpt.late}.
                    </p>
                    <Note tone="purple">Cada regla optimiza un objetivo. Antes de aplicar una, hay que mirar qué pide el enunciado.</Note>
                  </Reveal>
                </div>
                <div>
                  <RuleFigure
                    jobs={L2_JOBS}
                    seq={EDD}
                    beat={beat}
                    hiRow={1}
                    showDue
                    late={lateOf(L2_JOBS, EDD)}
                    rows={[
                      { label: "t", values: L2_JOBS.map((j) => j.t) },
                      { label: "d", values: L2_JOBS.map((j) => j.d ?? 0) },
                    ]}
                    caption={`EDD ${seqText(EDD)}; Tmax = ${mEdd.Tmax}`}
                  />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar; minimizar el número de retrasados">Moore-Hodgson: menos retrasados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Para que lleguen tarde los menos posibles (<M tex={r`\sum R_i`} />), se parte de la secuencia EDD y se recorre de izquierda a derecha.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En cuanto un trabajo llega tarde, se saca el <strong>más largo</strong> de los programados hasta él (puede ser él mismo) y se manda al final. Aquí
                      salen J3 en 12 y J5 en 15.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Los demás quedan en orden EDD y llegan a tiempo; los sacados van al final, en cualquier orden. Con EDD llegaban tarde 4; ahora, 2.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <RuleFigure
                    jobs={L2_MH}
                    seq={MH.seq}
                    beat={beat}
                    showDue
                    late={MH.removed}
                    rows={[
                      { label: "t", values: L2_MH.map((j) => j.t) },
                      { label: "d", values: L2_MH.map((j) => j.d ?? 0) },
                    ]}
                    caption={`Moore-Hodgson ${seqText(MH.seq)}; retrasados = 2`}
                  />
                </div>
              </div>
            </>
          );
        if (page === 4)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: qué regla para qué objetivo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: t, d y w de cada trabajo en una máquina. Se pide la secuencia que optimiza un objetivo.</p>
                  <p className="nb-caption">Las reglas FIFO (por orden de llegada) y LPT (el más largo primero) no optimizan ninguno de estos, pero se piden para comparar.</p>
                </div>
                <WorkedSteps
                  id="pcp6-02-calculo"
                  steps={[
                    { tex: r`\langle n;\ 1;\ \cdot;\ \sum C_i \rangle \Rightarrow \text{SPT}`, reason: "Suma de fines, flujo medio o espera media: el más corto primero." },
                    { tex: r`\langle n;\ 1;\ \cdot;\ \sum w_i C_i \rangle \Rightarrow \text{WSPT}`, reason: "Con pesos: de menor a mayor t/w." },
                    { tex: r`\langle n;\ 1;\ \cdot;\ L_{\max} \rangle \Rightarrow \text{EDD}`, reason: "Retraso o tardanza máximos: la entrega más cercana primero." },
                    { tex: r`\langle n;\ 1;\ \cdot;\ \sum R_i \rangle \Rightarrow \text{Moore-Hodgson}`, reason: "Número de retrasados: EDD y, al primer retraso, se saca el más largo." },
                    { tex: r`C_{\max} = \sum t_i`, reason: "El makespan no depende del orden en una máquina (salvo preparaciones o llegadas)." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: los menos retrasados</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Seis trabajos en una máquina. Programa un orden con el que lleguen tarde los menos posibles.</p>
                <p className="nb-caption">Pulsa los trabajos en el orden en que quieres hacerlos; el triángulo naranja es la fecha de entrega y el borde rojo, un retraso.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <ChallengeFigure
                  seq={state.seq}
                  onAdd={(j) => setState((s) => ({ seq: [...s.seq, j], checked: false }))}
                  onUndo={() => setState((s) => ({ seq: s.seq.slice(0, -1), checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
