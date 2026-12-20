"use client";

import { P, q } from "./dibujo";
import { SvgButton } from "./agrchart";
import { colName } from "./hoja";

/** Piezas de dibujo del Tema 8 (Excel y bases de datos): hoja de cálculo, tabla de base de datos y cuadrícula de consulta. */

export const LEVEL8 = "Planificación de la Producción; Tema 8";

export type CellLook = {
  text: string;
  fill?: string;
  color?: string;
  bold?: boolean;
  mono?: boolean;
};

/**
 * Trozo de hoja de cálculo: cabecera de columnas (letras) y de filas (números), y el contenido de cada celda.
 * `cell` recibe la columna y la fila de la hoja (desde 1) y devuelve lo que se escribe, o null si está vacía.
 */
export function Sheet({
  x,
  y,
  firstCol = 1,
  cols,
  firstRow = 1,
  rows,
  cw = 62,
  rh = 26,
  hw = 30,
  cell,
  fontSize = 12.5,
}: {
  x: number;
  y: number;
  firstCol?: number;
  cols: number;
  firstRow?: number;
  rows: number;
  cw?: number;
  rh?: number;
  /** Ancho de la columna de números de fila. */
  hw?: number;
  cell: (col: number, row: number) => CellLook | null;
  fontSize?: number;
}) {
  const head = "#eef2f8";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={hw}
        height={rh * 0.8}
        fill={head}
        stroke={P.grid}
      />
      {Array.from({ length: cols }, (_, c) => (
        <g key={`c${c}`}>
          <rect
            x={x + hw + c * cw}
            y={y}
            width={cw}
            height={rh * 0.8}
            fill={head}
            stroke={P.grid}
          />
          <text
            x={q(x + hw + c * cw + cw / 2)}
            y={q(y + rh * 0.8 - 6)}
            fontSize={11}
            textAnchor="middle"
            fill={P.muted}
          >
            {colName(firstCol + c)}
          </text>
        </g>
      ))}
      {Array.from({ length: rows }, (_, r) => {
        const yy = q(y + rh * 0.8 + r * rh);
        return (
          <g key={`r${r}`}>
            <rect
              x={x}
              y={yy}
              width={hw}
              height={rh}
              fill={head}
              stroke={P.grid}
            />
            <text
              x={q(x + hw / 2)}
              y={q(yy + rh / 2 + 4)}
              fontSize={11}
              textAnchor="middle"
              fill={P.muted}
            >
              {firstRow + r}
            </text>
            {Array.from({ length: cols }, (_, c) => {
              const look = cell(firstCol + c, firstRow + r);
              const cx = x + hw + c * cw;
              return (
                <g key={c}>
                  <rect
                    x={cx}
                    y={yy}
                    width={cw}
                    height={rh}
                    fill={look?.fill ?? "#ffffff"}
                    stroke={P.grid}
                  />
                  {look && (
                    <text
                      x={q(cx + cw / 2)}
                      y={q(yy + rh / 2 + 4.5)}
                      fontSize={look.mono ? fontSize - 1.5 : fontSize}
                      textAnchor="middle"
                      fontWeight={look.bold ? 700 : 400}
                      fontFamily={
                        look.mono ? "ui-monospace, monospace" : undefined
                      }
                      fill={look.color ?? P.ink}
                    >
                      {look.text}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

/** Barra de fórmulas encima de la hoja: celda activa y su contenido. */
export function FormulaBar({
  x,
  y,
  w,
  cell,
  formula,
}: {
  x: number;
  y: number;
  w: number;
  cell: string;
  formula: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={44}
        height={24}
        fill="#ffffff"
        stroke={P.muted}
      />
      <text
        x={x + 22}
        y={y + 16}
        fontSize={12}
        textAnchor="middle"
        fill={P.ink}
      >
        {cell}
      </text>
      <rect
        x={x + 50}
        y={y}
        width={w - 50}
        height={24}
        fill="#ffffff"
        stroke={P.muted}
      />
      <text
        x={x + 58}
        y={y + 16}
        fontSize={12.5}
        fill={P.blue}
        fontFamily="ui-monospace, monospace"
      >
        {formula}
      </text>
    </g>
  );
}

export type DbField = {
  name: string;
  pk?: boolean;
  fk?: boolean;
  mark?: "red" | "green";
  onPress?: () => void;
  label?: string;
};

/** Tabla de base de datos: nombre arriba y un campo por fila; la clave primaria lleva «PK» y la ajena «FK». */
export function DbTable({
  x,
  y,
  w = 150,
  title,
  fields,
  rh = 24,
}: {
  x: number;
  y: number;
  w?: number;
  title: string;
  fields: readonly DbField[];
  rh?: number;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={rh}
        rx={6}
        fill="#dbe7f7"
        stroke={P.blue}
      />
      <text
        x={q(x + w / 2)}
        y={q(y + rh / 2 + 5)}
        fontSize={13}
        textAnchor="middle"
        fontWeight={700}
        fill={P.blue}
      >
        {title}
      </text>
      {fields.map((f, k) => {
        const yy = y + rh + k * rh;
        const fill =
          f.mark === "red"
            ? "#fbe0dc"
            : f.mark === "green"
              ? "#dcefe2"
              : "#ffffff";
        const body = (
          <g>
            <rect
              x={x}
              y={yy}
              width={w}
              height={rh}
              fill={fill}
              stroke={f.mark === "red" ? P.red : P.grid}
            />
            {(f.pk || f.fk) && (
              <text
                x={x + 8}
                y={q(yy + rh / 2 + 4)}
                fontSize={10}
                fontWeight={700}
                fill={f.pk ? P.orange : P.purple}
              >
                {f.pk ? "PK" : "FK"}
              </text>
            )}
            <text
              x={x + 32}
              y={q(yy + rh / 2 + 4.5)}
              fontSize={12.5}
              fontWeight={f.pk ? 700 : 400}
              fill={P.ink}
            >
              {f.name}
            </text>
          </g>
        );
        return f.onPress ? (
          <SvgButton
            key={f.name}
            label={f.label ?? f.name}
            onPress={f.onPress}
            pressed={f.mark === "red"}
          >
            {body}
          </SvgButton>
        ) : (
          <g key={f.name}>{body}</g>
        );
      })}
    </g>
  );
}

/** Línea de relación uno a varios entre dos puntos: «1» en un extremo y «∞» en el otro. */
export function Relation({
  x1,
  y1,
  x2,
  y2,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}) {
  return (
    <g>
      <polyline
        points={`${x1},${y1} ${q((x1 + x2) / 2)},${y1} ${q((x1 + x2) / 2)},${y2} ${x2},${y2}`}
        fill="none"
        stroke={P.ink}
        strokeWidth={1.5}
      />
      <text
        x={x1 + (x2 > x1 ? 6 : -12)}
        y={y1 - 5}
        fontSize={12}
        fontWeight={700}
        fill={P.ink}
      >
        1
      </text>
      <text
        x={x2 + (x2 > x1 ? -16 : 6)}
        y={y2 - 5}
        fontSize={13}
        fontWeight={700}
        fill={P.ink}
      >
        ∞
      </text>
    </g>
  );
}

export type QueryColumn = {
  field: string;
  table: string;
  total?: string;
  sort?: string;
  criteria?: string;
  show?: boolean;
  onTotal?: () => void;
  totalBad?: boolean;
};

/** Cuadrícula de la vista Diseño de una consulta: una columna por campo y una fila por cada propiedad. */
export function QueryGrid({
  x,
  y,
  cw = 120,
  columns,
  rh = 26,
}: {
  x: number;
  y: number;
  cw?: number;
  columns: readonly QueryColumn[];
  rh?: number;
}) {
  const rowsDef = [
    { key: "field", label: "Campo:" },
    { key: "table", label: "Tabla:" },
    ...(columns.some((c) => c.total !== undefined)
      ? [{ key: "total", label: "Total:" }]
      : []),
    { key: "sort", label: "Orden:" },
    { key: "show", label: "Mostrar:" },
    { key: "criteria", label: "Criterios:" },
  ] as const;
  const lw = 72;
  return (
    <g>
      {rowsDef.map((r, i) => (
        <g key={r.key}>
          <rect
            x={x}
            y={y + i * rh}
            width={lw}
            height={rh}
            fill="#eef2f8"
            stroke={P.grid}
          />
          <text
            x={x + lw - 6}
            y={q(y + i * rh + rh / 2 + 4)}
            fontSize={11.5}
            textAnchor="end"
            fill={P.muted}
          >
            {r.label}
          </text>
          {columns.map((c, k) => {
            const cx = x + lw + k * cw;
            const cy = y + i * rh;
            const text =
              r.key === "show"
                ? c.show === false
                  ? "☐"
                  : "☑"
                : (((c as Record<string, unknown>)[r.key] as
                    string | undefined) ?? "");
            const isTotal = r.key === "total";
            const cellBody = (
              <g>
                <rect
                  x={cx}
                  y={cy}
                  width={cw}
                  height={rh}
                  fill={
                    isTotal && c.onTotal
                      ? c.totalBad
                        ? "#fbe0dc"
                        : "#fdf1c7"
                      : "#ffffff"
                  }
                  stroke={isTotal && c.onTotal ? P.amber : P.grid}
                />
                <text
                  x={q(cx + cw / 2)}
                  y={q(cy + rh / 2 + 4.5)}
                  fontSize={12}
                  textAnchor="middle"
                  fill={
                    r.key === "field"
                      ? P.ink
                      : r.key === "criteria"
                        ? P.orange
                        : P.blue
                  }
                  fontWeight={r.key === "field" ? 700 : 400}
                >
                  {text}
                </text>
              </g>
            );
            return isTotal && c.onTotal ? (
              <SvgButton
                key={k}
                label={`Cambiar el total de ${c.field}`}
                onPress={c.onTotal}
              >
                {cellBody}
              </SvgButton>
            ) : (
              <g key={k}>{cellBody}</g>
            );
          })}
        </g>
      ))}
    </g>
  );
}
