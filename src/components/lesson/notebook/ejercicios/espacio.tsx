"use client";

import { C } from "../kit";

/** Punto del espacio. */
export type V3 = [number, number, number];

/**
 * Proyección caballera para las figuras en el espacio: X hacia delante a la
 * izquierda, Y a la derecha y Z hacia arriba.
 */
export const P = (x: number, y: number, z: number, s = 52, o = [190, 220] as const) =>
  [o[0] + y * s - x * s * 0.55, o[1] - z * s + x * s * 0.4] as const;

export const pt = (v: V3) => P(v[0], v[1], v[2]);

/** Los tres ejes con su letra. */
export function Ejes3D({ x = 3, y = 4, z = 3.8 }: { x?: number; y?: number; z?: number }) {
  const axis = (v: V3, t: string) => {
    const [ax, ay] = pt(v);
    const [ox, oy] = pt([0, 0, 0]);
    return (
      <g>
        <line x1={ox} y1={oy} x2={ax} y2={ay} stroke={C.ink} strokeWidth={1.4} />
        <text x={ax + 6} y={ay + 4} fontSize={14} fill={C.muted}>
          {t}
        </text>
      </g>
    );
  };
  return (
    <g>
      {axis([x, 0, 0], "X")}
      {axis([0, y, 0], "Y")}
      {axis([0, 0, z], "Z")}
    </g>
  );
}

/** Flecha de `from` a `from + k·v`. */
export function Arrow3({ v, from = [0, 0, 0], color, k = 1, label }: { v: V3; from?: V3; color: string; k?: number; label?: string }) {
  const [x0, y0] = pt(from);
  const [x1, y1] = pt([from[0] + v[0] * k, from[1] + v[1] * k, from[2] + v[2] * k]);
  const ang = Math.atan2(y1 - y0, x1 - x0);
  return (
    <g>
      <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={color} strokeWidth={2.8} />
      {k > 0.05 && (
        <path d={`M${x1},${y1} L${x1 - 12 * Math.cos(ang - 0.4)},${y1 - 12 * Math.sin(ang - 0.4)} L${x1 - 12 * Math.cos(ang + 0.4)},${y1 - 12 * Math.sin(ang + 0.4)} Z`} fill={color} />
      )}
      {label && k > 0.9 && (
        <text x={x1 + 8} y={y1 - 6} fontSize={15} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Segmento entre dos puntos del espacio. */
export function Seg({ a, b, color, width = 2.4, dashed = false, k = 1 }: { a: V3; b: V3; color: string; width?: number; dashed?: boolean; k?: number }) {
  const [x0, y0] = pt(a);
  const [x1, y1] = pt([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]);
  return <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 4" : undefined} strokeLinecap="round" />;
}

/** Polígono plano en el espacio. */
export function Poly({ pts, color, opacity = 1 }: { pts: V3[]; color: string; opacity?: number }) {
  return <path d={`M${pts.map((p) => pt(p).join(",")).join(" L")} Z`} fill={`${color}33`} stroke={color} strokeWidth={1.4} opacity={opacity} />;
}

/** Punto con rótulo. */
export function Dot3({ p, color = C.point, label }: { p: V3; color?: string; label?: string }) {
  const [x, y] = pt(p);
  return (
    <g>
      <circle cx={x} cy={y} r={6} fill={color} stroke="#fffef7" strokeWidth={2} />
      {label && (
        <text x={x + 9} y={y - 8} fontSize={14} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}
