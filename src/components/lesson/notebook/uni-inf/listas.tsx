"use client";

import { CAL } from "../uni-calc/dibujo";
import { T, pulsable } from "./dibujo";

/** Listas y matrices de Python dibujadas en casillas (illi university, Fundamentos de Informática; Tema 3). */

type Celda = { label: string; onPress: () => void };

/** Lista en fila, con la posición de cada casilla debajo. */
export function Lista({ x, y, valores, nombre, marca = [], color = CAL.f, w = 48, h = 38, indices = true, negativos = false, size = 19, onCell }: {
  x: number;
  y: number;
  valores: readonly (string | number)[];
  /** Nombre de la variable, a la izquierda. */
  nombre?: string;
  /** Posiciones resaltadas. */
  marca?: readonly number[];
  color?: string;
  w?: number;
  h?: number;
  indices?: boolean;
  /** Escribe también los índices negativos, encima. */
  negativos?: boolean;
  size?: number;
  onCell?: (k: number) => Celda;
}) {
  return (
    <g>
      {nombre && <T x={x - 10} y={y + h / 2 + 6} size={18} bold anchor="end" color={color}>{nombre}</T>}
      {valores.map((v, k) => {
        const si = marca.includes(k);
        const celda = onCell?.(k);
        return (
          <g key={k} {...(celda ? pulsable(celda.label, celda.onPress) : {})}>
            <rect x={x + k * w} y={y} width={w} height={h} fill={si ? color : celda ? CAL.pTint : "#fff"} stroke={celda ? color : "#64748b"} strokeWidth={1.4} />
            <T x={x + (k + 0.5) * w} y={y + h / 2 + size * 0.34} size={size} bold={si || !!celda} color={si ? "#fff" : celda ? color : CAL.ink}>{v}</T>
            {indices && <T x={x + (k + 0.5) * w} y={y + h + 17} size={13.5} color={CAL.muted}>{k}</T>}
            {negativos && <T x={x + (k + 0.5) * w} y={y - 7} size={13.5} color={CAL.g}>{k - valores.length}</T>}
          </g>
        );
      })}
    </g>
  );
}

/** Matriz: una lista de filas, con los índices de fila y de columna. */
export function MatrizLista({ x, y, m, lado = 44, marca = [], color = CAL.f, onCell }: {
  x: number;
  y: number;
  m: readonly (readonly (string | number)[])[];
  lado?: number;
  /** Casillas resaltadas, como «fila,columna». */
  marca?: readonly string[];
  color?: string;
  onCell?: (i: number, j: number) => Celda;
}) {
  return (
    <g>
      {m[0]!.map((_, j) => <T key={j} x={x + (j + 0.5) * lado} y={y - 8} size={14} color={CAL.muted}>{j}</T>)}
      {m.map((fila, i) => (
        <g key={i}>
          <T x={x - 12} y={y + (i + 0.5) * lado + 5} size={14} color={CAL.muted}>{i}</T>
          {fila.map((v, j) => {
            const si = marca.includes(`${i},${j}`);
            const celda = onCell?.(i, j);
            return (
              <g key={j} {...(celda ? pulsable(celda.label, celda.onPress) : {})}>
                <rect x={x + j * lado} y={y + i * lado} width={lado} height={lado} fill={si ? color : "#fff"} stroke="#64748b" strokeWidth={1.3} />
                <T x={x + (j + 0.5) * lado} y={y + (i + 0.5) * lado + 7} size={20} bold={si} color={si ? "#fff" : CAL.ink}>{v}</T>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

/** Hoja de papel con las líneas de un fichero de texto. */
export function Fichero({ x, y, w, nombre, lineas, activa, size = 16 }: { x: number; y: number; w: number; nombre: string; lineas: readonly string[]; activa?: number; size?: number }) {
  const lh = size + 9;
  const h = lineas.length * lh + 22;
  return (
    <g>
      <T x={x + w / 2} y={y - 8} size={14} color={CAL.muted}>{nombre}</T>
      <path d={`M ${x} ${y} H ${x + w - 16} L ${x + w} ${y + 16} V ${y + h} H ${x} Z`} fill="#fff" stroke="#64748b" strokeWidth={1.5} strokeLinejoin="round" />
      <path d={`M ${x + w - 16} ${y} V ${y + 16} H ${x + w}`} fill="none" stroke="#64748b" strokeWidth={1.2} />
      {lineas.map((l, k) => (
        <g key={k}>
          {activa === k && <rect x={x + 4} y={y + 13 + k * lh} width={w - 8} height={lh - 1} rx={4} fill={CAL.fTint} />}
          <T x={x + 13} y={y + 13 + (k + 0.5) * lh + size * 0.3} size={size} anchor="start" bold={activa === k} color={activa === k ? CAL.f : CAL.ink}>{l}</T>
        </g>
      ))}
    </g>
  );
}

/** Flecha recta de un punto a otro. */
export function Flecha({ x1, y1, x2, y2, color = CAL.muted }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d: number) => `${x2 - 9 * Math.cos(a + d)} ${y2 - 9 * Math.sin(a + d)}`;
  return <path d={`M ${x1} ${y1} L ${x2} ${y2} M ${p(0.5)} L ${x2} ${y2} L ${p(-0.5)}`} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />;
}
