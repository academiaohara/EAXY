"use client";

import { useId } from "react";
import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { CX, CY, LIM, U, zx, zy } from "./complejos-dibujo";
import type { V } from "./geo1b";

/** Redondeo a centésimas: servidor y navegador dibujan exactamente el mismo trazo. */
const r2 = (v: number) => Math.round(v * 100) / 100;

export { ComplexPlane as VecPlane, ZHandle as GridPoint, ZPoint as Dot } from "./complejos-dibujo";

/** Flecha de `from` a `to` en el plano de −5 a 5. */
export function Arrow({ from, to, color = C.curve, name, width = 2.6, dashed = false }: { from: V; to: V; color?: string; name?: string; width?: number; dashed?: boolean }) {
  const id = `va-${useId().replace(/:/g, "")}`;
  if (from[0] === to[0] && from[1] === to[1]) return null;
  return (
    <g pointerEvents="none">
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={color} />
        </marker>
      </defs>
      <line x1={zx(from[0])} y1={zy(from[1])} x2={zx(to[0])} y2={zy(to[1])} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "6 5" : undefined} markerEnd={`url(#${id})`} />
      {name && (
        <text x={(zx(from[0]) + zx(to[0])) / 2 + 8} y={(zy(from[1]) + zy(to[1])) / 2 - 8} fontSize={13} fontWeight={700} fill={color}>
          {name}
        </text>
      )}
    </g>
  );
}

/** Recta a·x + b·y = c recortada al cuadro de −5 a 5. */
export function LineEq({ a, b, c, color = C.muted, width = 2, dashed = false, name }: { a: number; b: number; c: number; color?: string; width?: number; dashed?: boolean; name?: string }) {
  const L = LIM + 0.4;
  const pts: V[] =
    b === 0
      ? [
          [c / a, -L],
          [c / a, L],
        ]
      : [
          [-L, (c + a * L) / b],
          [L, (c - a * L) / b],
        ];
  return (
    <g pointerEvents="none">
      <clipPath id={`clip-${a}-${b}-${c}`.replace(/[.-]/g, "_")}>
        <rect x={zx(-L)} y={zy(L)} width={2 * L * U} height={2 * L * U} />
      </clipPath>
      <line
        x1={zx(pts[0][0])}
        y1={zy(pts[0][1])}
        x2={zx(pts[1][0])}
        y2={zy(pts[1][1])}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "7 5" : undefined}
        clipPath={`url(#${`clip-${a}-${b}-${c}`.replace(/[.-]/g, "_")})`}
      />
      {name && (
        <text x={zx(L) + 4} y={Math.max(16, Math.min(306, zy(b === 0 ? L : (c - a * L) / b))) + 4} fontSize={12} fontWeight={700} fill={color}>
          {name}
        </text>
      )}
    </g>
  );
}

/**
 * Punto que se mueve por múltiplos enteros de `dir` desde `base` (k de `min` a
 * `max`). Al arrastrar se proyecta sobre la recta; con el teclado, ↑/→ suman 1
 * y ↓/← restan 1.
 */
export function StepHandle({ base, dir, k, label, color = C.point, min = -4, max = 4, onChange }: { base: V; dir: V; k: number; label: string; color?: string; min?: number; max?: number; onChange: (k: number) => void }) {
  const clamp = (v: number) => Math.max(min, Math.min(max, v));
  const p: V = [base[0] + k * dir[0], base[1] + k * dir[1]];
  return (
    <g
      onKeyDownCapture={(ev) => {
        const d = ev.key === "ArrowUp" || ev.key === "ArrowRight" ? 1 : ev.key === "ArrowDown" || ev.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        ev.preventDefault();
        ev.stopPropagation();
        onChange(clamp(k + d));
      }}
    >
      <DraggablePoint
        x={zx(p[0])}
        y={zy(p[1])}
        label={label}
        color={color}
        step={U}
        onMove={(mx, my) => {
          const q: V = [(mx - CX) / U - base[0], (CY - my) / U - base[1]];
          const t = (q[0] * dir[0] + q[1] * dir[1]) / (dir[0] ** 2 + dir[1] ** 2);
          onChange(clamp(Math.round(t)));
        }}
      />
    </g>
  );
}

/** Curva paramétrica (x(t), y(t)) para t de t0 a t1, recortada al cuadro. */
export function ParamCurve({ x, y, t0, t1, color = C.curve, width = 2.6, dashed = false, n = 240 }: { x: (t: number) => number; y: (t: number) => number; t0: number; t1: number; color?: string; width?: number; dashed?: boolean; n?: number }) {
  let d = "";
  let pen = false;
  for (let k = 0; k <= n; k++) {
    const t = t0 + ((t1 - t0) * k) / n;
    const X = x(t);
    const Y = y(t);
    if (!Number.isFinite(X) || !Number.isFinite(Y) || Math.abs(X) > LIM + 0.6 || Math.abs(Y) > LIM + 0.6) {
      pen = false;
      continue;
    }
    d += `${pen ? "L" : "M"}${r2(zx(X))},${r2(zy(Y))} `;
    pen = true;
  }
  return <path d={d} fill="none" stroke={color} strokeWidth={width} strokeDasharray={dashed ? "7 5" : undefined} pointerEvents="none" />;
}

/** Elipse de centro (h, k) y semiejes a (horizontal) y b. */
export const Ellipse = ({ h = 0, k = 0, a, b, color }: { h?: number; k?: number; a: number; b: number; color?: string }) => (
  <ParamCurve x={(t) => h + a * Math.cos(t)} y={(t) => k + b * Math.sin(t)} t0={0} t1={2 * Math.PI} color={color} />
);
