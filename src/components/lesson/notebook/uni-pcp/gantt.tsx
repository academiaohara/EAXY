"use client";

import { P, q } from "./dibujo";
import type { Timed } from "./seq";

/** Piezas de dibujo del Tema 7 (Secuenciación de tareas): diagrama de Gantt, cola de trabajos y tablas de datos. */

export const LEVEL6 = "Planificación de la Producción; Tema 7";

/** Color de cada trabajo (J1, J2…), el mismo en todas las hojas. */
export const JOB_COLORS = ["#a9cbef", "#f5c59a", "#b9e0c2", "#e3c3ec", "#f6e39a", "#f4b7b2", "#c8d3dc", "#bfe6e6", "#e8d1b5", "#d4d0f5"];
export const jobColor = (job: number) => JOB_COLORS[job % JOB_COLORS.length]!;

export type GanttRow = { label: string; bars: Timed[] };

/** Marco de un Gantt: zona de dibujo y escala de tiempo. */
export type GanttFrame = { x: number; y: number; w: number; rowH: number; tmax: number; step: number };

export const gx = (f: GanttFrame, t: number) => q(f.x + (t / f.tmax) * f.w);

/**
 * Diagrama de Gantt: una fila por máquina, cada trabajo una barra con su nombre, eje de tiempo debajo y, si se dan,
 * flechas de las fechas de entrega (`due`) y los fines de cada trabajo (`ends`).
 */
export function Gantt({
  f,
  rows,
  upTo = Infinity,
  due = [],
  ends = [],
  highlight = [],
}: {
  f: GanttFrame;
  rows: GanttRow[];
  /** Barras dibujadas (en el orden de cada fila); el resto, en blanco. */
  upTo?: number;
  due?: { job: number; t: number }[];
  ends?: { job: number; t: number; color?: string }[];
  highlight?: number[];
}) {
  const bottom = f.y + rows.length * f.rowH + 6;
  const ticks = Array.from({ length: Math.floor(f.tmax / f.step) + 1 }, (_, k) => k * f.step);
  return (
    <g>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={gx(f, t)} y1={f.y - 4} x2={gx(f, t)} y2={bottom} stroke={P.grid} strokeWidth={1} />
          <text x={gx(f, t)} y={bottom + 14} fontSize={10.5} textAnchor="middle" fill={P.muted}>
            {t}
          </text>
        </g>
      ))}
      <line x1={f.x} y1={bottom} x2={f.x + f.w + 8} y2={bottom} stroke={P.ink} strokeWidth={1.4} />
      {rows.map((row, r) => (
        <g key={row.label}>
          <text x={f.x - 8} y={q(f.y + r * f.rowH + f.rowH / 2 + 4)} fontSize={12.5} textAnchor="end" fill={P.ink} fontWeight={600}>
            {row.label}
          </text>
          {row.bars.map((b, k) => {
            const x1 = gx(f, b.start);
            const x2 = gx(f, b.end);
            const shown = k < upTo;
            return (
              <g key={`${b.job}-${k}`} opacity={shown ? 1 : 0} style={{ transition: "opacity 350ms" }}>
                <rect
                  x={x1}
                  y={f.y + r * f.rowH + 3}
                  width={Math.max(0, x2 - x1)}
                  height={f.rowH - 8}
                  rx={4}
                  fill={jobColor(b.job)}
                  stroke={highlight.includes(b.job) ? P.red : P.ink}
                  strokeWidth={highlight.includes(b.job) ? 2.2 : 1}
                />
                {x2 - x1 >= 18 && (
                  <text x={q((x1 + x2) / 2)} y={q(f.y + r * f.rowH + f.rowH / 2 + 2)} fontSize={11.5} textAnchor="middle" fill={P.ink} fontWeight={600}>
                    {`J${b.job + 1}`}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      ))}
      {due.map((d) => (
        <g key={`d${d.job}`}>
          <path d={`M ${gx(f, d.t)} ${bottom + 20} l -4 8 h 8 z`} fill={P.orange} />
          <text x={gx(f, d.t)} y={bottom + 40} fontSize={10} textAnchor="middle" fill={P.orange}>
            {`d${d.job + 1}`}
          </text>
        </g>
      ))}
      {ends.map((e) => (
        <text key={`e${e.job}`} x={gx(f, e.t)} y={f.y - 8} fontSize={10.5} textAnchor="middle" fill={e.color ?? P.blue}>
          {`C${e.job + 1}`}
        </text>
      ))}
    </g>
  );
}

/**
 * Cola de trabajos por programar: cada uno es un botón; al pulsarlo pasa al final de la secuencia. El último programado
 * se puede devolver a la cola pulsando «Quitar el último».
 */
export function JobQueue({
  x,
  y,
  jobs,
  placed,
  onAdd,
  onUndo,
  label = (j: number) => `J${j + 1}`,
}: {
  x: number;
  y: number;
  jobs: number;
  placed: readonly number[];
  onAdd: (job: number) => void;
  onUndo: () => void;
  label?: (job: number) => string;
}) {
  const waiting = Array.from({ length: jobs }, (_, j) => j).filter((j) => !placed.includes(j));
  return (
    <g>
      <text x={x} y={y - 6} fontSize={11} fill={P.muted}>
        Por programar (pulsa en orden)
      </text>
      {waiting.map((j, k) => (
        <g
          key={j}
          role="button"
          tabIndex={0}
          aria-label={`Programar ${label(j)}`}
          data-notebook-interactive="true"
          style={{ cursor: "pointer" }}
          onClick={() => onAdd(j)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onAdd(j);
            }
          }}
        >
          <rect x={x + k * 46} y={y} width={40} height={24} rx={6} fill={jobColor(j)} stroke={P.ink} strokeWidth={1.2} />
          <text x={x + k * 46 + 20} y={y + 16} fontSize={12} textAnchor="middle" fill={P.ink} fontWeight={700}>
            {label(j)}
          </text>
        </g>
      ))}
      {placed.length > 0 && (
        <g
          role="button"
          tabIndex={0}
          aria-label="Quitar el último"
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
          <rect x={x + 330} y={y} width={100} height={24} rx={12} fill="#ffffff" stroke={P.muted} strokeWidth={1.2} />
          <text x={x + 380} y={y + 16} fontSize={11.5} textAnchor="middle" fill={P.muted}>
            ↶ Quitar el último
          </text>
        </g>
      )}
    </g>
  );
}

/** Tabla de datos compacta (una columna por trabajo). */
export function DataTable({ x, y, rows, cols, cw = 40, rh = 22, hiCols = [], hiCells = [] }: { x: number; y: number; rows: { label: string; values: (string | number)[] }[]; cols: string[]; cw?: number; rh?: number; hiCols?: number[]; hiCells?: [number, number][] }) {
  const lw = 46;
  return (
    <g fontSize={12}>
      {cols.map((c, j) => (
        <g key={c}>
          <rect x={x + lw + j * cw} y={y} width={cw} height={rh} fill={hiCols.includes(j) ? "#fde7c7" : P.card} stroke={P.muted} />
          <text x={x + lw + j * cw + cw / 2} y={y + rh / 2 + 4} textAnchor="middle" fill={P.ink} fontWeight={600}>
            {c}
          </text>
        </g>
      ))}
      {rows.map((row, i) => (
        <g key={row.label}>
          <rect x={x} y={y + (i + 1) * rh} width={lw} height={rh} fill={P.card} stroke={P.muted} />
          <text x={x + lw / 2} y={y + (i + 1) * rh + rh / 2 + 4} textAnchor="middle" fill={P.ink}>
            {row.label}
          </text>
          {row.values.map((v, j) => {
            const hi = hiCols.includes(j) || hiCells.some(([r, c]) => r === i && c === j);
            return (
              <g key={j}>
                <rect x={x + lw + j * cw} y={y + (i + 1) * rh} width={cw} height={rh} fill={hi ? "#fde7c7" : "#ffffff"} stroke={P.muted} style={{ transition: "fill 300ms" }} />
                <text x={x + lw + j * cw + cw / 2} y={y + (i + 1) * rh + rh / 2 + 4} textAnchor="middle" fill={P.ink}>
                  {String(v)}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

/** Rótulo de una secuencia: «⟨J3; J1; J2⟩». */
export const seqText = (seq: readonly number[]) => `⟨${seq.map((j) => `J${j + 1}`).join("; ")}⟩`;

/** Filas de Gantt de un flow shop de permutación (P[i][k]: trabajo i en la máquina k) para una secuencia. */
export function flowRows(P: readonly (readonly number[])[], seq: readonly number[], names?: string[]): GanttRow[] {
  const m = P[0]!.length;
  const free = Array.from({ length: m }, () => 0);
  const rows: GanttRow[] = Array.from({ length: m }, (_, k) => ({ label: names?.[k] ?? `M${k + 1}`, bars: [] }));
  for (const i of seq) {
    let ready = 0;
    for (let k = 0; k < m; k += 1) {
      const start = Math.max(free[k]!, ready);
      ready = start + P[i]![k]!;
      free[k] = ready;
      if (P[i]![k]! > 0) rows[k]!.bars.push({ job: i, start, end: ready });
    }
  }
  return rows;
}
