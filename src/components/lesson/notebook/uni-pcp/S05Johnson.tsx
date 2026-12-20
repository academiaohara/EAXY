"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { DataTable, Gantt, JobQueue, LEVEL6, flowRows, seqText, type GanttFrame } from "./gantt";
import { flowShop, johnson, threeToTwo } from "./seq";
import { L5_CHALLENGE, L5_JOBS, L5_THREE, checkL5 } from "./tema6-datos";
import { S05_DOUBTS } from "./tema6-dudas";

/** Planificación de la Producción; Tema 7; 5. Flow shop de dos máquinas: regla de Johnson. */

const r = String.raw;
const J = johnson(L5_JOBS);
const NATURAL = [0, 1, 2, 3, 4];
const TWO = threeToTwo(L5_THREE);
const J3 = johnson(TWO);

function TwoMachineFigure({ beat }: { beat: number }) {
  const seq = beat >= 2 ? J.seq : NATURAL;
  const c = flowShop(L5_JOBS, seq).Cmax;
  const f: GanttFrame = { x: 50, y: 150, w: 400, rowH: 40, tmax: 30, step: 2 };
  const hiCells: [number, number][] = beat >= 1 ? L5_JOBS.map((t, j) => [t[0]! <= t[1]! ? 0 : 1, j] as [number, number]) : [];
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Flow shop de dos máquinas: orden inicial y orden de Johnson">
      <DataTable
        x={50}
        y={10}
        cols={L5_JOBS.map((_, i) => `J${i + 1}`)}
        cw={56}
        rows={[
          { label: "M1", values: L5_JOBS.map((t) => t[0]!) },
          { label: "M2", values: L5_JOBS.map((t) => t[1]!) },
        ]}
        hiCells={hiCells}
      />
      {beat >= 1 && (
        <text x={50} y={110} fontSize={12} fill={P.orange}>
          {`Marcado: el menor de cada trabajo. Delante ${seqText(J.first)}; detrás ${seqText(J.last)}`}
        </text>
      )}
      <Gantt f={f} rows={flowRows(L5_JOBS, seq)} />
      <text x={250} y={310} fontSize={13} textAnchor="middle" fill={beat >= 2 ? P.green : P.muted} fontWeight={600}>
        {`${seqText(seq)}; Cmax = ${c}`}
      </text>
    </svg>
  );
}

function ThreeMachineFigure({ beat }: { beat: number }) {
  const f: GanttFrame = { x: 50, y: 168, w: 400, rowH: 34, tmax: 30, step: 2 };
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres máquinas con la segunda dominada, reducidas a dos">
      <DataTable
        x={50}
        y={8}
        cols={L5_THREE.map((_, i) => `J${i + 1}`)}
        cw={56}
        rows={[
          { label: "M1", values: L5_THREE.map((t) => t[0]!) },
          { label: "M2", values: L5_THREE.map((t) => t[1]!) },
          { label: "M3", values: L5_THREE.map((t) => t[2]!) },
          ...(beat >= 1
            ? [
                { label: "a", values: TWO.map((t) => t[0]!) },
                { label: "b", values: TWO.map((t) => t[1]!) },
              ]
            : []),
        ]}
      />
      {beat >= 0 && (
        <text x={340} y={50} fontSize={11.5} fill={P.muted}>
          <tspan x={340}>máx M2 = 3</tspan>
          <tspan x={340} dy={16}>mín M1 = 4</tspan>
          <tspan x={340} dy={16}>mín M3 = 3</tspan>
        </text>
      )}
      {beat >= 2 && (
        <>
          <Gantt f={f} rows={flowRows(L5_THREE, J3.seq)} />
          <text x={250} y={312} fontSize={13} textAnchor="middle" fill={P.green} fontWeight={600}>
            {`${seqText(J3.seq)}; Cmax = ${flowShop(L5_THREE, J3.seq).Cmax}`}
          </text>
        </>
      )}
    </svg>
  );
}

function ChallengeFigure({ seq, onAdd, onUndo }: { seq: number[]; onAdd: (j: number) => void; onUndo: () => void }) {
  const f: GanttFrame = { x: 50, y: 150, w: 400, rowH: 40, tmax: 40, step: 4 };
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ordena los cinco trabajos para acabar cuanto antes en las dos máquinas">
      <DataTable
        x={50}
        y={6}
        cols={L5_CHALLENGE.map((_, i) => `J${i + 1}`)}
        cw={56}
        rows={[
          { label: "M1", values: L5_CHALLENGE.map((t) => t[0]!) },
          { label: "M2", values: L5_CHALLENGE.map((t) => t[1]!) },
        ]}
      />
      <JobQueue x={50} y={96} jobs={L5_CHALLENGE.length} placed={seq} onAdd={onAdd} onUndo={onUndo} />
      <Gantt f={f} rows={flowRows(L5_CHALLENGE, seq)} />
      <text x={250} y={310} fontSize={13} textAnchor="middle" fill={P.blue}>
        {seq.length ? `Cmax = ${flowShop(L5_CHALLENGE, seq).Cmax}` : "Las máquinas están vacías"}
      </text>
    </svg>
  );
}

type State = { seq: number[]; checked: boolean };
const INITIAL: State = { seq: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.seq) && s.seq.every((j) => Number.isInteger(j) && j >= 0 && j < L5_CHALLENGE.length) && new Set(s.seq).size === s.seq.length;
  return ok ? { seq: s.seq!, checked: s.checked === true } : INITIAL;
};

export default function S05Johnson() {
  const [state, setState] = useNotebookState("pcp6-05", INITIAL, validate);
  const result = state.checked ? checkL5(state.seq) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "La regla de Johnson", beats: 3, tutor: { doubts: S05_DOUBTS[0] } },
    { title: "Tres máquinas con la central dominada", beats: 3, tutor: { doubts: S05_DOUBTS[1] } },
    { title: "Cómo se calcula: Johnson", tutor: { doubts: S05_DOUBTS[2] } },
    { title: "Reto: acabar cuanto antes", done: solved, tutor: { doubts: S05_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp6-05" title="Regla de Johnson" level={LEVEL6} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; ⟨n; 2; F; Cmax⟩">La regla de Johnson</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Todos los trabajos pasan por M1 y luego por M2. M2 no puede empezar un trabajo hasta que M1 lo acaba, y los huecos de M2 alargan el makespan. En
                      el orden J1…J5 sale <M tex={r`C_{\max} = 27`} />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Johnson mira el menor tiempo de cada trabajo. Si está en M1, el trabajo va <strong>delante</strong> (para que M2 empiece pronto); si está en M2,
                      va <strong>detrás</strong> (para que M2 acabe pronto tras M1).
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Los de delante, de menor a mayor tiempo en M1; los de detrás, de mayor a menor tiempo en M2. Sale {seqText(J.seq)} con{" "}
                      <M tex={r`C_{\max} = 26`} />, el óptimo.
                    </p>
                    <Note tone="blue">Con dos máquinas la secuencia de Johnson es óptima. Si hay empates, cualquier orden entre los empatados vale.</Note>
                  </Reveal>
                </div>
                <div>
                  <TwoMachineFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ⟨n; 3; F; Cmax⟩ con M2 dominada">Tres máquinas con la central dominada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Con tres máquinas Johnson ya no es exacto en general. Sí lo es si M2 está <strong>dominada</strong>: su tiempo más largo no supera el más corto
                      de M1 o el más corto de M3.
                    </p>
                    <p>
                      <M tex={r`\max t_{i2} \le \min t_{i1}\quad \text{o}\quad \max t_{i2} \le \min t_{i3}`} />
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Entonces se aplica Johnson a dos máquinas ficticias: <M tex={r`a_i = t_{i1} + t_{i2}`} /> y <M tex={r`b_i = t_{i2} + t_{i3}`} />.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con la secuencia de las ficticias se programa el taller real de tres máquinas.</p>
                  </Reveal>
                </div>
                <div>
                  <ThreeMachineFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: Johnson</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: tiempos de cada trabajo en M1 y M2 (todos en el mismo orden). Se piden la secuencia y el makespan.</p>
                  <p className="nb-caption">Con tres máquinas, primero se comprueba la dominancia de M2 y se pasa a a y b.</p>
                </div>
                <WorkedSteps
                  id="pcp6-05-calculo"
                  steps={[
                    { tex: r`\min(t_{i1};\ t_{i2})`, reason: "Se busca el menor tiempo de cada trabajo." },
                    { tex: r`t_{i1} \le t_{i2} \Rightarrow \text{delante, por } t_{i1} \uparrow`, reason: "Si el menor está en M1, va al principio; entre ellos, de menor a mayor tiempo en M1." },
                    { tex: r`t_{i1} > t_{i2} \Rightarrow \text{detrás, por } t_{i2} \downarrow`, reason: "Si está en M2, va al final; entre ellos, de mayor a menor tiempo en M2." },
                    { tex: r`\text{inicio}_{i2} = \max(C_{i1};\ \text{fin de M2})`, reason: "Se dibuja el Gantt: en M2 cada trabajo espera a acabar en M1 y a que M2 quede libre." },
                    { tex: r`C_{\max} = \text{fin del último en M2}`, reason: "El makespan se lee al final de M2." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: acabar cuanto antes</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cinco trabajos pasan por M1 y después por M2. Elige el orden con el que el último acaba lo antes posible.</p>
                <p className="nb-caption">Pulsa los trabajos en orden; el Gantt se dibuja a la vez.</p>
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
