"use client";

import { DraggablePoint, type Plot } from "./primitives";

/** Colores de tinta comunes a las libretas de análisis. */
export const C = {
  curve: "#1d5bbf",
  secant: "#b45309",
  tangent: "#167a3f",
  point: "#7e3fa0",
  derivative: "#c2410c",
  muted: "#67788a",
  ink: "#121a3d",
};

export type Fn = (x: number) => number;

/** Gráfica de una función. */
export function Curve({
  plot,
  f,
  color = C.curve,
  width = 3,
  dashed = false,
}: {
  plot: Plot;
  f: Fn;
  color?: string;
  width?: number;
  dashed?: boolean;
}) {
  return (
    <path
      d={plot.path(f)}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "8 5" : undefined}
      fill="none"
    />
  );
}

/** Recta que pasa por un punto con una pendiente dada. */
export function Line({
  plot,
  through,
  slope,
  color,
  dashed = false,
  width = 2.5,
}: {
  plot: Plot;
  through: [number, number];
  slope: number;
  color: string;
  dashed?: boolean;
  width?: number;
}) {
  return (
    <path
      d={plot.path((x) => through[1] + slope * (x - through[0]))}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "8 5" : undefined}
      fill="none"
    />
  );
}

/** Rótulo junto a un punto, del lado indicado (fuera de la curva). */
export function Tag({
  plot,
  x,
  y,
  text,
  color,
  side = -1,
  dy = -10,
}: {
  plot: Plot;
  x: number;
  y: number;
  text: string;
  color: string;
  side?: 1 | -1;
  dy?: number;
}) {
  return (
    <text
      x={plot.x(x) + side * 13}
      y={plot.y(y) + dy}
      textAnchor={side < 0 ? "end" : "start"}
      fill={color}
      fontSize={15}
      pointerEvents="none"
    >
      {text}
    </text>
  );
}

/**
 * Punto de la gráfica de f con abscisa x. Si recibe `onMove`, se arrastra en
 * horizontal y sigue la curva; la abscisa se ajusta a `step`.
 */
export function PointOnCurve({
  plot,
  f,
  x,
  name,
  color = C.point,
  side = 1,
  onMove,
  min,
  max,
  step = 0.05,
}: {
  plot: Plot;
  f: Fn;
  x: number;
  name: string;
  color?: string;
  side?: 1 | -1;
  onMove?: (x: number) => void;
  min?: number;
  max?: number;
  step?: number;
}) {
  const y = f(x);
  const lo = min ?? plot.unx(plot.left);
  const hi = max ?? plot.unx(plot.right);
  return (
    <>
      <Tag plot={plot} x={x} y={y} text={name} color={color} side={side} />
      {onMove ? (
        <DraggablePoint
          x={plot.x(x)}
          y={plot.y(y)}
          label={name}
          color={color}
          step={Math.abs(plot.x(step) - plot.x(0))}
          onMove={(px) => {
            const raw = plot.unx(px);
            const snapped = Math.round(raw / step) * step;
            onMove(Number(Math.max(lo, Math.min(hi, snapped)).toFixed(6)));
          }}
        />
      ) : (
        <circle cx={plot.x(x)} cy={plot.y(y)} r={5.5} fill={color} />
      )}
    </>
  );
}

/** Tramos Δx y Δy entre (a, f(a)) y (b, f(b)), con su nombre fuera de la curva. */
export function Increments({
  plot,
  f,
  a,
  b,
  color = C.point,
  labels = ["Δx", "Δy"],
}: {
  plot: Plot;
  f: Fn;
  a: number;
  b: number;
  color?: string;
  labels?: [string, string];
}) {
  const fa = f(a),
    fb = f(b);
  // El rótulo de Δy va hacia fuera, salvo que se saliera del dibujo.
  const room = b >= a ? plot.right - plot.x(b) : plot.x(b) - plot.left;
  const outward = room > 7.5 * labels[1].length;
  return (
    <g pointerEvents="none">
      <path
        d={`M ${plot.x(a)} ${plot.y(fa)} H ${plot.x(b)} V ${plot.y(fb)}`}
        fill="none"
        stroke={color}
        strokeDasharray="4 4"
        strokeWidth={2}
      />
      {Math.abs(plot.x(b) - plot.x(a)) > 28 && (
        <text
          x={(plot.x(a) + plot.x(b)) / 2}
          y={plot.y(fa) + (fb >= fa ? 18 : -8)}
          textAnchor="middle"
          fill={color}
          fontSize={14}
        >
          {labels[0]}
        </text>
      )}
      {Math.abs(plot.y(fb) - plot.y(fa)) > 22 && (
        <text
          x={plot.x(b) + ((b >= a) === outward ? 8 : -8)}
          y={(plot.y(fa) + plot.y(fb)) / 2 + 5}
          textAnchor={(b >= a) === outward ? "start" : "end"}
          fill={color}
          fontSize={14}
        >
          {labels[1]}
        </text>
      )}
    </g>
  );
}

/** Marca de abscisa sobre el eje x (por ejemplo, a y b). */
export function AxisMark({
  plot,
  x,
  text,
  color = C.muted,
}: {
  plot: Plot;
  x: number;
  text: string;
  color?: string;
}) {
  const y0 = plot.y(Math.max(plot.uny(plot.bottom), Math.min(plot.uny(plot.top), 0)));
  return (
    <g pointerEvents="none">
      <line x1={plot.x(x)} x2={plot.x(x)} y1={y0 - 5} y2={y0 + 5} stroke={color} strokeWidth={2} />
      <text x={plot.x(x)} y={y0 + 20} textAnchor="middle" fill={color} fontSize={14}>
        {text}
      </text>
    </g>
  );
}

/** Pendiente de la secante entre a y b (null si coinciden). */
export const secantSlope = (f: Fn, a: number, b: number) =>
  a === b ? null : (f(b) - f(a)) / (b - a);
