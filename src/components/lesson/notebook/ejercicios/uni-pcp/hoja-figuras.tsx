"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { DbTable, Relation, type DbField } from "../../uni-pcp/hojachart";

/** Dibujos de los problemas del Tema 8 (Excel y bases de datos). */

/** Tablas de una base de datos con sus relaciones uno a varios. */
export function tablesFigure(spec: {
  label: string;
  tables: readonly {
    x: number;
    y: number;
    w?: number;
    title: string;
    fields: readonly DbField[];
  }[];
  relations?: readonly { x1: number; y1: number; x2: number; y2: number }[];
}): ExerciseFigure {
  function Tables() {
    return (
      <svg
        className="nb-graph"
        viewBox="0 0 480 320"
        role="img"
        aria-label={spec.label}
      >
        {spec.tables.map((t) => (
          <DbTable
            key={t.title}
            x={t.x}
            y={t.y}
            w={t.w}
            rh={22}
            title={t.title}
            fields={t.fields}
          />
        ))}
        {spec.relations?.map((r, k) => (
          <Relation key={k} {...r} />
        ))}
      </svg>
    );
  }
  return Tables;
}
