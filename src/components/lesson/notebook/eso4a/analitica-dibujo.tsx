"use client";

import { useId, type ReactNode } from "react";
import { CartesianPlane, DraggablePoint, type Plot } from "../primitives";
import { C } from "../kit";
import { PLANE, type V } from "./analitica";

/** Plano de la geometría analítica: misma escala en los dos ejes y cuadrícula de unidades. */
export function Plane({ label, children }: { label: string; children: (plot: Plot) => ReactNode }) {
  return (
    <CartesianPlane label={label} {...PLANE}>
      {(plot) => (
        <>
          <g pointerEvents="none">
            {Array.from({ length: PLANE.xMax - PLANE.xMin + 1 }, (_, k) => PLANE.xMin + k).map((x) => (
              <line key={`x${x}`} x1={plot.x(x)} x2={plot.x(x)} y1={plot.top} y2={plot.bottom} stroke="#bed0e3" strokeOpacity={0.45} />
            ))}
            {Array.from({ length: 8 }, (_, k) => -1 + k).map((y) => (
              <line key={`y${y}`} x1={plot.left} x2={plot.right} y1={plot.y(y)} y2={plot.y(y)} stroke="#bed0e3" strokeOpacity={0.45} />
            ))}
          </g>
          {children(plot)}
        </>
      )}
    </CartesianPlane>
  );
}

/** Flecha de `from` a `to` (en unidades del plano) con su punta. */
export function Arrow({ plot, from, to, color = C.curve, width = 2.6, dashed = false }: { plot: Plot; from: V; to: V; color?: string; width?: number; dashed?: boolean }) {
  const id = `arr-${useId().replace(/:/g, "")}`;
  if (from[0] === to[0] && from[1] === to[1]) return null;
  return (
    <g pointerEvents="none">
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={color} />
        </marker>
      </defs>
      <line
        x1={plot.x(from[0])}
        y1={plot.y(from[1])}
        x2={plot.x(to[0])}
        y2={plot.y(to[1])}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "6 5" : undefined}
        markerEnd={`url(#${id})`}
      />
    </g>
  );
}

/** Recta que pasa por `p` con dirección `d`, prolongada hasta salir del plano. */
export function LineThrough({ plot, p, d, color = C.muted, width = 2, dashed = false }: { plot: Plot; p: V; d: V; color?: string; width?: number; dashed?: boolean }) {
  if (d[0] === 0 && d[1] === 0) return null;
  const t = 40;
  return (
    <line
      x1={plot.x(p[0] - t * d[0])}
      y1={plot.y(p[1] - t * d[1])}
      x2={plot.x(p[0] + t * d[0])}
      y2={plot.y(p[1] + t * d[1])}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "6 5" : undefined}
      pointerEvents="none"
    />
  );
}

/** Punto fijo con nombre. */
export function Dot({ plot, p, name, color = C.ink, dx = 9, dy = -9 }: { plot: Plot; p: V; name?: string; color?: string; dx?: number; dy?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={plot.x(p[0])} cy={plot.y(p[1])} r={4.5} fill={color} />
      {name && (
        <text x={plot.x(p[0]) + dx} y={plot.y(p[1]) + dy} fontSize={14} fontWeight={700} fill={color} textAnchor={dx < 0 ? "end" : "start"}>
          {name}
        </text>
      )}
    </g>
  );
}

/** Texto en coordenadas del plano. */
export function PText({ plot, at, text, color = C.ink, dx = 0, dy = 0, anchor = "middle", size = 14 }: { plot: Plot; at: V; text: string; color?: string; dx?: number; dy?: number; anchor?: "start" | "middle" | "end"; size?: number }) {
  return (
    <text x={plot.x(at[0]) + dx} y={plot.y(at[1]) + dy} textAnchor={anchor} fontSize={size} fontWeight={600} fill={color} pointerEvents="none">
      {text}
    </text>
  );
}

/** Punto arrastrable que se ajusta a coordenadas enteras dentro del plano (o solo en x si `onlyX`). */
export function GridHandle({
  plot,
  p,
  label,
  color,
  onChange,
  onlyX = false,
}: {
  plot: Plot;
  p: V;
  label: string;
  color: string;
  onChange: (p: V) => void;
  onlyX?: boolean;
}) {
  const clampX = (v: number) => Math.max(PLANE.xMin, Math.min(PLANE.xMax, Math.round(v)));
  const clampY = (v: number) => Math.max(Math.ceil(PLANE.yMin), Math.min(Math.floor(PLANE.yMax), Math.round(v)));
  return (
    <DraggablePoint
      x={plot.x(p[0])}
      y={plot.y(p[1])}
      label={label}
      color={color}
      step={Math.abs(plot.x(1) - plot.x(0))}
      onMove={(mx, my) => onChange([clampX(plot.unx(mx)), onlyX ? p[1] : clampY(plot.uny(my))])}
    />
  );
}
