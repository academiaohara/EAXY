"use client";

import type { ReactNode } from "react";
import { CAL, T, pulsable, q, tinte } from "./dibujo";
import type { Punto6, Rival } from "./tema6";

/** Piezas del Tema 6 de Empresa (Marketing): personas pequeñas, mapa de posicionamiento y lista que se ordena. */

/** Persona de 12 × 20, centrada en (x, y): para dibujar muchas a la vez. */
export function Gente({ x, y, s = 1, color = CAL.f, llena = true }: { x: number; y: number; s?: number; color?: string; llena?: boolean }) {
  return (
    <g transform={`translate(${q(x)} ${q(y)}) scale(${s})`} fill={llena ? color : "#fff"} stroke={color} strokeWidth={1.2}>
      <path d="M -6 10 V 5 A 6 6 0 0 1 6 5 V 10 Z" strokeLinejoin="round" />
      <circle cx={0} cy={-5} r={4} />
    </g>
  );
}

const U = 26;
/** Del mapa (precio y calidad, de 0 a 10) a píxeles, y al revés. */
export const PX = (p: number) => 110 + U * p;
export const PY = (c: number) => 292 - U * c;
export const deMapa = (x: number, y: number): Punto6 => {
  const lim = (v: number) => Math.min(10, Math.max(0, Math.round(v)));
  return { p: lim((x - 110) / U), c: lim((292 - y) / U) };
};
export const PASO_MAPA = U;

const CORRO: readonly [number, number][] = [[-30, -14], [0, -30], [30, -14], [32, 18], [-32, 18], [0, 34]];

/** Mapa de posicionamiento: marcas en círculos y, alrededor de cada centro, un grupo de clientes. */
export function Mapa({ rivales, grupos = [], children }: { rivales: readonly Rival[]; grupos?: readonly Punto6[]; children?: ReactNode }) {
  return (
    <g>
      <rect x={PX(0)} y={PY(10)} width={10 * U} height={10 * U} rx={6} fill={CAL.card} stroke="#94a3b8" strokeWidth={1.5} />
      <path d={`M ${PX(0)} ${PY(5)} H ${PX(10)} M ${PX(5)} ${PY(10)} V ${PY(0)}`} stroke="#94a3b8" strokeWidth={1.4} />
      <T x={PX(5)} y={PY(10) - 9} size={17} bold>calidad alta</T>
      <T x={PX(5)} y={PY(0) + 19} size={17} bold>calidad baja</T>
      {(["bajo", "alto"] as const).map((v, k) => (
        <g key={v}>
          <T x={k ? 426 : 54} y={PY(5) - 4} size={17} bold>precio</T>
          <T x={k ? 426 : 54} y={PY(5) + 15} size={17} bold>{v}</T>
        </g>
      ))}
      {grupos.map((g) => CORRO.map(([dx, dy]) => <Gente key={`${g.p};${g.c};${dx};${dy}`} x={PX(g.p) + dx} y={PY(g.c) + dy} s={0.8} color={CAL.g} />))}
      {rivales.map((r) => <Marca key={r.n} {...r} />)}
      {children}
    </g>
  );
}

/** Una marca en el mapa. */
export function Marca({ n, p, c, color = CAL.f }: Rival & { color?: string }) {
  return (
    <g>
      <circle cx={PX(p)} cy={PY(c)} r={15} fill={tinte(color)} stroke={color} strokeWidth={2} />
      <T x={PX(p)} y={PY(c) + 6} size={18} bold color={color}>{n}</T>
    </g>
  );
}

/** Lista en la que se intercambian filas vecinas, con el alto de fila que quepa. */
export function OrdenarFases({ filas, orden, ok = false, onCambia }: { filas: readonly string[]; orden: readonly number[]; ok?: boolean; onCambia: (orden: number[]) => void }) {
  const c = ok ? CAL.ok : CAL.f;
  const paso = 312 / filas.length;
  const h = paso - 9;
  return (
    <g>
      {orden.map((f, k) => (
        <g key={f}>
          <circle cx={26} cy={8 + k * paso + h / 2} r={15} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
          <T x={26} y={14 + k * paso + h / 2} size={19} bold color={c}>{k + 1}</T>
          <rect x={50} y={8 + k * paso} width={360} height={h} rx={8} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
          <T x={230} y={15 + k * paso + h / 2} size={21} bold color={c}>{filas[f]}</T>
        </g>
      ))}
      {orden.slice(1).map((_, k) => {
        const y = 8 + (k + 1) * paso - 4.5 - 16;
        return (
          <g
            key={k}
            {...pulsable(`Intercambiar las filas ${k + 1} y ${k + 2}`, () => {
              const v = [...orden];
              [v[k], v[k + 1]] = [v[k + 1]!, v[k]!];
              onCambia(v);
            })}
          >
            <rect x={424} y={y} width={46} height={32} rx={8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.4} />
            <path d={`M 440 ${y + 25} v -18 m -5 6 l 5 -6 l 5 6 M 454 ${y + 7} v 18 m -5 -6 l 5 6 l 5 -6`} fill="none" stroke={CAL.p} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
}
