"use client";

import type { ReactNode } from "react";
import { CAL } from "../uni-calc/dibujo";
import type { Bit } from "./tema1";

/**
 * Piezas de dibujo de Fundamentos de Informática (illi university), en el marco 480 × 320 de la hoja: una fila de bits
 * con sus pesos, tablas con filas que aparecen por pasos, fichas de código que se pulsan y la recta de enteros que
 * cumplen una condición. El código va siempre en letra de ancho fijo.
 */

export const MONO = "ui-monospace, Consolas, monospace";

/** Propiedades de un elemento SVG que se pulsa con el ratón y con el teclado. */
export const pulsable = (label: string, onPress?: () => void) =>
  onPress
    ? {
        role: "button",
        tabIndex: 0,
        "aria-label": label,
        "data-notebook-interactive": "true",
        style: { cursor: "pointer" },
        onClick: onPress,
        onKeyDown: (event: React.KeyboardEvent) => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          onPress();
        },
      }
    : {};

/** Código de Python dentro del texto de la hoja. */
export function Py({ children }: { children: string }) {
  return (
    <code style={{ fontFamily: MONO, fontSize: "0.82em", background: CAL.fTint, borderRadius: 5, padding: "0.08em 0.35em", overflowWrap: "anywhere" }}>
      {children}
    </code>
  );
}

/** Texto suelto; `mono` para código y cifras de una base. */
export function T({ x, y, children, color = CAL.ink, size = 14, anchor = "middle", bold = false, mono = false }: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  bold?: boolean;
  mono?: boolean;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : undefined} fontFamily={mono ? MONO : undefined} style={mono ? { whiteSpace: "pre" } : undefined}>
      {children}
    </text>
  );
}

/** Fila de bits con su peso encima. Encendidos en azul; con `onToggle`, cada uno se pulsa. */
export function Bits({ x, y, bits, pesos, w = 44, h = 46, salto = 0, color = CAL.f, onToggle }: {
  x: number;
  y: number;
  bits: readonly Bit[];
  pesos?: readonly number[];
  w?: number;
  h?: number;
  /** Hueco extra cada cuatro bits, contando desde la derecha. */
  salto?: number;
  color?: string;
  onToggle?: (k: number) => void;
}) {
  const N = bits.length;
  const grupo = (k: number) => Math.floor((k + ((4 - (N % 4)) % 4)) / 4);
  return (
    <g>
      {bits.map((b, k) => {
        const bx = x + k * w + grupo(k) * salto;
        const p = pesos?.[k];
        const rotulo = p === undefined ? "" : String(p).replace("-", "−");
        return (
          <g key={k} {...pulsable(`Bit ${k + 1}${rotulo ? ` de peso ${rotulo}` : ""}: ${b}`, onToggle && (() => onToggle(k)))}>
            <rect x={bx + 2} y={y} width={w - 4} height={h} rx={7} fill={b === 1 ? color : CAL.card} stroke={b === 1 ? color : "#94a3b8"} strokeWidth={1.5} />
            <T x={bx + w / 2} y={y + h / 2 + 7} size={21} bold mono color={b === 1 ? "#fff" : CAL.muted}>{b}</T>
            {p !== undefined && <T x={bx + w / 2} y={y - 9} size={13} bold={b === 1} color={p < 0 ? CAL.bad : b === 1 ? color : CAL.muted}>{rotulo}</T>}
          </g>
        );
      })}
    </g>
  );
}

export type Columna = { w: number; head: string; mono?: boolean };

/** Tabla con cabecera. `hasta` limita las columnas visibles, `tono` colorea celdas y `onCell` las hace pulsables. */
export function Tabla({ x, y, cols, filas, rh = 30, hasta = cols.length, headSize = 13, size = 15, tono, onCell }: {
  x: number;
  y: number;
  cols: readonly Columna[];
  filas: readonly (readonly string[])[];
  rh?: number;
  hasta?: number;
  headSize?: number;
  size?: number;
  tono?: (i: number, j: number) => { fill?: string; color?: string } | undefined;
  onCell?: (i: number, j: number) => { label: string; onPress: () => void } | undefined;
}) {
  const xs = cols.map((_, j) => x + cols.slice(0, j).reduce((s, c) => s + c.w, 0));
  return (
    <g>
      {cols.slice(0, hasta).map((c, j) => (
        <g key={j}>
          <rect x={xs[j]} y={y} width={c.w} height={rh} fill={CAL.fTint} stroke="#cbd5e1" />
          <T x={xs[j]! + c.w / 2} y={y + rh / 2 + 5} size={headSize} bold mono={c.mono}>{c.head}</T>
          {filas.map((fila, i) => {
            const t = tono?.(i, j);
            const celda = onCell?.(i, j);
            return (
              <g key={i} {...(celda ? pulsable(celda.label, celda.onPress) : {})}>
                <rect x={xs[j]} y={y + rh * (i + 1)} width={c.w} height={rh} fill={t?.fill ?? "#fff"} stroke="#cbd5e1" />
                <T x={xs[j]! + c.w / 2} y={y + rh * (i + 1) + rh / 2 + 5} size={size} mono={c.mono} bold={t?.color !== undefined} color={t?.color}>{fila[j]}</T>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

/** V en verde y F en naranja, como en todas las tablas de verdad del tema. */
export const tonoVerdad = (v: string | undefined) =>
  v === "V" ? { fill: CAL.okTint, color: CAL.ok } : v === "F" ? { fill: CAL.badTint, color: CAL.bad } : undefined;

/** Renglón de código con fichas: los trozos de texto son fijos y las fichas se pulsan para cambiarlas. */
export type Trozo = string | { text: string; label: string; onPress: () => void };
export function Codigo({ x, y, trozos, size = 17, color = CAL.p }: { x: number; y: number; trozos: readonly Trozo[]; size?: number; color?: string }) {
  const cw = size * 0.56;
  const ancho = (t: Trozo) => (typeof t === "string" ? t.length * cw + 8 : Math.max(2, t.text.length) * cw + 20);
  return (
    <g>
      {trozos.map((t, k) => {
        const bx = x + trozos.slice(0, k).reduce((s, u) => s + ancho(u), 0);
        const w = ancho(t);
        if (typeof t === "string") return <T key={k} x={bx + w / 2} y={y} size={size} mono>{t}</T>;
        return (
          <g key={k} {...pulsable(`${t.label}: ${t.text}`, t.onPress)}>
            <rect x={bx + 2} y={y - size - 3} width={w - 4} height={size + 13} rx={7} fill={CAL.pTint} stroke={color} strokeWidth={1.5} />
            <T x={bx + w / 2} y={y} size={size} mono bold color={color}>{t.text}</T>
          </g>
        );
      })}
    </g>
  );
}

/** Enteros de `min` a `max` en una recta: lleno el que cumple la condición, hueco el que no. */
export function Enteros({ y, min, max, cumple, color = CAL.f, x0 = 36, x1 = 444, rotulos = true }: {
  y: number;
  min: number;
  max: number;
  cumple: (x: number) => boolean;
  color?: string;
  x0?: number;
  x1?: number;
  rotulos?: boolean;
}) {
  const xs = Array.from({ length: max - min + 1 }, (_, k) => min + k);
  const X = (v: number) => Math.round((x0 + ((v - min) / (max - min)) * (x1 - x0)) * 100) / 100;
  return (
    <g>
      <line x1={x0 - 16} y1={y} x2={x1 + 16} y2={y} stroke={CAL.axis} strokeWidth={1.4} />
      {xs.map((v) => (
        <g key={v}>
          <circle cx={X(v)} cy={y} r={7} fill={cumple(v) ? color : "#fff"} stroke={cumple(v) ? color : "#94a3b8"} strokeWidth={1.6} />
          {rotulos && <T x={X(v)} y={y + 25} size={12.5} color={CAL.muted}>{String(v).replace("-", "−")}</T>}
        </g>
      ))}
    </g>
  );
}
