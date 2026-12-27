"use client";

import type { ReactNode } from "react";
import { P, q } from "./dibujo";
import { fmt } from "./capchart";

/** Piezas de dibujo del Tema 3 (Planificación agregada): acumuladas, plantilla por mes y botones dibujados. */

export const LEVEL2 = "Planificación de la Producción; Tema 3";

/** Grupo SVG que se pulsa como un botón (ratón o teclado). */
export function SvgButton({ label, onPress, children, pressed }: { label: string; onPress: () => void; children: ReactNode; pressed?: boolean }) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      aria-pressed={pressed}
      data-notebook-interactive="true"
      style={{ cursor: "pointer" }}
      onClick={onPress}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPress();
        }
      }}
    >
      {children}
    </g>
  );
}

/** Botón redondo con «+» o «−». */
export function StepButton({ cx, cy, sign, label, onPress, r = 10 }: { cx: number; cy: number; sign: 1 | -1; label: string; onPress: () => void; r?: number }) {
  return (
    <SvgButton label={label} onPress={onPress}>
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={P.blue} strokeWidth={1.5} />
      <line x1={cx - r / 2} y1={cy} x2={cx + r / 2} y2={cy} stroke={P.blue} strokeWidth={2} />
      {sign > 0 && <line x1={cx} y1={cy - r / 2} x2={cx} y2={cy + r / 2} stroke={P.blue} strokeWidth={2} />}
    </SvgButton>
  );
}

/**
 * Gráfico de acumuladas: la demanda acumulada (escalones grises unidos) y una o varias rectas o quebradas de
 * producción acumulada. Donde la producción queda por debajo de la demanda se marca en rojo.
 */
export function CumChart({
  x,
  y,
  w,
  h,
  demand,
  lines,
  max,
  upTo = Infinity,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Demanda acumulada al final de cada mes. */
  demand: readonly number[];
  lines: readonly { values: readonly number[]; color: string; label: string; dashed?: boolean }[];
  max: number;
  /** Rectas visibles. */
  upTo?: number;
}) {
  const n = demand.length;
  const X = (t: number) => q(x + (t / n) * w);
  const Y = (v: number) => q(y + h - (v / max) * h);
  const pts = (v: readonly number[]) => [`${X(0)},${Y(0)}`, ...v.map((c, t) => `${X(t + 1)},${Y(c)}`)].join(" ");
  return (
    <g>
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={P.ink} strokeWidth={1.4} />
      <line x1={x} y1={y - 4} x2={x} y2={y + h} stroke={P.ink} strokeWidth={1.4} />
      <text x={x - 6} y={y - 8} fontSize={11} textAnchor="end" fill={P.muted}>
        uds.
      </text>
      {demand.map((_, t) => (
        <text key={t} x={X(t + 1)} y={y + h + 14} fontSize={10.5} textAnchor="middle" fill={P.muted}>
          {t + 1}
        </text>
      ))}
      <text x={x + w} y={y + h + 28} fontSize={10.5} textAnchor="end" fill={P.muted}>
        mes
      </text>
      <polyline points={pts(demand)} fill="none" stroke={P.muted} strokeWidth={2.5} />
      {demand.map((c, t) => (
        <circle key={t} cx={X(t + 1)} cy={Y(c)} r={3.5} fill={P.muted} />
      ))}
      <text x={X(n) - 4} y={Y(demand[n - 1]!) - 8} fontSize={11.5} textAnchor="end" fill={P.muted}>
        demanda acumulada
      </text>
      {lines.slice(0, upTo).map((l, k) => (
        <g key={l.label}>
          <polyline points={pts(l.values)} fill="none" stroke={l.color} strokeWidth={2.2} strokeDasharray={l.dashed ? "6 4" : undefined} style={{ transition: "all 300ms" }} />
          {l.values.map((c, t) =>
            c < demand[t]! - 1e-9 ? <circle key={t} cx={X(t + 1)} cy={Y(c)} r={5} fill="#f4b7b2" stroke={P.red} strokeWidth={1.5} /> : null,
          )}
          <text x={x + 8} y={y + 4 + k * 16} fontSize={11.5} fill={l.color} fontWeight={700}>
            {l.label}
          </text>
        </g>
      ))}
    </g>
  );
}

/**
 * Plantilla por mes: una barra por mes con el número de obreros. Con `onStep`, cada barra lleva un «+» encima y
 * un «−» debajo para cambiarla.
 */
export function WorkforceChart({
  x,
  y,
  w,
  h,
  workers,
  max,
  onStep,
  color = "#a9cbef",
  w0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  workers: readonly number[];
  max: number;
  onStep?: (t: number, delta: 1 | -1) => void;
  color?: string;
  /** Plantilla de partida: se dibuja como una raya a la izquierda. */
  w0?: number;
}) {
  const n = workers.length;
  const slot = w / n;
  const bw = Math.min(38, slot * 0.55);
  const Y = (v: number) => q(y + h - (v / max) * h);
  return (
    <g>
      <line x1={x} y1={y + h} x2={x + w} y2={y + h} stroke={P.ink} strokeWidth={1.4} />
      {w0 !== undefined && (
        <g>
          <line x1={x - 10} y1={Y(w0)} x2={x + w} y2={Y(w0)} stroke={P.muted} strokeDasharray="4 3" />
          <text x={x - 12} y={Y(w0) + 4} fontSize={10.5} textAnchor="end" fill={P.muted}>
            {`${w0} al inicio`}
          </text>
        </g>
      )}
      {workers.map((v, t) => {
        const cx = x + slot * (t + 0.5);
        return (
          <g key={t}>
            <rect x={q(cx - bw / 2)} y={Y(v)} width={q(bw)} height={q(y + h - Y(v))} fill={color} stroke={P.blue} style={{ transition: "y 250ms, height 250ms" }} />
            <text x={q(cx)} y={q(Y(v) - (onStep ? 26 : 6))} fontSize={12.5} textAnchor="middle" fill={P.blue} fontWeight={700}>
              {fmt(v, 2)}
            </text>
            <text x={q(cx)} y={y + h + 14} fontSize={10.5} textAnchor="middle" fill={P.muted}>
              {`mes ${t + 1}`}
            </text>
            {onStep && (
              <>
                <StepButton cx={q(cx)} cy={q(Y(v) - 12)} sign={1} label={`Un obrero más en el mes ${t + 1}`} onPress={() => onStep(t, 1)} r={8} />
                <StepButton cx={q(cx)} cy={y + h + 30} sign={-1} label={`Un obrero menos en el mes ${t + 1}`} onPress={() => onStep(t, -1)} r={8} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Stock al final de cada mes como barras desde la raya del 0: hacia arriba lo que sobra, hacia abajo y en rojo lo que falta. */
export function StockChart({ x, y, w, h, values, lo, hi, title }: { x: number; y: number; w: number; h: number; values: readonly number[]; lo: number; hi: number; title: string }) {
  const n = values.length;
  const slot = w / n;
  const bw = Math.min(40, slot * 0.55);
  /** Lo que se sale de la escala se recorta en el borde; el número sigue siendo el real. */
  const Y = (v: number) => q(y + ((hi - Math.min(hi, Math.max(lo, v))) / (hi - lo)) * h);
  const zero = Y(0);
  return (
    <g>
      <text x={x} y={y - 10} fontSize={12.5} fontWeight={700} fill={P.ink}>
        {title}
      </text>
      <line x1={x} y1={y} x2={x} y2={y + h} stroke={P.ink} strokeWidth={1.2} />
      <line x1={x} y1={zero} x2={x + w} y2={zero} stroke={P.ink} strokeWidth={1.4} />
      <text x={x - 6} y={zero + 4} fontSize={10.5} textAnchor="end" fill={P.muted}>
        0
      </text>
      {values.map((v, t) => {
        const cx = x + slot * (t + 0.5);
        const neg = v < 0;
        const top = neg ? zero : Y(v);
        const bottom = neg ? Y(v) : zero;
        return (
          <g key={t}>
            <rect x={q(cx - bw / 2)} y={top} width={q(bw)} height={q(bottom - top)} fill={neg ? "#f4b7b2" : "#b9e0c2"} stroke={neg ? P.red : P.green} style={{ transition: "y 250ms, height 250ms" }} />
            <text x={q(cx)} y={neg ? q(bottom + 14) : q(top - 5)} fontSize={11.5} textAnchor="middle" fill={neg ? P.red : P.green} fontWeight={700}>
              {fmt(v, 0)}
            </text>
            <text x={q(cx)} y={y + h + 30} fontSize={10.5} textAnchor="middle" fill={P.muted}>
              {`mes ${t + 1}`}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Fila de números bajo un gráfico de meses (inventario, contrataciones…); los negativos en rojo. */
export function MonthRow({ x, y, w, label, values, color = P.ink }: { x: number; y: number; w: number; label: string; values: readonly number[]; color?: string }) {
  const slot = w / values.length;
  return (
    <g fontSize={11.5}>
      <text x={x - 6} y={y} textAnchor="end" fill={P.muted}>
        {label}
      </text>
      {values.map((v, t) => (
        <text key={t} x={q(x + slot * (t + 0.5))} y={y} textAnchor="middle" fill={v < 0 ? P.red : color} fontWeight={v < 0 ? 700 : 400}>
          {fmt(v, 2)}
        </text>
      ))}
    </g>
  );
}
