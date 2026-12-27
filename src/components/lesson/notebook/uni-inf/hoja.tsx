"use client";

import type { ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { MONO, T, pulsable } from "./dibujo";
import { celdas, columna, esFallo, letra, muestra, valorDe, type Formato, type HojaCalc, type Nombres } from "./formulas";
import { tinte } from "./hardware";
import { topeAuto, type Grafico } from "./tema7";

/**
 * La hoja de cálculo dibujada (illi university, Fundamentos de Informática; Tema 7): cuadrícula con letras y números, barra
 * de fórmulas, fórmulas con fichas que se pulsan y gráfico de columnas, plano o en 3D. Las fórmulas van en letra de ancho
 * fijo, como el código; los datos y las anotaciones, a mano.
 */

const LINEA = "#cbd5e1";
const CABECERA = "#eef2f7";
/** Ancho de la columna de los números de fila y alto de la fila de las letras. */
export const MARGEN = 26;
export const CABEZA = 22;

export type Celda = { t: string; fill?: string; color?: string; bold?: boolean; formula?: boolean; al?: "start" | "middle" | "end" };

/**
 * Lo que se ve en cada celda, calculado de verdad: los números a la derecha y el texto a la izquierda, como en Excel. La
 * fila 1 lleva los títulos. `formulas` son las celdas que enseñan su fórmula en vez de su valor.
 */
export function vista(hoja: HojaCalc, { nombres, formatos = {}, formulas = [], tono }: {
  nombres?: Nombres;
  /** Formato por celda («C2») o por columna («C»). */
  formatos?: Readonly<Record<string, Formato>>;
  formulas?: readonly string[];
  tono?: (ref: string, valor: string) => Partial<Celda> | undefined;
} = {}) {
  return (ref: string): Celda | null => {
    if (hoja[ref] === undefined) return null;
    if (formulas.includes(ref)) return { t: hoja[ref]!, formula: true, al: "start", ...tono?.(ref, hoja[ref]!) };
    const v = valorDe(hoja, ref, nombres);
    const t = muestra(v, formatos[ref] ?? formatos[ref[0]!]);
    const titulo = ref.slice(1) === "1";
    return { t, bold: titulo, al: typeof v === "number" ? "end" : esFallo(v) ? "middle" : "start", ...(esFallo(v) ? { color: CAL.bad } : {}), ...tono?.(ref, t) };
  };
}

export type Marca = { r: string; color?: string; dashed?: boolean };

/** Trozo de hoja desde la columna A y la fila 1. Con `onCelda`, `onCol` u `onFila`, esas partes se pulsan. */
export function Excel({ x, y, anchos, filas, rh = 28, size = 18, celda, marcas = [], activa, onCelda, onCol, onFila, colOn, filaOn }: {
  x: number;
  y: number;
  /** Ancho de cada columna. */
  anchos: readonly number[];
  filas: number;
  rh?: number;
  size?: number;
  celda: (ref: string) => Celda | null;
  /** Rangos señalados con un recuadro de color. */
  marcas?: readonly Marca[];
  activa?: string;
  onCelda?: (ref: string) => { label: string; onPress: () => void } | undefined;
  onCol?: (k: number) => { label: string; onPress: () => void };
  onFila?: (k: number) => { label: string; onPress: () => void };
  /** Cabeceras marcadas. */
  colOn?: (k: number) => boolean;
  filaOn?: (k: number) => boolean;
}) {
  const X = (c: number) => x + MARGEN + anchos.slice(0, c - 1).reduce((s, w) => s + w, 0);
  const Y = (f: number) => y + CABEZA + (f - 1) * rh;
  const total = X(anchos.length + 1) - x;
  const cabecera = (on: boolean) => ({ fill: on ? CAL.f : CABECERA, stroke: on ? CAL.f : LINEA });
  const recuadro = (r: string) => {
    const cs = celdas(r);
    const [a, b] = [cs[0]!, cs[cs.length - 1]!];
    const [c1, c2, f1, f2] = [columna(a), columna(b), Number(a.slice(1)), Number(b.slice(1))];
    return { x: X(c1), y: Y(f1), width: X(c2 + 1) - X(c1), height: Y(f2 + 1) - Y(f1) };
  };
  return (
    <g>
      <rect x={x} y={y} width={total} height={CABEZA + filas * rh} fill="#fff" stroke={LINEA} />
      <rect x={x} y={y} width={MARGEN} height={CABEZA} fill={CABECERA} stroke={LINEA} />
      {anchos.map((w, k) => {
        const on = colOn?.(k) ?? false;
        const b = onCol?.(k);
        return (
          <g key={k} {...(b ? pulsable(b.label, b.onPress) : {})}>
            <rect x={X(k + 1)} y={y} width={w} height={CABEZA} {...cabecera(on)} />
            <T x={X(k + 1) + w / 2} y={y + 16} size={16} bold={on} color={on ? "#fff" : CAL.muted}>{letra(k + 1)}</T>
          </g>
        );
      })}
      {Array.from({ length: filas }, (_, i) => {
        const on = filaOn?.(i) ?? false;
        const b = onFila?.(i);
        const cy = Y(i + 1);
        return (
          <g key={i}>
            <g {...(b ? pulsable(b.label, b.onPress) : {})}>
              <rect x={x} y={cy} width={MARGEN} height={rh} {...cabecera(on)} />
              <T x={x + MARGEN / 2} y={cy + rh / 2 + 5.5} size={16} bold={on} color={on ? "#fff" : CAL.muted}>{i + 1}</T>
            </g>
            {anchos.map((w, k) => {
              const ref = `${letra(k + 1)}${i + 1}`;
              const c = celda(ref);
              const cx = X(k + 1);
              const al = c?.al ?? "start";
              const tx = al === "start" ? cx + 6 : al === "end" ? cx + w - 6 : cx + w / 2;
              const p = onCelda?.(ref);
              return (
                <g key={ref} {...(p ? pulsable(p.label, p.onPress) : {})}>
                  <rect x={cx} y={cy} width={w} height={rh} fill={c?.fill ?? "#fff"} stroke={LINEA} />
                  {c?.formula ? (
                    <text x={cx + 6} y={cy + rh / 2 + 4.5} fontSize={13} fill={c.color ?? CAL.f} style={{ fontFamily: MONO, whiteSpace: "pre" }}>{c.t}</text>
                  ) : (
                    c && <T x={tx} y={cy + rh / 2 + size * 0.32} size={size} anchor={al} bold={c.bold} color={c.color}>{c.t}</T>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      {marcas.flatMap((m) =>
        m.r.split(";").filter(Boolean).map((r) => <rect key={`${r}${m.color}`} {...recuadro(r)} fill={m.color ?? CAL.f} fillOpacity={0.1} stroke={m.color ?? CAL.f} strokeWidth={2.2} strokeDasharray={m.dashed ? "6 4" : undefined} pointerEvents="none" />),
      )}
      {activa && (() => {
        const r = recuadro(activa);
        return (
          <g pointerEvents="none">
            <rect {...r} fill="none" stroke={CAL.ok} strokeWidth={2.6} />
            <rect x={r.x + r.width - 4} y={r.y + r.height - 4} width={8} height={8} fill={CAL.ok} stroke="#fff" />
          </g>
        );
      })()}
    </g>
  );
}

/** Trozo de una fórmula: texto fijo, texto de color o ficha que se pulsa. */
export type Trozo = string | { t: string; color?: string; label?: string; onPress?: () => void };
const largo = (t: Trozo, cw: number) => (typeof t === "string" ? t.length * cw : t.t.length * cw + (t.onPress ? 14 : 0));

/** Fórmula en letra de ancho fijo. Las fichas llevan recuadro y se pulsan para cambiarlas. */
export function Formula({ x, y, trozos, size = 16, ok = false }: { x: number; y: number; trozos: readonly Trozo[]; size?: number; ok?: boolean }) {
  const cw = size * 0.55;
  const color = ok ? CAL.ok : CAL.p;
  return (
    <g>
      {trozos.map((t, k) => {
        const bx = q(x + trozos.slice(0, k).reduce((s, u) => s + largo(u, cw), 0));
        const w = q(largo(t, cw));
        const texto = typeof t === "string" ? t : t.t;
        const ficha = typeof t !== "string" && t.onPress;
        return (
          <g key={k} {...(ficha ? pulsable(`${t.label}: ${texto}`, ficha) : {})}>
            {ficha && <rect x={bx + 2} y={y - size - 1} width={w - 4} height={size + 11} rx={6} fill={tinte(color)} stroke={color} strokeWidth={1.4} />}
            <text x={ficha ? bx + w / 2 : bx} y={y} fontSize={size} textAnchor={ficha ? "middle" : "start"} textLength={q(texto.length * cw)} lengthAdjust="spacingAndGlyphs" fill={ficha ? color : ((typeof t !== "string" && t.color) || CAL.ink)} fontWeight={ficha || typeof t !== "string" ? 700 : undefined} style={{ fontFamily: MONO, whiteSpace: "pre" }}>
              {texto}
            </text>
          </g>
        );
      })}
    </g>
  );
}

/** Barra de fórmulas: a la izquierda, la celda activa (o el nombre del rango); a la derecha, lo que contiene. */
export function Barra({ x, y, w, celda, trozos, size = 16, cajetin = 58, ok }: { x: number; y: number; w: number; celda: string; trozos: readonly Trozo[]; size?: number; cajetin?: number; ok?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={cajetin} height={32} rx={4} fill="#fff" stroke="#94a3b8" strokeWidth={1.3} />
      <T x={x + cajetin / 2} y={y + 22} size={18} bold color={CAL.ok}>{celda}</T>
      <rect x={x + cajetin + 6} y={y} width={w - cajetin - 6} height={32} rx={4} fill="#fff" stroke="#94a3b8" strokeWidth={1.3} />
      <Formula x={x + cajetin + 15} y={y + 21} trozos={trozos} size={size} ok={ok} />
    </g>
  );
}

/** Flecha fina con punta: de dónde sale un dato o hacia dónde se copia. */
export function Flecha({ d, x, y, giro = 0, color = CAL.p }: { d: string; x: number; y: number; giro?: number; color?: string }) {
  return (
    <g fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
      <path d="M -8 -5 L 0 0 L -8 5" transform={`translate(${x} ${y}) rotate(${giro})`} />
    </g>
  );
}

export const COLOR_SERIE = [CAL.f, CAL.g, CAL.p] as const;
const LADO: Record<string, string> = { [CAL.f]: "#1e4a86", [CAL.g]: "#8a5a10", [CAL.p]: "#5b2d86" };

/**
 * Gráfico de columnas agrupadas: una serie por color y un grupo por categoría. Con `tres`, columnas con volumen y los
 * planos trasero y lateral. Lo que pasa del tope del eje se corta.
 */
export function Columnas({ x, y, w, h, g, titulo, tres = false, size = 16, cuadricula = true, izq = 46 }: {
  x: number;
  y: number;
  w: number;
  h: number;
  g: Grafico;
  titulo?: string;
  tres?: boolean;
  size?: number;
  cuadricula?: boolean;
  /** Sitio para los números del eje Y. */
  izq?: number;
}) {
  const [dx, dy] = tres ? [16, -11] : [0, 0];
  const x0 = x + izq;
  const x1 = x + w - 8 - dx;
  const yb = y + h - size * 2 - 14;
  const yt = y + 8 - dy + (titulo ? size + 10 : 0);
  const Y = (v: number) => q(yb - (Math.min(v, g.max) / g.max) * (yb - yt));
  const paso = topeAuto(g.max).paso;
  const marcas = Array.from({ length: Math.floor(g.max / paso + 1e-6) + 1 }, (_, k) => k * paso);
  const grupo = (x1 - x0) / Math.max(1, g.categorias.length);
  // Los nombres de categoría se achican lo justo para no pisarse.
  const letraCat = Math.min(size, (grupo * 0.94) / (0.44 * Math.max(1, ...g.categorias.map((c) => c.length))));
  const cw = Math.min(34, (grupo * 0.7) / Math.max(1, g.series.length));
  const anchoLeyenda = g.series.map((s) => 30 + s.n.length * size * 0.52);
  const lx = x + (w - anchoLeyenda.reduce((s, v) => s + v, 0)) / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={6} fill="#fff" stroke={LINEA} strokeWidth={1.3} />
      {titulo && <T x={x + w / 2} y={y + size + 6} size={size + 2} bold>{titulo}</T>}
      {tres && (
        <g stroke="#94a3b8" strokeWidth={1.2} strokeLinejoin="round">
          <path d={`M ${x0} ${yb} L ${x0 + dx} ${yb + dy} V ${yt + dy} L ${x0} ${yt} Z`} fill="#dde5ee" />
          <rect x={x0 + dx} y={yt + dy} width={x1 - x0} height={yb - yt} fill="#f1f5f9" />
          <path d={`M ${x0} ${yb} L ${x0 + dx} ${yb + dy} H ${x1 + dx} L ${x1} ${yb} Z`} fill="#cfd9e4" />
        </g>
      )}
      {marcas.map((v) => (
        <g key={v}>
          {cuadricula && <path d={`M ${x0} ${Y(v)} L ${x0 + dx} ${Y(v) + dy} H ${x1 + dx}`} fill="none" stroke={tres ? "#64748b" : "#cbd5e1"} strokeWidth={1} />}
          <line x1={x0 - 5} y1={Y(v)} x2={x0} y2={Y(v)} stroke={CAL.axis} strokeWidth={1.4} />
          <T x={x0 - 8} y={Y(v) + size * 0.3} size={size - 1} anchor="end">{v}</T>
        </g>
      ))}
      {g.categorias.map((c, i) => {
        const cx = x0 + grupo * (i + 0.5);
        return (
          <g key={i}>
            {g.series.map((s, j) => {
              const color = COLOR_SERIE[j % 3]!;
              const bx = q(cx + (j - g.series.length / 2) * cw);
              const top = Y(s.v[i]!);
              const an = cw - (tres ? 5 : 2);
              const [ex, ey] = tres ? [8, -5.5] : [0, 0];
              return (
                <g key={j}>
                  <rect x={bx} y={top} width={an} height={q(yb - top)} fill={color} />
                  {tres && <path d={`M ${bx + an} ${yb} l ${ex} ${ey} V ${q(top + ey)} L ${bx + an} ${top} Z`} fill={LADO[color]} />}
                  {tres && <path d={`M ${bx} ${top} l ${ex} ${ey} h ${an} L ${bx + an} ${top} Z`} fill={tinte(color)} stroke={color} strokeWidth={0.8} />}
                </g>
              );
            })}
            <T x={cx} y={yb + size + 3} size={q(letraCat)}>{c}</T>
          </g>
        );
      })}
      <path d={`M ${x0} ${yt} V ${yb} H ${x1}`} fill="none" stroke={CAL.axis} strokeWidth={1.6} />
      {g.series.map((s, j) => {
        const sx = lx + anchoLeyenda.slice(0, j).reduce((a, v) => a + v, 0);
        return (
          <g key={j}>
            <rect x={sx} y={y + h - size - 2} width={11} height={11} fill={COLOR_SERIE[j % 3]} />
            <T x={sx + 16} y={y + h - 8} size={size} anchor="start">{s.n}</T>
          </g>
        );
      })}
    </g>
  );
}

/** Renglón de una lista: recuadro de color con un nombre a la izquierda y su explicación al lado. */
export function Renglon({ y, h = 40, n, d, color = CAL.f, x = 14, w = 452, corte = 170, mono = false, size = 19 }: { y: number; h?: number; n: string; d: ReactNode; color?: string; x?: number; w?: number; corte?: number; mono?: boolean; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} fill={tinte(color)} stroke={color} strokeWidth={1.4} />
      {mono ? (
        <text x={x + 14} y={y + h / 2 + 5.5} fontSize={16} fontWeight={700} fill={color} style={{ fontFamily: MONO, whiteSpace: "pre" }}>{n}</text>
      ) : (
        <T x={x + 14} y={y + h / 2 + 6.5} size={size + 1} bold anchor="start" color={color}>{n}</T>
      )}
      <T x={x + corte} y={y + h / 2 + 6.5} size={size} anchor="start">{d}</T>
    </g>
  );
}
