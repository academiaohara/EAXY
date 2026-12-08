"use client";

import { C } from "../kit";
import { num } from "./movimiento";

/** Piezas comunes del tema 08 «La energía» de Física y Química 2.º ESO. */

/** Barra vertical de energía con la base en (x, y): alto proporcional a `value` sobre `max`. */
export function EnergyBar({
  x,
  y,
  value,
  max,
  label,
  unit = "J",
  color = C.curve,
  height = 160,
  width = 40,
}: {
  x: number;
  y: number;
  value: number;
  max: number;
  label: string;
  unit?: string;
  color?: string;
  height?: number;
  width?: number;
}) {
  const h = (Math.max(0, Math.min(value, max)) / max) * height;
  return (
    <g>
      <rect x={x - width / 2} y={y - height} width={width} height={height} fill="none" stroke={C.muted} strokeDasharray="3 4" />
      <rect x={x - width / 2} y={y - h} width={width} height={h} fill={`${color}55`} stroke={color} strokeWidth={1.6} />
      <text x={x} y={y - h - 8} textAnchor="middle" fontSize={13} fill={color}>
        {`${num(value)} ${unit}`}
      </text>
      <text x={x} y={y + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}

/** Pelota de color centrada en (x, y). */
export function Ball({ x, y, r = 12, color = C.secant }: { x: number; y: number; r?: number; color?: string }) {
  return <circle cx={x} cy={y} r={r} fill={`${color}55`} stroke={color} strokeWidth={1.8} />;
}

/** Vaso de agua con el borde de abajo en (x, y) y el nivel según `fill` (0 a 1). */
export function Beaker({ x, y, fill, color, label }: { x: number; y: number; fill: number; color: string; label: string }) {
  const w = 80;
  const h = 100;
  const level = Math.max(0.05, Math.min(1, fill)) * (h - 10);
  return (
    <g>
      <rect x={x - w / 2} y={y - level} width={w} height={level} fill={`${color}33`} />
      <path d={`M${x - w / 2},${y - h} V${y} H${x + w / 2} V${y - h}`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <text x={x} y={y + 20} textAnchor="middle" fontSize={13} fill={color}>
        {label}
      </text>
    </g>
  );
}
