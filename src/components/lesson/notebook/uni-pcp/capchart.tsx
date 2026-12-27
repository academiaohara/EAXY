"use client";

import { P, q } from "./dibujo";

/** Piezas de dibujo del Tema 5 (Capacidad): gráfico de carga frente a capacidad y barra apilada. */

export const LEVEL5 = "Planificación de la Producción; Tema 5";

export const fmt = (v: number, d = 2) => String(Math.round(v * 10 ** d) / 10 ** d).replace(".", ",");

/** Colores de los centros de trabajo (WC1, WC2…), los mismos en todas las hojas. */
export const WC_COLORS = ["#a9cbef", "#f5c59a", "#b9e0c2", "#e3c3ec"];

/**
 * Gráfico de carga: una barra por periodo y la capacidad como raya (puede cambiar de un periodo a otro).
 * Lo que pasa de la capacidad se pinta en rojo.
 */
export function LoadChart({
  x,
  y,
  w,
  h,
  loads,
  cap,
  max,
  title,
  labels,
  upTo = Infinity,
  showValues = true,
  color = "#a9cbef",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  loads: readonly number[];
  cap: number | readonly number[];
  max: number;
  title: string;
  labels?: readonly string[];
  /** Barras dibujadas; el resto, vacías. */
  upTo?: number;
  showValues?: boolean;
  color?: string;
}) {
  const n = loads.length;
  const slot = w / n;
  const bw = Math.min(34, slot * 0.6);
  const Y = (v: number) => q(y + h - (v / max) * h);
  const caps = loads.map((_, t) => (typeof cap === "number" ? cap : cap[t]!));
  return (
    <g>
      <text x={x} y={y - 8} fontSize={12.5} fontWeight={700} fill={P.ink}>
        {title}
      </text>
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={P.ink} strokeWidth={1.4} />
      <line x1={x} y1={y - 2} x2={x} y2={y + h} stroke={P.ink} strokeWidth={1.4} />
      {loads.map((v, t) => {
        const cx = x + slot * (t + 0.5);
        const shown = t < upTo;
        const over = shown && v > caps[t]! + 1e-9;
        const okTop = Y(Math.min(v, caps[t]!));
        return (
          <g key={t}>
            {shown && (
              <>
                <rect x={q(cx - bw / 2)} y={okTop} width={q(bw)} height={q(y + h - okTop)} fill={color} stroke={P.muted} style={{ transition: "y 300ms, height 300ms" }} />
                {over && <rect x={q(cx - bw / 2)} y={Y(v)} width={q(bw)} height={q(okTop - Y(v))} fill="#f4b7b2" stroke={P.red} />}
                {showValues && (
                  <text x={q(cx)} y={q(Y(v) - 4)} fontSize={10.5} textAnchor="middle" fill={over ? P.red : P.ink} fontWeight={over ? 700 : 400}>
                    {fmt(v, 1)}
                  </text>
                )}
              </>
            )}
            <line x1={q(cx - slot / 2 + 2)} y1={Y(caps[t]!)} x2={q(cx + slot / 2 - 2)} y2={Y(caps[t]!)} stroke={P.red} strokeWidth={2.2} strokeDasharray={typeof cap === "number" ? "5 3" : undefined} />
            <text x={q(cx)} y={y + h + 14} fontSize={10.5} textAnchor="middle" fill={P.muted}>
              {labels?.[t] ?? String(t + 1)}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Barra horizontal partida en tramos (para mostrar T; T·U; T·U·E o un reparto en porcentajes). */
export function SplitBar({ x, y, w, h = 22, parts, total }: { x: number; y: number; w: number; h?: number; parts: { value: number; color: string; label?: string }[]; total: number }) {
  const starts = parts.map((_, k) => parts.slice(0, k).reduce((sum, p) => sum + p.value, 0));
  return (
    <g>
      {parts.map((p, k) => {
        const x0 = x + (starts[k]! / total) * w;
        const pw = (p.value / total) * w;
        return (
          <g key={k}>
            <rect x={q(x0)} y={y} width={q(pw)} height={h} fill={p.color} stroke={P.muted} style={{ transition: "width 300ms, x 300ms" }} />
            {p.label && pw > 26 && (
              <text x={q(x0 + pw / 2)} y={y + h / 2 + 4} fontSize={11} textAnchor="middle" fill={P.ink}>
                {p.label}
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}
