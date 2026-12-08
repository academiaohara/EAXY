"use client";

import { C } from "../kit";

/** Símbolos eléctricos del tema 06 de Tecnología 1.º ESO. Todos son horizontales y se conectan en (x ± 16, y).
 *  La pila, la lámpara y el cable se toman de `fq3/circuito.tsx`. */

export const PAPER = "#fffef7";

/** Interruptor: abierto (cuchilla levantada) o cerrado. */
export function Switch({ x, y, closed, color = C.ink }: { x: number; y: number; closed: boolean; color?: string }) {
  return (
    <g>
      <circle cx={x - 14} cy={y} r={2.6} fill={color} />
      <circle cx={x + 14} cy={y} r={2.6} fill={color} />
      <line x1={x - 14} y1={y} x2={closed ? x + 14 : x + 10} y2={closed ? y : y - 14} stroke={color} strokeWidth={2} />
    </g>
  );
}

/** Pulsador normalmente abierto: un puente que baja al pulsarlo. */
export function PushButton({ x, y, pressed = false, color = C.ink }: { x: number; y: number; pressed?: boolean; color?: string }) {
  const by = pressed ? y : y - 8;
  return (
    <g>
      <circle cx={x - 14} cy={y} r={2.6} fill={color} />
      <circle cx={x + 14} cy={y} r={2.6} fill={color} />
      <line x1={x - 14} x2={x + 14} y1={by} y2={by} stroke={color} strokeWidth={2} />
      <line x1={x} x2={x} y1={by} y2={by - 10} stroke={color} strokeWidth={2} />
      <line x1={x - 6} x2={x + 6} y1={by - 10} y2={by - 10} stroke={color} strokeWidth={2} />
    </g>
  );
}

/** Motor: círculo con una M. */
export function Motor({ x, y, color = C.ink, on = false }: { x: number; y: number; color?: string; on?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={13} fill={on ? `${C.tangent}33` : PAPER} stroke={color} strokeWidth={1.8} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fontWeight={600} fill={color}>
        M
      </text>
    </g>
  );
}

/** Zumbador: semicírculo sobre la línea. */
export function Buzzer({ x, y, color = C.ink }: { x: number; y: number; color?: string }) {
  return (
    <g>
      <line x1={x - 16} x2={x - 10} y1={y} y2={y} stroke={color} strokeWidth={2} />
      <line x1={x + 10} x2={x + 16} y1={y} y2={y} stroke={color} strokeWidth={2} />
      <path d={`M${x - 10},${y} A10,10 0 0 1 ${x + 10},${y} z`} fill={PAPER} stroke={color} strokeWidth={1.8} />
    </g>
  );
}

/** Fusible: rectángulo atravesado por el hilo. */
export function Fuse({ x, y, color = C.ink, blown = false }: { x: number; y: number; color?: string; blown?: boolean }) {
  return (
    <g>
      <rect x={x - 14} y={y - 6} width={28} height={12} fill={PAPER} stroke={color} strokeWidth={1.8} />
      {blown ? (
        <path d={`M${x - 14},${y} L${x - 3},${y} M${x + 3},${y} L${x + 14},${y}`} stroke={color} strokeWidth={1.4} />
      ) : (
        <line x1={x - 14} x2={x + 14} y1={y} y2={y} stroke={color} strokeWidth={1.4} />
      )}
    </g>
  );
}

/** Punto de conexión. */
export function Dot({ x, y, color = C.ink }: { x: number; y: number; color?: string }) {
  return <circle cx={x} cy={y} r={3.2} fill={color} />;
}
