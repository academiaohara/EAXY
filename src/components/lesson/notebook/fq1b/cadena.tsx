"use client";

import { C } from "../kit";

/**
 * Cadena carbonada en esqueleto (zigzag) para el tema 08 de Física y Química
 * de 1.º Bachillerato, en el marco 480 × 320. Los carbonos se numeran de
 * izquierda a derecha; `double` es el carbono donde empieza el doble enlace
 * (0, ninguno) y `groups` cuelga sustituyentes de un carbono.
 */

export const PREFIX = ["", "met", "et", "prop", "but", "pent", "hex"];

export function chainPoints(n: number, cx = 240, cy = 130, step = 62) {
  return Array.from({ length: n }, (_, i) => ({ x: cx + (i - (n - 1) / 2) * step, y: cy + (i % 2 === 0 ? 18 : -18) }));
}

export function SkeletalChain({
  n,
  double = 0,
  groups = [],
  color = C.ink,
  numbered = true,
  cy = 130,
}: {
  n: number;
  double?: number;
  groups?: { at: number; label: string; color?: string }[];
  color?: string;
  numbered?: boolean;
  cy?: number;
}) {
  const pts = chainPoints(n, 240, cy);
  return (
    <g>
      {pts.slice(1).map((p, i) => {
        const a = pts[i];
        const isDouble = double === i + 1;
        const dx = p.x - a.x;
        const dy = p.y - a.y;
        const len = Math.hypot(dx, dy);
        const ox = (-dy / len) * 6;
        const oy = (dx / len) * 6;
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={p.x} y2={p.y} stroke={color} strokeWidth={2.5} />
            {isDouble && <line x1={a.x + ox + dx * 0.15} y1={a.y + oy + dy * 0.15} x2={p.x + ox - dx * 0.15} y2={p.y + oy - dy * 0.15} stroke={color} strokeWidth={2.5} />}
          </g>
        );
      })}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={4} fill={color} />
          {numbered && (
            <text x={p.x} y={p.y + (i % 2 === 0 ? -10 : 20)} textAnchor="middle" fontSize={11} fill={C.muted}>
              {i + 1}
            </text>
          )}
        </g>
      ))}
      {groups.map((g) => {
        const p = pts[g.at - 1];
        if (!p) return null;
        const up = (g.at - 1) % 2 === 1;
        const y2 = p.y + (up ? -44 : 44);
        return (
          <g key={`${g.at}-${g.label}`}>
            <line x1={p.x} y1={p.y} x2={p.x} y2={y2 + (up ? 10 : -10)} stroke={g.color ?? C.derivative} strokeWidth={2.5} />
            <text x={p.x} y={y2 + (up ? 0 : 10)} textAnchor="middle" fontSize={15} fill={g.color ?? C.derivative}>
              {g.label}
            </text>
          </g>
        );
      })}
    </g>
  );
}
