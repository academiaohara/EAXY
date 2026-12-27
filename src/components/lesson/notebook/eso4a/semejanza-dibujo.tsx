"use client";

import { useId, type ReactNode } from "react";
import { SmartLabel } from "@/components/lesson/labels";
import { C } from "../kit";
import { board, GridLines } from "../naturales-1eso/geo";

/** Cuadrícula de geometría en el marco 480 × 320: `cols` × `rows` casillas de `u` px. */
export function GeoBoard({
  label,
  u = 20,
  cols = 21,
  rows = 13,
  interactive = false,
  children,
}: {
  label: string;
  u?: number;
  cols?: number;
  rows?: number;
  interactive?: boolean;
  children: (b: ReturnType<typeof board>) => ReactNode;
}) {
  const ox = Math.round((480 - cols * u) / 2);
  const oy = Math.round(320 - (320 - rows * u) / 2);
  const b = board(u, ox, oy);
  const clip = `geo-${useId().replace(/:/g, "")}`;
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role={interactive ? "group" : "img"}
      aria-label={label}
      {...(interactive ? { "data-notebook-interactive": "true" } : {})}
    >
      <defs>
        <clipPath id={clip}>
          <rect x={ox - 24} y={oy - rows * u - 24} width={cols * u + 48} height={rows * u + 48} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <GridLines u={u} ox={ox} oy={oy} cols={cols} rows={rows} />
        {children(b)}
      </g>
    </svg>
  );
}

type B = ReturnType<typeof board>;

/** Polígono dado en casillas. */
export function Poly({
  b,
  pts,
  color = C.curve,
  fill = true,
  dashed = false,
  width = 2.2,
}: {
  b: B;
  pts: [number, number][];
  color?: string;
  fill?: boolean;
  dashed?: boolean;
  width?: number;
}) {
  return (
    <polygon
      points={pts.map(([x, y]) => `${b.px(x)},${b.py(y)}`).join(" ")}
      fill={fill ? `${color}1f` : "none"}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "6 5" : undefined}
      strokeLinejoin="round"
      pointerEvents="none"
    />
  );
}

/** Segmento entre dos puntos en casillas. */
export function Seg({
  b,
  from,
  to,
  color = C.muted,
  dashed = false,
  width = 1.6,
}: {
  b: B;
  from: [number, number];
  to: [number, number];
  color?: string;
  dashed?: boolean;
  width?: number;
}) {
  return (
    <line
      x1={b.px(from[0])}
      y1={b.py(from[1])}
      x2={b.px(to[0])}
      y2={b.py(to[1])}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "5 5" : undefined}
      pointerEvents="none"
    />
  );
}

/** Rótulo en casillas, desplazado `dx`, `dy` píxeles (para dejarlo fuera de los trazos). */
export function Label({
  b,
  at,
  text,
  color = C.ink,
  dx = 0,
  dy = 0,
  anchor = "middle",
  size = 14,
  bold = false,
}: {
  b: B;
  at: [number, number];
  text: string;
  color?: string;
  dx?: number;
  dy?: number;
  anchor?: "start" | "middle" | "end";
  size?: number;
  bold?: boolean;
}) {
  return (
    <SmartLabel
      at={[b.px(at[0]), b.py(at[1])]}
      dx={dx}
      dy={dy}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={bold ? 700 : 500}
      color={color}
    >
      {text}
    </SmartLabel>
  );
}

/** Punto fijo con nombre. */
export function Pt({ b, at, color = C.ink, name, dx = 8, dy = -8 }: { b: B; at: [number, number]; color?: string; name?: string; dx?: number; dy?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={b.px(at[0])} cy={b.py(at[1])} r={4} fill={color} />
      {name && (
        <SmartLabel at={[b.px(at[0]), b.py(at[1])]} dx={dx} dy={dy} fontSize={14} fontWeight={600} color={color} textAnchor={dx < 0 ? "end" : "start"}>
          {name}
        </SmartLabel>
      )}
    </g>
  );
}
