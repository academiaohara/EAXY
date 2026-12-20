"use client";

import { bandas } from "./electricidad";
import { C } from "../kit";
import { hsub } from "../svg-sub";

/** Piezas de dibujo para los circuitos del tema 09 «Electricidad» de Física y Química 3.º ESO. */

/** Pila vertical centrada en (x, y), con el polo positivo arriba. */
export function Battery({ x, y, label }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <rect x={x - 22} y={y - 14} width={44} height={28} fill="#fffef7" />
      <path d={`M${x} ${y-20}v14m0 12v14`} stroke={C.ink} strokeWidth={2} />
      <line x1={x - 19} x2={x + 19} y1={y - 6} y2={y - 6} stroke={C.derivative} strokeWidth={2.6} strokeLinecap="round" />
      <line x1={x - 10} x2={x + 10} y1={y + 6} y2={y + 6} stroke={C.ink} strokeWidth={4.8} strokeLinecap="round" />
      <text x={x + 24} y={y - 3} fontSize={12} fontWeight={700} fill={C.derivative}>
        +
      </text>
      <text x={x + 24} y={y + 11} fontSize={12} fontWeight={700} fill={C.curve}>
        −
      </text>
      {label && (
        <text x={x - 26} y={y + 5} textAnchor="end" fontSize={13} fontWeight={600} fill={C.ink}>
          {hsub(label)}
        </text>
      )}
    </g>
  );
}

const LAMP_RAYS: [number, number][] = [
  [0, -1],
  [0.87, -0.5],
  [0.87, 0.5],
  [0, 1],
  [-0.87, 0.5],
  [-0.87, -0.5],
];

/** Bombilla en (x, y); `glow` de 0 a 1 da su brillo. */
export function Lamp({ x, y, glow = 0, label }: { x: number; y: number; glow?: number; label?: string }) {
  const g = Math.max(0, Math.min(1, glow));
  const alpha = Math.round(60 + 150 * g)
    .toString(16)
    .padStart(2, "0");
  return (
    <g>
      {g > 0 && <circle cx={x} cy={y} r={15 + 15 * g} fill={C.secant} opacity={0.14 + 0.22 * g} />}
      {g > 0.3 &&
        LAMP_RAYS.map(([ux, uy], i) => (
          <line
            key={i}
            x1={Number((x + ux * 16).toFixed(1))}
            y1={Number((y + uy * 16).toFixed(1))}
            x2={Number((x + ux * (20 + 4 * g)).toFixed(1))}
            y2={Number((y + uy * (20 + 4 * g)).toFixed(1))}
            stroke={C.secant}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        ))}
      <circle cx={x} cy={y} r={13} fill={g > 0 ? `${C.secant}${alpha}` : "#fffef7"} stroke={C.ink} strokeWidth={1.8} />
      <path d={`M${x - 8},${y - 8} L${x + 8},${y + 8} M${x + 8},${y - 8} L${x - 8},${y + 8}`} stroke={C.ink} strokeWidth={1.4} strokeLinecap="round" />
      {label && (
        <text x={x} y={y + 32} textAnchor="middle" fontSize={12.5} fontWeight={600} fill={C.ink}>
          {hsub(label)}
        </text>
      )}
    </g>
  );
}

/** Resistencia (rectángulo) centrada en (x, y), horizontal o vertical. */
export function Resistor({ x, y, label, vertical = false, color = C.ink }: { x: number; y: number; label?: string; vertical?: boolean; color?: string }) {
  const w = vertical ? 16 : 44;
  const h = vertical ? 44 : 16;
  const bands = label ? bandas(Number.parseInt(label,10)) : [];
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={3} fill="#fffef7" stroke={color} strokeWidth={2} />
      {bands.map((b, i) => {
        const d = [-14,-6,2,14][i];
        return vertical ? (
          <line key={i} x1={x - 7} x2={x + 7} y1={y + d} y2={y + d} stroke={b} strokeWidth={4} />
        ) : (
          <line key={i} x1={x + d} x2={x + d} y1={y - 7} y2={y + 7} stroke={b} strokeWidth={4} />
        );
      })}
      {label && (
        <text x={vertical ? x + 15 : x} y={vertical ? y + 4 : y - 15} textAnchor={vertical ? "start" : "middle"} fontSize={12.5} fontWeight={600} fill={color}>
          {hsub(label)}
        </text>
      )}
    </g>
  );
}

/** Aparato de medida circular con su letra (A o V). */
export function Meter({ x, y, letter, color = C.point, reading }: { x: number; y: number; letter: string; color?: string; reading?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={16} fill="#fffef7" stroke={color} strokeWidth={2} />
      <circle cx={x} cy={y} r={12.5} fill="none" stroke={color} strokeWidth={0.9} strokeOpacity={0.35} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
        {letter}
      </text>
      {reading && (
        <>
          <rect x={x - 38} y={y - 40} width={76} height={20} rx={7} fill="#fffef7" stroke={color} strokeWidth={1} />
          <text x={x} y={y - 26} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={color}>
            {hsub(reading)}
          </text>
        </>
      )}
    </g>
  );
}

/** Cable: polilínea con los puntos dados. */
export function Wire({ points, color = C.ink }: { points: [number, number][]; color?: string }) {
  return <polyline points={points.map(([x, y]) => `${x},${y}`).join(" ")} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />;
}
