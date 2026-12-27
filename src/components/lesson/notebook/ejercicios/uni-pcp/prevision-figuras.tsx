"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { SeriesChart, SignalChart, type SeriesLine } from "../../uni-pcp/prevchart";

/** Dibujos de los problemas del Tema 2 (Previsión de la demanda). */

/** Señal de seguimiento de cada periodo con sus dos límites. */
export function signalFigure(spec: { label: string; values: readonly number[]; limit: number; max: number }): ExerciseFigure {
  function Signal() {
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={spec.label}>
        <SignalChart x={60} y={30} w={390} h={240} values={spec.values} limit={spec.limit} max={spec.max} />
      </svg>
    );
  }
  return Signal;
}

/** Serie real con una o varias líneas de previsión. */
export function seriesFigure(spec: {
  label: string;
  data: readonly number[];
  periods?: number;
  lo: number;
  hi: number;
  ticks: readonly number[];
  lines: readonly SeriesLine[];
  every?: number;
}): ExerciseFigure {
  function Series() {
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={spec.label}>
        <SeriesChart x={60} y={30} w={390} h={240} data={spec.data} periods={spec.periods} lo={spec.lo} hi={spec.hi} ticks={spec.ticks} lines={spec.lines} every={spec.every} />
      </svg>
    );
  }
  return Series;
}
