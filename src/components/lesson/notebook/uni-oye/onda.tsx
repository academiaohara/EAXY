/** Ondas y Electromagnetismo: ondas en x y en t, ondas estacionarias, frentes de onda, focos y oyentes. */
import type { ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, T } from "../uni-myt/dibujo";

/** Ejes en píxeles: de x0 a x1 van las abscisas 0…max; cy es y = 0 y h píxeles equivalen a A. */
export type Eje = { x0: number; x1: number; cy: number; h: number; max: number; A: number };

export const ex = (e: Eje, x: number) => q(e.x0 + (x / e.max) * (e.x1 - e.x0));
export const ey = (e: Eje, y: number) => q(e.cy - (y / e.A) * e.h);

export function trazo(e: Eje, f: (x: number) => number, hasta = e.max, puntos = 180) {
  let d = "";
  for (let k = 0; k <= puntos; k += 1) {
    const x = (hasta * k) / puntos;
    d += `${k ? "L" : "M"}${ex(e, x)} ${ey(e, f(x))}`;
  }
  return d;
}

/** cola: lo que sobresale el eje horizontal tras x1; con más cola, su rótulo no pisa la curva. */
export function Ejes({ e, x, y, marcas = [], marcasY = [], cola = 22 }: {
  e: Eje; x: string; y: string; cola?: number; marcas?: { v: number; label: string; dx?: number }[]; marcasY?: { v: number; label: string }[];
}) {
  return (
    <g>
      <FlechaPx x1={e.x0} y1={e.cy} x2={e.x1 + cola} y2={e.cy} color={CAL.axis} width={1.8} />
      <FlechaPx x1={e.x0} y1={e.cy + e.h + 8} x2={e.x0} y2={e.cy - e.h - 16} color={CAL.axis} width={1.8} />
      {marcas.map((m) => (
        <g key={m.v}>
          <line x1={ex(e, m.v)} y1={e.cy - 5} x2={ex(e, m.v)} y2={e.cy + 5} stroke={CAL.axis} strokeWidth={1.6} />
          <T x={ex(e, m.v) + (m.dx ?? 0)} y={e.cy + 21} size={15} color={CAL.muted}>{m.label}</T>
        </g>
      ))}
      {marcasY.map((m) => (
        <g key={m.v}>
          <line x1={e.x0 - 5} y1={ey(e, m.v)} x2={e.x0 + 5} y2={ey(e, m.v)} stroke={CAL.axis} strokeWidth={1.6} />
          <T x={e.x0 - 10} y={ey(e, m.v) + 5} size={15} color={CAL.muted} anchor="end">{m.label}</T>
        </g>
      ))}
      <T x={e.x1 + cola} y={e.cy - 10} size={16} bold color={CAL.muted} anchor="end">{x}</T>
      <T x={e.x0 + 10} y={e.cy - e.h - 8} size={16} bold color={CAL.muted} anchor="start">{y}</T>
    </g>
  );
}

export function Trazo({ e, f, color = CAL.f, width = 3, dashed = false, hasta }: {
  e: Eje; f: (x: number) => number; color?: string; width?: number; dashed?: boolean; hasta?: number;
}) {
  return <path d={trazo(e, f, hasta)} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dashed ? "7 6" : undefined} strokeLinejoin="round" />;
}

export function Bolita({ e, x, y, color = CAL.p, r = 7 }: { e: Eje; x: number; y: number; color?: string; r?: number }) {
  return <circle cx={ex(e, x)} cy={ey(e, y)} r={r} fill={color} stroke="#fff" strokeWidth={2} />;
}

/** Cuota horizontal entre dos abscisas, con su rótulo. */
export function Cota({ x0, x1, y, color = CAL.g, children }: { x0: number; x1: number; y: number; color?: string; children: ReactNode }) {
  return (
    <g>
      <FlechaPx x1={(x0 + x1) / 2} y1={y} x2={x0} y2={y} color={color} width={2} />
      <FlechaPx x1={(x0 + x1) / 2} y1={y} x2={x1} y2={y} color={color} width={2} />
      <T x={(x0 + x1) / 2} y={y - 9} size={17} bold color={color}>{children}</T>
    </g>
  );
}

/** Cuerda fija en los extremos con n vientres (armónico n). */
export function Estacionaria({ x0 = 50, x1 = 430, cy, amp = 44, n, nodos = true, sombra = true, color = CAL.f }: {
  x0?: number; x1?: number; cy: number; amp?: number; n: number; nodos?: boolean; sombra?: boolean; color?: string;
}) {
  const e: Eje = { x0, x1, cy, h: amp, max: 1, A: 1 };
  const f = (x: number) => Math.sin(n * Math.PI * x);
  return (
    <g>
      <line x1={x0} y1={cy} x2={x1} y2={cy} stroke={CAL.grid} strokeWidth={1.5} />
      {sombra && <Trazo e={e} f={(x) => -f(x)} color={color} width={2} dashed />}
      <Trazo e={e} f={f} color={color} />
      {[x0, x1].map((x) => (
        <rect key={x} x={x - 5} y={cy - 18} width={10} height={36} rx={2} fill={CAL.ink} />
      ))}
      {nodos && Array.from({ length: n + 1 }, (_, k) => (
        <circle key={k} cx={ex(e, k / n)} cy={cy} r={6} fill={CAL.bad} stroke="#fff" strokeWidth={2} />
      ))}
    </g>
  );
}

/** Frentes de onda de un foco que se mueve: rel = velocidad del foco / velocidad del sonido (positiva hacia la derecha). */
export function Frentes({ x, y, rel, n = 4, paso = 30 }: { x: number; y: number; rel: number; n?: number; paso?: number }) {
  return (
    <g fill="none" stroke={CAL.f} strokeWidth={2}>
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} cx={q(x - rel * paso * (k + 1))} cy={y} r={paso * (k + 1)} opacity={1 - k * 0.16} />
      ))}
    </g>
  );
}

export function Altavoz({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#cbd5e1" stroke={CAL.ink} strokeWidth={2} strokeLinejoin="round">
      <rect x={-16} y={-10} width={12} height={20} />
      <path d="M -4 -10 L 12 -22 L 12 22 L -4 10 Z" />
    </g>
  );
}

export function Oyente({ x, y, color = CAL.ink }: { x: number; y: number; color?: string }) {
  return (
    <g stroke={color} strokeWidth={3} strokeLinecap="round" fill="none">
      <circle cx={x} cy={y - 18} r={8} fill="#fff" />
      <path d={`M ${x} ${y - 10} V ${y + 10} M ${x - 11} ${y - 2} H ${x + 11} M ${x} ${y + 10} L ${x - 8} ${y + 25} M ${x} ${y + 10} L ${x + 8} ${y + 25}`} />
    </g>
  );
}

export function Vehiculo({ x, y, texto, color = CAL.f }: { x: number; y: number; texto: string; color?: string }) {
  return (
    <g>
      <rect x={x - 30} y={y - 16} width={60} height={28} rx={8} fill="#fff" stroke={color} strokeWidth={2.5} />
      {[x - 17, x + 17].map((cx) => (
        <circle key={cx} cx={cx} cy={y + 14} r={7} fill={CAL.ink} />
      ))}
      <T x={x} y={y + 4} size={15} bold color={color}>{texto}</T>
    </g>
  );
}

export function Pared({ x, y0, y1 }: { x: number; y0: number; y1: number }) {
  return (
    <g>
      <rect x={x} y={y0} width={18} height={y1 - y0} fill="#e2e8f0" stroke={CAL.ink} strokeWidth={2} />
      {Array.from({ length: Math.floor((y1 - y0) / 24) }, (_, k) => (
        <line key={k} x1={x} y1={y0 + 24 * (k + 1)} x2={x + 18} y2={y0 + 24 * (k + 1) - 12} stroke={CAL.muted} strokeWidth={1.5} />
      ))}
    </g>
  );
}
