"use client";

import { CheckButton, Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { P } from "./dibujo";
import { DataTable } from "./gantt";
import { capacityLists } from "./cap";
import { LEVEL5, LoadChart, WC_COLORS, fmt } from "./capchart";
import { L4, L4_LOAD, applyMoves, checkL4, type Move } from "./tema5-datos";
import { C04_DOUBTS } from "./tema5-dudas";

/** Planificación de la Producción; Tema 5; 4. Listas de capacidad: carga = BoLᵀ × MPS. */

const r = String.raw;
const WEEKS = ["1", "2", "3", "4"];
const BOLT = [0, 1].map((c) => L4.bol.map((row) => row[c]!));

/** MPS con casillas pulsables (adelantar 5 unidades a la semana anterior) y la carga de los dos centros. */
function Board({ moves, onMove, onUndo }: { moves: readonly Move[]; onMove?: (m: Move) => void; onUndo?: () => void }) {
  const mps = applyMoves(moves);
  const load = capacityLists(L4.bol, mps);
  const x0 = 70;
  const y0 = 26;
  const cw = 80;
  const rh = 28;
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="MPS de dos productos y carga de dos centros frente a su capacidad">
      {WEEKS.map((w, t) => (
        <g key={w}>
          <rect x={x0 + 40 + t * cw} y={y0} width={cw} height={rh} fill={P.card} stroke={P.muted} />
          <text x={x0 + 40 + t * cw + cw / 2} y={y0 + 18} fontSize={12} textAnchor="middle" fontWeight={700} fill={P.ink}>
            {`Semana ${w}`}
          </text>
        </g>
      ))}
      {mps.map((row, p) => (
        <g key={p}>
          <rect x={x0} y={y0 + (p + 1) * rh} width={40} height={rh} fill={P.card} stroke={P.muted} />
          <text x={x0 + 20} y={y0 + (p + 1) * rh + 18} fontSize={12} textAnchor="middle" fontWeight={700} fill={P.ink}>
            {`P${p + 1}`}
          </text>
          {row.map((v, t) => {
            const changed = v !== L4.mps[p]![t];
            const cell = (
              <>
                <rect x={x0 + 40 + t * cw} y={y0 + (p + 1) * rh} width={cw} height={rh} fill={changed ? "#fde7c7" : "#ffffff"} stroke={P.muted} />
                <text x={x0 + 40 + t * cw + cw / 2} y={y0 + (p + 1) * rh + 18} fontSize={12.5} textAnchor="middle" fill={changed ? P.orange : P.ink}>
                  {onMove && t > 0 && v >= L4.step ? `◀ ${v}` : String(v)}
                </text>
              </>
            );
            if (!onMove || t === 0 || v < L4.step) return <g key={t}>{cell}</g>;
            return (
              <g
                key={t}
                role="button"
                tabIndex={0}
                aria-label={`Adelantar P${p + 1} de la semana ${t + 1}`}
                data-notebook-interactive="true"
                style={{ cursor: "pointer" }}
                onClick={() => onMove([p, t])}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onMove([p, t]);
                  }
                }}
              >
                {cell}
              </g>
            );
          })}
        </g>
      ))}
      {onUndo && moves.length > 0 && (
        <g
          role="button"
          tabIndex={0}
          aria-label="Deshacer el último"
          data-notebook-interactive="true"
          style={{ cursor: "pointer" }}
          onClick={onUndo}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onUndo();
            }
          }}
        >
          <rect x={350} y={114} width={120} height={22} rx={6} fill="#ffffff" stroke={P.ink} />
          <text x={410} y={129} fontSize={11.5} textAnchor="middle" fill={P.ink}>
            Deshacer el último
          </text>
        </g>
      )}
      {load.map((row, c) => (
        <LoadChart key={c} x={40 + c * 230} y={162} w={190} h={124} loads={row} cap={L4.cap[c]!} max={90} title={`WC${c + 1}; C = ${L4.cap[c]} h`} color={WC_COLORS[c]} />
      ))}
    </svg>
  );
}

type State = { moves: Move[]; checked: boolean };
const INITIAL: State = { moves: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok =
    Array.isArray(s.moves) &&
    s.moves.every((m) => Array.isArray(m) && m.length === 2 && (m[0] === 0 || m[0] === 1) && Number.isInteger(m[1]) && m[1] >= 1 && m[1] <= 3);
  return ok ? { moves: s.moves as Move[], checked: s.checked === true } : INITIAL;
};

export default function C04Listas() {
  const [state, setState] = useNotebookState("pcp5-04", INITIAL, validate);
  const result = state.checked ? checkL4(state.moves) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Carga = BoLᵀ × MPS", beats: 3, tutor: { doubts: C04_DOUBTS[0] } },
    { title: "El gráfico de cada centro", beats: 2, tutor: { doubts: C04_DOUBTS[1] } },
    { title: "Qué hacer si no cabe", tutor: { doubts: C04_DOUBTS[2] } },
    { title: "Cómo se calcula: listas de capacidad", tutor: { doubts: C04_DOUBTS[3] } },
    { title: "Reto: haz que quepa", done: solved, tutor: { doubts: C04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="pcp5-04" title="Listas de capacidad" level={LEVEL5} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un producto de matrices">Carga = BoLᵀ × MPS</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Las <strong>listas de capacidad</strong> usan la BoL de cada producto: ya no hace falta repartir con el histórico.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La carga de un centro en una semana es la suma, producto a producto, de sus horas en ese centro por las unidades del MPS.</p>
                    <Formula tex={r`\text{carga}_{c,t} = \sum_p \text{BoL}_{p,c} \cdot \text{MPS}_{p,t}`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      Escrito con matrices, es la traspuesta de la BoL (centros en filas) por el MPS (productos en filas). En la semana 3: WC1 = 2 · 25 + 1 · 20 ={" "}
                      {L4_LOAD[0]![2]} h.
                    </p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Traspuesta de la BoL por el MPS da la carga de cada centro">
                  <text x={20} y={30} fontSize={11.5} fill={P.muted}>
                    BoLᵀ (h por unidad)
                  </text>
                  <DataTable x={20} y={38} cols={["P1", "P2"]} cw={40} rows={BOLT.map((row, c) => ({ label: `WC${c + 1}`, values: row }))} hiCells={beat >= 2 ? [[0, 0], [0, 1]] : []} />
                  <text x={186} y={30} fontSize={11.5} fill={P.muted}>
                    MPS (unidades)
                  </text>
                  <DataTable x={186} y={38} cols={WEEKS} cw={56} rows={L4.mps.map((row, p) => ({ label: `P${p + 1}`, values: [...row] }))} hiCols={beat >= 2 ? [2] : []} />
                  {beat >= 1 && (
                    <>
                      <text x={186} y={160} fontSize={11.5} fill={P.muted}>
                        Carga (h)
                      </text>
                      <DataTable
                        x={186}
                        y={168}
                        cols={WEEKS}
                        cw={56}
                        rows={L4_LOAD.map((row, c) => ({ label: `WC${c + 1}`, values: row.map((v) => fmt(v)) }))}
                        hiCells={beat >= 2 ? [[0, 2]] : []}
                      />
                      <text x={150} y={205} fontSize={22} textAnchor="middle" fill={P.ink}>
                        =
                      </text>
                    </>
                  )}
                </svg>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; leer la sobrecarga">El gráfico de cada centro</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada fila de la carga se dibuja frente a la capacidad de su centro: una barra por semana y una raya roja.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      Los dos centros se pasan en la semana 3 ({L4_LOAD[0]![2]} frente a {L4.cap[0]} h; {L4_LOAD[1]![2]} frente a {L4.cap[1]} h), pero las otras
                      semanas tienen hueco.
                    </Note>
                    <p>Si la carga total cabe en el horizonte, mover parte del plan a semanas con hueco puede bastar.</p>
                  </Reveal>
                </div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Carga de dos centros por semana frente a su capacidad">
                  {L4_LOAD.map((row, c) => (
                    <LoadChart key={c} x={40 + c * 230} y={60} w={190} h={210} loads={row} cap={L4.cap[c]!} max={90} title={`WC${c + 1}; C = ${L4.cap[c]} h`} color={WC_COLORS[c]} />
                  ))}
                </svg>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; capacidad o plan">Qué hacer si no cabe</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Hay dos caminos: subir la capacidad del centro en ese periodo o cambiar el plan.</p>
                  <Note tone="blue">Subir la capacidad: horas extra, otro turno, pasar personal de otro centro, subcontratar una operación.</Note>
                  <Note tone="purple">Cambiar el plan: adelantar producción a semanas con hueco (crea inventario) o retrasarla (se arriesga a entregar tarde).</Note>
                </div>
                <div>
                  <p>Una sobrecarga leve suele resolverse con horas extra. Una sobrecarga grande o repetida pide un turno más o revisar el MPS.</p>
                  <p className="nb-caption">Una carga muy por debajo de la capacidad también es un aviso: el centro está infrautilizado.</p>
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: listas de capacidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: BoL de cada producto, MPS y capacidad de cada centro. Se pide la carga por centro y periodo y dónde no cabe.</p>
                  <p className="nb-caption">Si la BoL está en minutos y la capacidad en horas, hay que pasar todo a la misma unidad y al mismo periodo.</p>
                </div>
                <WorkedSteps
                  id="pcp5-04-calculo"
                  steps={[
                    { tex: r`\text{BoL}_{p,c}`, reason: "Horas de cada producto en cada centro (lección anterior)." },
                    { tex: r`\text{carga} = \text{BoL}^{T} \cdot \text{MPS}`, reason: "Centros en filas por productos en filas: sale centros × periodos." },
                    { tex: r`C_{c,t} = T \cdot U \cdot E`, reason: "Capacidad de cada centro y periodo." },
                    { tex: r`\text{carga}_{c,t} > C_{c,t} \ ?`, reason: "Se dibuja y se proponen horas extra, turnos o cambios del MPS." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: haz que quepa</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Adelanta producción del MPS hasta que ningún centro pase de su capacidad. No se puede retrasar nada.</p>
                <p className="nb-caption">Pulsa una casilla (◀) para pasar {L4.step} unidades de esa semana a la anterior; las barras se recalculan.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <Board
                moves={state.moves}
                onMove={(m) => setState((s) => ({ moves: [...s.moves, m], checked: false }))}
                onUndo={() => setState((s) => ({ moves: s.moves.slice(0, -1), checked: false }))}
              />
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
