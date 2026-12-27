"use client";

import { SmartLabel } from "@/components/lesson/labels";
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

/**
 * Rótulo junto a un punto. `side` y `dy` dicen dónde lo quiere el autor; si ahí
 * corta una recta, tapa otro texto o se sale del dibujo, se recoloca solo
 * (`SmartLabel`). Con `fixed` se queda exactamente donde se escribió.
 */
export function Tag({
  plot,
  x,
  y,
  text,
  color,
  side = -1,
  dy = -10,
  fixed = false,
  name,
  priority,
}: {
  plot: Plot;
  x: number;
  y: number;
  text: string;
  color: string;
  side?: 1 | -1;
  dy?: number;
  fixed?: boolean;
  name?: string;
  priority?: number;
}) {
  if (fixed || !Number.isFinite(plot.x(x)) || !Number.isFinite(plot.y(y))) {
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
  return (
    <SmartLabel
      at={[plot.x(x), plot.y(y)]}
      dx={side * 13}
      dy={dy}
      textAnchor={side < 0 ? "end" : "start"}
      color={color}
      fontSize={15}
      name={name}
      priority={priority}
    >
      {text}
    </SmartLabel>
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
        <SmartLabel
          at={[(plot.x(a) + plot.x(b)) / 2, plot.y(fa)]}
          along={[0.3, 0.7].map((t) => [plot.x(a) + (plot.x(b) - plot.x(a)) * t, plot.y(fa)] as const)}
          dx={0}
          dy={fb >= fa ? 18 : -8}
          textAnchor="middle"
          color={color}
          fontSize={14}
          leader="never"
        >
          {labels[0]}
        </SmartLabel>
      )}
      {Math.abs(plot.y(fb) - plot.y(fa)) > 22 && (
        <SmartLabel
          at={[plot.x(b), (plot.y(fa) + plot.y(fb)) / 2]}
          along={[0.3, 0.7].map((t) => [plot.x(b), plot.y(fa) + (plot.y(fb) - plot.y(fa)) * t] as const)}
          dx={(b >= a) === outward ? 8 : -8}
          dy={5}
          textAnchor={(b >= a) === outward ? "start" : "end"}
          color={color}
          fontSize={14}
          leader="never"
        >
          {labels[1]}
        </SmartLabel>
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
      <SmartLabel at={[plot.x(x), y0]} dx={0} dy={20} textAnchor="middle" color={color} fontSize={14} gap={8}>
        {text}
      </SmartLabel>
    </g>
  );
}

/** Pendiente de la secante entre a y b (null si coinciden). */
export const secantSlope = (f: Fn, a: number, b: number) =>
  a === b ? null : (f(b) - f(a)) / (b - a);

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Recorta una curva de Bézier cuadrática `M x0,y0 Q cx,cy x1,y1` hasta el parámetro `t ∈ (0, 1]`
 * mediante De Casteljau. El vector `(q2x - q1x, q2y - q1y)` es la tangente exacta en `t`.
 */
export function subQuad(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number,
): { q1x: number; q1y: number; q2x: number; q2y: number; d: string } {
  const u = Math.max(1e-3, Math.min(1, t));
  const q1x = x0 + (cx - x0) * u;
  const q1y = y0 + (cy - y0) * u;
  const mx = cx + (x1 - cx) * u;
  const my = cy + (y1 - cy) * u;
  const q2x = q1x + (mx - q1x) * u;
  const q2y = q1y + (my - q1y) * u;
  return {
    q1x,
    q1y,
    q2x,
    q2y,
    d: `M${round2(x0)},${round2(y0)} Q${round2(q1x)},${round2(q1y)} ${round2(q2x)},${round2(q2y)}`,
  };
}

/**
 * Punta de flecha simétrica con vértice en `(tipX, tipY)`, orientada exactamente
 * según la dirección `(fromX, fromY) → (tipX, tipY)`.
 */
export function arrowHeadPath(
  fromX: number,
  fromY: number,
  tipX: number,
  tipY: number,
  size = 9,
  widthRatio = 0.48,
): string {
  const dx = tipX - fromX;
  const dy = tipY - fromY;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return "";
  const ux = dx / len;
  const uy = dy / len;
  const bx = tipX - ux * size;
  const by = tipY - uy * size;
  const w = size * widthRatio;
  const lx = bx - uy * w;
  const ly = by + ux * w;
  const rx = bx + uy * w;
  const ry = by - ux * w;
  return `M${round2(tipX)},${round2(tipY)} L${round2(lx)},${round2(ly)} L${round2(rx)},${round2(ry)} Z`;
}

/**
 * Arco cuadrático con punta de flecha alineada con su tangente final y trazo recortado
 * dentro de la punta para que no sobresalga por el vértice.
 */
export function curvedArrow(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  opts?: { size?: number; tipBack?: number },
): { arc: string; head: string } {
  const span = Math.hypot(x1 - x0, y1 - y0);
  if (span < 1e-6) return { arc: "", head: "" };
  const size = opts?.size ?? 9;
  const tipBack = Math.max(0, opts?.tipBack ?? 0);
  const endLen = Math.hypot(x1 - cx, y1 - cy);
  const speed = Math.max(endLen, span * 0.25) * 2;
  const dtTip = Math.min(0.45, tipBack / speed);
  const tTip = 1 - dtTip;
  const tipSub = subQuad(x0, y0, cx, cy, x1, y1, tTip);
  const tipTangLen = Math.hypot(tipSub.q2x - tipSub.q1x, tipSub.q2y - tipSub.q1y) || endLen || span;
  const dtStroke = Math.min(tTip * 0.65, (size * 0.65) / (2 * tipTangLen));
  const tStroke = Math.max(0.05, tTip - dtStroke);
  const strokeSub = subQuad(x0, y0, cx, cy, x1, y1, tStroke);
  const head = arrowHeadPath(tipSub.q1x, tipSub.q1y, tipSub.q2x, tipSub.q2y, size);
  return { arc: strokeSub.d, head };
}
