"use client";

import { P, q } from "./dibujo";
import type { MrpRow } from "./mrp";

/** Piezas de dibujo del Tema 6 (MRP): tabla MRP de un artículo y árbol de la lista de materiales. */

export const LEVEL4 = "Planificación de la Producción; Tema 6";

/** Color de fondo de cada fila de la tabla MRP. */
const ROW_FILL: Record<string, string> = { NB: "#fdf1c7", PP: "#fdf1c7", NN: "#ffffff", RP: "#ffffff", LP: "#cfe3f7", EX: "#ffffff" };

export type MrpRowKey = "NB" | "PP" | "NN" | "RP" | "LP" | "EX";

/**
 * Tabla MRP: filas NB, PP, NN, RP, LP y EX (con EX₀ a la izquierda), una columna por periodo. `upTo` deja en blanco
 * las columnas siguientes y `show` elige las filas rellenas.
 */
export function MrpTable({
  x,
  y,
  w = 400,
  title,
  nb,
  pp,
  row,
  ex0,
  upTo = Infinity,
  show = ["NB", "PP", "NN", "RP", "LP", "EX"],
  hiCol,
  hiRow,
  rh = 22,
  lt,
}: {
  x: number;
  y: number;
  w?: number;
  title?: string;
  nb: readonly number[];
  pp?: readonly number[];
  row: MrpRow;
  ex0: number;
  upTo?: number;
  show?: readonly MrpRowKey[];
  hiCol?: number;
  hiRow?: MrpRowKey;
  rh?: number;
  /** Tiempo de suministro: con `upTo`, oculta los lanzamientos de recepciones aún no calculadas. */
  lt?: number;
}) {
  const n = nb.length;
  const lw = 34;
  const cw = (w - lw - 34) / n;
  const x0 = x + lw + 34;
  const values: Record<MrpRowKey, readonly number[]> = { NB: nb, PP: pp ?? [], NN: row.nn, RP: row.rp, LP: row.lp, EX: row.ex };
  const keys: MrpRowKey[] = ["NB", "PP", "NN", "RP", "LP", "EX"];
  const cell = (k: MrpRowKey, t: number) => {
    const v = values[k][t] ?? 0;
    if (!show.includes(k) || t >= upTo) return "";
    if (k === "LP" && lt !== undefined && t + lt >= upTo) return "";
    if (k === "NN" || k === "EX") return String(v);
    return v ? String(v) : "";
  };
  return (
    <g fontSize={11.5}>
      {title && (
        <text x={x} y={y - 6} fontSize={12.5} fontWeight={700} fill={P.ink}>
          {title}
        </text>
      )}
      {nb.map((_, t) => (
        <g key={t}>
          <rect x={q(x0 + t * cw)} y={y} width={q(cw)} height={rh} fill="#bfe6e6" stroke={P.muted} />
          <text x={q(x0 + t * cw + cw / 2)} y={y + rh / 2 + 4} textAnchor="middle" fontWeight={700} fill={P.ink}>
            {t + 1}
          </text>
        </g>
      ))}
      {keys.map((k, i) => {
        const yy = y + (i + 1) * rh;
        const rowHi = hiRow === k;
        return (
          <g key={k}>
            <text x={x + lw - 4} y={yy + rh / 2 + 4} textAnchor="end" fontWeight={700} fill={rowHi ? P.orange : P.ink}>
              {k}
            </text>
            {k === "EX" && (
              <>
                <rect x={x + lw} y={yy} width={34} height={rh} fill="#f6e39a" stroke={P.muted} />
                <text x={x + lw + 17} y={yy + rh / 2 + 4} textAnchor="middle" fill={P.ink}>
                  {ex0}
                </text>
              </>
            )}
            {nb.map((_, t) => {
              const hi = (hiCol === t && t < upTo) || (rowHi && t < upTo);
              const shown = cell(k, t);
              return (
                <g key={t}>
                  <rect x={q(x0 + t * cw)} y={yy} width={q(cw)} height={rh} fill={hi ? "#fde7c7" : ROW_FILL[k]} stroke={hi ? P.orange : P.muted} style={{ transition: "fill 250ms" }} />
                  <text x={q(x0 + t * cw + cw / 2)} y={yy + rh / 2 + 4} textAnchor="middle" fill={k === "LP" ? P.blue : P.ink} fontWeight={k === "LP" ? 700 : 400}>
                    {shown}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

export type BomNode = { name: string; qty?: number; children?: BomNode[] };

/** Árbol de la lista de materiales: cada nodo «nombre/cantidad», con el nivel a la derecha. */
export function BomTree({ x, y, w, root, levelGap = 70, highlight = [], showLevels = true }: { x: number; y: number; w: number; root: BomNode; levelGap?: number; highlight?: string[]; showLevels?: boolean }) {
  const nodes: { node: BomNode; cx: number; level: number; parent?: { cx: number; level: number } }[] = [];
  const leaves = (n: BomNode): number => (n.children?.length ? n.children.reduce((s, c) => s + leaves(c), 0) : 1);
  const place = (n: BomNode, left: number, width: number, level: number, parent?: { cx: number; level: number }) => {
    const cx = left + width / 2;
    nodes.push({ node: n, cx, level, parent });
    let acc = left;
    const total = leaves(n);
    for (const c of n.children ?? []) {
      const cw = (leaves(c) / total) * width;
      place(c, acc, cw, level + 1, { cx, level });
      acc += cw;
    }
  };
  place(root, x, w, 0);
  const maxLevel = Math.max(...nodes.map((n) => n.level));
  const bw = 58;
  const bh = 28;
  const Y = (level: number) => y + level * levelGap;
  return (
    <g>
      {nodes.map(({ cx, level, parent }, k) =>
        parent ? (
          <path
            key={`l${k}`}
            d={`M${q(parent.cx)} ${Y(parent.level) + bh} V${q(Y(level) - levelGap / 2 + bh / 2)} H${q(cx)} V${Y(level)}`}
            fill="none"
            stroke={P.ink}
            strokeWidth={1.3}
          />
        ) : null,
      )}
      {nodes.map(({ node, cx, level }, k) => {
        const hi = highlight.includes(node.name);
        return (
          <g key={`n${k}`}>
            <rect x={q(cx - bw / 2)} y={Y(level)} width={bw} height={bh} rx={4} fill={hi ? "#fde7c7" : "#bfe6e6"} stroke={hi ? P.orange : P.ink} strokeWidth={hi ? 2 : 1.2} />
            <text x={q(cx)} y={Y(level) + 19} fontSize={13} textAnchor="middle" fontWeight={700} fill={P.ink}>
              {node.qty ? `${node.name}/${node.qty}` : node.name}
            </text>
          </g>
        );
      })}
      {showLevels &&
        Array.from({ length: maxLevel + 1 }, (_, l) => (
          <text key={`v${l}`} x={x + w + 6} y={Y(l) + 19} fontSize={12} fill={P.red}>
            {`Nivel ${l}`}
          </text>
        ))}
    </g>
  );
}
