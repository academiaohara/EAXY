"use client";

import { Badge, TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { Fila } from "../tec4/fila";
import { Pliego, type Prueba } from "./automatica";

/** Piezas comunes de Tecnología e Ingeniería I (1.º Bachillerato) · 07 Tecnología sostenible. */

export type Barra = readonly [label: string, value: number, text: string, color: string];

/** Barras horizontales con el nombre a la izquierda y el valor al final. `max` llena el ancho `w`. */
export function Barras({ x, y, w, rows, max, h = 20, gap = 34, size = 16, limit }: { x: number; y: number; w: number; rows: readonly Barra[]; max: number; h?: number; gap?: number; size?: number; limit?: number }) {
  const long = (v: number) => q((Math.min(v, max) / max) * w);
  // El valor se aparta si la línea del límite lo cruzaría.
  const after = (v: number, text: string) => {
    const at = long(v) + 7;
    const line = limit === undefined ? -99 : long(limit);
    return line > at - 5 && line < at + text.length * size * 0.5 + 4 ? line + 6 : at;
  };
  return (
    <g pointerEvents="none">
      {rows.map(([label, value, text, color], k) => (
        <g key={label}>
          <T x={x - 8} y={y + k * gap + h / 2 + size * 0.33} size={size} anchor="end">
            {label}
          </T>
          <rect x={x} y={y + k * gap} width={Math.max(1.5, long(value))} height={h} rx={3} fill={color} fillOpacity={0.82} />
          <T x={x + after(value, text)} y={y + k * gap + h / 2 + size * 0.33} size={size} bold color={color} anchor="start">
            {text}
          </T>
        </g>
      ))}
      {limit !== undefined && <path d={`M${x + long(limit)},${y - 7} V${y + (rows.length - 1) * gap + h + 7}`} stroke={TPAL.accent} strokeWidth={2} strokeDasharray="6 4" />}
    </g>
  );
}

export type Mando = readonly [title: string, name: string, options: readonly string[], active: number, onPick: (k: number) => void];

/** Columna derecha de un reto: hasta tres filas de opciones, la lista de pruebas y el resultado. */
export function Mandos({ filas, title, rows, badge, ok }: { filas: readonly Mando[]; title: string; rows: readonly Prueba[]; badge: string | null; ok: boolean }) {
  const y = 28 + filas.length * 46;
  return (
    <>
      {filas.map(([t, name, options, active, onPick], k) => (
        <Fila key={name} y={20 + k * 46} title={t} options={options} active={active} name={name} onPick={onPick} />
      ))}
      <Caption x={256} y={y} text={title} />
      <Pliego x={256} y={y + 8} w={206} rows={rows} />
      {badge && <Badge x={359} y={y + 8 + rows.length * 26 + 18} text={badge} tone={ok ? "ok" : "warn"} />}
    </>
  );
}

/** Lista de frases, una por línea. */
export function Lista({ x, y, items, size = 19, gap = 32, color = TPAL.ink }: { x: number; y: number; items: readonly string[]; size?: number; gap?: number; color?: string }) {
  return items.map((s, k) => (
    <T key={s} x={x} y={y + k * gap} size={size} color={color} anchor="start">
      {s}
    </T>
  ));
}

/** Tabla con cabecera azul; `hot` resalta una fila. */
export function Tabla({ x, y, cols, widths, rows, rowH = 40, size = 18, hot }: { x: number; y: number; cols: readonly string[]; widths: readonly number[]; rows: readonly (readonly string[])[]; rowH?: number; size?: number; hot?: number }) {
  const w = widths.reduce((s, v) => s + v, 0);
  const cx = (k: number) => x + widths.slice(0, k).reduce((s, v) => s + v, 0) + widths[k] / 2;
  return (
    <g pointerEvents="none">
      {hot !== undefined && <rect x={x} y={y + rowH * (hot + 1)} width={w} height={rowH} fill={TPAL.accentSoft} />}
      <rect x={x} y={y} width={w} height={rowH * (rows.length + 1)} rx={6} fill="none" stroke={TPAL.steelStroke} strokeWidth={2} />
      {rows.map((_, k) => (
        <path key={k} d={`M${x},${y + rowH * (k + 1)} h${w}`} stroke={TPAL.steelMid} strokeWidth={1.4} />
      ))}
      {[cols, ...rows].map((r, i) =>
        r.map((c, k) => (
          <T key={`${i}-${k}`} x={cx(k)} y={y + rowH * i + rowH / 2 + size * 0.33} size={size} bold={i === 0 || k === 0} color={i === 0 ? TPAL.blueprint : TPAL.ink}>
            {c}
          </T>
        )),
      )}
    </g>
  );
}
