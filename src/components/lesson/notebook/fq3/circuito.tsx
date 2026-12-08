"use client";

import { C } from "../kit";

/** Piezas de dibujo para los circuitos del tema 09 «Electricidad» de Física y Química 3.º ESO. */

/** Pila vertical centrada en (x, y), con el polo positivo arriba. */
export function Battery({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <rect x={x - 22} y={y - 14} width={44} height={28} fill="#fffef7" />
      <line x1={x - 18} x2={x + 18} y1={y - 6} y2={y - 6} stroke={C.ink} strokeWidth={3} />
      <line x1={x - 10} x2={x + 10} y1={y + 6} y2={y + 6} stroke={C.ink} strokeWidth={5} />
      <text x={x + 24} y={y - 4} fontSize={11} fill={C.ink}>
        +
      </text>
      {label && (
        <text x={x - 28} y={y + 5} textAnchor="end" fontSize={13} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Bombilla en (x, y); `glow` de 0 a 1 da su brillo. */
export function Lamp({ x, y, glow = 0, label }: { x: number; y: number; glow?: number; label?: string }) {
  const g = Math.max(0, Math.min(1, glow));
  return (
    <g>
      {g > 0 && <circle cx={x} cy={y} r={14 + 16 * g} fill={C.secant} opacity={0.15 + 0.25 * g} />}
      <circle cx={x} cy={y} r={13} fill={g > 0 ? `${C.secant}${Math.round(60 + 150 * g).toString(16)}` : "#fffef7"} stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${x - 9},${y - 9} L${x + 9},${y + 9} M${x + 9},${y - 9} L${x - 9},${y + 9}`} stroke={C.ink} strokeWidth={1.4} />
      {label && (
        <text x={x} y={y + 30} textAnchor="middle" fontSize={12} fill={C.ink}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Resistencia (rectángulo) centrada en (x, y), horizontal o vertical. */
export function Resistor({ x, y, label, vertical = false, color = C.ink }: { x: number; y: number; label?: string; vertical?: boolean; color?: string }) {
  const w = vertical ? 16 : 44;
  const h = vertical ? 44 : 16;
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#fffef7" stroke={color} strokeWidth={2} />
      {label && (
        <text x={vertical ? x + 14 : x} y={vertical ? y + 4 : y - 14} textAnchor={vertical ? "start" : "middle"} fontSize={12} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Aparato de medida circular con su letra (A o V). */
export function Meter({ x, y, letter, color = C.point, reading }: { x: number; y: number; letter: string; color?: string; reading?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={15} fill="#fffef7" stroke={color} strokeWidth={2} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={color}>
        {letter}
      </text>
      {reading && (
        <text x={x} y={y - 22} textAnchor="middle" fontSize={12} fill={color}>
          {reading}
        </text>
      )}
    </g>
  );
}

/** Cable: polilínea con los puntos dados. */
export function Wire({ points, color = C.ink }: { points: [number, number][]; color?: string }) {
  return <polyline points={points.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={color} strokeWidth={2} />;
}
