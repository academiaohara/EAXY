"use client";

import { P, q } from "./dibujo";

/** Piezas de dibujo del Tema 4 (MPS y ATP): tabla por periodos con barrera DTF y celdas que se pueden pulsar. */

export const LEVEL3 = "Planificación de la Producción; Tema 4";

export type PlanRow = {
  label: string;
  values: readonly (number | string | null)[];
  /** Valor inicial (columna antes del periodo 1), como el inventario de partida. */
  start?: number;
  tone?: "data" | "result" | "atp";
  /** Celdas resaltadas en rojo (por ejemplo, inventario negativo). */
  bad?: readonly number[];
  /** Escribe los ceros (inventario y ATP); en el resto de filas el 0 se deja en blanco. */
  zero?: boolean;
};

const FILL = { data: "#fdf1c7", result: "#ffffff", atp: "#cfe3f7" } as const;

export function PlanTable({
  x,
  y,
  w = 440,
  rh = 24,
  title,
  rows,
  upTo = Infinity,
  dtf,
  hiCol,
  hiRow,
  onCell,
  cellLabel,
  first = 1,
}: {
  x: number;
  y: number;
  w?: number;
  rh?: number;
  title?: string;
  rows: readonly PlanRow[];
  /** Columnas de resultado visibles (las de datos siempre se ven). */
  upTo?: number;
  /** Número de periodos dentro de la barrera de demanda: dibuja la línea al final del último. */
  dtf?: number;
  hiCol?: number;
  hiRow?: number;
  /** Celdas pulsables: fila y periodo. */
  onCell?: (row: number, t: number) => void;
  cellLabel?: (row: number, t: number) => string;
  /** Número del primer periodo de la cabecera (por defecto, 1). */
  first?: number;
}) {
  const n = rows[0]?.values.length ?? 0;
  const lw = 92;
  const sw = 34;
  const cw = (w - lw - sw) / n;
  const x0 = x + lw + sw;
  const top = y;
  const bottom = y + (rows.length + 1) * rh;
  return (
    <g fontSize={12}>
      {title && (
        <text x={x} y={y - 6} fontSize={12.5} fontWeight={700} fill={P.ink}>
          {title}
        </text>
      )}
      {Array.from({ length: n }, (_, t) => (
        <g key={t}>
          <rect x={q(x0 + t * cw)} y={y} width={q(cw)} height={rh} fill="#bfe6e6" stroke={P.muted} />
          <text x={q(x0 + t * cw + cw / 2)} y={y + rh / 2 + 4} textAnchor="middle" fontWeight={700} fill={P.ink}>
            {t + first}
          </text>
        </g>
      ))}
      {rows.map((row, i) => {
        const yy = y + (i + 1) * rh;
        const tone = row.tone ?? "result";
        const rowHi = hiRow === i;
        return (
          <g key={row.label}>
            <text x={x + lw - 6} y={yy + rh / 2 + 4} textAnchor="end" fontWeight={700} fill={rowHi ? P.orange : P.ink}>
              {row.label}
            </text>
            {row.start !== undefined && (
              <>
                <rect x={x + lw} y={yy} width={sw} height={rh} fill="#f6e39a" stroke={P.muted} />
                <text x={x + lw + sw / 2} y={yy + rh / 2 + 4} textAnchor="middle" fill={P.ink}>
                  {row.start}
                </text>
              </>
            )}
            {row.values.map((v, t) => {
              const visible = tone === "data" || t < upTo;
              const hi = visible && (hiCol === t || rowHi);
              const bad = visible && row.bad?.includes(t);
              const text = visible && v !== null && (v !== 0 || row.zero) ? String(v) : "";
              const cell = (
                <>
                  <rect
                    x={q(x0 + t * cw)}
                    y={yy}
                    width={q(cw)}
                    height={rh}
                    fill={bad ? "#f9d0cc" : hi ? "#fde7c7" : FILL[tone]}
                    stroke={bad ? P.red : hi ? P.orange : P.muted}
                    style={{ transition: "fill 250ms" }}
                  />
                  <text x={q(x0 + t * cw + cw / 2)} y={yy + rh / 2 + 4} textAnchor="middle" fill={bad ? P.red : tone === "atp" ? P.blue : P.ink} fontWeight={tone === "atp" ? 700 : 400}>
                    {text}
                  </text>
                </>
              );
              if (!onCell || !cellLabel) return <g key={t}>{cell}</g>;
              const label = cellLabel(i, t);
              if (!label) return <g key={t}>{cell}</g>;
              return (
                <g
                  key={t}
                  role="button"
                  tabIndex={0}
                  aria-label={label}
                  data-notebook-interactive="true"
                  style={{ cursor: "pointer" }}
                  onClick={() => onCell(i, t)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onCell(i, t);
                    }
                  }}
                >
                  {cell}
                </g>
              );
            })}
          </g>
        );
      })}
      {dtf !== undefined && dtf > 0 && (
        <g>
          <line x1={q(x0 + dtf * cw)} y1={top - 14} x2={q(x0 + dtf * cw)} y2={bottom + 6} stroke={P.red} strokeWidth={2.5} />
          <text x={q(x0 + dtf * cw)} y={top - 18} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={P.red}>
            DTF
          </text>
        </g>
      )}
    </g>
  );
}

/** Árbol de planificación de un entorno AtO: producto, partes comunes y familias de opciones con su porcentaje. */
export function OptionTree({ x, y, w, groups, highlight }: { x: number; y: number; w: number; groups: { name: string; options: { name: string; share: number }[] }[]; highlight?: [number, number] }) {
  const gw = w / groups.length;
  return (
    <g fontSize={12}>
      <rect x={x + w / 2 - 40} y={y} width={80} height={26} rx={4} fill="#bfe6e6" stroke={P.ink} />
      <text x={x + w / 2} y={y + 17} textAnchor="middle" fontWeight={700} fill={P.ink}>
        Producto
      </text>
      <line x1={x + w / 2} y1={y + 26} x2={x + w / 2} y2={y + 40} stroke={P.ink} />
      <line x1={x + gw / 2} y1={y + 40} x2={x + w - gw / 2} y2={y + 40} stroke={P.ink} />
      {groups.map((g, k) => {
        const cx = x + gw * k + gw / 2;
        return (
          <g key={g.name}>
            <line x1={cx} y1={y + 40} x2={cx} y2={y + 54} stroke={P.ink} />
            <rect x={cx - gw / 2 + 4} y={y + 54} width={gw - 8} height={26} rx={4} fill={k === 0 ? "#f6e39a" : "#ffffff"} stroke={P.ink} />
            <text x={cx} y={y + 71} textAnchor="middle" fontWeight={700} fill={P.ink}>
              {g.name}
            </text>
            {g.options.map((o, j) => {
              const hi = highlight?.[0] === k && highlight[1] === j;
              return (
                <text key={o.name} x={cx - gw / 2 + 12} y={y + 102 + j * 20} fill={hi ? P.orange : P.ink} fontWeight={hi ? 700 : 400}>
                  {`${o.name}; ${Math.round(o.share * 100)} %`}
                </text>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}
