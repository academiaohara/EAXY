"use client";

import { C } from "../kit";

/** Piezas comunes del tema 07 «Las fuerzas» de Física y Química 2.º ESO. */

/** Flecha de fuerza de (x1, y1) a (x2, y2), con rótulo opcional junto a la punta. */
export function Arrow({ x1, y1, x2, y2, color = C.curve, label, width = 3 }: { x1: number; y1: number; x2: number; y2: number; color?: string; label?: string; width?: number }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const head = Math.min(12, len * 0.6);
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  return (
    <g>
      <line x1={x1} y1={y1} x2={bx} y2={by} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M${x2},${y2} L${bx - uy * head * 0.5},${by + ux * head * 0.5} L${bx + uy * head * 0.5},${by - ux * head * 0.5} z`} fill={color} />
      {label && (
        <text x={x2 + ux * 10 + (Math.abs(uy) > 0.7 ? 10 : 0)} y={y2 + uy * 14 + (Math.abs(uy) > 0.7 ? 0 : -8)} textAnchor={ux < -0.3 ? "end" : "start"} fontSize={13} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Bloque sobre el suelo, centrado en x, con su cara de abajo en y. */
export function Block({ x, y, w = 80, h = 56, label }: { x: number; y: number; w?: number; h?: number; label?: string }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={4} fill={`${C.secant}22`} stroke={C.ink} strokeWidth={1.6} />
      {label && (
        <text x={x} y={y - h / 2 + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );
}
