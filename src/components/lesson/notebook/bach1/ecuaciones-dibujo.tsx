"use client";

import type { ReactNode } from "react";
import { C } from "../kit";

/** Redondeo a centésimas: servidor y navegador dibujan exactamente el mismo trazo. */
const r2 = (v: number) => Math.round(v * 100) / 100;

/** Misma escala horizontal que `IntervalLine`: de −6 a 6 entre x = 50 y x = 430. */
export const GX0 = 50,
  GX1 = 430;
export const gx = (v: number) => GX0 + ((v + 6) / 12) * (GX1 - GX0);

/**
 * Franja con eje X en `axisY` y `unit` píxeles por unidad vertical. Dibuja
 * cada función recortada entre `top` y `bottom`; con `shade`, sombrea donde
 * la primera función queda por debajo ("below") o por encima ("above") del eje.
 */
export function GraphStrip({
  fns,
  axisY,
  unit,
  top = 10,
  bottom = 230,
  shade,
  children,
}: {
  fns: { f: (x: number) => number; color: string; dashed?: boolean; width?: number }[];
  axisY: number;
  unit: number;
  top?: number;
  bottom?: number;
  shade?: "below" | "above";
  children?: ReactNode;
}) {
  const path = (f: (x: number) => number) => {
    let d = "";
    let pen = false;
    for (let k = 0; k <= 480; k++) {
      const x = -6.3 + (k / 480) * 12.6;
      const y = axisY - f(x) * unit;
      if (y < top - 40 || y > bottom + 40) {
        pen = false;
        continue;
      }
      d += `${pen ? "L" : "M"}${r2(gx(x))},${r2(Math.max(top - 40, Math.min(bottom + 40, y)))} `;
      pen = true;
    }
    return d;
  };
  const shaded = shade
    ? Array.from({ length: 121 }, (_, k) => -6 + k * 0.1).filter((x) => (shade === "below" ? fns[0]!.f(x) < 0 : fns[0]!.f(x) > 0))
    : [];
  const clip = `strip-${axisY}-${unit}`;
  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id={clip}>
          <rect x={GX0 - 30} y={top} width={GX1 - GX0 + 60} height={bottom - top} />
        </clipPath>
      </defs>
      {axisY >= top && axisY <= bottom && <line x1={GX0 - 30} x2={GX1 + 30} y1={axisY} y2={axisY} stroke={C.ink} strokeWidth={1.2} />}
      <line x1={gx(0)} x2={gx(0)} y1={top} y2={bottom} stroke={C.ink} strokeWidth={1} strokeOpacity={0.5} />
      <g clipPath={`url(#${clip})`}>
        {shaded.map((x) => {
          const fy = Math.max(top, Math.min(bottom, axisY - fns[0]!.f(x) * unit));
          return <rect key={x} x={gx(x) - 1.6} y={Math.min(fy, axisY)} width={3.2} height={Math.abs(fy - axisY)} fill={`${C.point}22`} />;
        })}
        {fns.map((fn, i) => (
          <path key={i} d={path(fn.f)} fill="none" stroke={fn.color} strokeWidth={fn.width ?? 2.6} strokeDasharray={fn.dashed ? "7 5" : undefined} />
        ))}
      </g>
      {children}
    </g>
  );
}
