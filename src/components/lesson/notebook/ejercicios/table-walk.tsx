"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HandMath, HandText } from "./hand-math";
import { NotebookInstant, useNotebookInstant } from "../tween";

/**
 * Paso con tabla: dentro de un paso de la resolución, una o varias tablas que se rellenan casilla a casilla. Al lado,
 * el cálculo de la casilla activa (la regla en símbolos y después con los números) y, debajo, un controlador propio
 * del paso para recorrer las casillas. Lo usan los problemas de tablas (MRP, MPS, capacidad…); ver
 * `docs/cuaderno-libreta.md` → «Ejercicios con tabla paso a paso».
 */

/** Casilla de una tabla del paso. `col` cuenta desde 0; −1 es la columna inicial (`lead`). */
export type WalkRef = { table: string; row: string; col: number };

/**
 * Una posición del controlador. Si es una casilla de tabla lleva su `table`, `row` y `col`; si el paso es un dibujo
 * (un Gantt que se construye decisión a decisión), no lleva casilla y el dibujo se pinta con `figure(at)`.
 */
export type WalkCell = Partial<WalkRef> & {
  /** Lo que se escribe en la casilla. */
  value: string;
  /** Qué casilla es («Necesidad neta; semana 3»). */
  label: string;
  /** La regla en símbolos (TeX). */
  sym?: string;
  /** La regla con los números de esta casilla (TeX). */
  num: string;
  /** Qué significa el resultado, en una frase. */
  why?: string;
  /** Casillas de las que sale el cálculo: se marcan mientras se calcula esta. */
  src?: WalkRef[];
  /** Otras casillas que se escriben a la vez (la simétrica de una matriz, el principio copiado de una rama…). */
  also?: { ref: WalkRef; value: string }[];
};

export type WalkTable = {
  id: string;
  title: string;
  /** Cabeceras de las columnas (semanas…). */
  cols: string[];
  /** Columna inicial a la izquierda (EX₀, pedidos atrasados…), con su cabecera. */
  lead?: string;
  rows: { key: string; label: string }[];
  /** Lo que se ve desde el principio: datos del enunciado o tablas de pasos anteriores. Clave `fila|col`. */
  given: Record<string, string>;
  /** Ancho de la columna de rótulos, si son palabras («Criterio») y no claves cortas. */
  keyWidth?: string;
};

export type TableWalk = {
  tables?: WalkTable[];
  /** Dibujo del paso en la posición `at` del controlador (lo hecho hasta ella, con la decisión actual marcada). */
  figure?: (at: number) => ReactNode;
  cells: WalkCell[];
  /** Qué es cada posición del controlador («Elección», «Operación»); por defecto, «Casilla». */
  unit?: string;
  /** Tablas pequeñas una al lado de otra (una tabla que se parte en otras), en lugar de una debajo de otra. */
  side?: boolean;
};

const cellKey = (r: Partial<WalkRef>) => (r.table === undefined ? null : `${r.table}|${r.row}|${r.col}`);
export const givenKey = (row: string, col: number) => `${row}|${col}`;

/** Tiempo que se queda cada casilla al reproducirse sola. */
export const WALK_CELL_MS = 1600;

/**
 * Tablas del paso y controlador. Si el paso acaba de entrar, se reproduce solo desde la primera casilla; si no (paso
 * anterior, o se ha saltado), aparece completo y se puede recorrer igual.
 */
export function TableWalkView({ walk }: { walk: TableWalk }) {
  const instant = useNotebookInstant();
  const last = walk.cells.length - 1;
  const unit = walk.unit ?? "Casilla";
  const [at, setAt] = useState(instant ? last : 0);
  const [playing, setPlaying] = useState(!instant && last > 0);
  // Si el paso se asienta (el alumno pasa al siguiente mientras se reproduce), queda completo.
  const [wasInstant, setWasInstant] = useState(instant);
  if (instant !== wasInstant) {
    setWasInstant(instant);
    if (instant) {
      setAt(last);
      setPlaying(false);
    }
  }

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(last, at + 1);
      setAt(next);
      if (next >= last) setPlaying(false);
    }, WALK_CELL_MS);
    return () => window.clearTimeout(timer);
  }, [playing, at, last]);

  const cur = walk.cells[at];
  const written = new Map(
    walk.cells
      .slice(0, at + 1)
      .flatMap((c) => [...(c.also ?? []).map((x) => [cellKey(x.ref)!, x.value] as const), ...(cellKey(c) ? [[cellKey(c)!, c.value] as const] : [])]),
  );
  const sources = new Set((cur?.src ?? []).map(cellKey));
  const go = (k: number) => {
    setPlaying(false);
    setAt(Math.max(0, Math.min(last, k)));
  };

  return (
    <div className="pz-walk" data-testid="table-walk">
      <div className="pz-walk-main">
        <div className="pz-walk-tables" data-side={walk.side || undefined}>
          {walk.figure && <div className="pz-walk-figure">{walk.figure(at)}</div>}
          {walk.tables?.map((t) => (
            <WalkTableView key={t.id} table={t} written={written} current={cur ? cellKey(cur) : null} sources={sources} />
          ))}
        </div>
        {cur && (
          <NotebookInstant value={instant || !playing}>
            <div key={at} className="pz-walk-calc" aria-live="polite" data-testid="table-walk-calc">
              <p className="pz-walk-label">
                <HandText text={cur.label} />
              </p>
              {cur.sym && (
                <div className="pz-walk-sym">
                  <HandMath tex={cur.sym} />
                </div>
              )}
              <div className="pz-walk-num">
                <HandMath tex={cur.num} />
              </div>
              {cur.why && (
                <p className="pz-walk-why">
                  <HandText text={cur.why} />
                </p>
              )}
            </div>
          </NotebookInstant>
        )}
      </div>
      {last > 0 && (
        <div className="pz-walk-bar" data-notebook-interactive="true">
          <button
            type="button"
            className="pz-walk-btn"
            aria-label={playing ? "Pausar el paso" : "Reproducir el paso"}
            onClick={() => {
              if (playing) setPlaying(false);
              else {
                if (at >= last) setAt(0);
                setPlaying(true);
              }
            }}
          >
            {playing ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}
          </button>
          <button type="button" className="pz-walk-btn" aria-label={`${unit} anterior`} onClick={() => go(at - 1)}>
            <ChevronLeft size={15} aria-hidden />
          </button>
          <input
            type="range"
            className="pz-walk-range"
            min={0}
            max={last}
            step={1}
            value={at}
            aria-label={walk.unit ? `${unit} del paso` : "Casilla de la tabla"}
            onChange={(event) => go(Number(event.target.value))}
          />
          <button type="button" className="pz-walk-btn" aria-label={`${unit} siguiente`} onClick={() => go(at + 1)}>
            <ChevronRight size={15} aria-hidden />
          </button>
          <span className="pz-walk-count">
            {unit} {at + 1} de {last + 1}
          </span>
        </div>
      )}
    </div>
  );
}

function WalkTableView({
  table,
  written,
  current,
  sources,
}: {
  table: WalkTable;
  written: Map<string, string>;
  current: string | null;
  sources: Set<string | null>;
}) {
  const cols = [...(table.lead !== undefined ? [-1] : []), ...table.cols.map((_, k) => k)];
  return (
    <table className="pz-walk-table" data-testid={`walk-table-${table.id}`}>
      <caption>{table.title}</caption>
      <thead>
        <tr>
          <th scope="col" style={table.keyWidth ? { width: table.keyWidth } : undefined} />
          {cols.map((c) => (
            <th key={c} scope="col" data-lead={c < 0 || undefined}>
              {c < 0 ? table.lead : table.cols[c]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row.key}>
            <th scope="row" title={row.label} style={table.keyWidth ? { width: table.keyWidth } : undefined}>
              {row.key}
            </th>
            {cols.map((c) => {
              const key = `${table.id}|${row.key}|${c}`;
              const mine = written.get(key);
              const given = table.given[givenKey(row.key, c)];
              const state = key === current ? "cur" : sources.has(key) ? "src" : undefined;
              return (
                <td key={c} data-state={state} data-lead={c < 0 || undefined} data-written={mine !== undefined || undefined}>
                  {mine ?? given ?? ""}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
