"use client";

import { CAL, q } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { T } from "../uni-myt/dibujo";

/** Química; piezas de equilibrio: tabla inicio/cambio/equilibrio y escala de Q frente a K. */

/** Sentido en el que avanza la reacción para llegar al equilibrio. */
export function ladoQK(Q: number, K: number): "derecha" | "izquierda" | "equilibrio" {
  if (Math.abs(Q - K) <= 1e-9 * Math.max(1, Math.abs(K))) return "equilibrio";
  return Q < K ? "derecha" : "izquierda";
}

const NOMBRES = ["inicio", "cambio", "equilibrio"] as const;

/**
 * Tabla de equilibrio dentro de un `Lienzo`. `filas` dice cuántas se rellenan (0 a 3).
 * Con `pulsa`, las casillas de la fila «cambio» son botones.
 */
export function TablaEq({ x = 16, y, w = 448, especies, inicio, cambio, equilibrio, filas = 3, unidad, rh = 40, size = 18, pulsa, ok }: {
  x?: number; y: number; w?: number; especies: readonly string[];
  inicio: readonly string[]; cambio: readonly string[]; equilibrio: readonly string[];
  filas?: number; unidad?: string; rh?: number; size?: number;
  pulsa?: { label: (i: number) => string; onPress: (i: number) => void }; ok?: boolean;
}) {
  const izq = 106;
  const cw = (w - izq) / especies.length;
  const datos = [inicio, cambio, equilibrio];
  return (
    <g>
      <rect x={x} y={y} width={w} height={rh * 4} rx={10} fill="#fff" stroke={CAL.cardBorder} strokeWidth={1.6} />
      <rect x={x} y={y + rh * 3} width={w} height={rh} rx={10} fill={CAL.okTint} />
      {[1, 2, 3].map((k) => <line key={k} x1={x} x2={x + w} y1={y + rh * k} y2={y + rh * k} stroke={CAL.cardBorder} strokeWidth={1.4} />)}
      <line x1={x + izq} x2={x + izq} y1={y} y2={y + rh * 4} stroke={CAL.cardBorder} strokeWidth={1.4} />
      {unidad && <T x={x + izq / 2} y={y + rh / 2 + 5} size={15} color={CAL.muted}>{unidad}</T>}
      {especies.map((s, i) => <T key={s} x={x + izq + cw * (i + 0.5)} y={y + rh / 2 + 6} size={size} bold color={CAL.f}>{s}</T>)}
      {NOMBRES.map((nombre, k) => <T key={nombre} x={x + 10} y={y + rh * (k + 1) + rh / 2 + 5} size={16} anchor="start" bold={k === 2}>{nombre}</T>)}
      {datos.map((fila, k) => (k < filas ? fila.map((v, i) => {
        const cx = x + izq + cw * (i + 0.5);
        const cy = y + rh * (k + 1) + rh / 2 + 6;
        if (k === 1 && pulsa) {
          return (
            <g key={`${k}-${i}`} {...pulsable(pulsa.label(i), () => pulsa.onPress(i))}>
              <rect x={q(cx - cw / 2 + 8)} y={y + rh * 2 + 5} width={q(cw - 16)} height={rh - 10} rx={8}
                fill={ok ? CAL.okTint : CAL.pTint} stroke={ok ? CAL.ok : CAL.p} strokeWidth={1.8} />
              <T x={cx} y={cy} size={size} bold color={ok ? CAL.ok : CAL.p}>{v}</T>
            </g>
          );
        }
        return <T key={`${k}-${i}`} x={cx} y={cy} size={size} bold={k === 2}>{v}</T>;
      }) : null))}
    </g>
  );
}

/**
 * Escala logarítmica con K (verde) arriba y Q (morado) abajo; la flecha va de Q hacia K.
 * Ocupa de `y - 46` a `y + 92`. Con `kMax`, K es un intervalo [K, kMax].
 */
export function EscalaQK({ x = 40, y, w = 400, Q, K, kMax, min, max, qText = "Q", kText = "K", flecha = true }: {
  x?: number; y: number; w?: number; Q: number; K: number; kMax?: number; min: number; max: number;
  qText?: string; kText?: string; flecha?: boolean;
}) {
  const px = (v: number) => q(x + (w * (Math.log10(Math.min(max, Math.max(min, v))) - Math.log10(min))) / (Math.log10(max) - Math.log10(min)));
  const xk = px(K);
  const xq = px(Q);
  const lado = kMax !== undefined && Q >= K && Q <= kMax ? "equilibrio" : ladoQK(Q, K);
  const destino = xq < xk ? xk - 4 : px(kMax ?? K) + 4;
  const s = destino > xq ? 1 : -1;
  const centro = (v: number) => Math.min(x + w - 50, Math.max(x + 50, v));
  return (
    <g>
      <line x1={x} x2={x + w} y1={y} y2={y} stroke={CAL.axis} strokeWidth={3} strokeLinecap="round" />
      {kMax !== undefined && <rect x={xk} y={y - 9} width={q(px(kMax) - xk)} height={18} rx={4} fill={CAL.okTint} stroke={CAL.ok} strokeWidth={1.6} />}
      <line x1={xk} x2={xk} y1={y - 18} y2={y + 4} stroke={CAL.ok} strokeWidth={4} />
      <T x={centro(kMax !== undefined ? (xk + px(kMax)) / 2 : xk)} y={y - 28} size={18} bold color={CAL.ok}>{kText}</T>
      <circle cx={xq} cy={y} r={8} fill={CAL.p} />
      <T x={centro(xq)} y={y + 32} size={18} bold color={CAL.p}>{qText}</T>
      {flecha && lado !== "equilibrio" && (
        <g>
          <line x1={xq} x2={q(destino - s * 10)} y1={y + 52} y2={y + 52} stroke={CAL.p} strokeWidth={4} />
          <path d={`M ${q(destino)} ${y + 52} l ${-s * 14} -8 v 16 Z`} fill={CAL.p} />
        </g>
      )}
      {flecha && (
        <T x={x + w / 2} y={y + 86} size={18} bold>
          {lado === "derecha" ? "avanza hacia los productos →" : lado === "izquierda" ? "← vuelve hacia los reactivos" : "en equilibrio: no cambia"}
        </T>
      )}
    </g>
  );
}
