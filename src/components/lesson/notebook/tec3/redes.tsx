"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "./hoja";

/** Piezas de dibujo del tema 07 de Tecnología 3.º ESO: aparatos de una red y cables. */

export type Kind = "portatil" | "movil" | "impresora" | "tele" | "camara" | "router" | "switch" | "servidor" | "nube";

/** Aparato centrado en (x, y); con `k` 1 ocupa unos 40 × 30. `label` va debajo. */
export function Device({ x, y, kind, k = 1, label, color = TPAL.blueprint, size = 13.5 }: { x: number; y: number; kind: Kind; k?: number; label?: string; color?: string; size?: number }) {
  const line = { stroke: color, strokeWidth: 1.9, strokeLinejoin: "round" as const, strokeLinecap: "round" as const, fill: "#ffffff" };
  const screen = { ...line, fill: TPAL.blueprintSoft };
  return (
    <g pointerEvents="none">
      <g transform={`translate(${q(x)} ${q(y)}) scale(${k})`}>
        {kind === "portatil" && (
          <>
            <rect x={-15} y={-14} width={30} height={20} rx={2} {...screen} />
            <path d="M-20,10 H20 L16,6 H-16 Z" {...line} />
          </>
        )}
        {kind === "movil" && (
          <>
            <rect x={-8} y={-15} width={16} height={29} rx={3} {...screen} />
            <path d="M-2,10 H2" {...line} />
          </>
        )}
        {kind === "impresora" && (
          <>
            <rect x={-10} y={-15} width={20} height={10} {...line} />
            <rect x={-18} y={-6} width={36} height={14} rx={2} {...screen} />
            <rect x={-10} y={3} width={20} height={11} {...line} />
          </>
        )}
        {kind === "tele" && (
          <>
            <rect x={-20} y={-14} width={40} height={24} rx={2} {...screen} />
            <path d="M-8,14 H8 M0,10 V14" {...line} />
          </>
        )}
        {kind === "camara" && (
          <>
            <circle r={12} {...screen} />
            <circle r={5} {...line} />
            <path d="M-8,15 H8 M0,12 V15" {...line} />
          </>
        )}
        {kind === "router" && (
          <>
            <path d="M-13,-1 V-15 M13,-1 V-15" {...line} />
            <rect x={-20} y={-2} width={40} height={14} rx={3} {...screen} />
            <path d="M-12,5 H-11 M-4,5 H-3 M4,5 H5" {...line} strokeWidth={3} />
          </>
        )}
        {kind === "switch" && (
          <>
            <rect x={-22} y={-8} width={44} height={16} rx={2} {...screen} />
            {[-14, -5, 4, 13].map((dx) => (
              <rect key={dx} x={dx - 3} y={-2} width={6} height={6} fill={color} />
            ))}
          </>
        )}
        {kind === "servidor" && (
          <>
            {[-15, -5, 5].map((dy) => (
              <g key={dy}>
                <rect x={-14} y={dy} width={28} height={10} rx={1.5} {...screen} />
                <path d={`M-8,${dy + 5} H-7 M0,${dy + 5} H8`} {...line} />
              </g>
            ))}
          </>
        )}
        {kind === "nube" && <path d="M-16,11 A9,9 0 0 1 -15,-7 A11,11 0 0 1 6,-10 A9,9 0 0 1 17,-2 A7,7 0 0 1 15,11 Z" {...screen} />}
      </g>
      {label && (
        <T x={x} y={y + 18 * k + size} size={size} bold color={color}>
          {label}
        </T>
      )}
    </g>
  );
}

/** Cable entre dos puntos; `off` lo dibuja discontinuo y gris. */
export function Cable({ x1, y1, x2, y2, color = TPAL.ink, width = 2.2, off = false }: { x1: number; y1: number; x2: number; y2: number; color?: string; width?: number; off?: boolean }) {
  return <line x1={q(x1)} y1={q(y1)} x2={q(x2)} y2={q(y2)} stroke={off ? TPAL.steelDark : color} strokeWidth={off ? 1.5 : width} strokeDasharray={off ? "4 5" : undefined} strokeLinecap="round" pointerEvents="none" />;
}

/** Aspa de avería centrada en (x, y). */
export function Cross({ x, y, r = 8 }: { x: number; y: number; r?: number }) {
  return <path d={`M${q(x - r)},${q(y - r)} L${q(x + r)},${q(y + r)} M${q(x + r)},${q(y - r)} L${q(x - r)},${q(y + r)}`} stroke={TPAL.warn} strokeWidth={3.6} strokeLinecap="round" pointerEvents="none" />;
}

/** Duración en palabras cortas, con coma decimal. */
export function duration(sec: number): string {
  const f = (v: number) => (v < 10 ? Math.round(v * 10) / 10 : Math.round(v)).toString().replace(".", ",");
  if (sec < 120) return `${f(sec)} s`;
  if (sec < 7200) return `${f(sec / 60)} min`;
  if (sec < 172800) return `${f(sec / 3600)} h`;
  if (sec < 730 * 86400) return `${f(sec / 86400)} días`;
  const y = sec / (365 * 86400);
  return y < 1e6 ? `${y < 10000 ? f(y) : `${Math.round(y / 1000)} 000`} años` : `${f(y / 1e6)} millones de años`;
}
