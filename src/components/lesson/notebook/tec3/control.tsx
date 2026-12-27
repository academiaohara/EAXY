"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "./hoja";

/** Piezas de dibujo del tema 05 de Tecnología 3.º ESO: bloques, termómetro, radiador y tabla de verdad. */

/** Bloque de un diagrama de control, centrado en (x, y). */
export function Block({ x, y, w = 96, h = 46, title, sub, color = TPAL.blueprint }: { x: number; y: number; w?: number; h?: number; title: string; sub?: string; color?: string }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x - w / 2)} y={q(y - h / 2)} width={w} height={h} rx={7} fill="#ffffff" stroke={color} strokeWidth={2} />
      <T x={x} y={sub ? y - 2 : y + 5} size={14} bold color={color}>
        {title}
      </T>
      {sub && (
        <T x={x} y={y + 15} size={12} color={TPAL.muted}>
          {sub}
        </T>
      )}
    </g>
  );
}

/** Termómetro de 100 de alto con escala de 10 a 30 °C; (x, y) es el centro del bulbo. */
export function Thermo({ x, y, temp, color = TPAL.warn }: { x: number; y: number; temp: number; color?: string }) {
  const h = Math.max(4, Math.min(84, ((temp - 10) / 20) * 84));
  return (
    <g pointerEvents="none">
      <rect x={q(x - 7)} y={q(y - 104)} width={14} height={104} rx={7} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.8} />
      <circle cx={q(x)} cy={q(y)} r={12} fill={color} stroke={TPAL.steelStroke} strokeWidth={1.8} />
      <rect x={q(x - 3.5)} y={q(y - 12 - h)} width={7} height={q(h + 8)} rx={3} fill={color} />
    </g>
  );
}

/** Radiador de 70 × 50 con (x, y) en la esquina superior izquierda. */
export function Radiator({ x, y, on = false }: { x: number; y: number; on?: boolean }) {
  const c = on ? TPAL.warn : TPAL.steelStroke;
  return (
    <g pointerEvents="none">
      {[0, 1, 2, 3, 4].map((k) => (
        <rect key={k} x={q(x + k * 14)} y={y} width={12} height={50} rx={5} fill={on ? "#fdba74" : TPAL.steelLight} stroke={c} strokeWidth={1.6} />
      ))}
      {on && [12, 34, 56].map((dx) => <path key={dx} d={`M${q(x + dx)},${q(y - 7)} q-6,-7 0,-13 q6,-6 0,-13`} fill="none" stroke={TPAL.warn} strokeWidth={2} strokeLinecap="round" />)}
    </g>
  );
}

export type TableRow = { bits: boolean[]; want: boolean; got?: boolean };

/** Tabla de verdad: columnas de entradas, salida pedida y, si se da `got`, salida obtenida marcada en verde o rojo. */
export function TruthTable({ x, y, w, heads, rows, rowH = 20, out = "S", got }: { x: number; y: number; w: number; heads: string[]; rows: TableRow[]; rowH?: number; out?: string; got?: string }) {
  const cols = heads.length + (got ? 2 : 1);
  const cw = w / cols;
  const at = (k: number) => x + cw * (k + 0.5);
  const h = rowH * (rows.length + 1);
  const base = (k: number) => y + rowH * k + rowH / 2 + 4.5;
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={q(w)} height={q(h)} rx={6} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.3} />
      <line x1={q(x)} x2={q(x + w)} y1={q(y + rowH)} y2={q(y + rowH)} stroke={TPAL.steelStroke} strokeWidth={1.3} />
      <line x1={q(x + cw * heads.length)} x2={q(x + cw * heads.length)} y1={q(y)} y2={q(y + h)} stroke={TPAL.steelStroke} strokeWidth={1.3} />
      {[...heads, out, ...(got ? [got] : [])].map((t, k) => (
        <T key={k} x={at(k)} y={base(0)} size={12.5} bold color={k < heads.length ? TPAL.blueprint : TPAL.accent}>
          {t}
        </T>
      ))}
      {rows.map((r, i) => {
        const tested = got !== undefined && r.got !== undefined;
        const ok = r.got === r.want;
        return (
          <g key={i}>
            {tested && <rect x={q(x + cw * (heads.length + 1) + 2)} y={q(y + rowH * (i + 1) + 1.5)} width={q(cw - 4)} height={rowH - 3} rx={4} fill={ok ? TPAL.okSoft : TPAL.warnSoft} stroke={ok ? TPAL.ok : TPAL.warn} strokeWidth={1} />}
            {r.bits.map((b, k) => (
              <T key={k} x={at(k)} y={base(i + 1)} size={13} color={b ? TPAL.ink : TPAL.muted}>
                {b ? "1" : "0"}
              </T>
            ))}
            <T x={at(heads.length)} y={base(i + 1)} size={13} bold color={r.want ? TPAL.ok : TPAL.muted}>
              {r.want ? "1" : "0"}
            </T>
            {tested && (
              <T x={at(heads.length + 1)} y={base(i + 1)} size={13} bold color={ok ? TPAL.ok : TPAL.warn}>
                {r.got ? "1" : "0"}
              </T>
            )}
          </g>
        );
      })}
    </g>
  );
}
