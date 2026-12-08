"use client";

import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { decimalNumber } from "../format";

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
      {Array.from({ length: n + 1 }, (_, i) => (
        <line key={i} x1={x0 + i * px} x2={x0 + i * px} y1={y - 4} y2={y + 4} stroke={C.muted} />
      ))}
      <text x={x0 - 10} y={y + 4} textAnchor="end" fontSize={13} fill={color}>
        {label}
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
      <path d={`M${x},${y - 6} v-8 l-8,-2 l-6,-8 h-16 l-6,8 h-6 v10 z`} fill={`${color}55`} stroke={color} strokeWidth={1.6} />
      <circle cx={x - 8} cy={y - 4} r={4} fill="#fffef7" stroke={C.ink} />
      <circle cx={x - 28} cy={y - 4} r={4} fill="#fffef7" stroke={C.ink} />
    </g>
  );
}
