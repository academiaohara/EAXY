"use client";

import { CAL, n, q } from "../uni-calc/dibujo";
import { Curva, Grafica, Horizontal, Punto, Rotulo, Vertical } from "../uni-calc/grafica";
import { T } from "../uni-myt/dibujo";
import { pHValoracion, type Valoracion } from "./tema8";

/** Química; Tema 8: regla de pH, vaso, moléculas disociadas y curva de valoración. */

export const ACIDO = "#dc2626";
export const BASE = "#2563eb";

const TRAMOS = ["#fca5a5", "#fdba74", "#fde68a", "#bbf7d0", "#a5f3fc", "#bfdbfe", "#ddd6fe"];

export const xPH = (pH: number, x: number, w: number) => q(x + (w * Math.min(14, Math.max(0, pH))) / 14);

/** Regla de pH de 0 a 14; ocupa de y−34 a y+56. */
export function ReglaPH({ x = 30, y, w = 420, marcas = [] }: { x?: number; y: number; w?: number; marcas?: { pH: number; t: string; abajo?: boolean; color?: string }[] }) {
  return (
    <g>
      {TRAMOS.map((c, i) => <rect key={c} x={q(x + (w * i) / 7)} y={y} width={q(w / 7)} height={24} fill={c} />)}
      <rect x={x} y={y} width={w} height={24} fill="none" stroke={CAL.ink} strokeWidth={1.6} />
      {[0, 7, 14].map((v) => <T key={v} x={xPH(v, x, w) + (v === 0 ? 10 : v === 14 ? -13 : 0)} y={y + 17} size={15} bold>{String(v)}</T>)}
      {marcas.map((m) => (
        <g key={m.t}>
          <line x1={xPH(m.pH, x, w)} x2={xPH(m.pH, x, w)} y1={m.abajo ? y + 24 : y - 12} y2={m.abajo ? y + 36 : y} stroke={m.color ?? CAL.ink} strokeWidth={3} />
          <T x={xPH(m.pH, x, w)} y={m.abajo ? y + 54 : y - 18} size={17} bold color={m.color ?? CAL.ink}>{m.t}</T>
        </g>
      ))}
    </g>
  );
}

export function VasoQ({ x, y, w = 110, h = 120, nivel = 0.6, color = "#bae6fd", t, sub }: {
  x: number; y: number; w?: number; h?: number; nivel?: number; color?: string; t?: string; sub?: string;
}) {
  const alto = q(h * nivel);
  return (
    <g>
      <rect x={x} y={y + h - alto} width={w} height={alto} fill={color} />
      <path d={`M ${x - 6} ${y} L ${x} ${y + 6} V ${y + h} H ${x + w} V ${y + 6} L ${x + w + 6} ${y}`} fill="none" stroke={CAL.ink} strokeWidth={2.4} strokeLinejoin="round" />
      {t && <T x={x + w / 2} y={y + h + 24} size={17} bold>{t}</T>}
      {sub && <T x={x + w / 2} y={y + h + 46} size={16} color={CAL.muted}>{sub}</T>}
    </g>
  );
}

/** Rejilla de moléculas HA: las `rotas` primeras aparecen separadas en H⁺ y A⁻. */
export function Disueltas({ x, y, total = 12, rotas, cols = 4, cw = 100, ch = 62, a = "A⁻", c = "H⁺" }: {
  x: number; y: number; total?: number; rotas: number; cols?: number; cw?: number; ch?: number; a?: string; c?: string;
}) {
  return (
    <g>
      {Array.from({ length: total }, (_, i) => {
        const cx = x + (i % cols) * cw;
        const cy = y + Math.floor(i / cols) * ch;
        const rota = (i * 5) % total < rotas;
        return (
          <g key={i}>
            <circle cx={cx + (rota ? 28 : 6)} cy={cy} r={19} fill={CAL.fTint} stroke={BASE} strokeWidth={1.8} />
            <T x={cx + (rota ? 28 : 6)} y={cy + 5} size={15} bold color={BASE}>{rota ? a : "A"}</T>
            <circle cx={cx - (rota ? 28 : 17)} cy={cy} r={13} fill={CAL.badTint} stroke={ACIDO} strokeWidth={1.8} />
            <T x={cx - (rota ? 28 : 17)} y={cy + 5} size={14} bold color={ACIDO}>{rota ? c : "H"}</T>
          </g>
        );
      })}
    </g>
  );
}

export const VISTA_V = { xMin: -3, xMax: 42, yMin: -0.8, yMax: 14 };
export const MARCAS_PH = [2, 4, 7, 10, 12].map((v) => ({ v, label: String(v) }));
export const MARCAS_V = [10, 20, 30, 40].map((v) => ({ v, label: String(v) }));

/** Curva de valoración de 20 mL de ácido 0,1 M con base 0,1 M. */
export function CurvaV({ v, hasta = 40, punto, salto, banda, decimales = 1, etiqueta = "Curva de valoración" }: {
  v: Valoracion; hasta?: number; punto?: number; salto?: boolean; banda?: { y0: number; y1: number; t: string; color: string }; decimales?: number; etiqueta?: string;
}) {
  return (
    <Grafica label={etiqueta} vista={VISTA_V} xLabel="mL" yLabel="pH" xMarcas={MARCAS_V} yMarcas={MARCAS_PH}>
      {(e) => (
        <>
          {banda && <rect x={q(e.X(0))} y={q(e.Y(banda.y1))} width={q(e.X(40) - e.X(0))} height={q(e.Y(banda.y0) - e.Y(banda.y1))} fill={banda.color} opacity={0.35} />}
          {banda && <Rotulo e={e} x={31} y={banda.y1 + 0.3} size={16} bold>{banda.t}</Rotulo>}
          <Curva e={e} f={(x) => pHValoracion(x, v)} from={0} to={hasta} width={3} />
          {salto && <Vertical e={e} x={20} />}
          {salto && <Horizontal e={e} y={pHValoracion(20, v)} />}
          {punto !== undefined && <Punto e={e} x={punto} y={pHValoracion(punto, v)} color={CAL.p} r={7} />}
          {punto !== undefined && <Rotulo e={e} x={punto > 28 ? v.va + 7 : punto === 0 ? 5 : punto < v.va && punto + 8 > v.va ? punto - 5 : punto + 2} y={pHValoracion(punto, v) + (punto > 0 && pHValoracion(punto, v) < 3.5 ? 0.9 : -1.4)} size={17} bold color={CAL.p}>{`pH = ${n(pHValoracion(punto, v), decimales)}`}</Rotulo>}
        </>
      )}
    </Grafica>
  );
}
