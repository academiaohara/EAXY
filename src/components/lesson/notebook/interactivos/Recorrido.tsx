"use client";

import { C } from "../kit";
import { num } from "../fq2/movimiento";

function Walker({ x, y, color, reverse }: { x: number; y: number; color: string; reverse: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${reverse ? -1 : 1} 1)`} strokeLinecap="round" strokeLinejoin="round">
      <path d="M-1 -16 L-7 -4 L-11 -3 M-1 -16 L6 -10 L9 -3" fill="none" stroke={C.ink} strokeWidth={4} />
      <path d="M-1 -16 L1 -29" stroke={color} strokeWidth={9} />
      <path d="M-8 -18 L0 -27 L6 -20 L11 -22" fill="none" stroke={color} strokeWidth={3.5} />
      <circle cx={2} cy={-36} r={5.5} fill="#f3bd8e" stroke={C.ink} />
      <path d="M-4 -35 Q-5 -44 4 -42 L8 -38 H0 L-2 -34 Z" fill={C.ink} />
      <circle r={3.5} fill={color} stroke="white" />
    </g>
  );
}

/** Comparte el instante de observación con la gráfica de posición. */
export function Recorrido({ t, select, a, b, reverse = false, crossing }: {
  t: number; select: (time: number) => void; a: number; b?: number; reverse?: boolean; crossing?: number;
}) {
  const pair = b !== undefined;
  const max = pair ? 120 : 40;
  const end = pair ? 12 : 10;
  const X = (m: number) => 36 + (408 * m) / max;
  const axis = pair ? 141 : 87;
  return (
    <div data-notebook-interactive>
      <svg className="nb-graph" viewBox={`0 0 480 ${axis + 30}`} role="img"
        aria-label={`A los ${num(t)} segundos, posición ${num(a)} m${pair ? ` y ${num(b)} m` : ""}`}>
        {[64, ...(pair ? [118] : [])].map((y) => (
          <path key={y} d={`M30 ${y} H450`} stroke="#afc6d6" strokeWidth={4} strokeLinecap="round" />
        ))}
        {pair && <path d={`M${X(80)} 10 V${axis}`} stroke={C.secant} strokeDasharray="4 4" strokeWidth={2} />}
        <path d={`M${X(a)} 64 V${axis}`} stroke={C.curve} strokeDasharray="3 3" />
        <Walker x={X(a)} y={64} color={C.curve} reverse={reverse} />
        {pair && <>
          <path d={`M${X(b)} 118 V${axis}`} stroke={C.derivative} strokeDasharray="3 3" />
          <Walker x={X(b)} y={118} color={C.derivative} reverse />
        </>}
        {Array.from({ length: pair ? 7 : 5 }, (_, i) => {
          const m = i * (pair ? 20 : 10);
          return <g key={m} transform={`translate(${X(m)} ${axis})`}>
            <path d="M0 -5 V2" stroke={C.muted} />
            <text y={20} fontSize={14} textAnchor="middle" fill={pair && m === 80 ? C.secant : C.ink}>{m} m</text>
          </g>;
        })}
      </svg>
      <div className="nb-controls">
        <button type="button" disabled={t <= 0} onClick={() => select(Math.max(0, Math.ceil(t / 2) * 2 - 2))}>← Anterior</button>
        <button type="button" disabled={t >= end} onClick={() => select(Math.min(end, Math.floor(t / 2) * 2 + 2))}>Siguiente →</button>
        {crossing !== undefined && <button type="button" onClick={() => select(crossing)}>Ver cruce</button>}
      </div>
      <p className="nb-caption" role="status">{num(t)} s · <strong style={{ color: C.curve }}>{pair ? "A" : "Posición"} {num(a)} m</strong>
        {pair && <strong style={{ color: C.derivative }}> · B {num(b)} m</strong>}
      </p>
    </div>
  );
}
