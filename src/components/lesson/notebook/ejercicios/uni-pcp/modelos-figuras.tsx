"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { Arrow, Axes, ConstraintLine, Dot, P, Region, X, Y, frame } from "../../uni-pcp/dibujo";
import { feasible, type Constraint, type Pt } from "../../uni-pcp/lp";

/**
 * Dibujo de los problemas de resolución gráfica del Tema 1: ejes, restricciones, región factible, vector del objetivo,
 * vértice óptimo y, en el apartado del precio sombra, la restricción desplazada con su nuevo vértice. Cada pieza
 * aparece en el paso de la resolución que la calcula (`at`).
 */
export function lpFigure(spec: {
  label: string;
  xmax: number;
  ymax: number;
  unit?: number;
  xLabel?: string;
  yLabel?: string;
  constraints: { k: Constraint; name: string; color: string; at?: 0 | 1; dx?: number; dy?: number }[];
  /** Pasos en que aparecen las rectas, la región, el vector, el óptimo… */
  at: { lines: number; region: number; arrow: number; optimum: number; moved?: number; moved2?: number; range?: number };
  /** Vector del objetivo, en el sentido en que mejora, y punto de la hoja (en unidades) desde el que sale. */
  arrow: { from: Pt; dx: number; dy: number };
  optimum: { p: Pt; label: string };
  moved?: { index: number; c: number; p: Pt; label: string };
  range?: { p: Pt; label: string }[];
}): ExerciseFigure {
  const f = frame(spec.xmax, spec.ymax);
  const region = feasible(
    spec.constraints.map((c) => c.k),
    spec.xmax,
    spec.ymax,
  );
  function LpExercise({ beat }: { beat: number }) {
    const movedK = spec.moved ? { ...spec.constraints[spec.moved.index]!.k, c: spec.moved.c } : null;
    const len = Math.hypot(spec.arrow.dx, spec.arrow.dy);
    const x0 = X(f, spec.arrow.from.x);
    const y0 = Y(f, spec.arrow.from.y);
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={spec.label}>
        <Axes f={f} unit={spec.unit} xLabel={spec.xLabel ?? "x₁"} yLabel={spec.yLabel ?? "x₂"} />
        {beat >= spec.at.region && <Region f={f} poly={region} />}
        {beat >= spec.at.lines &&
          spec.constraints.map((c, i) => (
            <ConstraintLine
              key={i}
              f={f}
              k={c.k}
              color={c.color}
              label={c.name}
              at={c.at ?? 0}
              dx={c.dx ?? 6}
              dy={c.dy ?? -6}
              dashed={movedK !== null && spec.moved?.index === i && beat >= (spec.at.moved ?? Infinity)}
            />
          ))}
        {movedK && beat >= (spec.at.moved ?? Infinity) && <ConstraintLine f={f} k={movedK} color={P.amber} />}
        {beat >= spec.at.arrow && <Arrow x1={x0} y1={y0} x2={x0 + (spec.arrow.dx / len) * 44} y2={y0 - (spec.arrow.dy / len) * 44} color={P.orange} />}
        {beat >= spec.at.optimum && <Dot f={f} p={spec.optimum.p} color={P.red} label={spec.optimum.label} dx={10} dy={-10} r={5.5} />}
        {spec.moved && beat >= (spec.at.moved2 ?? Infinity) && <Dot f={f} p={spec.moved.p} color={P.amber} label={spec.moved.label} dx={10} dy={16} />}
        {spec.range &&
          beat >= (spec.at.range ?? Infinity) &&
          spec.range.map((r, k) => <Dot key={k} f={f} p={r.p} color={P.muted} hollow label={r.label} dx={10} dy={-10} />)}
      </svg>
    );
  }
  return LpExercise;
}
