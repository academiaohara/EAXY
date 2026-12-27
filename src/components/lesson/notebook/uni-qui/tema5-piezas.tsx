"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { FlechaPx, T } from "../uni-myt/dibujo";

/** Dibujos del Tema 5 de Química: bomba calorimétrica y niveles de entalpía. */

/** Bomba calorimétrica: caja aislada, agua, recipiente de acero y termómetro. Ocupa 190 × 230. */
export function Bomba({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width={190} height={230} rx={14} fill="#e2e8f0" stroke={CAL.axis} strokeWidth={2} />
      <rect x={x + 16} y={y + 40} width={158} height={174} rx={6} fill="#bfdbfe" stroke={CAL.axis} strokeWidth={1.6} />
      <rect x={x + 62} y={y + 100} width={80} height={90} rx={16} fill="#94a3b8" stroke={CAL.axis} strokeWidth={2.4} />
      <rect x={x + 82} y={y + 90} width={40} height={14} rx={3} fill="#64748b" />
      <rect x={x + 82} y={y + 162} width={40} height={8} rx={2} fill="#475569" />
      <path d={`M${x + 102},${y + 132} q14,14 0,28 q-14,-14 0,-28 Z`} fill={CAL.bad} />
      <rect x={x + 34} y={y - 18} width={10} height={150} rx={5} fill="#ffffff" stroke={CAL.axis} strokeWidth={1.6} />
      <rect x={x + 37} y={y + 50} width={4} height={80} fill={CAL.bad} />
      <circle cx={x + 39} cy={y + 136} r={9} fill={CAL.bad} />
    </g>
  );
}

export type Nivel = { x: number; y: number; w?: number; texto: string; color?: string };

/** Niveles de entalpía con flechas entre ellos (coordenadas en píxeles). */
export function Niveles({ niveles, flechas = [], eje = true }: { niveles: Nivel[]; flechas?: { x: number; y1: number; y2: number; texto: string; color: string; lado?: "start" | "end" }[]; eje?: boolean }) {
  return (
    <g>
      {eje && (<><FlechaPx x1={24} y1={300} x2={24} y2={24} color={CAL.axis} /><T x={34} y={30} size={18} bold anchor="start">H</T></>)}
      {niveles.map((nv) => (
        <g key={nv.texto}>
          <line x1={nv.x} x2={nv.x + (nv.w ?? 170)} y1={nv.y} y2={nv.y} stroke={nv.color ?? CAL.ink} strokeWidth={4} />
          <T x={nv.x + (nv.w ?? 170) / 2} y={nv.y - 9} size={17} bold color={nv.color ?? CAL.ink}>{nv.texto}</T>
        </g>
      ))}
      {flechas.map((f) => (
        <g key={f.texto}>
          <FlechaPx x1={f.x} y1={f.y1} x2={f.x} y2={f.y2} color={f.color} width={4} />
          <T x={f.x + (f.lado === "end" ? -10 : 10)} y={q((f.y1 + f.y2) / 2 + 6)} size={18} bold color={f.color} anchor={f.lado ?? "start"}>{f.texto}</T>
        </g>
      ))}
    </g>
  );
}
