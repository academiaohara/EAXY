"use client";

import { C } from "../kit";
import { hsub } from "../svg-sub";

/**
 * Cadena carbonada en esqueleto (zigzag) para el tema 08 de Física y Química
 * de 1.º Bachillerato, en el marco 480 × 320. Los carbonos se numeran de
 * izquierda a derecha; `double` es el carbono donde empieza el doble enlace
 * (0, ninguno), `triple` donde empieza un triple enlace (0, ninguno) y
 * `groups` cuelga sustituyentes de un carbono.
 */

export const PREFIX = ["", "met", "et", "prop", "but", "pent", "hex"];

export function chainPoints(n: number, cx = 240, cy = 130, step = 62) {
  return Array.from({ length: n }, (_, i) => ({ x: cx + (i - (n - 1) / 2) * step, y: cy + (i % 2 === 0 ? 18 : -18) }));
}

export function SkeletalChain({
  n,
  double = 0,
  triple = 0,
  groups = [],
  color = C.ink,
  doubleColor,
  numbered = true,
  cx = 240,
  cy = 130,
  step = 62,
}: {
  n: number;
  double?: number;
  triple?: number;
  groups?: { at: number; label: string; color?: string }[];
  color?: string;
  doubleColor?: string;
  numbered?: boolean;
  cx?: number;
  cy?: number;
  step?: number;
}) {
  const pts = chainPoints(n, cx, cy, step);
  const multColor = doubleColor ?? color;
  return (
    <g>
      {pts.slice(1).map((p, i) => {
        const a = pts[i];
        const isDouble = double === i + 1;
        const isTriple = triple === i + 1;
        const dx = p.x - a.x;
        const dy = p.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const ox = (-dy / len) * 6;
        const oy = (dx / len) * 6;
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={p.x} y2={p.y} stroke={isDouble || isTriple ? multColor : color} strokeWidth={2.8} strokeLinecap="round" />
            {(isDouble || isTriple) && (
              <line
                x1={a.x + ox + dx * 0.14}
                y1={a.y + oy + dy * 0.14}
                x2={p.x + ox - dx * 0.14}
                y2={p.y + oy - dy * 0.14}
                stroke={multColor}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            )}
            {isTriple && (
              <line
                x1={a.x - ox + dx * 0.14}
                y1={a.y - oy + dy * 0.14}
                x2={p.x - ox - dx * 0.14}
                y2={p.y - oy - dy * 0.14}
                stroke={multColor}
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
      {groups.map((g) => {
        const p = pts[g.at - 1];
        if (!p) return null;
        const up = (g.at - 1) % 2 === 1;
        const y2 = p.y + (up ? -42 : 42);
        const gc = g.color ?? C.derivative;
        const boxW = Math.max(38, g.label.length * 10 + 16);
        const boxY = up ? y2 - 14 : y2 - 3;
        return (
          <g key={`${g.at}-${g.label}`}>
            <line x1={p.x} y1={p.y} x2={p.x} y2={up ? boxY + 20 : boxY} stroke={gc} strokeWidth={2.4} strokeLinecap="round" />
            <rect x={p.x - boxW / 2} y={boxY} width={boxW} height={21} rx={7} fill="#fffef7" stroke={`${gc}99`} strokeWidth={1.3} />
            <text x={p.x} y={boxY + 14.5} textAnchor="middle" fontSize={13.5} fontWeight={600} fill={gc}>
              {hsub(g.label)}
            </text>
          </g>
        );
      })}
      {pts.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={5.2} fill="#fffef7" stroke={color} strokeWidth={2.2} />
          <circle cx={p.x} cy={p.y} r={2} fill={color} />
          {numbered && (
            <g>
              <circle cx={p.x} cy={p.y + (i % 2 === 0 ? -15 : 16)} r={8} fill="#fffef7" stroke={`${C.muted}55`} strokeWidth={0.9} />
              <text x={p.x} y={p.y + (i % 2 === 0 ? -11.5 : 19.5)} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.muted}>
                {i + 1}
              </text>
            </g>
          )}
        </g>
      ))}
    </g>
  );
}
