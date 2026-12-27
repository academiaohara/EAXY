"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P, q } from "./dibujo";
import { LEVEL6, jobColor } from "./gantt";
import { assignCost, indexMethod, indices, type LoadData } from "./seq";
import { L8_CHALLENGE, L8_LOAD, checkL8 } from "./tema6-datos";
import { S08_DOUBTS } from "./tema6-dudas";

/** Planificación de la Producción; Tema 7; 8. Carga de máquinas: método de los índices. */

const r = String.raw;
const fmt = (v: number) => String(Math.round(v * 100) / 100).replace(".", ",");
const IDX = indices(L8_LOAD);
const METHOD = indexMethod(L8_LOAD);

/** Tabla trabajo × máquina (coste; horas, o índice) y debajo la carga de cada máquina frente a su capacidad. */
function LoadBoard({
  data,
  assign,
  showIndex = false,
  onPick,
  label,
}: {
  data: LoadData;
  assign: readonly number[];
  showIndex?: boolean;
  onPick?: (job: number, m: number) => void;
  label: string;
}) {
  const n = data.cost.length;
  const cw = 120;
  const rh = Math.min(34, 170 / n);
  const x0 = 70;
  const y0 = 30;
  const I = indices(data);
  const realLoad = [0, 1].map((k) => assign.reduce((s, m, i) => (m === k ? s + (data.time[i]![k] ?? 0) : s), 0));
  const maxCap = Math.max(...data.cap, ...realLoad);
  const barY = y0 + rh * (n + 1) + 26;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={label}>
      {[0, 1].map((k) => (
        <g key={k}>
          <rect x={x0 + 40 + k * cw} y={y0} width={cw} height={rh} fill={P.card} stroke={P.muted} />
          <text x={x0 + 40 + k * cw + cw / 2} y={y0 + rh / 2 + 4} fontSize={12.5} textAnchor="middle" fontWeight={700} fill={P.ink}>
            {`M${k + 1}`}
          </text>
        </g>
      ))}
      <text x={x0 + 40 + 2 * cw + 10} y={y0 + rh / 2 + 4} fontSize={10.5} fill={P.muted}>
        {showIndex ? "índice" : "€; h"}
      </text>
      {data.cost.map((row, i) => (
        <g key={i}>
          <rect x={x0} y={y0 + (i + 1) * rh} width={40} height={rh} fill={jobColor(i)} stroke={P.muted} />
          <text x={x0 + 20} y={y0 + (i + 1) * rh + rh / 2 + 4} fontSize={12} textAnchor="middle" fontWeight={700} fill={P.ink}>
            {`J${i + 1}`}
          </text>
          {row.map((c, k) => {
            const on = assign[i] === k;
            const text = showIndex ? fmt(I[i]![k] ?? 0) : `${c} €; ${data.time[i]![k]} h`;
            const cell = (
              <>
                <rect x={x0 + 40 + k * cw} y={y0 + (i + 1) * rh} width={cw} height={rh} fill={on ? "#fde7c7" : "#ffffff"} stroke={on ? P.orange : P.muted} strokeWidth={on ? 2 : 1} style={{ transition: "fill 250ms" }} />
                <text x={x0 + 40 + k * cw + cw / 2} y={y0 + (i + 1) * rh + rh / 2 + 4} fontSize={12} textAnchor="middle" fill={on ? P.orange : P.ink} fontWeight={on ? 700 : 400}>
                  {text}
                </text>
              </>
            );
            return onPick ? (
              <g
                key={k}
                role="button"
                tabIndex={0}
                aria-label={`J${i + 1} a M${k + 1}`}
                aria-pressed={on}
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={() => onPick(i, k)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onPick(i, k);
                  }
                }}
              >
                {cell}
              </g>
            ) : (
              <g key={k}>{cell}</g>
            );
          })}
        </g>
      ))}
      {[0, 1].map((k) => {
        const y = barY + k * 34;
        const w = 300;
        const over = realLoad[k]! > data.cap[k]!;
        return (
          <g key={`b${k}`}>
            <text x={x0 + 30} y={y + 15} fontSize={12} textAnchor="end" fontWeight={700} fill={P.ink}>
              {`M${k + 1}`}
            </text>
            <rect x={x0 + 40} y={y} width={q((realLoad[k]! / maxCap) * w)} height={20} rx={3} fill={over ? "#f4b7b2" : "#b9e0c2"} stroke={over ? P.red : P.green} style={{ transition: "width 300ms" }} />
            <line x1={q(x0 + 40 + (data.cap[k]! / maxCap) * w)} y1={y - 4} x2={q(x0 + 40 + (data.cap[k]! / maxCap) * w)} y2={y + 24} stroke={P.ink} strokeWidth={2} strokeDasharray="4 3" />
            <text x={x0 + 40 + w + 14} y={y + 15} fontSize={12} fill={over ? P.red : P.ink}>
              {`${realLoad[k]} / ${data.cap[k]} h`}
            </text>
          </g>
        );
      })}
      {assign.every((m) => m >= 0) && (
        <text x={470} y={barY - 8} fontSize={13} textAnchor="end" fill={P.blue} fontWeight={600}>
          {`Coste: ${assignCost(data, assign)} €`}
        </text>
      )}
    </svg>
  );
}

type State = { assign: number[]; checked: boolean };
const INITIAL: State = { assign: L8_CHALLENGE.cost.map(() => -1), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = Array.isArray(s.assign) && s.assign.length === L8_CHALLENGE.cost.length && s.assign.every((m) => m === -1 || m === 0 || m === 1);
  return ok ? { assign: s.assign!, checked: s.checked === true } : INITIAL;
};

export default function S08Carga() {
  const [state, setState] = useNotebookState("pcp6-08", INITIAL, validate);
  const result = state.checked ? checkL8(state.assign) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Qué máquina hace cada trabajo", beats: 2, tutor: { doubts: S08_DOUBTS[0] } },
    { title: "El método de los índices", beats: 4, tutor: { doubts: S08_DOUBTS[1] } },
    { title: "El modelo de asignación", tutor: { doubts: S08_DOUBTS[2] } },
    { title: "Cómo se calcula: método de los índices", tutor: { doubts: S08_DOUBTS[3] } },
    { title: "Reto: la carga más barata", done: solved, tutor: { doubts: S08_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="pcp6-08" title="Carga de máquinas" level={LEVEL6} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; asignar antes de secuenciar">Qué máquina hace cada trabajo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Antes de ordenar hay que decidir qué máquina hace cada trabajo. Cada pareja tiene su coste y su tiempo, y cada máquina tiene unas horas
                      disponibles.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Mandar cada trabajo a su máquina más barata cuesta {assignCost(L8_LOAD, METHOD.steps[0]!.assign)} €, pero M1 se pasa de sus horas. Los{" "}
                      <strong>gráficos de carga</strong> lo muestran: barra de horas frente a la capacidad.
                    </p>
                    <Note tone="blue">Por tanteo se mueven trabajos hasta que todo cabe; los métodos de esta lección ordenan ese tanteo.</Note>
                  </Reveal>
                </div>
                <div>
                  <LoadBoard data={L8_LOAD} assign={beat >= 1 ? METHOD.steps[0]!.assign : L8_LOAD.cost.map(() => -1)} label="Coste y horas de cuatro trabajos en dos máquinas, con la carga de cada máquina" />
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const step = METHOD.steps[Math.min(Math.max(beat - 1, 0), METHOD.steps.length - 1)]!;
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánto encarece cada cambio">El método de los índices</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El índice divide cada coste entre el más barato de su trabajo: <M tex={r`I_{ij} = \frac{c_{ij}}{\min_k c_{ik}}`} />. Vale 1 en la máquina
                      preferida y dice cuánto encarece mandarlo a otra.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se asigna cada trabajo a su índice 1. Si una máquina se pasa, se mueve de ella el trabajo con menor índice en otra máquina con hueco.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>J1 (1,25) pasa a M2; ahora se pasa M2, y de ella sale J2 (1,11) hacia M1.</p>
                  </Reveal>
                  <Reveal at={3} beat={beat}>
                    <p>
                      Todo cabe con {assignCost(L8_LOAD, METHOD.assign)} €. Es un método aproximado: hay que comprobar la carga final, y no siempre da la mejor.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <LoadBoard data={L8_LOAD} assign={beat >= 1 ? step.assign : IDX.map((row) => row.indexOf(1))} showIndex label="Índices de cada trabajo y movimientos hasta que la carga cabe" />
                </div>
              </div>
            </>
          );
        }
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el modelo exacto">El modelo de asignación</PageHeading>
              <p className="nb-lead">Con variables binarias se obtiene la carga óptima (como en el tema de modelos lineales).</p>
              <Formula tex={r`x_{ij} = 1 \text{ si el trabajo } i \text{ va a la máquina } j`} />
              <Formula tex={r`\min z = \sum_i \sum_j c_{ij}\,x_{ij}`} />
              <Formula tex={r`\sum_j x_{ij} = 1 \quad \text{(cada trabajo, a una máquina)}`} />
              <Formula tex={r`\sum_i t_{ij}\,x_{ij} \le H_j \quad \text{(horas de cada máquina)}`} />
              <p className="nb-caption">Si una pareja no es posible, se quita su variable o se fija a 0.</p>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: método de los índices</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: coste y tiempo de cada lote en cada máquina y horas disponibles. Se pide la asignación y su coste.</p>
                  <p className="nb-caption">Si se da el coste por pieza, el coste del lote es piezas × coste unitario + preparación; igual con el tiempo.</p>
                </div>
                <WorkedSteps
                  id="pcp6-08-calculo"
                  steps={[
                    { tex: r`I_{ij} = \frac{c_{ij}}{\min_k c_{ik}}`, reason: "Índice de cada trabajo en cada máquina." },
                    { tex: r`I_{ij} = 1 \Rightarrow x_{ij} = 1`, reason: "Cada trabajo empieza en su máquina más barata." },
                    { tex: r`\sum_i t_{ij} > H_j \ ?`, reason: "Se suman las horas de cada máquina y se comparan con la capacidad." },
                    { tex: r`\text{mover el de menor } I \text{ en otra máquina}`, reason: "De la máquina sobrecargada sale el trabajo que menos encarece al cambiar." },
                    { tex: r`\text{repetir y sumar } c_{ij}`, reason: "Cuando todo cabe, se suma el coste de la asignación." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la carga más barata</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Cinco trabajos y dos máquinas. Asigna cada trabajo a una máquina de forma que todo quepa y el coste sea el mínimo.</p>
                <p className="nb-caption">Pulsa la casilla de la máquina que hará cada trabajo; las barras muestran las horas frente a la capacidad (línea discontinua).</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <LoadBoard
                  data={L8_CHALLENGE}
                  assign={state.assign}
                  onPick={(job, m) => setState((s) => ({ assign: s.assign.map((v, i) => (i === job ? m : v)), checked: false }))}
                  label="Asigna cada trabajo a una máquina pulsando su casilla"
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
