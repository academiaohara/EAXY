"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import type { MrpRow } from "../../uni-pcp/mrp";
import { MrpTable } from "../../uni-pcp/mrptable";

/** Dibujos de los problemas del Tema 6: una o dos tablas MRP, una debajo de otra. */
export function mrpTablesFigure(spec: {
  label: string;
  tables: { title: string; nb: readonly number[]; pp?: readonly number[]; row: MrpRow; ex0: number }[];
}): ExerciseFigure {
  const two = spec.tables.length > 1;
  function MrpTables() {
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={spec.label}>
        {spec.tables.map((t, k) => (
          <MrpTable key={t.title} x={10} y={two ? 18 + k * 164 : 50} w={460} title={t.title} nb={t.nb} pp={t.pp} row={t.row} ex0={t.ex0} rh={two ? 19 : 26} />
        ))}
      </svg>
    );
  }
  return MrpTables;
}
