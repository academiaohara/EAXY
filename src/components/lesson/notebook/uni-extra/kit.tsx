"use client";

import type { ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { Curva, Grafica, type Fn, type Marca, type Vista } from "../uni-calc/grafica";
import { Lienzo, T } from "../uni-myt/dibujo";

/** Dibujos comunes de las lecciones descritas con datos. */

const COLORES = [CAL.f, CAL.g, CAL.p, CAL.bad];

export type Graf = {
  vista: Vista;
  f?: (Fn | [Fn, number, number])[];
  pts?: [number, number, string?][];
  segs?: [number, number, number, number][];
  x?: string;
  y?: string;
  xm?: Marca[];
  label: string;
};

export function G({ vista, f = [], pts = [], segs = [], x = "x", y = "y", xm, label }: Graf) {
  return (
    <Grafica label={label} vista={vista} xLabel={x} yLabel={y} xMarcas={xm}>
      {(e) => (
        <>
          {f.map((c, k) => {
            const [fn, from, to] = Array.isArray(c) ? c : [c, vista.xMin, vista.xMax];
            return <Curva key={k} e={e} f={fn} from={from} to={to} color={COLORES[k % 4]} />;
          })}
          {segs.map(([x1, y1, x2, y2], k) => (
            <line key={k} x1={q(e.X(x1))} y1={q(e.Y(y1))} x2={q(e.X(x2))} y2={q(e.Y(y2))} stroke={CAL.p} strokeWidth={2.5} strokeDasharray="7 5" />
          ))}
          {pts.map(([px, py, t], k) => (
            <g key={k}>
              <circle cx={q(e.X(px))} cy={q(e.Y(py))} r={6} fill={CAL.ink} />
              {t && <text x={q(e.X(px) + 9)} y={q(e.Y(py) - 8)} fontSize={14} fontWeight={700} fill={CAL.ink}>{t}</text>}
            </g>
          ))}
        </>
      )}
    </Grafica>
  );
}

/** Cajas en columna que aparecen con los pasos, unidas por flechas. */
export function Cajas({ items, beat, label }: { items: string[]; beat: number; label: string }) {
  const h = Math.min(62, 280 / items.length);
  return (
    <Lienzo label={label}>
      {items.map((t, k) => {
        const y = 20 + k * (h + 18);
        const visible = k <= beat;
        return (
          <g key={t} opacity={visible ? 1 : 0.18}>
            <rect x={50} y={y} width={380} height={h} rx={9} fill={k === beat ? CAL.pTint : CAL.fTint} stroke={k === beat ? CAL.p : CAL.f} strokeWidth={2.2} />
            <T x={240} y={y + h / 2 + 6} size={17} bold>{t}</T>
            {k > 0 && <path d={`M240 ${y - 16} v10 M234 ${y - 11} l6 7 l6 -7`} fill="none" stroke={CAL.ink} strokeWidth={2} />}
          </g>
        );
      })}
    </Lienzo>
  );
}

/** Tabla: la cabecera siempre y una fila más en cada paso. */
export function Tabla({ cabecera, filas, beat, label }: { cabecera: string[]; filas: string[][]; beat: number; label: string }) {
  const w = 440 / cabecera.length;
  const fila = (celdas: string[], y: number, cab: boolean) => (
    <g key={`${y}-${celdas[0]}`}>
      {celdas.map((c, k) => (
        <g key={k}>
          <rect x={20 + k * w} y={y} width={w} height={44} fill={cab ? CAL.fTint : "none"} stroke={CAL.axis} strokeWidth={1.2} />
          <T x={20 + k * w + w / 2} y={y + 28} size={16} bold={cab}>{c}</T>
        </g>
      ))}
    </g>
  );
  return (
    <Lienzo label={label}>
      {fila(cabecera, 50, true)}
      {filas.slice(0, beat + 1).map((f, i) => fila(f, 94 + i * 44, false))}
    </Lienzo>
  );
}

export function Libre({ label, children }: { label: string; children: ReactNode }) {
  return <Lienzo label={label}>{children}</Lienzo>;
}
