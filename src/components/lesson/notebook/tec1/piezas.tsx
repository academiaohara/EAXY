"use client";

import { C } from "../kit";

/** Piezas comunes de Tecnología 1.º ESO en la libreta. */

/** Tarjeta con texto centrado: una fase, una idea, un objeto. */
export function Card({ x, y, w = 120, h = 44, label, sub, color = C.ink, active = true }: { x: number; y: number; w?: number; h?: number; label: string; sub?: string; color?: string; active?: boolean }) {
  return (
    <g opacity={active ? 1 : 0.35}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill={`${color}1f`} stroke={color} strokeWidth={1.8} />
      <text x={x} y={sub ? y - 3 : y + 5} textAnchor="middle" fontSize={13} fill={color}>
        {label}
      </text>
      {sub && (
        <text x={x} y={y + 13} textAnchor="middle" fontSize={11} fill={C.muted}>
          {sub}
        </text>
      )}
    </g>
  );
}

/** Flecha fina entre dos puntos, para diagramas de flujo. */
export function Link({ x1, y1, x2, y2, color = C.muted, dashed = false }: { x1: number; y1: number; x2: number; y2: number; color?: string; dashed?: boolean }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - ux * 8} y2={y2 - uy * 8} stroke={color} strokeWidth={1.8} strokeDasharray={dashed ? "5 4" : undefined} />
      <path d={`M${x2},${y2} L${x2 - ux * 9 - uy * 4.5},${y2 - uy * 9 + ux * 4.5} L${x2 - ux * 9 + uy * 4.5},${y2 - uy * 9 - ux * 4.5} z`} fill={color} />
    </g>
  );
}

/** Euros con coma decimal y dos decimales: 22,55 €. */
export const euros = (v: number) => `${(Math.round(v * 100) / 100).toFixed(2).replace(".", ",")} €`;
