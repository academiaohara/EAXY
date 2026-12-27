"use client";

import type { ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { T } from "./dibujo";
import type { Pt } from "./escenas";

/**
 * Piezas del Tema 5 de Mecánica y Termodinámica: termómetros, vasos, hielo, resistencias y barras de calor.
 * Colores fijos: lo caliente en rojo, lo frío en azul, el hielo en celeste.
 */
export const CA = { cal: CAL.bad, frio: CAL.f, hielo: "#0284c7", agua: "#bfdbfe", tibia: "#fed7aa", caliente: "#fecaca" } as const;

/** Termómetro vertical: `y` es el extremo de arriba del tubo, `h` su largo y `nivel` (0 a 1) la columna. */
export function Termometro({ x, y, h, nivel, color = CA.cal, r = 13 }: { x: number; y: number; h: number; nivel: number; color?: string; r?: number }) {
  const base = y + h;
  const top = base - nivel * h;
  return (
    <g>
      <rect x={x - 7} y={y} width={14} height={h} rx={7} fill="#ffffff" stroke={CAL.axis} strokeWidth={1.8} />
      <circle cx={x} cy={base + r * 0.6} r={r} fill={color} stroke={CAL.axis} strokeWidth={1.8} />
      <rect x={x - 3} y={q(top)} width={6} height={q(base - top + r * 0.6)} rx={3} fill={color} />
    </g>
  );
}

/** Vaso abierto con líquido hasta `nivel` (0 a 1). `y` es el borde de arriba. */
export function Vaso({ x, y, w, h, nivel = 0.7, color = CA.agua, doble = false }: { x: number; y: number; w: number; h: number; nivel?: number; color?: string; doble?: boolean }) {
  const alto = nivel * h;
  return (
    <g>
      {doble && <rect x={x - 14} y={y} width={w + 28} height={h + 14} rx={8} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={1.6} />}
      {doble && <rect x={x} y={y - 1} width={w} height={h} fill="#ffffff" />}
      <rect x={x + 1} y={q(y + h - alto)} width={w - 2} height={q(alto)} rx={3} fill={color} />
      <path d={`M${x},${y} V${y + h - 6} Q${x},${y + h} ${x + 6},${y + h} H${x + w - 6} Q${x + w},${y + h} ${x + w},${y + h - 6} V${y}`} fill="none" stroke={CAL.axis} strokeWidth={2.2} strokeLinejoin="round" />
    </g>
  );
}

/** Cubo de hielo con el centro en `p` y lado `s`. */
export function Hielo({ p, s = 30 }: { p: Pt; s?: number }) {
  const [x, y] = [q(p[0] - s / 2), q(p[1] - s / 2)];
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={s * 0.16} fill="#e0f2fe" stroke={CA.hielo} strokeWidth={1.8} />
      <path d={`M${q(x + s * 0.22)},${q(y + s * 0.5)} L${q(x + s * 0.5)},${q(y + s * 0.22)}`} stroke="#ffffff" strokeWidth={2.4} strokeLinecap="round" />
    </g>
  );
}

/** Resistencia eléctrica sumergida, con sus dos cables hacia arriba. */
export function Resistencia({ x, y, w = 90, top }: { x: number; y: number; w?: number; top: number }) {
  const n = 6;
  const p = w / n;
  const zig = Array.from({ length: n }, (_, k) => `l${q(p / 2)},${k % 2 ? 9 : -9} l${q(p / 2)},${k % 2 ? -9 : 9}`).join(" ");
  return <path d={`M${x},${top} V${y} ${zig} V${top}`} fill="none" stroke={CA.cal} strokeWidth={2.6} strokeLinejoin="round" />;
}

/** Cuerpo rectangular con su rótulo en el centro. */
export function Cuerpo({ x, y, w, h, fill, color, children }: { x: number; y: number; w: number; h: number; fill: string; color: string; children?: ReactNode }) {
  return (
    <g>
      <rect x={q(x)} y={q(y)} width={q(w)} height={q(h)} rx={6} fill={fill} stroke={color} strokeWidth={2} />
      {children && <T x={x + w / 2} y={y + h / 2 + 6} size={19} bold color={color}>{children}</T>}
    </g>
  );
}

export type Parte = { v: number; label?: string; color: string };

/** Barra horizontal de calor hecha de partes, a `px` píxeles por unidad, con el rótulo encima. */
export function BarraCalor({ x, y, h = 40, px, partes, titulo }: { x: number; y: number; h?: number; px: number; partes: Parte[]; titulo?: string }) {
  return (
    <g>
      {titulo && <T x={x} y={y - 10} size={17} bold color={CAL.muted} anchor="start">{titulo}</T>}
      {partes.map((p, k) => {
        const x0 = x + px * partes.slice(0, k).reduce((s, o) => s + o.v, 0);
        return (
          <g key={k}>
            <rect x={q(x0)} y={y} width={q(p.v * px)} height={h} rx={3} fill={p.color} fillOpacity={0.24} stroke={p.color} strokeWidth={1.8} />
            {p.label && <T x={x0 + (p.v * px) / 2} y={y + h / 2 + 6} size={17} bold color={p.color}>{p.label}</T>}
          </g>
        );
      })}
    </g>
  );
}
