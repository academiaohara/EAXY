"use client";

import type { ReactNode } from "react";
import { CAL, n, q, rel } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { hsub } from "../svg-sub";
import type { Discreta } from "./distribuciones";

/** Función de masa: una barra por valor. Con `onSel`, se pulsan los valores que cuentan. */

export type Masa = { v: number; p: number };

/** Barras de una binomial o una Poisson entre dos valores. */
export const masasDe = (d: Discreta, desde: number, hasta: number): Masa[] =>
  Array.from({ length: hasta - desde + 1 }, (_, i) => ({ v: desde + i, p: d.P(desde + i) }));

export type EscalaMasa = { X: (v: number) => number; Y: (p: number) => number; base: number };

export function BarrasMasa({ label, masas, sel = [], onSel, texto, lectura = false, valores = true, decimales = 3, eje = "x", color = CAL.f, pMax, children }: {
  label: string;
  masas: readonly Masa[];
  /** Valores marcados. */
  sel?: readonly number[];
  onSel?: (sel: number[]) => void;
  /** Rótulo de arriba. */
  texto?: string;
  /** Escribe arriba la suma de las barras marcadas. */
  lectura?: boolean;
  /** Probabilidad encima de cada barra. */
  valores?: boolean;
  decimales?: number;
  eje?: string;
  color?: string;
  /** Altura máxima de la escala, para comparar dos dibujos. */
  pMax?: number;
  children?: (e: EscalaMasa) => ReactNode;
}) {
  const vMin = Math.min(...masas.map((m) => m.v));
  const vMax = Math.max(...masas.map((m) => m.v));
  const unidad = 436 / (vMax - vMin + 1.2);
  const base = 260;
  const alto = 170 / (pMax ?? Math.max(...masas.map((m) => m.p)));
  const X = (v: number) => q(16 + (v - vMin + 0.6) * unidad);
  const Y = (p: number) => q(base - p * alto);
  const ancho = q(Math.min(52, unidad * 0.72));
  const suma = masas.filter((m) => sel.includes(m.v)).reduce((s, m) => s + m.p, 0);
  const rotulo = texto ?? (lectura ? `suma ${rel(suma, 4)}` : undefined);
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role={onSel ? "group" : "img"} aria-label={label} {...(onSel ? { "data-notebook-interactive": "true" } : {})}>
      <title>{label}</title>
      {rotulo && <text x={466} y={34} textAnchor="end" fontSize={20} fontWeight={700} fill={color}>{hsub(rotulo)}</text>}
      {masas.map(({ v, p }) => {
        const on = sel.includes(v);
        const cambia = onSel ? () => onSel(on ? sel.filter((u) => u !== v) : [...sel, v].sort((a, b) => a - b)) : undefined;
        return (
          <g key={v} {...pulsable(`Valor ${n(v)}: ${on ? "marcado" : "sin marcar"}`, cambia)}>
            {onSel && <rect x={q(X(v) - unidad / 2)} y={50} width={q(unidad)} height={258} fill="transparent" />}
            <rect x={q(X(v) - ancho / 2)} y={Y(p)} width={ancho} height={q(base - Y(p))} fill={on ? color : CAL.fTint} stroke={color} strokeWidth={1.8} />
            {valores && <text x={X(v)} y={q(Y(p) - 8)} textAnchor="middle" fontSize={16} fill={on ? color : CAL.muted} fontWeight={on ? 700 : 500}>{n(p, decimales)}</text>}
            <text x={X(v)} y={base + 23} textAnchor="middle" fontSize={unidad < 30 ? 13 : unidad < 34 ? 15 : 19} fontWeight={on ? 700 : 500} fill={on ? color : CAL.ink}>{n(v)}</text>
          </g>
        );
      })}
      <path d={`M 12 ${base} H 468`} stroke={CAL.axis} strokeWidth={1.8} />
      <text x={468} y={base + 51} textAnchor="end" fontSize={17} fontStyle="italic" fill={CAL.axis}>{hsub(eje)}</text>
      {children?.({ X, Y, base })}
    </svg>
  );
}
