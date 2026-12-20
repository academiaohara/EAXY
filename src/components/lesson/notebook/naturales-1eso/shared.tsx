"use client";

import type { ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { C, curvedArrow } from "../kit";

/**
 * Número natural escrito como en un libro: a partir de cuatro cifras, los
 * grupos de tres se separan con un espacio fino (1 435, 24 963).
 */
export const nat = (n: number) => {
  const s = String(Math.round(Math.abs(n)));
  const grouped = s.length >= 4 ? s.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : s;
  return n < 0 ? `−${grouped}` : grouped;
};

/** Lo mismo para KaTeX. */
export const natTex = (n: number) => nat(n).replace(/ /g, String.raw`\,`);

export type Line = {
  x: (v: number) => number;
  unx: (px: number) => number;
  /** Altura de la recta en el dibujo. */
  y: number;
  min: number;
  max: number;
};

/**
 * Recta numérica de un tramo [min, max]: marcas cada `tick` y número cada
 * `label`. Los hijos reciben la escala para dibujar saltos y puntos.
 */
export function NumberLine({
  label,
  min,
  max,
  tick,
  every,
  height = 200,
  y = 130,
  fmt = nat,
  children,
}: {
  label: string;
  min: number;
  max: number;
  tick: number;
  /** Cada cuántas marcas se escribe el número. */
  every: number;
  height?: number;
  y?: number;
  /** Cómo se escriben los números del eje (por defecto, naturales). */
  fmt?: (v: number) => string;
  children?: (line: Line) => ReactNode;
}) {
  const left = 30,
    right = 450;
  const x = (v: number) => left + ((v - min) / (max - min)) * (right - left);
  const unx = (px: number) => min + ((px - left) / (right - left)) * (max - min);
  const count = Math.round((max - min) / tick);
  const line: Line = { x, unx, y, min, max };
  return (
    <svg className="nb-graph" viewBox={`0 0 480 ${height}`} role="img" aria-label={label}>
      <line x1={left - 14} x2={right + 14} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
      <path d={`M${right + 14},${y} l-8,-4 v8 z`} fill={C.ink} />
      {Array.from({ length: count + 1 }, (_, i) => {
        const v = min + i * tick;
        const big = i % every === 0;
        return (
          <g key={i}>
            <line x1={x(v)} x2={x(v)} y1={y - (big ? 7 : 4)} y2={y + (big ? 7 : 4)} stroke={C.ink} strokeWidth={big ? 1.4 : 0.9} />
            {big && (
              <text x={x(v)} y={y + 26} textAnchor="middle" fontSize={13} fill={C.muted}>
                {fmt(v)}
              </text>
            )}
          </g>
        );
      })}
      {children?.(line)}
    </svg>
  );
}

/** Salto en forma de arco sobre la recta, de `from` a `to`, con su rótulo encima. */
export function Jump({
  line,
  from,
  to,
  label,
  color = C.curve,
  lift = 1,
  below = false,
  dashed = false,
}: {
  line: Line;
  from: number;
  to: number;
  label?: string;
  color?: string;
  /** Altura relativa del arco (1 = normal). */
  lift?: number;
  below?: boolean;
  dashed?: boolean;
}) {
  const a = line.x(from),
    b = line.x(to);
  const w = Math.abs(b - a);
  const h = Math.min(70, Math.max(w < 30 ? 12 : 22, w * 0.35)) * lift * (below ? -1 : 1);
  const mid = (a + b) / 2;
  const peak = line.y - h;
  const s = Math.sign(h) || 1;
  const y0 = line.y - 3 * s;
  const headSize = Math.min(9.5, Math.max(6.5, w * 0.35));
  const tipBack = Math.min(3.5, w * 0.14);
  const { arc, head } = curvedArrow(a, y0, mid, line.y - 2 * h, b, y0, { size: headSize, tipBack });
  return (
    <g>
      {arc && (
        <path
          d={arc}
          fill="none"
          stroke={color}
          strokeWidth={2.2}
          strokeDasharray={dashed ? "5 4" : undefined}
        />
      )}
      {head && <path d={head} fill={color} />}
      {label && (
        <text x={mid} y={below ? peak + 18 : peak - 8} textAnchor="middle" fontSize={15} fontWeight={600} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Punto fijo sobre la recta con su número encima o debajo. */
export function Mark({
  line,
  at,
  label,
  color = C.ink,
  above = true,
}: {
  line: Line;
  at: number;
  label?: string;
  color?: string;
  above?: boolean;
}) {
  return (
    <g>
      <circle cx={line.x(at)} cy={line.y} r={5} fill={color} stroke="#fffef7" strokeWidth={2} />
      {label && (
        <text x={line.x(at)} y={above ? line.y - 14 : line.y + 44} textAnchor="middle" fontSize={14} fontWeight={600} fill={color}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Punto que se arrastra sobre la recta y salta de `step` en `step`. */
export function LinePoint({
  line,
  at,
  name,
  step,
  min = line.min,
  max = line.max,
  color = C.point,
  onMove,
}: {
  line: Line;
  at: number;
  name: string;
  step: number;
  min?: number;
  max?: number;
  color?: string;
  onMove: (v: number) => void;
}) {
  return (
    <DraggablePoint
      x={line.x(at)}
      y={line.y}
      label={name}
      color={color}
      step={Math.abs(line.x(step) - line.x(0))}
      onMove={(px) => {
        const v = Math.round(line.unx(px) / step) * step;
        onMove(Math.max(min, Math.min(max, v)));
      }}
    />
  );
}

const PRIME_COLOR: Record<number, string> = { 2: C.curve, 3: C.secant, 5: C.tangent, 7: C.point };

/**
 * Fila de fichas de primos (una ficha por factor). `dim` atenúa las fichas
 * cuyo índice está en la lista, para mostrar cuáles se quedan fuera.
 */
export function PrimeChips({
  x,
  y,
  primes,
  label,
  dim = [],
  r = 15,
}: {
  x: number;
  y: number;
  primes: number[];
  label?: string;
  dim?: number[];
  r?: number;
}) {
  return (
    <g>
      {label && (
        <text x={x - 14} y={y + 6} textAnchor="end" fontSize={16} fill={C.ink}>
          {label}
        </text>
      )}
      {primes.map((p, i) => {
        const color = PRIME_COLOR[p] ?? C.muted;
        const off = dim.includes(i);
        return (
          <g key={i} opacity={off ? 0.22 : 1}>
            <circle cx={x + r + i * (2 * r + 8)} cy={y} r={r} fill={`${color}26`} stroke={color} strokeWidth={1.6} />
            <text x={x + r + i * (2 * r + 8)} y={y + 6} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>
              {p}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Máximo común divisor y mínimo común múltiplo de dos naturales. */
export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
export const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

/**
 * Salto dibujado como flecha horizontal a una altura propia (`level`): sirve
 * para encadenar varios saltos que van y vuelven sin que se pisen.
 */
export function StairJump({
  line,
  from,
  to,
  level,
  label,
  color = C.curve,
}: {
  line: Line;
  from: number;
  to: number;
  level: number;
  label?: string;
  color?: string;
}) {
  const y = line.y - 22 - level * 24;
  const a = line.x(from),
    b = line.x(to);
  const dir = Math.sign(b - a) || 1;
  const nearEdge = (dir > 0 && b > 432) || (dir < 0 && b < 48);
  return (
    <g>
      <line x1={a} x2={a} y1={y} y2={line.y} stroke={color} strokeOpacity={0.35} strokeDasharray="3 3" />
      <line x1={a} x2={b - 6 * dir} y1={y} y2={y} stroke={color} strokeWidth={2.2} />
      <path d={`M${b},${y} l${-9 * dir},-5 v10 z`} fill={color} />
      {label && (
        <text
          x={nearEdge ? (a + b) / 2 : b + 8 * dir}
          y={nearEdge ? y - 6 : y + 5}
          textAnchor={nearEdge ? "middle" : dir > 0 ? "start" : "end"}
          fontSize={14}
          fontWeight={600}
          fill={color}
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** Decimal con coma y exactamente `digits` cifras decimales: 2,375. */
export const dec = (v: number, digits: number) =>
  (Object.is(Math.round(v * 10 ** digits), -0) ? 0 : v)
    .toLocaleString("es-ES", { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false })
    .replace("-", "−");

/**
 * Cuadrado unidad de 10 × 10. Se sombrea por columnas: cada columna es una
 * décima y cada casilla, una centésima.
 */
export function HundredSquare({
  x,
  y,
  size,
  cells,
  grid = "cells",
  color = C.curve,
}: {
  x: number;
  y: number;
  size: number;
  cells: number;
  grid?: "none" | "strips" | "cells";
  color?: string;
}) {
  const u = size / 10;
  return (
    <g>
      {Array.from({ length: cells }, (_, k) => (
        <rect key={k} x={x + Math.floor(k / 10) * u} y={y + (k % 10) * u} width={u} height={u} fill={`${color}55`} />
      ))}
      {grid !== "none" &&
        Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={x + (i + 1) * u} x2={x + (i + 1) * u} y1={y} y2={y + size} stroke={color} strokeOpacity={0.6} />
        ))}
      {grid === "cells" &&
        Array.from({ length: 9 }, (_, i) => (
          <line key={`h${i}`} x1={x} x2={x + size} y1={y + (i + 1) * u} y2={y + (i + 1) * u} stroke={color} strokeOpacity={0.3} />
        ))}
      <rect x={x} y={y} width={size} height={size} fill="none" stroke={color} strokeWidth={2} />
    </g>
  );
}


/**
 * Cubo de n × n × n cubitos en perspectiva caballera: cara de delante, de
 * arriba y de la derecha, con la cuadrícula de cada cubito.
 */
export function IsoCube({ x, y, n, u, color = C.curve }: { x: number; y: number; n: number; u: number; color?: string }) {
  const r2 = (v: number) => Math.round(v * 100) / 100;
  const L = r2(n * u);
  const d = r2(L * 0.45);
  const lines = [];
  for (let i = 0; i <= n; i += 1) {
    const t = r2(i * u);
    const o = r2((t * d) / L);
    // delante
    lines.push(<line key={`fv${i}`} x1={r2(x + t)} y1={y} x2={r2(x + t)} y2={r2(y + L)} />);
    lines.push(<line key={`fh${i}`} x1={x} y1={r2(y + t)} x2={r2(x + L)} y2={r2(y + t)} />);
    // arriba
    lines.push(<line key={`tv${i}`} x1={r2(x + t)} y1={y} x2={r2(x + t + d)} y2={r2(y - d)} />);
    lines.push(<line key={`th${i}`} x1={r2(x + o)} y1={r2(y - o)} x2={r2(x + L + o)} y2={r2(y - o)} />);
    // derecha
    lines.push(<line key={`rv${i}`} x1={r2(x + L + o)} y1={r2(y - o)} x2={r2(x + L + o)} y2={r2(y + L - o)} />);
    lines.push(<line key={`rh${i}`} x1={r2(x + L)} y1={r2(y + t)} x2={r2(x + L + d)} y2={r2(y + t - d)} />);
  }
  return (
    <g>
      <path d={`M${x},${y} h${L} v${L} h${-L} z`} fill={`${color}22`} />
      <path d={`M${x},${y} l${d},${-d} h${L} l${-d},${d} z`} fill={`${color}38`} />
      <path d={`M${r2(x + L)},${y} l${d},${-d} v${L} l${-d},${d} z`} fill={`${color}2c`} />
      <g stroke={color} strokeWidth={1.2}>{lines}</g>
    </g>
  );
}

/** Ilustración didáctica en PNG (fondo transparente, estilo libro 1.º ESO). */
export function NotebookFigure({ src, alt, wide = false }: { src: string; alt: string; wide?: boolean }) {
  return (
    <figure className={wide ? "nb-figure nb-figure-wide" : "nb-figure"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
    </figure>
  );
}


/**
 * Tabla de unidades del S.M.D. Cada columna guarda sus cifras (una, o dos en
 * superficie). La coma va tras la columna `comma`; al moverla, las columnas
 * vacías entre las cifras y la coma se rellenan con ceros (en gris).
 */
export function readTable(digits: (string | null)[], comma: number, width = 1) {
  const filled = digits;
  const first = Math.min(comma, ...filled.map((d, i) => (d !== null ? i : Infinity)));
  const last = Math.max(comma, ...filled.map((d, i) => (d !== null ? i : -Infinity)));
  const zero = "0".repeat(width);
  let int = "";
  let frac = "";
  for (let i = first; i <= last; i += 1) {
    const d = filled[i] ?? zero;
    if (i <= comma) int += d;
    else frac += d;
  }
  int = int.replace(/^0+(?=\d)/, "");
  frac = frac.replace(/0+$/, "");
  const grouped = int.length >= 4 ? int.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : int;
  return frac ? `${grouped},${frac}` : grouped;
}

export function UnitTable({
  units,
  digits,
  comma,
  width = 1,
  y = 60,
  onComma,
  lit = [],
  commaColor = C.derivative,
}: {
  units: string[];
  digits: (string | null)[];
  comma: number;
  width?: 1 | 2;
  y?: number;
  onComma?: (index: number) => void;
  lit?: number[];
  commaColor?: string;
}) {
  const n = units.length;
  const W = Math.min(64, 440 / n);
  const x0 = 240 - (n * W) / 2;
  const first = Math.min(comma, ...digits.map((d, i) => (d !== null ? i : Infinity)));
  const last = Math.max(comma, ...digits.map((d, i) => (d !== null ? i : -Infinity)));
  const cx = x0 + (comma + 1) * W;
  const empty = digits.every((d) => d === null);
  return (
    <g>
      {units.map((u, i) => {
        const d = digits[i];
        const show = !empty && i >= first && i <= last;
        const text = d ?? "0".repeat(width);
        return (
          <g key={i}>
            <rect x={x0 + i * W} y={y} width={W - 3} height={28} fill={lit.includes(i) ? "#f5d85a66" : "#264e8210"} />
            <text x={x0 + i * W + (W - 3) / 2} y={y + 20} textAnchor="middle" fontSize={W < 56 ? 13 : 15} fill={C.muted}>
              {u}
            </text>
            <rect x={x0 + i * W} y={y + 32} width={W - 3} height={56} fill={lit.includes(i) ? "#f5d85a33" : "#fffef7"} stroke="#264e8233" />
            {show && (
              <text x={x0 + i * W + (W - 3) / 2} y={y + 72} textAnchor="middle" fontSize={width === 2 ? 24 : 30} fill={d === null ? C.muted : C.ink}>
                {text}
              </text>
            )}
          </g>
        );
      })}
      <text x={cx - 1.5} y={y + 80} textAnchor="middle" fontSize={34} fontWeight={700} fill={commaColor}>
        ,
      </text>
      {onComma && (
        <>
          <line x1={cx - 1.5} x2={cx - 1.5} y1={y + 90} y2={y + 118} stroke={C.point} strokeWidth={2} />
          <DraggablePoint
            x={cx - 1.5}
            y={y + 124}
            label="Coma"
            color={C.point}
            step={W}
            onMove={(px) => {
              const k = Math.round((px - x0) / W) - 1;
              onComma(Math.max(0, Math.min(n - 1, k)));
            }}
          />
        </>
      )}
    </g>
  );
}

/**
 * Barra de fracción: una unidad partida en `d` partes iguales, con `n`
 * coloreadas. Si n > d, se dibujan tantas barras como unidades hagan falta,
 * una debajo de otra.
 */
export function FractionBar({
  x,
  y,
  w,
  h = 34,
  d,
  n,
  color = C.curve,
  gap = 12,
  minBars = 1,
  onPart,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  d: number;
  n: number;
  color?: string;
  gap?: number;
  minBars?: number;
  /** Si se da, cada parte es pulsable (índice global de la parte). */
  onPart?: (index: number) => void;
}) {
  const bars = Math.max(minBars, Math.ceil(n / d) || 1);
  const pw = w / d;
  return (
    <g>
      {Array.from({ length: bars }, (_, b) => (
        <g key={b}>
          {Array.from({ length: d }, (_, k) => {
            const idx = b * d + k;
            const on = idx < n;
            return (
              <rect
                key={k}
                x={x + k * pw}
                y={y + b * (h + gap)}
                width={pw}
                height={h}
                fill={on ? `${color}66` : "#fffef7"}
                stroke={color}
                strokeWidth={1.2}
                style={onPart ? { cursor: "pointer" } : undefined}
                onClick={onPart ? () => onPart(idx) : undefined}
              />
            );
          })}
          <rect x={x} y={y + b * (h + gap)} width={w} height={h} fill="none" stroke={color} strokeWidth={2} />
        </g>
      ))}
    </g>
  );
}
