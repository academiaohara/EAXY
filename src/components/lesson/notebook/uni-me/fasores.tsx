"use client";

import type { ReactNode } from "react";
import { q } from "./dibujo";
import { PAL, VecArrow } from "./tema1-primitivas";

import { hsub } from "../svg-sub";
/** Diagrama fasorial del generador síncrono en p.u.: U sobre el eje, E₀ desde el origen y jX·I entre sus puntas. */

export const LEVEL2 = "Máquinas Eléctricas; Tema 2";

export type Frame = { ox: number; oy: number; s: number };
export const at = (f: Frame, ex: number, ey: number) => ({ x: q(f.ox + ex * f.s), y: q(f.oy - ey * f.s) });

/** Ejes, U = 1 y, si se da, E₀ con el triángulo jX·I, ángulo δ opcional y la corriente. */
export function Phasors({
  f,
  e,
  current,
  showE = true,
  showJXI = true,
  showDelta = false,
  children,
}: {
  f: Frame;
  e?: { ex: number; ey: number };
  /** Corriente en p.u. (dibujada a escala `s`). */
  current?: { re: number; im: number };
  showE?: boolean;
  showJXI?: boolean;
  showDelta?: boolean;
  children?: ReactNode;
}) {
  const o = at(f, 0, 0);
  const u = at(f, 1, 0);
  const tip = e ? at(f, e.ex, e.ey) : null;
  const iTip = current ? at(f, current.re, current.im) : null;

  // Arco angular δ entre el eje real U y E₀
  const angle = e ? Math.atan2(e.ey, e.ex) : 0;
  const arcR = q(Math.min(48, f.s * 0.36));
  const arcEnd = { x: q(o.x + arcR * Math.cos(angle)), y: q(o.y - arcR * Math.sin(angle)) };
  const showDeltaArc = Boolean(tip && showE && showDelta && Math.abs(angle) > 0.06);

  return (
    <g>
      <line x1={20} y1={o.y} x2={468} y2={o.y} stroke="#cbd5e1" strokeWidth={1} strokeDasharray="3 4" />
      <line x1={o.x} y1={Math.max(24, o.y - f.s * 1.4)} x2={o.x} y2={Math.min(296, o.y + f.s * 0.9)} stroke="#e2e8f0" strokeWidth={0.9} />

      {showDeltaArc && (
        <path
          d={`M${o.x},${o.y} L${o.x + arcR},${o.y} A${arcR},${arcR} 0 0 ${angle >= 0 ? 0 : 1} ${arcEnd.x},${arcEnd.y} Z`}
          fill={PAL.primaryTint}
          stroke={PAL.primary}
          strokeOpacity={0.45}
          strokeWidth={1}
        />
      )}

      <VecArrow x1={o.x} y1={o.y} x2={u.x} y2={u.y} color={PAL.secondary} width={2.6} head={8.5} />
      <text x={u.x - 4} y={e && e.ey < 0 ? o.y - 10 : o.y + 18} fontSize={13} fontWeight={700} fill={PAL.secondary} textAnchor="end">
        U
      </text>

      {iTip && (
        <g>
          <VecArrow x1={o.x} y1={o.y} x2={iTip.x} y2={iTip.y} color={PAL.flux} width={2.2} head={7.5} />
          <text x={iTip.x + 8} y={iTip.y + 12} fontSize={13} fontWeight={700} fill={PAL.flux}>
            I
          </text>
        </g>
      )}

      {tip && showJXI && (
        <g>
          <VecArrow x1={u.x} y1={u.y} x2={tip.x} y2={tip.y} color={PAL.primary} width={2.1} head={7.5} dashed />
          <text x={q((u.x + tip.x) / 2 + 10)} y={q((u.y + tip.y) / 2 + 4)} fontSize={12.5} fontWeight={700} fill={PAL.primary}>
            jX·I
          </text>
        </g>
      )}

      {tip && showE && (
        <g>
          <VecArrow x1={o.x} y1={o.y} x2={tip.x} y2={tip.y} color={PAL.ink} width={2.6} head={8.5} />
          <text
            x={e && e.ey < 0 ? tip.x - 4 : tip.x - 10}
            y={e && e.ey < 0 ? tip.y + 18 : tip.y - 8}
            fontSize={13}
            fontWeight={700}
            fill={PAL.ink}
            textAnchor="end"
          >
            E<tspan data-script="sub" dy="0.375em" fontSize="72%" dx="0.1em">0</tspan>
          </text>
        </g>
      )}

      {showDeltaArc && (
        <text
          x={q(o.x + (Math.abs(angle) > 0.9 ? arcR * 0.62 : arcR + 12) * Math.cos(angle * 0.5))}
          y={q(o.y - (Math.abs(angle) > 0.9 ? arcR * 0.62 : arcR + 12) * Math.sin(angle * 0.5) + 4)}
          textAnchor="middle"
          fontSize={11}
          fontWeight={700}
          fill={PAL.primary}
        >
          δ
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
      <line x1={20} x2={468} y1={y} y2={y} stroke={PAL.nominal} strokeWidth={1.4} strokeDasharray="6 4" />
      <text x={464} y={y - 6} fontSize={11.5} fontWeight={700} fill={PAL.nominal} textAnchor="end">
        {hsub(label)}
      </text>
    </g>
  );
}
