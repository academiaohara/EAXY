"use client";

import type { ReactNode } from "react";
import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "../uni-inf/dibujo";
import { tinte } from "../uni-inf/hardware";

/**
 * Piezas de dibujo de Empresa (illi university), en el marco 480 × 320 de la hoja y con el acabado de Máquinas
 * Eléctricas: iconos con volumen (fábrica, tienda, dinero, camión…), flechas, organigramas y el balance en dos columnas.
 * Para lo demás se usan las piezas ya hechas, que se reexportan al final.
 */

const L = "#334155"; // contorno
const GRIS = "#e2e8f0";
const GRIS_2 = "#cbd5e1";
const ACERO = "#94a3b8";
const TEJA = "#c2683f";
const TEJA_2 = "#9f4f2d";
const CIELO = "#dbeafe";
const ORO = "#e9bd55";
const ORO_2 = "#b98a24";
const VERDE = "#cfe8d8";
const VERDE_2 = "#2f7d57";
const CARTON = "#dcb483";
const CARTON_2 = "#c2935c";
const CARTON_3 = "#eccda5";
const PIEL = "#f3d3b5";

const ventanas = (xs: readonly number[], ys: readonly number[], w = 6, h = 7) =>
  ys.flatMap((y) => xs.map((x) => <rect key={`${x};${y}`} x={x} y={y} width={w} height={h} fill={CIELO} stroke={L} strokeWidth={0.8} />));

const busto = (x: number, y: number, s: number, ropa: string, k: string) => (
  <g key={k} transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -16 20 C -16 5 -9 2 0 2 C 9 2 16 5 16 20 Z" fill={ropa} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
    <circle cx={0} cy={-8} r={9} fill={PIEL} stroke={L} strokeWidth={1.4} />
    <path d="M -9 -9 A 9 9 0 0 1 9 -9 C 5 -13 -3 -14 -9 -9 Z" fill={L} />
  </g>
);

/** Cada icono cabe en 60 × 48, centrado en el origen. */
const DIBUJOS = {
  fabrica: (
    <>
      <path d="M 17 -4 L 18.5 -23 H 25.5 L 27 -4 Z" fill={TEJA} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M 18 -17 H 26" stroke="#fff" strokeWidth={2.4} />
      <path d="M -29 22 V -2 L -14 -12 V -2 L 1 -12 V -2 L 16 -12 V -4 H 29 V 22 Z" fill={GRIS} stroke={L} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M -29 -2 L -14 -12 V -2 Z M -14 -2 L 1 -12 V -2 Z M 1 -2 L 16 -12 V -2 Z" fill={ACERO} stroke={L} strokeWidth={1.1} strokeLinejoin="round" />
      {ventanas([-24, -13, -2], [4], 7, 7)}
      <rect x={13} y={7} width={11} height={15} fill={ACERO} stroke={L} strokeWidth={1.1} />
      <path d="M 13 11 H 24 M 13 15 H 24" stroke={L} strokeWidth={0.8} />
    </>
  ),
  tienda: (
    <>
      <rect x={-24} y={-8} width={48} height={30} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <rect x={-19} y={3} width={22} height={13} fill={CIELO} stroke={L} strokeWidth={1.1} />
      <rect x={8} y={2} width={12} height={20} fill={CARTON} stroke={L} strokeWidth={1.1} />
      <circle cx={17} cy={12} r={1.2} fill={L} />
      {[0, 1, 2, 3, 4, 5].map((k) => (
        <path key={k} d={`M ${-24 + k * 8} -20 H ${-16 + k * 8} L ${-14.7 + k * 9 - (k + 1)} -5 A 4.6 4.6 0 0 1 ${-24.2 + k * 8.2 - 2} -5 Z`} fill={k % 2 ? "#fff" : TEJA} stroke={L} strokeWidth={1} strokeLinejoin="round" />
      ))}
    </>
  ),
  banco: (
    <>
      <path d="M -27 -8 L 0 -23 L 27 -8 Z" fill={GRIS} stroke={L} strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={0} cy={-13} r={3.6} fill={ORO} stroke={ORO_2} strokeWidth={1} />
      {[-20, -7, 6, 19].map((x) => <rect key={x} x={x - 3} y={-5} width={7} height={19} fill="#f8fafc" stroke={L} strokeWidth={1.1} />)}
      <rect x={-26} y={-8} width={52} height={4} fill={GRIS_2} stroke={L} strokeWidth={1.1} />
      <rect x={-27} y={14} width={54} height={4} fill={GRIS_2} stroke={L} strokeWidth={1.1} />
      <rect x={-30} y={18} width={60} height={4} fill={GRIS} stroke={L} strokeWidth={1.1} />
    </>
  ),
  estado: (
    <>
      <path d="M 0 -17 V -26" stroke={L} strokeWidth={1.3} />
      <path d="M 0 -26 H 11 L 8.5 -23.5 L 11 -21 H 0 Z" fill={TEJA} stroke={L} strokeWidth={0.9} />
      <path d="M -10 -7 A 10 10 0 0 1 10 -7 Z" fill={ACERO} stroke={L} strokeWidth={1.3} />
      <rect x={-29} y={-3} width={58} height={24} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <rect x={-13} y={-7} width={26} height={28} fill="#f8fafc" stroke={L} strokeWidth={1.3} />
      {[-9, -3, 3].map((x) => <rect key={x} x={x + 1} y={-2} width={3.4} height={14} fill={GRIS_2} stroke={L} strokeWidth={0.7} />)}
      {ventanas([-25, -19, 15, 21], [2, 11], 4, 5)}
      <path d="M -13 13 H 13 M -13 17 H 13" stroke={L} strokeWidth={0.9} />
    </>
  ),
  oficina: (
    <>
      <path d="M 14 -17 L 21 -22 V 17 L 14 22 Z" fill={ACERO} stroke={L} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M -17 -17 L -10 -22 H 21 L 14 -17 Z" fill="#f1f5f9" stroke={L} strokeWidth={1.2} strokeLinejoin="round" />
      <rect x={-17} y={-17} width={31} height={39} fill={GRIS} stroke={L} strokeWidth={1.5} />
      {ventanas([-13, -4.5, 4], [-13, -3.5, 6], 6, 6)}
      <rect x={-5} y={15} width={8} height={7} fill={L} />
    </>
  ),
  casa: (
    <>
      <rect x={-19} y={-3} width={38} height={25} fill="#fdf3e3" stroke={L} strokeWidth={1.5} />
      <path d="M -26 -1 L 0 -22 L 26 -1 L 22 3 L 0 -15 L -22 3 Z" fill={TEJA} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
      <rect x={-13} y={5} width={10} height={9} fill={CIELO} stroke={L} strokeWidth={1} />
      <rect x={4} y={5} width={10} height={17} fill={CARTON_2} stroke={L} strokeWidth={1.1} />
    </>
  ),
  familia: <>{[busto(-14, 0, 0.95, CIELO, "a"), busto(14, 0, 0.95, VERDE, "b"), busto(0, 11, 0.62, "#fbe3a6", "c")]}</>,
  persona: <>{busto(0, 0, 1.12, CIELO, "p")}</>,
  directivo: (
    <>
      {busto(0, 0, 1.12, "#64748b", "d")}
      <path d="M -6 3.5 L 0 12 L 6 3.5 Z" fill="#fff" stroke={L} strokeWidth={0.9} strokeLinejoin="round" />
      <path d="M -1.8 5 H 1.8 L 2.6 17 L 0 20 L -2.6 17 Z" fill={TEJA} />
    </>
  ),
  operario: (
    <>
      {busto(0, 0, 1.12, "#f2b36b", "o")}
      <path d="M -11.5 -10 A 11.5 11 0 0 1 11.5 -10 Z" fill={ORO} stroke={L} strokeWidth={1.3} />
      <path d="M -14 -10 H 14" stroke={L} strokeWidth={2.6} strokeLinecap="round" />
    </>
  ),
  camion: (
    <>
      <rect x={-29} y={-17} width={37} height={29} rx={1.5} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <path d="M -29 -10 H 8" stroke={ACERO} strokeWidth={1.2} />
      <path d="M 8 -8 H 19 L 28 2 V 12 H 8 Z" fill={CAL.f} stroke={L} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M 12 -4 H 18 L 23 2 H 12 Z" fill={CIELO} stroke={L} strokeWidth={0.9} />
      {[-17, 17].map((x) => (
        <g key={x}>
          <circle cx={x} cy={14} r={6.5} fill={L} />
          <circle cx={x} cy={14} r={2.8} fill={GRIS} />
        </g>
      ))}
    </>
  ),
  caja: (
    <>
      <path d="M -20 -9 L 0 -1 V 22 L -20 13 Z" fill={CARTON} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M 20 -9 L 0 -1 V 22 L 20 13 Z" fill={CARTON_2} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M -20 -9 L 0 -18 L 20 -9 L 0 -1 Z" fill={CARTON_3} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M -12 -12.6 L 8 -4.2 V 3 L 4 4.6 V -2.6 L -16 -10.8 Z" fill="#fff" opacity={0.65} />
    </>
  ),
  almacen: (
    <>
      <path d="M -29 22 V -6 L 0 -21 L 29 -6 V 22 Z" fill={GRIS} stroke={L} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M -29 -6 L 0 -21 L 29 -6" fill="none" stroke={ACERO} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-19} y={0} width={38} height={22} fill="#475569" stroke={L} strokeWidth={1.1} />
      {[[-15, 11], [-4, 11], [7, 11], [-9, 1.5], [2, 1.5]].map(([x, y]) => <rect key={`${x};${y}`} x={x} y={y} width={10} height={9.5} fill={CARTON} stroke={L} strokeWidth={0.9} />)}
    </>
  ),
  materia: (
    <>
      {[[-12, 13], [12, 13], [0, -5]].map(([x, y]) => (
        <g key={`${x};${y}`}>
          <path d={`M ${x! - 11} ${y! - 8} H ${x! + 11} V ${y! + 8} H ${x! - 11} Z`} fill={CARTON_2} stroke={L} strokeWidth={1.2} />
          <ellipse cx={x} cy={y} rx={9} ry={8} fill={CARTON_3} stroke={L} strokeWidth={1.2} />
          <ellipse cx={x} cy={y} rx={4.5} ry={4} fill="none" stroke={CARTON_2} strokeWidth={1.2} />
        </g>
      ))}
    </>
  ),
  maquina: (
    <>
      <rect x={-28} y={12} width={56} height={10} rx={1.5} fill={ACERO} stroke={L} strokeWidth={1.4} />
      <rect x={-24} y={-20} width={15} height={32} fill={GRIS} stroke={L} strokeWidth={1.4} />
      <rect x={-24} y={-20} width={43} height={12} rx={1.5} fill={GRIS} stroke={L} strokeWidth={1.4} />
      <rect x={7} y={-8} width={9} height={8} fill={GRIS_2} stroke={L} strokeWidth={1.1} />
      <path d="M 9 0 H 14 L 11.5 8 Z" fill={L} />
      <rect x={1} y={8} width={21} height={4} fill={ORO} stroke={L} strokeWidth={0.9} />
      <circle cx={-16.5} cy={-3} r={2.4} fill={CAL.ok} />
      <circle cx={-16.5} cy={4} r={2.4} fill={TEJA} />
    </>
  ),
  engranaje: (
    <>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <rect key={a} x={-4.5} y={-23} width={9} height={10} rx={1.5} transform={`rotate(${a})`} fill={ACERO} stroke={L} strokeWidth={1.2} />)}
      <circle r={16} fill={GRIS} stroke={L} strokeWidth={1.5} />
      <circle r={15} fill="none" stroke="#f8fafc" strokeWidth={1.4} />
      <circle r={6} fill="#fff" stroke={L} strokeWidth={1.4} />
    </>
  ),
  moneda: (
    <>
      <circle cx={2} cy={2} r={20} fill={ORO_2} stroke={L} strokeWidth={1.2} />
      <circle r={20} fill={ORO} stroke={L} strokeWidth={1.4} />
      <circle r={15.5} fill="none" stroke={ORO_2} strokeWidth={1.4} />
      <path d="M 7.5 -7 A 9 9 0 1 0 7.5 7 M -11 -2.6 H 3 M -11 2.6 H 2" fill="none" stroke="#7c5a12" strokeWidth={2.8} strokeLinecap="round" />
    </>
  ),
  monedas: (
    <>
      {([[-15, 4], [3, 7], [20, 2]] as const).map(([x, n]) =>
        Array.from({ length: n }, (_, k) => (
          <g key={`${x};${k}`}>
            <path d={`M ${x - 8} ${17 - k * 5} v 4 a 8 3 0 0 0 16 0 v -4 Z`} fill={ORO_2} stroke={L} strokeWidth={0.9} />
            <ellipse cx={x} cy={17 - k * 5} rx={8} ry={3} fill={ORO} stroke={L} strokeWidth={0.9} />
          </g>
        )),
      )}
    </>
  ),
  billetes: (
    <>
      {[2, 1, 0].map((k) => (
        <g key={k} transform={`translate(${k * 3 - 3} ${-k * 4 + 4})`}>
          <rect x={-26} y={-13} width={52} height={26} rx={2} fill={VERDE} stroke={VERDE_2} strokeWidth={1.4} />
          {k === 0 && (
            <>
              <circle r={8} fill="#fff" stroke={VERDE_2} strokeWidth={1.2} />
              <path d="M 3.2 -3 A 4 4 0 1 0 3.2 3 M -5 -1.2 H 1.4 M -5 1.2 H 1" fill="none" stroke={VERDE_2} strokeWidth={1.4} strokeLinecap="round" />
              <path d="M -21 -8 h 6 M 15 8 h 6" stroke={VERDE_2} strokeWidth={1.6} />
            </>
          )}
        </g>
      ))}
    </>
  ),
  documento: (
    <>
      <path d="M -16 -23 H 8 L 17 -14 V 23 H -16 Z" fill="#fff" stroke={L} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M 8 -23 V -14 H 17 Z" fill={GRIS} stroke={L} strokeWidth={1.2} strokeLinejoin="round" />
      <path d="M -10 -8 H 10 M -10 -2 H 10 M -10 4 H 10 M -10 10 H 3" stroke={ACERO} strokeWidth={1.8} strokeLinecap="round" />
      <circle cx={10} cy={16} r={4} fill={TEJA} stroke={TEJA_2} strokeWidth={1} />
    </>
  ),
  grafico: (
    <>
      <rect x={-27} y={-22} width={54} height={44} rx={3} fill="#fff" stroke={L} strokeWidth={1.5} />
      {[[-19, 9], [-8, 15], [3, 21], [14, 29]].map(([x, h]) => <rect key={x} x={x} y={16 - h!} width={7} height={h} fill={CAL.f} />)}
      <path d="M -22 16.5 H 23" stroke={L} strokeWidth={1.3} />
    </>
  ),
  carrito: (
    <>
      <path d="M -27 -18 H -19 L -11 9 H 17" fill="none" stroke={L} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -17 -11 H 25 L 18 5 H -12.5 Z" fill={GRIS} stroke={L} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M -7 -11 L -4 5 M 4 -11 V 5 M 15 -11 L 11 5 M -15 -3 H 21.5" stroke={L} strokeWidth={0.9} />
      <circle cx={-8} cy={17} r={4} fill={L} />
      <circle cx={13} cy={17} r={4} fill={L} />
    </>
  ),
  etiqueta: (
    <>
      <path d="M -25 0 L -12 -15 H 25 V 15 H -12 Z" fill="#fbe3a6" stroke={L} strokeWidth={1.5} strokeLinejoin="round" />
      <circle cx={-13} cy={0} r={3.4} fill="#fff" stroke={L} strokeWidth={1.2} />
      <path d="M 13 -6 A 7.5 7.5 0 1 0 13 6 M -2 -2.2 H 9 M -2 2.2 H 8" fill="none" stroke={L} strokeWidth={2.2} strokeLinecap="round" />
    </>
  ),
  megafono: (
    <>
      <path d="M -13 7 L -9 21 H -2 L -5 7 Z" fill={ACERO} stroke={L} strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M -24 -7 H -8 L 15 -19 V 19 L -8 7 H -24 Z" fill={TEJA} stroke={L} strokeWidth={1.5} strokeLinejoin="round" />
      <rect x={-25} y={-7} width={9} height={14} rx={2} fill={GRIS} stroke={L} strokeWidth={1.2} />
      <ellipse cx={15} cy={0} rx={4} ry={19} fill={GRIS} stroke={L} strokeWidth={1.4} />
      <path d="M 23 -8 L 29 -11 M 24 0 H 30 M 23 8 L 29 11" stroke={CAL.p} strokeWidth={2} strokeLinecap="round" />
    </>
  ),
  bombilla: (
    <>
      <path d="M -6 10 C -7 4 -15 1 -15 -9 A 15 15 0 0 1 15 -9 C 15 1 7 4 6 10 Z" fill="#fdeeb5" stroke={L} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M -4 9 L -5 -5 L 0 -1 L 5 -5 L 4 9" fill="none" stroke={ORO_2} strokeWidth={1.5} strokeLinejoin="round" />
      <path d="M -6 11 H 6 V 18 L 3 22 H -3 L -6 18 Z" fill={ACERO} stroke={L} strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M -6 14.5 H 6" stroke={L} strokeWidth={1} />
    </>
  ),
  lupa: (
    <>
      <path d="M 8 8 L 22 21" stroke={L} strokeWidth={7.5} strokeLinecap="round" />
      <path d="M 9 9 L 21 20" stroke={CARTON_2} strokeWidth={4} strokeLinecap="round" />
      <circle cx={-5} cy={-5} r={16} fill={CIELO} stroke={L} strokeWidth={3} />
      <path d="M -14 -8 A 10 10 0 0 1 -6 -15" fill="none" stroke="#fff" strokeWidth={2.6} strokeLinecap="round" />
    </>
  ),
  globo: (
    <>
      <circle r={21} fill={CIELO} stroke={L} strokeWidth={1.5} />
      <path d="M -14 -14 C -6 -19 2 -15 0 -9 C -2 -4 -9 -6 -11 0 C -13 6 -18 2 -20 -3 C -19 -8 -17 -11 -14 -14 Z M 4 0 C 11 -4 18 -1 18 5 C 16 12 11 17 7 18 C 4 12 1 5 4 0 Z" fill={VERDE} stroke={VERDE_2} strokeWidth={1.1} />
      <ellipse rx={9} ry={21} fill="none" stroke={L} strokeWidth={0.8} opacity={0.6} />
      <path d="M -21 0 H 21" stroke={L} strokeWidth={0.8} opacity={0.6} />
    </>
  ),
  candado: (
    <>
      <path d="M -10 -2 V -10 A 10 10 0 0 1 10 -10 V -2" fill="none" stroke={ACERO} strokeWidth={5} />
      <path d="M -12.5 -2 V -10 A 12.5 12.5 0 0 1 12.5 -10 V -2 M -7.5 -2 V -10 A 7.5 7.5 0 0 1 7.5 -10 V -2" fill="none" stroke={L} strokeWidth={1.1} />
      <rect x={-17} y={-3} width={34} height={25} rx={3} fill={ORO} stroke={L} strokeWidth={1.5} />
      <circle cx={0} cy={7} r={3.2} fill={L} />
      <path d="M 0 8 V 15" stroke={L} strokeWidth={3} strokeLinecap="round" />
    </>
  ),
  campo: (
    <>
      <path d="M -29 22 V 9 C -18 2 -6 8 4 5 C 14 2 22 4 29 8 V 22 Z" fill={VERDE} stroke={VERDE_2} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M -20 21 C -14 15 -10 12 -8 8 M -2 21 C 0 15 2 11 3 7 M 17 21 C 17 15 16 11 14 6" fill="none" stroke={VERDE_2} strokeWidth={1.2} />
      {[-16, 0, 16].map((x) => (
        <g key={x} transform={`translate(${x} 4)`}>
          <path d="M 0 0 V -23" stroke={ORO_2} strokeWidth={1.6} />
          {[-23, -18, -13].map((y) => <path key={y} d={`M 0 ${y + 4} C -6 ${y + 2} -5 ${y - 3} 0 ${y - 1} C 5 ${y - 3} 6 ${y + 2} 0 ${y + 4} Z`} fill={ORO} stroke={ORO_2} strokeWidth={0.9} />)}
        </g>
      ))}
    </>
  ),
  reloj: (
    <>
      <circle r={21} fill={GRIS} stroke={L} strokeWidth={1.6} />
      <circle r={17} fill="#fff" stroke={ACERO} strokeWidth={1.1} />
      <path d="M 0 -15 V -12 M 0 12 V 15 M -15 0 H -12 M 12 0 H 15" stroke={L} strokeWidth={1.6} />
      <path d="M 0 0 V -10 M 0 0 L 7 5" stroke={CAL.f} strokeWidth={2.4} strokeLinecap="round" />
      <circle r={2} fill={L} />
    </>
  ),
} as const;

export type TipoIcono = keyof typeof DIBUJOS;
export const ICONOS = Object.keys(DIBUJOS) as TipoIcono[];

/** Un icono centrado en (x, y), de unos 60 × 48 a escala 1, con su nombre debajo si se da. */
export function Icono({ t, x, y, s = 1, n, size = 16, color = CAL.ink, dy = 0 }: { t: TipoIcono; x: number; y: number; s?: number; n?: string; size?: number; color?: string; dy?: number }) {
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>{DIBUJOS[t]}</g>
      {n && <T x={x} y={y + 25 * s + size * 0.85 + dy} size={size} bold color={color}>{n}</T>}
    </g>
  );
}

/** Flecha fina con punta; `codo` la quiebra a esa altura (o a esa x si `horizontal`). */
export function Flecha({ x1, y1, x2, y2, codo, horizontal = false, color = CAL.axis, dashed = false, width = 2, doble = false }: { x1: number; y1: number; x2: number; y2: number; codo?: number; horizontal?: boolean; color?: string; dashed?: boolean; width?: number; doble?: boolean }) {
  const pts: [number, number][] =
    codo === undefined ? [[x1, y1], [x2, y2]] : horizontal ? [[x1, y1], [codo, y1], [codo, y2], [x2, y2]] : [[x1, y1], [x1, codo], [x2, codo], [x2, y2]];
  const g = 5 + width * 2;
  const punta = ([ax, ay]: [number, number], [bx, by]: [number, number]) => {
    const l = Math.hypot(bx - ax, by - ay) || 1;
    const ux = (bx - ax) / l;
    const uy = (by - ay) / l;
    const r = (v: number) => Math.round(v * 100) / 100;
    return `${bx},${by} ${r(bx - ux * g - uy * g * 0.5)},${r(by - uy * g + ux * g * 0.5)} ${r(bx - ux * g + uy * g * 0.5)},${r(by - uy * g - ux * g * 0.5)}`;
  };
  return (
    <g>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth={width} strokeLinejoin="round" strokeDasharray={dashed ? "6 5" : undefined} />
      <polygon points={punta(pts[pts.length - 2]!, pts[pts.length - 1]!)} fill={color} />
      {doble && <polygon points={punta(pts[1]!, pts[0]!)} fill={color} />}
    </g>
  );
}

/** Puesto de un organigrama: `x` es el centro e `y` el borde de arriba. `padre` es el `id` del que depende. */
export type Puesto = { id: string; n: string; x: number; y: number; w?: number; padre?: string; color?: string; staff?: boolean };

/** Organigrama con líneas en ángulo recto. Con `onPress`, los puestos se pulsan. */
export function Organigrama({ puestos, h = 34, size = 16, onPress }: { puestos: readonly Puesto[]; h?: number; size?: number; onPress?: (id: string) => void }) {
  return (
    <g>
      {puestos.map((p) => {
        const jefe = puestos.find((q) => q.id === p.padre);
        if (!jefe) return null;
        const y0 = jefe.y + h;
        // Los de apoyo (`staff`) cuelgan de lado de la línea del jefe.
        const d = p.staff ? `M ${jefe.x} ${y0} V ${p.y + h / 2} H ${p.x}` : `M ${jefe.x} ${y0} V ${(y0 + p.y) / 2} H ${p.x} V ${p.y}`;
        return <path key={p.id} d={d} fill="none" stroke={ACERO} strokeWidth={1.8} strokeLinejoin="round" strokeDasharray={p.staff ? "5 4" : undefined} />;
      })}
      {puestos.map((p) => {
        const w = p.w ?? 100;
        const c = p.color ?? CAL.f;
        return (
          <g key={p.id} {...pulsable(p.n, onPress && (() => onPress(p.id)))}>
            <rect x={p.x - w / 2 + 2.5} y={p.y + 3.5} width={w} height={h} rx={6} fill="#dbe3ec" />
            <rect x={p.x - w / 2} y={p.y} width={w} height={h} rx={6} fill={tinte(c)} stroke={c} strokeWidth={1.7} />
            <T x={p.x} y={p.y + h / 2 + size * 0.34} size={size} bold color={c}>{p.n}</T>
          </g>
        );
      })}
    </g>
  );
}

/** Una masa del balance: `peso` reparte la altura de su columna y `sub` va debajo del nombre. */
export type Masa = { n: string; sub?: string; peso: number; color?: string };

/** Balance en dos columnas iguales: a la izquierda el activo, a la derecha el patrimonio neto y el pasivo. */
export function Balance({ x = 40, y = 40, w = 400, h = 250, activo, financiacion, size = 17, subSize = 14, children }: { x?: number; y?: number; w?: number; h?: number; activo: readonly Masa[]; financiacion: readonly Masa[]; size?: number; subSize?: number; children?: ReactNode }) {
  const m = w / 2;
  const columna = (masas: readonly Masa[], cx: number) => {
    const total = masas.reduce((s, v) => s + v.peso, 0) || 1;
    return masas.map((v, k) => {
      const alto = (v.peso / total) * h;
      const top = y + (masas.slice(0, k).reduce((s, u) => s + u.peso, 0) / total) * h;
      const c = v.color ?? CAL.f;
      const medio = top + alto / 2;
      return (
        <g key={v.n}>
          <rect x={cx} y={top} width={m} height={alto} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
          <T x={cx + m / 2} y={v.sub ? medio - 2 : medio + size * 0.34} size={size} bold color={c}>{v.n}</T>
          {v.sub && <T x={cx + m / 2} y={medio + subSize + 1} size={subSize} color={CAL.muted}>{v.sub}</T>}
        </g>
      );
    });
  };
  return (
    <g>
      <rect x={x + 3} y={y + 5} width={w} height={h} fill="#dbe3ec" />
      <T x={x + m / 2} y={y - 10} size={size} bold>Activo</T>
      <T x={x + m + m / 2} y={y - 10} size={size} bold>Patrimonio neto y pasivo</T>
      {columna(activo, x)}
      {columna(financiacion, x + m)}
      <path d={`M ${x + m} ${y} V ${y + h}`} stroke={CAL.axis} strokeWidth={2} />
      {children}
    </g>
  );
}

/** Asignatura y tema de la cabecera de cada libreta. */
export const levelEmpresa = (tema: number) => `Empresa; Tema ${tema}`;

// Piezas de otras asignaturas que se usan aquí tal cual.
export { CAL, Lectura, n, q, rel } from "../uni-calc/dibujo";
export { T, Tabla, pulsable } from "../uni-inf/dibujo";
export { Bloque, Bus, Marco, Pulsador, tinte } from "../uni-inf/hardware";
export { Encargos, Ordenar, esLista } from "../uni-inf/sistema";
export { Hoja } from "../uni-alg/matriz";
export { Leccion } from "../uni-alg/hojas";
