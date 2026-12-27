"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { T } from "./dibujo";
import type { Pt } from "./escenas";

/**
 * Piezas del Tema 3 de Mecánica y Termodinámica. Colores fijos: cinética en azul, potencial gravitatoria en verde,
 * elástica en naranja y energía disipada en rojo.
 */
export const EN = { c: CAL.f, g: CAL.ok, e: CAL.g, d: CAL.bad } as const;

export function Bola({ p, r = 12, color = CAL.f, dashed = false }: { p: Pt; r?: number; color?: string; dashed?: boolean }) {
  return (
    <g>
      <circle cx={q(p[0])} cy={q(p[1])} r={r} fill={dashed ? "none" : "#dbeafe"} stroke={color} strokeWidth={1.8} strokeDasharray={dashed ? "4 4" : undefined} />
      {!dashed && <circle cx={q(p[0] - r * 0.35)} cy={q(p[1] - r * 0.35)} r={r * 0.25} fill="#ffffff" />}
    </g>
  );
}

/** Terreno macizo: `d` es el perfil y `cierre`, lo que falta para cerrar la figura por debajo. */
export function Terreno({ d, cierre }: { d: string; cierre: string }) {
  return (
    <g>
      <path d={`${d} ${cierre} Z`} fill="#e2e8f0" />
      <path d={d} fill="none" stroke={CAL.axis} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
}

export type Barra = { label: string; v: number; color: string };

/** Barras de energía sobre una línea base. `px` es la altura de una unidad. */
export function Barras({ x, y, barras, px, ancho = 34, hueco = 14, titulo }: { x: number; y: number; barras: Barra[]; px: number; ancho?: number; hueco?: number; titulo?: string }) {
  const total = barras.length * ancho + (barras.length - 1) * hueco;
  return (
    <g>
      {barras.map((b, k) => {
        const bx = x + k * (ancho + hueco);
        return (
          <g key={b.label}>
            <rect x={bx} y={q(y - b.v * px)} width={ancho} height={q(b.v * px)} rx={2} fill={b.color} fillOpacity={0.24} stroke={b.color} strokeWidth={1.6} />
            <T x={bx + ancho / 2} y={y + 20} size={17} bold color={b.color}>{b.label}</T>
          </g>
        );
      })}
      <line x1={x - 8} y1={y} x2={x + total + 8} y2={y} stroke={CAL.axis} strokeWidth={1.6} />
      {titulo && <T x={x + total / 2} y={y + 42} size={17} bold color={CAL.muted}>{titulo}</T>}
    </g>
  );
}

/** Cota entre dos puntos en vertical u horizontal, con topes y el rótulo al lado. */
export function CotaPx({ a, b, label, off = [0, 0], anchor = "middle" }: { a: Pt; b: Pt; label: string; off?: Pt; anchor?: "start" | "middle" | "end" }) {
  const vertical = Math.abs(a[0] - b[0]) < 0.5;
  const t = vertical ? ([5, 0] as const) : ([0, 5] as const);
  const base: Pt = vertical ? [a[0] - 10, (a[1] + b[1]) / 2 + 6] : [(a[0] + b[0]) / 2, a[1] + 21];
  return (
    <g stroke={CAL.muted} strokeWidth={1.4}>
      <line x1={q(a[0])} y1={q(a[1])} x2={q(b[0])} y2={q(b[1])} />
      {[a, b].map((p, k) => (
        <line key={k} x1={q(p[0] - t[0])} y1={q(p[1] - t[1])} x2={q(p[0] + t[0])} y2={q(p[1] + t[1])} />
      ))}
      <g stroke="none">
        <T x={base[0] + off[0]} y={base[1] + off[1]} size={17} bold color={CAL.muted} anchor={vertical && anchor === "middle" ? "end" : anchor}>{label}</T>
      </g>
    </g>
  );
}
