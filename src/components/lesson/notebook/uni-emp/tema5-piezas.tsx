"use client";

import type { ReactNode } from "react";
import { hsub } from "../svg-sub";
import { ejes, type Ejes, type Marca, type Vista } from "../uni-calc/grafica";
import { CAL, Flecha, Hoja, Icono, T as Texto, q, tinte, type TipoIcono } from "./dibujo";

/**
 * Piezas del Tema 5 de Empresa: gráfica de costes e ingresos con letra grande, barras apiladas, máquinas en planta y
 * el recorrido de una pieza.
 */

const L = "#334155";

/** Texto con subíndices escritos con «_» (C_F, Q_0). */
export function T({ children, ...p }: Parameters<typeof Texto>[0]) {
  return <Texto {...p}>{hsub(children)}</Texto>;
}

/** Rótulo sobre una gráfica, con borde del color del papel para que no lo pisen las líneas. */
export function Eti({ x, y, children, color = CAL.ink, size = 17, anchor = "middle" }: { x: number; y: number; children: ReactNode; color?: string; size?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={q(x)} y={q(y)} fontSize={size} fontWeight={700} fill={color} textAnchor={anchor} paintOrder="stroke" stroke="#fffef7" strokeWidth={4} strokeLinejoin="round">
      {hsub(children)}
    </text>
  );
}

const AREA = { left: 62, right: 456, top: 26, bottom: 268 };

/** Primer cuadrante: cantidad en horizontal y euros en vertical, con las marcas que se den. */
export function Grafico({ label, vista, area = AREA, xm = [], ym = [], xN = "Q", yN = "€", rejilla = false, interactive = false, children }: {
  label: string;
  vista: Vista;
  area?: typeof AREA;
  xm?: readonly Marca[];
  ym?: readonly Marca[];
  xN?: string;
  yN?: string;
  rejilla?: boolean;
  interactive?: boolean;
  children: (e: Ejes) => ReactNode;
}) {
  return (
    <Hoja label={label} interactive={interactive}>
      <Cuadrante e={ejes(vista, area)} xm={xm} ym={ym} xN={xN} yN={yN} rejilla={rejilla}>{children}</Cuadrante>
    </Hoja>
  );
}

/** Los ejes de `Grafico` sueltos, para poner dos gráficas en la misma hoja. */
export function Cuadrante({ e, xm = [], ym = [], xN = "Q", yN = "€", rejilla = false, children }: { e: Ejes; xm?: readonly Marca[]; ym?: readonly Marca[]; xN?: string; yN?: string; rejilla?: boolean; children: (e: Ejes) => ReactNode }) {
  return (
    <g>
      {rejilla && xm.map((m) => <path key={m.v} d={`M ${q(e.X(m.v))} ${e.top} V ${e.bottom}`} stroke={CAL.grid} strokeWidth={1} />)}
      {rejilla && ym.map((m) => <path key={m.v} d={`M ${e.left} ${q(e.Y(m.v))} H ${e.right}`} stroke={CAL.grid} strokeWidth={1} />)}
      {children(e)}
      <Flecha x1={e.left} y1={e.bottom} x2={e.right + 14} y2={e.bottom} width={1.6} />
      <Flecha x1={e.left} y1={e.bottom} x2={e.left} y2={e.top - 14} width={1.6} />
      <T x={e.right + 19} y={e.bottom + 20} size={17} bold anchor="end" color={CAL.axis}>{xN}</T>
      <T x={e.left + 10} y={e.top - 6} size={17} bold anchor="start" color={CAL.axis}>{yN}</T>
      {xm.map((m) => <T key={m.v} x={q(e.X(m.v))} y={e.bottom + 20} size={16} color={CAL.muted}>{m.label}</T>)}
      {ym.map((m) => <T key={m.v} x={e.left - 7} y={q(e.Y(m.v)) + 5} size={16} anchor="end" color={CAL.muted}>{m.label}</T>)}
    </g>
  );
}

/** Segmento de recta y = a + b·x entre dos abscisas. */
export function Linea({ e, a, b, de = 0, hasta = e.vista.xMax, color, width = 3, dashed = false }: { e: Ejes; a: number; b: number; de?: number; hasta?: number; color: string; width?: number; dashed?: boolean }) {
  // Si se sale por arriba, se corta en el borde.
  const tope = b > 0 ? Math.min(hasta, (e.vista.yMax - a) / b) : hasta;
  return <path d={`M ${q(e.X(de))} ${q(e.Y(a + b * de))} L ${q(e.X(tope))} ${q(e.Y(a + b * tope))}`} stroke={color} strokeWidth={width} strokeLinecap="round" fill="none" strokeDasharray={dashed ? "7 5" : undefined} />;
}

/** Región entre dos rectas de `de` a `hasta`. */
export function Zona({ e, r1, r2, de, hasta, color }: { e: Ejes; r1: (x: number) => number; r2: (x: number) => number; de: number; hasta: number; color: string }) {
  if (hasta <= de) return null;
  const p = (x: number, f: (v: number) => number) => `${q(e.X(x))},${q(e.Y(f(x)))}`;
  return <polygon points={[p(de, r1), p(hasta, r1), p(hasta, r2), p(de, r2)].join(" ")} fill={color} opacity={0.2} />;
}

/** Barra en vertical hecha de trozos, de abajo arriba; `u` son los píxeles de cada unidad. */
export function Barra({ x, base, w, trozos, u, size = 16 }: { x: number; base: number; w: number; trozos: readonly { v: number; n?: string; color: string }[]; u: number; size?: number }) {
  return (
    <g>
      {trozos.map((t, k) => {
        const abajo = base - trozos.slice(0, k).reduce((s, v) => s + v.v, 0) * u;
        const h = t.v * u;
        return (
          <g key={k}>
            <rect x={x} y={q(abajo - h)} width={w} height={q(h)} fill={tinte(t.color)} stroke={t.color} strokeWidth={1.7} />
            {t.n && <T x={x + w / 2} y={q(abajo - h / 2 + size * 0.34)} size={size} bold color={t.color}>{t.n}</T>}
          </g>
        );
      })}
    </g>
  );
}

/** Máquina de una planta: el icono sobre un pedestal, con su nombre debajo. */
export function Puesto({ x, y, n, w = 84, h = 60, t = "maquina", color = CAL.f, size = 16, s = 0.62 }: { x: number; y: number; n: string; w?: number; h?: number; t?: TipoIcono; color?: string; size?: number; s?: number }) {
  return (
    <g>
      <rect x={x - w / 2 + 2.5} y={y - h / 2 + 3.5} width={w} height={h} rx={7} fill="#dbe3ec" />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={7} fill={tinte(color)} stroke={color} strokeWidth={1.7} />
      <Icono t={t} x={x} y={y - 9} s={s} />
      <T x={x} y={y + h / 2 - 7} size={size} bold color={color}>{n}</T>
    </g>
  );
}

/** Recorrido de una pieza por varios puntos, con la punta de flecha en el último. */
export function Ruta({ pts, color = CAL.p, width = 3, dashed = false }: { pts: readonly (readonly [number, number])[]; color?: string; width?: number; dashed?: boolean }) {
  const [a, b] = pts.slice(-2) as [readonly [number, number], readonly [number, number]];
  return (
    <g>
      <polyline points={pts.slice(0, -1).map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={dashed ? "7 5" : undefined} />
      <Flecha x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} color={color} width={width} dashed={dashed} />
    </g>
  );
}

/** Camisa pequeña, de 26 × 24, centrada. */
export function Camisa({ x, y, s = 1, color = CAL.f }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -5 -11 L -13 -6 L -10 1 L -7 -1 V 12 H 7 V -1 L 10 1 L 13 -6 L 5 -11 Q 0 -6 -5 -11 Z" fill={tinte(color)} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M 0 -7 V 12" stroke={L} strokeWidth={0.9} />
    </g>
  );
}
