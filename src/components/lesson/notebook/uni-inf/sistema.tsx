"use client";

import type { ReactNode } from "react";
import { CAL } from "../uni-calc/dibujo";
import { MONO, T, pulsable } from "./dibujo";
import { Pulsador, tinte } from "./hardware";
import { siguiente, type Encargo } from "./tema6";

/**
 * El sistema operativo dibujado (illi university, Fundamentos de Informática; Tema 6): árbol de carpetas, ventana de
 * comandos, usuarios y la lista de encargos que se clasifican pulsando su ficha.
 */

const L = "#334155";

/** Encargos en filas, cada uno con su ficha a la derecha: el reto de clasificar. */
export function Encargos({ encargos, clases, valor, ok = false, y0 = 10, ancho = 156, size = 19, onCambia }: {
  encargos: readonly Encargo[];
  clases: readonly string[];
  valor: readonly string[];
  ok?: boolean;
  y0?: number;
  /** Ancho de las fichas. */
  ancho?: number;
  size?: number;
  onCambia: (v: string[]) => void;
}) {
  const paso = 304 / encargos.length;
  return (
    <g>
      {encargos.map((e, k) => (
        <g key={e.t}>
          <rect x={8} y={y0 + k * paso} width={464} height={paso - 8} rx={8} fill="#fff" stroke="#cbd5e1" strokeWidth={1.3} />
          <T x={20} y={y0 + k * paso + (paso - 8) / 2 + 6} size={size} anchor="start">{e.t}</T>
          <Pulsador x={464 - ancho} y={y0 + k * paso + 5} w={ancho} h={paso - 18} size={18} texto={valor[k]!} label={e.t} ok={ok} onPress={() => onCambia(valor.map((v, i) => (i === k ? siguiente(clases, v) : v)))} />
        </g>
      ))}
    </g>
  );
}

/** Carpeta: 26 × 20, con la esquina superior izquierda en (x, y). */
export function Carpeta({ x, y, s = 1, color = CAL.g }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 3 Q 0 0 3 0 H 10 L 13 4 H 23 Q 26 4 26 7 V 17 Q 26 20 23 20 H 3 Q 0 20 0 17 Z" fill="#e0b04a" stroke={color} strokeWidth={1.3} strokeLinejoin="round" />
      <path d="M 0 8 H 26 V 17 Q 26 20 23 20 H 3 Q 0 20 0 17 Z" fill="#fbe3a6" stroke={color} strokeWidth={1.3} strokeLinejoin="round" />
    </g>
  );
}

/** Hoja de papel con la esquina doblada: un fichero. 18 × 22 desde (x, y). */
export function Papel({ x, y, s = 1, color = CAL.f }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 0 H 12 L 18 6 V 22 H 0 Z" fill="#fff" stroke={color} strokeWidth={1.4} strokeLinejoin="round" />
      <path d="M 12 0 V 6 H 18 M 4 11 H 14 M 4 15 H 14" fill="none" stroke={color} strokeWidth={1.2} />
    </g>
  );
}

export type Nodo = { n: string; x: number; y: number; padre?: string };

/** Árbol de carpetas en escalera: cada nodo cuelga de su padre. `color` marca los nodos que se señalan. */
export function Arbol({ nodos, color, size = 18 }: { nodos: readonly Nodo[]; color?: (n: string) => string | undefined; size?: number }) {
  return (
    <g>
      {nodos.map((n) => {
        const p = nodos.find((m) => m.n === n.padre);
        return p && <path key={n.n} d={`M ${p.x + 13} ${p.y + 12} V ${n.y} H ${n.x}`} fill="none" stroke="#94a3b8" strokeWidth={1.5} />;
      })}
      {nodos.map((n) => {
        const c = color?.(n.n);
        const fichero = n.n.includes(".");
        const ancho = 44 + (n.n.length + (n.n === "C:" ? 1 : 0)) * size * 0.48;
        return (
          <g key={n.n}>
            {c && <rect x={n.x - 6} y={n.y - 14} width={ancho + 6} height={28} rx={7} fill={tinte(c)} stroke={c} strokeWidth={1.6} />}
            {fichero ? <Papel x={n.x + 4} y={n.y - 11} /> : <Carpeta x={n.x} y={n.y - 10} />}
            <T x={n.x + 33} y={n.y + size * 0.34} size={size} anchor="start" bold={Boolean(c)} color={c}>{n.n === "C:" ? "C:\\" : n.n}</T>
          </g>
        );
      })}
    </g>
  );
}

/** Renglón de la ventana de comandos: la orden con su indicador, o lo que contesta el ordenador. */
export type Renglon = { orden: string; ruta?: string } | string;

/** Ventana de comandos: fondo oscuro y letra de ancho fijo. */
export function Terminal({ x, y, w, h, renglones, size = 15, titulo = "símbolo del sistema", children }: { x: number; y: number; w: number; h: number; renglones: readonly Renglon[]; size?: number; titulo?: string; children?: ReactNode }) {
  const lh = size + 9;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="#1e293b" stroke={L} strokeWidth={1.5} />
      <path d={`M ${x} ${y + 24} V ${y + 8} Q ${x} ${y} ${x + 8} ${y} H ${x + w - 8} Q ${x + w} ${y} ${x + w} ${y + 8} V ${y + 24} Z`} fill="#cbd5e1" />
      <T x={x + 12} y={y + 18} size={16} anchor="start" color={L}>{titulo}</T>
      {renglones.map((r, k) => {
        const orden = typeof r === "string" ? null : r;
        const ruta = orden ? `${orden.ruta ?? "C:\\Datos"}>` : "";
        return (
          <text key={k} x={x + 12} y={y + 46 + k * lh} fontSize={size} style={{ fontFamily: MONO, whiteSpace: "pre" }}>
            {orden ? (
              <>
                <tspan fill="#94a3b8">{ruta}</tspan>
                <tspan fill="#fde68a" fontWeight={700}>{orden.orden}</tspan>
              </>
            ) : (
              <tspan fill="#e2e8f0">{r as string}</tspan>
            )}
          </text>
        );
      })}
      {children}
    </g>
  );
}

/** Busto de un usuario, centrado en (x, y), con su nombre debajo. */
export function Persona({ x, y, n, color = CAL.f, s = 1 }: { x: number; y: number; n: string; color?: string; s?: number }) {
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M -20 22 C -20 4 -12 1 0 1 C 12 1 20 4 20 22 Z" fill={tinte(color)} stroke={color} strokeWidth={1.7} strokeLinejoin="round" />
        <circle cx={0} cy={-11} r={10.5} fill="#fff" stroke={color} strokeWidth={1.7} />
      </g>
      <T x={x} y={y + 24 * s + 18} size={19} bold color={color}>{n}</T>
    </g>
  );
}

/** Lista en la que se intercambian filas vecinas con el botón que hay entre las dos. */
export function Ordenar({ filas, orden, ok = false, onCambia }: { filas: readonly string[]; orden: readonly number[]; ok?: boolean; onCambia: (orden: number[]) => void }) {
  const c = ok ? CAL.ok : CAL.f;
  const paso = 61;
  return (
    <g>
      {orden.map((f, k) => (
        <g key={f}>
          <circle cx={30} cy={32 + k * paso} r={16} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
          <T x={30} y={39 + k * paso} size={20} bold color={c}>{k + 1}</T>
          <rect x={56} y={10 + k * paso} width={352} height={44} rx={8} fill={tinte(c)} stroke={c} strokeWidth={1.6} />
          <T x={232} y={39 + k * paso} size={21} bold color={c}>{filas[f]}</T>
        </g>
      ))}
      {orden.slice(1).map((_, k) => {
        const cambia = () => {
          const v = [...orden];
          [v[k], v[k + 1]] = [v[k + 1]!, v[k]!];
          onCambia(v);
        };
        const y = 45 + k * paso;
        return (
          <g key={k} {...pulsable(`Intercambiar las filas ${k + 1} y ${k + 2}`, cambia)}>
            <rect x={422} y={y} width={46} height={36} rx={8} fill={CAL.pTint} stroke={CAL.p} strokeWidth={1.4} />
            <path d={`M 438 ${y + 28} v -20 m -5 6 l 5 -6 l 5 6 M 452 ${y + 8} v 20 m -5 -6 l 5 6 l 5 -6`} fill="none" stroke={CAL.p} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
    </g>
  );
}

/** Comprueba que lo guardado es una lista de `n` valores de `opciones`. */
export const esLista = (v: unknown, n: number, opciones: readonly string[]): v is string[] => Array.isArray(v) && v.length === n && v.every((u) => opciones.includes(u as string));
