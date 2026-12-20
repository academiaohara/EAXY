"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P, q } from "./dibujo";
import { JobQueue, LEVEL6, jobColor, seqText } from "./gantt";
import { kauffman, setupTotal } from "./seq";
import { L4_CHALLENGE, L4_SETUP, checkL4 } from "./tema6-datos";
import { S04_DOUBTS } from "./tema6-dudas";

/** Planificación de la Producción; Tema 7; 4. Tiempos de preparación: Kauffman. */

const r = String.raw;
const DURATIONS = [5, 4, 6, 3];
const KAUFF = kauffman(L4_SETUP);
const BEST = KAUFF.reduce((a, b) => (b.total < a.total ? b : a));

/** Matriz de preparaciones S[de][a] con las casillas del recorrido marcadas en orden. */
function SetupMatrix({ x, y, S, path, cell = 40 }: { x: number; y: number; S: readonly (readonly number[])[]; path: readonly number[]; cell?: number }) {
  const used = path.slice(1).map((b, k) => [path[k]!, b] as const);
  return (
    <g fontSize={12.5}>
      <text x={x} y={y - 8} fontSize={10.5} fill={P.muted}>
        de ↓ a →
      </text>
      {S.map((_, j) => (
        <g key={`h${j}`}>
          <rect x={x + (j + 1) * cell} y={y} width={cell} height={cell * 0.7} fill={P.card} stroke={P.muted} />
          <text x={x + (j + 1.5) * cell} y={y + cell * 0.47} textAnchor="middle" fill={P.ink} fontWeight={600}>
            {`J${j + 1}`}
          </text>
        </g>
      ))}
      {S.map((row, i) => (
        <g key={`r${i}`}>
          <rect x={x} y={y + cell * 0.7 + i * cell * 0.8} width={cell} height={cell * 0.8} fill={P.card} stroke={P.muted} />
          <text x={x + cell / 2} y={y + cell * 0.7 + i * cell * 0.8 + cell * 0.52} textAnchor="middle" fill={P.ink} fontWeight={600}>
            {`J${i + 1}`}
          </text>
          {row.map((v, j) => {
            const k = used.findIndex(([a, b]) => a === i && b === j);
            return (
              <g key={j}>
                <rect
                  x={x + (j + 1) * cell}
                  y={y + cell * 0.7 + i * cell * 0.8}
                  width={cell}
                  height={cell * 0.8}
                  fill={i === j ? "#d9dde5" : k >= 0 ? "#fde7c7" : "#ffffff"}
                  stroke={P.muted}
                  style={{ transition: "fill 300ms" }}
                />
                {i !== j && (
                  <text x={x + (j + 1.5) * cell} y={y + cell * 0.7 + i * cell * 0.8 + cell * 0.52} textAnchor="middle" fill={k >= 0 ? P.orange : P.ink} fontWeight={k >= 0 ? 700 : 400}>
                    {v}
                  </text>
                )}
                {k >= 0 && (
                  <circle cx={x + (j + 1.5) * cell} cy={y + cell * 0.7 + i * cell * 0.8 + cell * 0.4} r={cell * 0.33} fill="none" stroke={P.orange} strokeWidth={1.6} />
                )}
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

/** Gantt de una máquina con las preparaciones rayadas entre trabajo y trabajo. */
function SetupGantt({ y, seq, label }: { y: number; seq: number[]; label: string }) {
  const scale = 380 / 30;
  let clock = 0;
  const pieces: { kind: "job" | "setup"; job: number; start: number; end: number }[] = [];
  seq.forEach((j, k) => {
    if (k > 0) {
      const s = L4_SETUP[seq[k - 1]!]![j]!;
      pieces.push({ kind: "setup", job: j, start: clock, end: clock + s });
      clock += s;
    }
    pieces.push({ kind: "job", job: j, start: clock, end: clock + DURATIONS[j]! });
    clock += DURATIONS[j]!;
  });
  return (
    <g>
      <text x={60} y={y - 6} fontSize={11.5} fill={P.muted}>
        {label}
      </text>
      {pieces.map((p, k) => (
        <g key={k}>
          <rect
            x={q(60 + p.start * scale)}
            y={y}
            width={q((p.end - p.start) * scale)}
            height={28}
            fill={p.kind === "job" ? jobColor(p.job) : "url(#hatch)"}
            stroke={P.ink}
            strokeWidth={p.kind === "job" ? 1 : 0.6}
          />
          {p.kind === "job" && (
            <text x={q(60 + ((p.start + p.end) / 2) * scale)} y={y + 18} fontSize={11.5} textAnchor="middle" fontWeight={600} fill={P.ink}>
              {`J${p.job + 1}`}
            </text>
          )}
        </g>
      ))}
      <text x={q(60 + clock * scale) + 6} y={y + 18} fontSize={11.5} fill={P.blue}>
        {`Cmax = ${clock}`}
      </text>
    </g>
  );
}

function Hatch() {
  return (
    <defs>
      <pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#ffffff" />
        <line x1="0" y1="0" x2="0" y2="6" stroke={P.muted} strokeWidth={1.4} />
      </pattern>
    </defs>
  );
}

function OrderFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos órdenes de los mismos trabajos con distintas preparaciones">
      <Hatch />
      <SetupMatrix x={150} y={14} S={L4_SETUP} path={beat >= 1 ? BEST.seq : []} cell={38} />
      <SetupGantt y={196} seq={[0, 1, 2, 3]} label="J1 – J2 – J3 – J4: preparaciones 3 + 2 + 4 = 9" />
      {beat >= 1 && <SetupGantt y={256} seq={BEST.seq} label={`${seqText(BEST.seq)}: preparaciones ${BEST.total}`} />}
    </svg>
  );
}

function KauffmanFigure({ beat }: { beat: number }) {
  const shown = KAUFF[Math.min(beat, KAUFF.length - 1)]!;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Algoritmo de Kauffman: desde cada trabajo, al más barato que quede">
      <SetupMatrix x={40} y={20} S={L4_SETUP} path={beat >= 1 ? BEST.seq : shown.seq.slice(0, 2)} cell={40} />
      {KAUFF.map((k, i) => (
        <text key={i} x={270} y={60 + i * 30} fontSize={12.5} fill={k === BEST && beat >= 2 ? P.green : P.ink} fontWeight={k === BEST && beat >= 2 ? 700 : 400} opacity={beat >= 1 ? 1 : i === 0 ? 1 : 0.15}>
          {`${seqText(k.seq)}: ${k.total}`}
        </text>
      ))}
      {beat >= 2 && (
        <text x={270} y={200} fontSize={12.5} fill={P.green}>
          Mejor: empezar por J1, con 6 minutos
        </text>
      )}
    </svg>
  );
}

function ChallengeFigure({ seq, onAdd, onUndo }: { seq: number[]; onAdd: (j: number) => void; onUndo: () => void }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Elige el orden de los cinco trabajos con menos preparación">
      <SetupMatrix x={20} y={20} S={L4_CHALLENGE} path={seq} cell={40} />
      <text x={290} y={60} fontSize={12} fill={P.muted}>
        Orden elegido
      </text>
      <text x={290} y={84} fontSize={14} fill={P.ink} fontWeight={600}>
        {seq.length ? seqText(seq) : "—"}
      </text>
      <text x={290} y={112} fontSize={13} fill={P.orange}>
        {`Preparaciones: ${setupTotal(L4_CHALLENGE, seq)} min`}
      </text>
      <JobQueue x={20} y={268} jobs={L4_CHALLENGE.length} placed={seq} onAdd={onAdd} onUndo={onUndo} />
    </svg>
  );
}

type State = { seq: number[]; checked: boolean };
const INITIAL: State = { seq: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.seq) && s.seq.every((j) => Number.isInteger(j) && j >= 0 && j < L4_CHALLENGE.length) && new Set(s.seq).size === s.seq.length;
  return ok ? { seq: s.seq!, checked: s.checked === true } : INITIAL;
};

export default function S04Preparaciones() {
  const [state, setState] = useNotebookState("pcp6-04", INITIAL, validate);
  const result = state.checked ? checkL4(state.seq) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Cuando el orden cambia el makespan", beats: 2, tutor: { doubts: S04_DOUBTS[0] } },
    { title: "El algoritmo de Kauffman", beats: 3, tutor: { doubts: S04_DOUBTS[1] } },
    { title: "Cómo se calcula: Kauffman", tutor: { doubts: S04_DOUBTS[2] } },
    { title: "Reto: la menor preparación", done: solved, tutor: { doubts: S04_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="pcp6-04" title="Tiempos de preparación" level={LEVEL6} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; limpiezas y cambios de utillaje">Cuando el orden cambia el makespan</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Entre un trabajo y el siguiente hay que preparar la máquina (limpiar, cambiar color o utillaje), y ese tiempo depende de la pareja: pasar de J1 a
                      J2 no cuesta lo mismo que de J2 a J1. Se recoge en una matriz <M tex={r`s_{ij}`} />.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Como <M tex={r`\sum t_i`} /> es fijo, minimizar <M tex={r`C_{\max} = \sum t_i + \sum s`} /> es minimizar la suma de preparaciones. Es el problema
                      del viajante: con muchos trabajos no se pueden probar todos los órdenes.
                    </p>
                    <Note tone="blue">Si los trabajos se hacen una sola vez, no se suma la preparación del último al primero; si el ciclo se repite, sí.</Note>
                  </Reveal>
                </div>
                <div>
                  <OrderFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el vecino más barato">El algoritmo de Kauffman</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Se empieza por un trabajo y se pasa siempre al que tiene menor preparación desde él, sin repetir. Desde J1: el más barato es J4 (2); desde J4, J3
                      (1); desde J3 solo queda J2 (3).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se repite empezando por cada uno de los trabajos, porque el primero condiciona todo lo demás.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se queda la secuencia con menor suma: J1 – J4 – J3 – J2, con 6 minutos.</p>
                    <Note tone="purple">Es una heurística: suele dar buenas soluciones, pero no garantiza el óptimo. Si hay empates, se prueban todas las ramas.</Note>
                  </Reveal>
                </div>
                <div>
                  <KauffmanFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: Kauffman</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: la duración de cada trabajo y la matriz de preparaciones. Se piden el orden, la preparación total y el makespan.</p>
                  <p className="nb-caption">Ojo con cómo está escrita la matriz: hay que saber si las filas son «de» y las columnas «a», o al revés.</p>
                </div>
                <WorkedSteps
                  id="pcp6-04-calculo"
                  steps={[
                    { tex: r`J_a \to \arg\min_{j\ \text{libre}} s_{aj}`, reason: "Desde el trabajo actual se pasa al que menos preparación pide entre los que quedan." },
                    { tex: r`\text{repetir hasta programar todos}`, reason: "Así se obtiene una secuencia por cada trabajo inicial." },
                    { tex: r`\sum s = s_{12} + s_{23} + \dots`, reason: "Se suma la preparación de cada secuencia (sin volver al primero si no es cíclico)." },
                    { tex: r`\min \sum s`, reason: "Se elige la de menor suma." },
                    { tex: r`C_{\max} = \sum t_i + \sum s`, reason: "El makespan es la suma de duraciones más la de preparaciones." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la menor preparación</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cinco lotes que se hacen una sola vez. Elige el orden con la menor suma de preparaciones.</p>
                <p className="nb-caption">Pulsa los trabajos en orden; las casillas usadas se marcan en la matriz (fila: de dónde vienes; columna: a dónde vas).</p>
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
