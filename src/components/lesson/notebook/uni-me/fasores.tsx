"use client";

import type { ReactNode } from "react";
import { C } from "../kit";
import { Arrow, q } from "./dibujo";

/** Diagrama fasorial del generador síncrono en p.u.: U sobre el eje, E₀ desde el origen y jX·I entre sus puntas. */

export const LEVEL2 = "Máquinas Eléctricas · Tema 2";

export type Frame = { ox: number; oy: number; s: number };
export const at = (f: Frame, ex: number, ey: number) => ({ x: q(f.ox + ex * f.s), y: q(f.oy - ey * f.s) });

/** Ejes, U = 1 y, si se da, E₀ con el triángulo jX·I y la corriente. */
export function Phasors({
  f,
  e,
  current,
  showE = true,
  showJXI = true,
  children,
}: {
  f: Frame;
  e?: { ex: number; ey: number };
  /** Corriente en p.u. (dibujada a escala `s`). */
  current?: { re: number; im: number };
  showE?: boolean;
  showJXI?: boolean;
  children?: ReactNode;
}) {
  const o = at(f, 0, 0);
  const u = at(f, 1, 0);
  const tip = e ? at(f, e.ex, e.ey) : null;
  return (
    <g>
      <line x1={20} y1={o.y} x2={470} y2={o.y} stroke={C.muted} strokeDasharray="3 4" />
      <Arrow x1={o.x} y1={o.y} x2={u.x} y2={u.y} color={C.point} />
      <text x={u.x - 6} y={o.y + 20} fontSize={14} fill={C.point} textAnchor="end">U</text>
      {current && (
        <g>
          <Arrow x1={o.x} y1={o.y} x2={at(f, current.re, current.im).x} y2={at(f, current.re, current.im).y} color={C.secant} width={2} />
          <text x={at(f, current.re, current.im).x + 8} y={at(f, current.re, current.im).y + 14} fontSize={14} fill={C.secant}>I</text>
        </g>
      )}
      {tip && showJXI && <Arrow x1={u.x} y1={u.y} x2={tip.x} y2={tip.y} color={C.curve} width={2} dashed />}
      {tip && showJXI && (
        <text x={q((u.x + tip.x) / 2 + 10)} y={q((u.y + tip.y) / 2 + 4)} fontSize={13} fill={C.curve}>jX·I</text>
      )}
      {tip && showE && <Arrow x1={o.x} y1={o.y} x2={tip.x} y2={tip.y} color={C.ink} />}
      {tip && showE && (
        <text x={tip.x - 10} y={tip.y - 10} fontSize={14} fill={C.ink} textAnchor="end">
          E<tspan baselineShift="sub" fontSize={10}>0</tspan>
        </text>
      )}
      {children}
    </g>
  );
}

/** Recta horizontal de potencia activa constante (altura de la punta de E₀). */
export function PLine({ f, ey, label }: { f: Frame; ey: number; label: string }) {
  const y = at(f, 0, ey).y;
  return (
    <g>
      <line x1={20} x2={470} y1={y} y2={y} stroke={C.tangent} strokeDasharray="6 4" />
      <text x={466} y={y - 6} fontSize={12} fill={C.tangent} textAnchor="end">{label}</text>
    </g>
  );
}
