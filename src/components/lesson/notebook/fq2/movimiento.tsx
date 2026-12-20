"use client";

import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { decimalNumber } from "../format";
import { hsub } from "../svg-sub";

/** Piezas comunes del tema 06 «El movimiento» de Física y Química 2.º ESO. */

/** Número con coma decimal y signo menos tipográfico. */
export const num = (v: number, digits = 2) => {
  const t = decimalNumber(Math.abs(v), digits).plain;
  return v < 0 ? `−${t}` : t;
};

/** Escala arrastrable con unidades: de `min` a `max` en saltos de `step`. */
export function Scale({
  x0,
  y,
  width,
  min,
  max,
  step,
  value,
  label,
  unit,
  color,
  onChange,
}: {
  x0: number;
  y: number;
  width: number;
  min: number;
  max: number;
  step: number;
  value: number;
  label: string;
  unit: string;
  color: string;
  onChange: (v: number) => void;
}) {
  const n = Math.round((max - min) / step);
  const px = width / n;
  const at = (v: number) => x0 + ((v - min) / step) * px;
  return (
    <g>
      <line x1={x0} x2={x0 + width} y1={y} y2={y} stroke={C.muted} strokeWidth={2} />
      <line x1={x0} x2={at(value)} y1={y} y2={y} stroke={color} strokeWidth={3} strokeLinecap="round" />
      {Array.from({ length: n + 1 }, (_, i) => (
        <line key={i} x1={x0 + i * px} x2={x0 + i * px} y1={y - 4} y2={y + 4} stroke={C.muted} />
      ))}
      <text x={x0 - 10} y={y + 4} textAnchor="end" fontSize={13} fill={color}>
        {hsub(label)}
      </text>
      <text x={x0 + width + 12} y={y + 5} fontSize={14} fill={color}>
        {`${num(value)} ${unit}`}
      </text>
      <DraggablePoint
        x={at(value)}
        y={y}
        label={`${label}: ${num(value)} ${unit}`}
        color={color}
        step={px}
        onMove={(mx) => onChange(Math.max(min, Math.min(max, min + Math.round((mx - x0) / px) * step)))}
      />
    </g>
  );
}

/** Coche visto de lado, con el morro en (x, y). */
export function Car({ x, y, color = C.curve, opacity = 1 }: { x: number; y: number; color?: string; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <ellipse cx={x - 21} cy={y} rx={21} ry={2.4} fill="#000" opacity={0.14} />
      <path
        d={`M${x - 1},${y - 6} v-6 q0,-4 -5,-4 h-6 l-6,-8 h-12 l-5,8 h-5 q-2,0 -2,3 v7 z`}
        fill={`${color}44`}
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path d={`M${x - 14},${y - 16.5} l-4,-5.5 h-5 v5.5 z`} fill="#e0f2fe" stroke={color} strokeWidth={1} strokeLinejoin="round" />
      <path d={`M${x - 25},${y - 16.5} v-5.5 h-4.5 l-3.5,5.5 z`} fill="#e0f2fe" stroke={color} strokeWidth={1} strokeLinejoin="round" />
      <circle cx={x - 2.5} cy={y - 10} r={1.6} fill="#f59e0b" />
      <circle cx={x - 40.5} cy={y - 10} r={1.4} fill="#dc2626" />
      <circle cx={x - 9} cy={y - 4.6} r={4.6} fill={C.ink} />
      <circle cx={x - 9} cy={y - 4.6} r={2} fill="#fffef7" />
      <circle cx={x - 32} cy={y - 4.6} r={4.6} fill={C.ink} />
      <circle cx={x - 32} cy={y - 4.6} r={2} fill="#fffef7" />
    </g>
  );
}
