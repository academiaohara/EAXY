"use client";

import type { ExerciseFigure } from "../ExerciseSheet";
import { P, q } from "../../uni-pcp/dibujo";
import { Gantt, flowRows, type GanttRow } from "../../uni-pcp/gantt";
import { jobShop, schedule, type Job, type Route } from "../../uni-pcp/seq";

/** Dibujos de los problemas del Tema 7: diagramas de Gantt y gráficos de carga. */

export function ganttFigure(spec: { label: string; rows: GanttRow[]; tmax: number; step: number; due?: { job: number; t: number }[]; late?: number[]; caption?: string }): ExerciseFigure {
  const rowH = Math.min(46, 190 / spec.rows.length);
  function GanttExercise() {
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={spec.label}>
        <Gantt f={{ x: 50, y: Math.max(40, 140 - (spec.rows.length * rowH) / 2), w: 400, rowH, tmax: spec.tmax, step: spec.step }} rows={spec.rows} due={spec.due} highlight={spec.late} />
        {spec.caption && (
          <text x={250} y={Math.max(40, 140 - (spec.rows.length * rowH) / 2) + spec.rows.length * rowH + 70} fontSize={13} textAnchor="middle" fill={P.blue} fontWeight={600}>
            {spec.caption}
          </text>
        )}
      </svg>
    );
  }
  return GanttExercise;
}

/** Gantt de una máquina para una secuencia. */
export const oneMachine = (jobs: readonly Job[], seq: number[]): GanttRow[] => [{ label: "M", bars: schedule(jobs, seq) }];

/** Gantt de un flow shop. */
export const flowShopRows = flowRows;

/** Gantt de un job shop de dos máquinas. */
export function jobShopRows(routes: readonly Route[], m1: number[], m2: number[]): GanttRow[] {
  const shop = jobShop(routes, [m1, m2]);
  return [0, 1].map((m) => ({ label: `M${m + 1}`, bars: shop.ops.filter((o) => o.m === m) }));
}

/** Gráfico de carga: horas de cada máquina en cada paso frente a su capacidad. */
export function loadFigure(spec: { label: string; cap: number[]; steps: { name: string; load: number[] }[] }): ExerciseFigure {
  const max = Math.max(...spec.cap, ...spec.steps.flatMap((s) => s.load)) * 1.08;
  const w = 300;
  function LoadExercise() {
    return (
      <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={spec.label}>
        {spec.steps.map((s, k) => (
          <g key={k} transform={`translate(0 ${20 + k * 96})`}>
            <text x={20} y={12} fontSize={12} fill={P.muted}>
              {s.name}
            </text>
            {s.load.map((l, m) => {
              const over = l > spec.cap[m]!;
              const y = 22 + m * 32;
              return (
                <g key={m}>
                  <text x={56} y={y + 15} fontSize={12} textAnchor="end" fontWeight={700} fill={P.ink}>
                    {`M${m + 1}`}
                  </text>
                  <rect x={64} y={y} width={q((l / max) * w)} height={22} rx={3} fill={over ? "#f4b7b2" : "#b9e0c2"} stroke={over ? P.red : P.green} />
                  <line x1={q(64 + (spec.cap[m]! / max) * w)} y1={y - 4} x2={q(64 + (spec.cap[m]! / max) * w)} y2={y + 26} stroke={P.ink} strokeWidth={2} strokeDasharray="4 3" />
                  <text x={64 + w + 12} y={y + 16} fontSize={12} fill={over ? P.red : P.ink}>
                    {`${l} / ${spec.cap[m]}`}
                  </text>
                </g>
              );
            })}
          </g>
        ))}
      </svg>
    );
  }
  return LoadExercise;
}
