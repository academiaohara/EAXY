"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { LoadChart, WC_COLORS } from "../../uni-pcp/capchart";

/** Dibujos de los problemas del Tema 5: gráficos de carga frente a capacidad, uno por centro. */
export function loadChartsFigure(spec: {
  label: string;
  max: number;
  charts: { title: string; loads: readonly number[]; cap: number | readonly number[]; labels?: readonly string[] }[];
}): ExerciseFigure {
  const n = spec.charts.length;
  const cols = n <= 3 ? n : 2;
  const rows = Math.ceil(n / cols);
  const cw = 440 / cols;
  const ch = rows === 1 ? 220 : 115;
  function CapacityCharts() {
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={spec.label}>
        {spec.charts.map((c, k) => (
          <LoadChart
            key={c.title}
            x={30 + (k % cols) * cw}
            y={rows === 1 ? 60 : 30 + Math.floor(k / cols) * 160}
            w={cw - 30}
            h={ch}
            loads={c.loads}
            cap={c.cap}
            max={spec.max}
            title={c.title}
            labels={c.labels}
            color={WC_COLORS[k % WC_COLORS.length]}
          />
        ))}
      </svg>
    );
  }
  return CapacityCharts;
}
