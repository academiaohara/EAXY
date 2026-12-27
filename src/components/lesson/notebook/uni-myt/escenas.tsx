"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, T } from "./dibujo";

/**
 * Mesa de fuerzas de Mecánica y Termodinámica: suelos, rampas, bloques, poleas, cuerdas, muelles y vectores, en píxeles
 * del lienzo 480 × 320. Colores fijos en todo el tema 2: peso en gris oscuro, normal en verde, rozamiento en rojo,
 * tensión y fuerzas aplicadas en azul, aceleración y resultante en naranja y asas en morado.
 */

export type Pt = readonly [number, number];
export const FZ = { P: CAL.axis, N: CAL.ok, R: CAL.bad, T: CAL.f, a: CAL.g } as const;
const RAD = Math.PI / 180;

/** Superficie rayada. `lado` es el lado en el que está el material. */
export function Superficie({ x1, y1, x2, y2, lado = 1 }: { x1: number; y1: number; x2: number; y2: number; lado?: 1 | -1 }) {
  const l = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / l, (y2 - y1) / l];
  const [nx, ny] = [-uy * lado, ux * lado];
  const k = Math.floor(l / 12);
  const rayas = Array.from({ length: k }, (_, i) => {
    const s = 6 + i * 12;
    const [x, y] = [x1 + ux * s, y1 + uy * s];
    return `M${q(x)},${q(y)} L${q(x + nx * 9 - ux * 6)},${q(y + ny * 9 - uy * 6)}`;
  });
  return (
    <g stroke={CAL.axis}>
      <path d={rayas.join(" ")} strokeWidth={1} opacity={0.6} />
      <line x1={q(x1)} y1={q(y1)} x2={q(x2)} y2={q(y2)} strokeWidth={2} />
    </g>
  );
}

/**
 * Punto de una rampa que arranca en `o` y sube hacia la derecha (`dir` 1) o hacia la izquierda (−1): `s` píxeles sobre
 * el plano y `n` píxeles hacia fuera.
 */
export const enRampa = (o: Pt, ang: number, dir: 1 | -1 = 1) => (s: number, n = 0): [number, number] => {
  const [c, k] = [Math.cos(ang * RAD), Math.sin(ang * RAD)];
  return [o[0] + dir * (s * c - n * k), o[1] - s * k - n * c];
};

/** Cuña o rampa de hipotenusa `L`, con el rótulo de su ángulo. */
export function Rampa({ o, L, ang, dir = 1, label }: { o: Pt; L: number; ang: number; dir?: 1 | -1; label?: string }) {
  const [x, y] = enRampa(o, ang, dir)(L);
  const r = 46;
  const [ax, ay] = enRampa(o, ang, dir)(r);
  const [tx, ty] = enRampa(o, ang / 2, dir)(r + 20);
  return (
    <g>
      <polygon points={`${q(o[0])},${q(o[1])} ${q(x)},${q(y)} ${q(x)},${q(o[1])}`} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={1.8} strokeLinejoin="round" />
      {label && (
        <>
          <path d={`M${q(o[0] + dir * r)},${q(o[1])} A${r},${r} 0 0 ${dir === 1 ? 0 : 1} ${q(ax)},${q(ay)}`} fill="none" stroke={CAL.axis} strokeWidth={1.4} />
          <T x={tx} y={ty + 6} size={17} bold>{label}</T>
        </>
      )}
    </g>
  );
}

/** Bloque apoyado en `p` (centro de la base), girado con la rampa. El rótulo queda siempre derecho. */
export function Bloque({ p, w = 56, h = 40, ang = 0, dir = 1, label, color = CAL.f, dashed = false }: { p: Pt; w?: number; h?: number; ang?: number; dir?: 1 | -1; label?: string; color?: string; dashed?: boolean }) {
  const [cx, cy] = enRampa(p, ang, dir)(0, h / 2);
  return (
    <g>
      <g transform={`translate(${q(cx)} ${q(cy)}) rotate(${-ang * dir})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill={dashed ? "none" : "#dbeafe"} stroke={color} strokeWidth={1.8} strokeDasharray={dashed ? "5 4" : undefined} />
        {!dashed && <rect x={-w / 2 + 2} y={-h / 2 + 2} width={w - 4} height={5} rx={2} fill="#ffffff" opacity={0.75} />}
      </g>
      {label && <T x={cx} y={cy + 6} size={17} bold color={CAL.ink}>{label}</T>}
    </g>
  );
}

export function Polea({ x, y, r = 22 }: { x: number; y: number; r?: number }) {
  return (
    <g stroke={CAL.ink}>
      <circle cx={q(x)} cy={q(y)} r={r} fill="#cbd5e1" strokeWidth={1.8} />
      <circle cx={q(x)} cy={q(y)} r={r * 0.68} fill="#eef2f7" strokeWidth={1} />
      <circle cx={q(x)} cy={q(y)} r={3} fill={CAL.ink} />
    </g>
  );
}

export function Cuerda({ d, width = 2 }: { d: string; width?: number }) {
  return <path d={d} fill="none" stroke="#7c5c3b" strokeWidth={width} strokeLinejoin="round" />;
}

/** Muelle entre dos puntos, con un tramo recto en cada extremo. */
export function Muelle({ a, b, vueltas = 9, amp = 9, color = CAL.axis }: { a: Pt; b: Pt; vueltas?: number; amp?: number; color?: string }) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  const recto = Math.min(8, l * 0.12);
  const paso = (l - 2 * recto) / (vueltas * 2);
  const p = (s: number, k: number) => `${q(a[0] + ux * s - uy * k)},${q(a[1] + uy * s + ux * k)}`;
  const pts = [p(0, 0), p(recto, 0), ...Array.from({ length: vueltas * 2 - 1 }, (_, i) => p(recto + paso * (i + 1), i % 2 ? -amp : amp)), p(l - recto, 0), p(l, 0)];
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />;
}

/** Vector fuerza desde `p` con componentes `v` en píxeles; el rótulo va junto a la punta, desplazado `off`. */
export function Fuerza({ p, v, color, label, off = [0, 0], anchor = "middle", width = 3 }: { p: Pt; v: Pt; color: string; label?: string; off?: Pt; anchor?: "start" | "middle" | "end"; width?: number }) {
  return (
    <g>
      <FlechaPx x1={p[0]} y1={p[1]} x2={p[0] + v[0]} y2={p[1] + v[1]} color={color} width={width} />
      {label && <T x={p[0] + v[0] + off[0]} y={p[1] + v[1] + off[1]} size={18} bold color={color} anchor={anchor}>{label}</T>}
    </g>
  );
}

/** Vector de módulo `m` paralelo a la rampa (`s`) o perpendicular a ella (`n`). */
export const dirRampa = (ang: number, dir: 1 | -1, s: number, n: number): [number, number] => {
  const f = enRampa([0, 0], ang, dir);
  return f(s, n);
};

export const PuntoPx = ({ p, r = 4, color = CAL.ink }: { p: Pt; r?: number; color?: string }) => <circle cx={q(p[0])} cy={q(p[1])} r={r} fill={color} />;

export const Linea = ({ a, b, color = CAL.muted, dashed = true, width = 1.4 }: { a: Pt; b: Pt; color?: string; dashed?: boolean; width?: number }) => (
  <line x1={q(a[0])} y1={q(a[1])} x2={q(b[0])} y2={q(b[1])} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "5 4" : undefined} />
);

