"use client";

import type { ReactNode } from "react";
import { CartesianPlane, DraggablePoint, Note, type Plot } from "../primitives";
import { C, Curve, Line, Tag, type Fn } from "../kit";

export const num = (v: unknown, fallback: number, lo: number, hi: number) =>
  typeof v === "number" && Number.isFinite(v)
    ? Math.max(lo, Math.min(hi, v))
    : fallback;

export const es = (n: number, digits = 4) =>
  n.toLocaleString("es-ES", { maximumFractionDigits: digits }).replace("-", "−");

/**
 * Recta que pasa por P = (a, f(a)) y gira con un asa H situada una unidad a la
 * derecha: lo que sube o baja H es la pendiente. Sirve para los retos de
 * «construye la tangente».
 */
export function TangentBuilder({
  label,
  f,
  a,
  slope,
  onSlope,
  xMin,
  xMax,
  yMin,
  yMax,
  xLabel,
  yLabel,
  slopeStep = 0.1,
  slopeRange = [-20, 40],
  run = 1,
}: {
  label: string;
  f: Fn;
  a: number;
  slope: number;
  onSlope: (slope: number) => void;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xLabel?: string;
  yLabel?: string;
  slopeStep?: number;
  slopeRange?: [number, number];
  /** Distancia horizontal de P al asa H (la subida de H es pendiente · run). */
  run?: number;
}) {
  const fa = f(a);
  return (
    <CartesianPlane
      label={label}
      xMin={xMin}
      xMax={xMax}
      yMin={yMin}
      yMax={yMax}
      xLabel={xLabel}
      yLabel={yLabel}
    >
      {(plot) => (
        <>
          <Curve plot={plot} f={f} />
          <Line plot={plot} through={[a, fa]} slope={slope} color={C.point} />
          <line
            x1={plot.x(a)}
            y1={plot.y(fa)}
            x2={plot.x(a + run)}
            y2={plot.y(fa)}
            stroke={C.point}
            strokeDasharray="4 4"
          />
          <circle cx={plot.x(a)} cy={plot.y(fa)} r={6} fill={C.curve} />
          <Tag plot={plot} x={a} y={fa} text="P" color={C.curve} side={-1} />
          <Tag plot={plot} x={a + run} y={fa + slope * run} text="H" color={C.point} side={1} />
          <DraggablePoint
            x={plot.x(a + run)}
            y={plot.y(fa + slope * run)}
            label="H"
            color={C.point}
            step={Math.abs(plot.y(0) - plot.y(slopeStep * run))}
            onMove={(_, py) => {
              const raw = (plot.uny(py) - fa) / run;
              const snapped = Math.round(raw / slopeStep) * slopeStep;
              onSlope(
                Number(
                  Math.max(slopeRange[0], Math.min(slopeRange[1], snapped)).toFixed(6),
                ),
              );
            }}
          />
        </>
      )}
    </CartesianPlane>
  );
}

export function checkTangent(slope: number, target: number, tolerance: number) {
  const ok = Math.abs(slope - target) <= tolerance;
  return {
    ok,
    message: ok
      ? `Conseguido: la recta tiene pendiente ${es(target)}, la de la tangente. Cerca de P casi no se separa de la curva.`
      : slope < target
        ? `La pendiente es ${es(slope, 2)}: la recta queda por debajo de la curva a la derecha de P. Sube el asa H.`
        : `La pendiente es ${es(slope, 2)}: la recta corta la curva cerca de P. Baja el asa H.`,
  };
}

/**
 * Gráfica del cociente incremental como función de x: una recta con un hueco
 * en x = a. El límite es la altura que «tapa» el hueco.
 */
export function QuotientHole({
  plot,
  q,
  a,
  limit,
  showLimit,
}: {
  plot: Plot;
  q: Fn;
  a: number;
  limit: number;
  showLimit: boolean;
}) {
  return (
    <>
      <Curve plot={plot} f={(x) => (Math.abs(x - a) < 1e-9 ? NaN : q(x))} color={C.secant} />
      <circle
        cx={plot.x(a)}
        cy={plot.y(limit)}
        r={6}
        fill={showLimit ? C.tangent : "#fff"}
        stroke={showLimit ? C.tangent : C.secant}
        strokeWidth={2.5}
      />
    </>
  );
}

export function Feedback({ result }: { result: { ok: boolean; message: ReactNode } | null }) {
  if (!result) return null;
  return (
    <div className="nb-feedback" role="status" data-correct={result.ok}>
      <Note tone={result.ok ? "green" : "purple"}>{result.message}</Note>
    </div>
  );
}

/**
 * Reto «dibuja la derivada»: puntos que el alumno sube o baja en abscisas fijas
 * hasta la altura de f′. Los puntos se mueven de `step` en `step`.
 */
export function MarksChallenge({
  label,
  f,
  xs,
  xLabels,
  marks,
  onMark,
  reveal,
  derivative,
  xMin,
  xMax,
  yMin,
  yMax,
  step = 0.5,
}: {
  label: string;
  f: Fn;
  xs: number[];
  xLabels?: string[];
  marks: number[];
  onMark: (index: number, value: number) => void;
  reveal: boolean;
  derivative: Fn;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  step?: number;
}) {
  return (
    <CartesianPlane label={label} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax}>
      {(plot) => (
        <>
          <Curve plot={plot} f={f} />
          {reveal && <Curve plot={plot} f={derivative} color={C.derivative} width={2} dashed />}
          {xs.map((x, i) => (
            <g key={x}>
              <line x1={plot.x(x)} x2={plot.x(x)} y1={plot.top} y2={plot.bottom} stroke="#5856d61f" />
              {xLabels && (
                <text x={plot.x(x)} y={plot.top + 14} textAnchor="middle" fill={C.muted} fontSize={13}>
                  {xLabels[i]}
                </text>
              )}
              <DraggablePoint
                x={plot.x(x)}
                y={plot.y(marks[i]!)}
                label={`f′ en ${xLabels?.[i] ?? x}`}
                color={C.derivative}
                step={Math.abs(plot.y(0) - plot.y(step))}
                onMove={(_, py) =>
                  onMark(i, num(Math.round(plot.uny(py) / step) * step, 0, yMin, yMax))
                }
              />
            </g>
          ))}
        </>
      )}
    </CartesianPlane>
  );
}

export function checkMarksAgainst(
  xs: number[],
  marks: number[],
  target: Fn,
  names: string[],
) {
  const wrong = xs.findIndex((x, i) => Math.abs(marks[i]! - target(x)) > 1e-9);
  if (wrong < 0)
    return { ok: true, message: "Conseguido: todos los puntos están sobre la derivada." };
  return {
    ok: false,
    message: `Revisa ${names[wrong]}: allí la pendiente de la tangente es ${es(target(xs[wrong]!))} y has puesto ${es(marks[wrong]!)}.`,
  };
}

/** Número para KaTeX: coma decimal entre llaves y signo menos de TeX. */
export const tx = (n: number, digits = 2) =>
  es(n, digits).replace(",", "{,}").replace("−", "-");

/** Ecuación explícita de una recta, y = mx + n, en TeX. */
export function texLine(m: number, n: number, digits = 2) {
  const mm = Number(m.toFixed(digits)),
    nn = Number(n.toFixed(digits));
  const slope = mm === 0 ? "" : mm === 1 ? "x" : mm === -1 ? "-x" : `${tx(mm, digits)}x`;
  if (!slope) return `y=${tx(nn, digits)}`;
  if (nn === 0) return `y=${slope}`;
  return `y=${slope}${nn > 0 ? "+" : "-"}${tx(Math.abs(nn), digits)}`;
}
