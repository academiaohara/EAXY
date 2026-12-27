"use client";

import { hsub } from "../svg-sub";
import { CAL, T, tinte } from "./dibujo";

/** Piezas de dibujo del Tema 4 de Empresa: balances pequeños, columnas con su importe y la línea de tiempo de una inversión. */

/** Rótulo con subíndices (`R_e`, `Q_1`) y potencias. */
export function R({ x, y, children, size = 17, color = CAL.ink, anchor = "middle", bold = false }: { x: number; y: number; children: string; size?: number; color?: string; anchor?: "start" | "middle" | "end"; bold?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : undefined}>
      {hsub(children)}
    </text>
  );
}

export type Trozo = { n: string; v: number; color?: string };

/** Columna partida en trozos, de arriba abajo; `px` son los píxeles por unidad. El rótulo va dentro si cabe. */
export function Columna({ x, y, w, px, trozos, size = 16 }: { x: number; y: number; w: number; px: number; trozos: readonly Trozo[]; size?: number }) {
  const alto = trozos.reduce((s, t) => s + t.v, 0) * px;
  return (
    <g>
      <rect x={x + 3} y={y + 4} width={w} height={alto} fill="#dbe3ec" />
      {trozos.map((t, k) => {
        const top = y + trozos.slice(0, k).reduce((s, u) => s + u.v, 0) * px;
        const c = t.color ?? CAL.f;
        return (
          <g key={k}>
            <rect x={x} y={top} width={w} height={t.v * px} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
            <T x={x + w / 2} y={top + (t.v * px) / 2 + size * 0.34} size={size} bold color={c}>{t.n}</T>
          </g>
        );
      })}
    </g>
  );
}

/** Llave vertical a la derecha de (x; y0–y1), con su rótulo. */
export function Llave({ x, y0, y1, color = CAL.p, children }: { x: number; y0: number; y1: number; color?: string; children?: string }) {
  const m = (y0 + y1) / 2;
  return (
    <g>
      <path d={`M ${x} ${y0} h 7 V ${y1} h -7 M ${x + 7} ${m} h 6`} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
      {children && <T x={x + 17} y={m + 6} size={17} bold anchor="start" color={color}>{children}</T>}
    </g>
  );
}

/** Línea de tiempo con una marca por año. */
export function Linea({ y, xs, x0 = 24, x1 = 458, rotulos }: { y: number; xs: readonly number[]; x0?: number; x1?: number; rotulos?: readonly string[] }) {
  return (
    <g>
      <path d={`M ${x0} ${y} H ${x1}`} stroke={CAL.axis} strokeWidth={2} />
      <path d={`M ${x1 + 8} ${y} l -10 -5 v 10 Z`} fill={CAL.axis} />
      {xs.map((x, k) => (
        <g key={x}>
          <path d={`M ${x} ${y - 5} v 10`} stroke={CAL.axis} strokeWidth={2} />
          <T x={x} y={y + 22} size={16} color={CAL.muted}>{rotulos?.[k] ?? (k === 0 ? "hoy" : `año ${k}`)}</T>
        </g>
      ))}
    </g>
  );
}

/** Barra con base en `y`: hacia arriba si `h` es positiva y hacia abajo si es negativa, con el rótulo en la punta. */
export function Barra({ x, y, h, w = 46, color = CAL.f, n, size = 17, hueca = false }: { x: number; y: number; h: number; w?: number; color?: string; n?: string; size?: number; hueca?: boolean }) {
  const top = h >= 0 ? y - h : y;
  return (
    <g>
      <rect x={x - w / 2} y={top} width={w} height={Math.abs(h)} fill={hueca ? "none" : tinte(color)} stroke={color} strokeWidth={1.7} strokeDasharray={hueca ? "5 4" : undefined} />
      {n && <T x={x} y={h >= 0 ? top - 7 : top - h + size} size={size} bold color={color}>{n}</T>}
    </g>
  );
}
