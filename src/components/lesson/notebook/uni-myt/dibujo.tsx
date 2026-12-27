"use client";

import type { ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { hsub } from "../svg-sub";
import { CAL, q } from "../uni-calc/dibujo";
import { BASES, type Dim } from "./tema1";

/**
 * Piezas de dibujo de Mecánica y Termodinámica (illi university), en el estilo de Máquinas Eléctricas: contornos
 * regulares y tintas planas. Vectores, planos y gráficas salen de `uni-alg/plano.tsx` y `uni-calc/grafica.tsx`.
 * Colores fijos en todo el tema: posición en gris, velocidad en azul, aceleración en naranja y asas en morado.
 */

export const MYT = { r: CAL.axis, v: CAL.f, a: CAL.g } as const;

/** Lienzo 480 × 320 sin ejes. */
export function Lienzo({ label, interactive = false, children }: { label: string; interactive?: boolean; children: ReactNode }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role={interactive ? "group" : "img"} aria-label={label} {...(interactive ? { "data-notebook-interactive": "true" } : {})}>
      <title>{label}</title>
      {children}
    </svg>
  );
}

export function T({ x, y, children, size = 16, color = CAL.ink, anchor = "middle", bold = false }: { x: number; y: number; children: ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; bold?: boolean }) {
  return (
    <text x={q(x)} y={q(y)} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : 500}>
      {hsub(children)}
    </text>
  );
}

const CERO = 158;
const UNIDAD = 36;
const signo = (v: number) => String(v).replace("-", "−");

/**
 * Barras de exponentes: por cada magnitud, el exponente de L, de M y de T hacia arriba o hacia abajo. Dos magnitudes
 * son homogéneas si sus barras coinciden. Con `onChange`, las barras de ese grupo se arrastran por la punta.
 */
export function Exponentes({
  grupos,
}: {
  grupos: { nombre: string; dim: Dim; color?: string; onChange?: (dim: Dim) => void }[];
}) {
  const ancho = 448 / grupos.length;
  return (
    <g>
      <line x1={16} y1={CERO} x2={464} y2={CERO} stroke={CAL.axis} strokeWidth={1.4} />
      {grupos.map((g, i) => {
        const cx = 16 + ancho * (i + 0.5);
        const color = g.color ?? CAL.f;
        const paso = Math.min(g.onChange ? 66 : 48, ancho / 3.4);
        return (
          <g key={g.nombre}>
            {i > 0 && <line x1={q(16 + ancho * i)} y1={34} x2={q(16 + ancho * i)} y2={286} stroke={CAL.grid} strokeWidth={1.2} />}
            <T x={cx} y={24} size={18} bold color={color}>{g.nombre}</T>
            {BASES.map((base, k) => {
              const v = g.dim[k]!;
              const x = cx + (k - 1) * paso;
              const y = CERO - v * UNIDAD;
              return (
                <g key={base}>
                  <rect x={q(x - 11)} y={q(Math.min(y, CERO))} width={22} height={Math.abs(v) * UNIDAD} rx={2} fill={color} fillOpacity={0.24} stroke={color} strokeWidth={1.5} />
                  <T x={x} y={306} size={17} bold color={CAL.muted}>{base}</T>
                  {/* Con asa, la cifra va al lado; si no, en la punta de la barra. */}
                  <T x={g.onChange ? x + 27 : x} y={g.onChange ? y + 6 : v >= 0 ? y - 7 : y + 18} size={16} bold color={color}>{signo(v)}</T>
                  {g.onChange && (
                    <DraggablePoint
                      x={q(x)}
                      y={q(y)}
                      label={`Exponente de ${base}: ${signo(v)}`}
                      step={UNIDAD}
                      onMove={(_, my) => {
                        const nuevo = Math.min(3, Math.max(-3, Math.round((CERO - my) / UNIDAD)));
                        if (nuevo === v) return;
                        const dim: [number, number, number] = [g.dim[0], g.dim[1], g.dim[2]];
                        dim[k] = nuevo === 0 ? 0 : nuevo;
                        g.onChange!(dim);
                      }}
                    />
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

/** Tarjeta de un término con sus dimensiones debajo. */
export function Termino({ x, y, w, titulo, dim, tone = CAL.f }: { x: number; y: number; w: number; titulo: string; dim: string; tone?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={76} rx={10} fill={CAL.card} stroke={tone} strokeWidth={1.6} />
      <T x={x + w / 2} y={y + 30} size={20} bold color={tone}>{titulo}</T>
      <T x={x + w / 2} y={y + 60} size={17} color={CAL.muted}>{dim}</T>
    </g>
  );
}

/** Coche de perfil, con el morro a la derecha en `x` y las ruedas apoyadas en `y`. */
export function Coche({ x, y, color = CAL.f, s = 1 }: { x: number; y: number; color?: string; s?: number }) {
  return (
    <g transform={`translate(${q(x)} ${q(y)}) scale(${s})`} pointerEvents="none">
      <path d="M-62,-10 L-62,-21 Q-61,-25 -56,-25 L-50,-25 L-41,-38 Q-40,-40 -37,-40 L-22,-40 Q-19,-40 -17,-38 L-7,-26 L-4,-25 Q0,-24 0,-19 L0,-10 Z" fill={color} fillOpacity={0.9} stroke={CAL.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M-46,-26 L-39,-36 L-31,-36 L-31,-26 Z M-28,-26 L-28,-36 L-21,-36 L-12,-26 Z" fill="#eaf3fb" stroke={CAL.ink} strokeWidth={1} />
      {[-48, -14].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={-8} r={8} fill="#334155" stroke={CAL.ink} strokeWidth={1.2} />
          <circle cx={cx} cy={-8} r={3.4} fill="#e2e8f0" />
        </g>
      ))}
    </g>
  );
}

/** Flecha en píxeles del lienzo. */
export function FlechaPx({ x1, y1, x2, y2, color, width = 2.4 }: { x1: number; y1: number; x2: number; y2: number; color: string; width?: number }) {
  const l = Math.hypot(x2 - x1, y2 - y1);
  if (l < 1) return null;
  const [ux, uy] = [(x2 - x1) / l, (y2 - y1) / l];
  const [bx, by] = [x2 - ux * 10, y2 - uy * 10];
  return (
    <g>
      <line x1={q(x1)} y1={q(y1)} x2={q(bx)} y2={q(by)} stroke={color} strokeWidth={width} />
      <polygon points={`${q(x2)},${q(y2)} ${q(bx - uy * 4.5)},${q(by + ux * 4.5)} ${q(bx + uy * 4.5)},${q(by - ux * 4.5)}`} fill={color} />
    </g>
  );
}
