"use client";

import type { ReactNode } from "react";
import { GateSymbol, type Gate } from "../interactivos/Puertas";
import { TPAL, q } from "../tec1/dibujo-tec";
import { T } from "../tec3/hoja";
import { Press } from "../tec3/piezas";

/** Piezas de las unidades 12 y 13: expresiones con barra de negación, bits pulsables, puertas con cables, mapas de Karnaugh y esquemas de contactos. */

/** Ancho de cada signo de la letra manuscrita en negrita, en partes del cuerpo; hace falta para colocar las barras. */
const ANCHO: Record<string, number> = { a: 0.52, b: 0.55, c: 0.45, d: 0.5, Q: 0.61, S: 0.62, "·": 0.28, "+": 0.6, "(": 0.46, ")": 0.46, "=": 0.6, "⊕": 1.31, " ": 0.3 };
const ancho = (t: string) => [...t].reduce((s, c) => s + (ANCHO[c] ?? 0.5), 0);

/** Expresión booleana. Lo que va entre llaves se dibuja con barra encima: `{a}·b + {a + b}`. */
export function Ec({ x, y, text, size = 22, color = TPAL.ink, anchor = "middle" }: { x: number; y: number; text: string; size?: number; color?: string; anchor?: "start" | "middle" | "end" }) {
  const trozos = text.split(/[{}]/);
  const total = ancho(trozos.join("")) * size;
  const x0 = x - (anchor === "middle" ? total / 2 : anchor === "end" ? total : 0);
  const barras = trozos.flatMap((t, k) => {
    if (k % 2 === 0) return [];
    const from = x0 + ancho(trozos.slice(0, k).join("")) * size;
    const top = y - size * (/[bdQS]/.test(t) ? 0.8 : 0.56);
    return [`M${q(from + size * 0.05)},${q(top)} H${q(from + (ancho(t) - 0.05) * size)}`];
  });
  return (
    <g pointerEvents="none">
      <T x={x} y={y} size={size} bold color={color} anchor={anchor}>
        {trozos.join("")}
      </T>
      {barras.length > 0 && <path d={barras.join(" ")} stroke={color} strokeWidth={q(Math.max(1.8, size * 0.085))} strokeLinecap="round" />}
    </g>
  );
}

/** Casilla con un bit. Con `toca` se puede pulsar para cambiarlo. */
export function Bit({ x, y, v, w = 26, h = 32, toca, bad = false }: { x: number; y: number; v: number; w?: number; h?: number; toca?: { label: string; onPress: () => void }; bad?: boolean }) {
  const caja = (
    <>
      <rect x={q(x - w / 2)} y={q(y - h / 2)} width={w} height={h} rx={5} fill={v ? TPAL.accentSoft : "#ffffff"} stroke={bad ? TPAL.warn : v ? TPAL.accent : TPAL.steelStroke} strokeWidth={2.4} />
      <T x={x} y={y + h * 0.22} size={Math.min(22, h * 0.68)} bold color={v ? TPAL.accent : TPAL.muted}>
        {String(v)}
      </T>
    </>
  );
  return toca ? <Press {...toca}>{caja}</Press> : <g pointerEvents="none">{caja}</g>;
}

/** Puerta con sus dos cables de entrada y el de salida. Entradas en x − 40k, y ± 9k; salida en x + 44k. */
export function Puerta({ x, y, g, k = 1.6, on, una = false }: { x: number; y: number; g: Gate | "NOT"; k?: number; on?: boolean; una?: boolean }) {
  const solo = g === "NOT" || una;
  return (
    <g pointerEvents="none">
      <path d={`${solo ? `M${q(x - 40 * k)},${q(y)} H${q(x - 12 * k)}` : `M${q(x - 40 * k)},${q(y - 9 * k)} H${q(x - 13 * k)} M${q(x - 40 * k)},${q(y + 9 * k)} H${q(x - 13 * k)}`} M${q(x + 14 * k)},${q(y)} H${q(x + 44 * k)}`} fill="none" stroke={TPAL.ink} strokeWidth={2.8} strokeLinecap="round" />
      <GateSymbol x={x} y={y} gate={g} k={k} on={on} />
    </g>
  );
}

const GRAY = [0, 1, 3, 2] as const;
/** Mintérmino de una casilla: columnas en código Gray con las variables altas (dc o cb) y filas con las bajas (ba o a). */
export const casilla = (col: number, row: number, vars: 3 | 4) => (vars === 4 ? GRAY[col] * 4 + GRAY[row] : GRAY[col] * 2 + row);
/** Lazo: columna y fila de partida, ancho y alto en casillas. Los que dan la vuelta al mapa se escriben en dos trozos. */
export type Lazada = readonly [trozos: readonly (readonly [col: number, row: number, cols: number, rows: number])[], color: string];
export const cubre = (trozos: Lazada[0], vars: 3 | 4) => [...new Set(trozos.flatMap(([c, r, w, h]) => Array.from({ length: w * h }, (_, k) => casilla(c + (k % w), r + Math.floor(k / w), vars))))].sort((a, b) => a - b);

export function Karnaugh({ x, y, vars, unos, libres = [], lazos = [], cell = 44, toca, ceros = false }: { x: number; y: number; vars: 3 | 4; unos: readonly number[]; libres?: readonly number[]; lazos?: readonly Lazada[]; cell?: number; toca?: (m: number, dibujo: ReactNode) => ReactNode; ceros?: boolean }) {
  const rows = vars === 4 ? 4 : 2;
  const bin = (v: number) => v.toString(2).padStart(2, "0");
  return (
    <g>
      <g pointerEvents="none">
        <rect x={x} y={y} width={cell * 4} height={cell * rows} fill="#ffffff" stroke={TPAL.ink} strokeWidth={2.6} />
        <path d={`${[1, 2, 3].map((k) => `M${x + k * cell},${y} v${rows * cell}`).join(" ")} ${Array.from({ length: rows - 1 }, (_, k) => `M${x},${y + (k + 1) * cell} h${4 * cell}`).join(" ")} M${x},${y} l-24,-24`} fill="none" stroke={TPAL.steelDark} strokeWidth={1.6} />
        {GRAY.map((g, k) => (
          <T key={k} x={x + (k + 0.5) * cell} y={y - 8} size={17} bold color={TPAL.blueprint}>
            {bin(g)}
          </T>
        ))}
        {Array.from({ length: rows }, (_, k) => (
          <T key={k} x={x - (vars === 4 ? 19 : 14)} y={y + (k + 0.5) * cell + 6} size={17} bold color={TPAL.blueprint}>
            {vars === 4 ? bin(GRAY[k]) : String(k)}
          </T>
        ))}
        <T x={x - 6} y={y - 24} size={18} bold color={TPAL.accent}>
          {vars === 4 ? "dc" : "cb"}
        </T>
        <T x={x - 30} y={y - 4} size={18} bold color={TPAL.accent}>
          {vars === 4 ? "ba" : "a"}
        </T>
        {lazos.flatMap(([trozos, color], i) =>
          trozos.map(([c, r, w, h], k) => <rect key={`${i}-${k}`} x={x + c * cell + 4 + i * 3} y={y + r * cell + 4 + i * 3} width={w * cell - 8 - i * 6} height={h * cell - 8 - i * 6} rx={12} fill={color} fillOpacity={0.14} stroke={color} strokeWidth={3.2} />),
        )}
      </g>
      {Array.from({ length: 4 * rows }, (_, k) => {
        const [c, r] = [k % 4, Math.floor(k / 4)];
        const m = casilla(c, r, vars);
        const free = libres.includes(m);
        if (free && toca) return <g key={m}>{toca(m, <rect x={x + c * cell + 6} y={y + r * cell + 6} width={cell - 12} height={cell - 12} rx={5} fill="#ffffff" stroke={TPAL.copperDark} strokeWidth={2} strokeDasharray="5 4" />)}</g>;
        const t = unos.includes(m) ? "1" : free ? "X" : ceros ? "0" : "";
        return t ? (
          <T key={m} x={x + (c + 0.5) * cell} y={y + (r + 0.5) * cell + 8} size={22} bold color={t === "1" ? TPAL.ink : t === "X" ? TPAL.copperDark : TPAL.muted}>
            {t}
          </T>
        ) : null;
      })}
    </g>
  );
}

/** Contacto de un esquema de maniobra, en vertical y de 50 de alto. `nc` es normalmente cerrado; `label` va a la izquierda. */
export function Contacto({ x, y, nc = false, label, color = TPAL.ink, der = false, size = 18 }: { x: number; y: number; nc?: boolean; label?: string; color?: string; der?: boolean; size?: number }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y - 25} V${y - 11} M${x},${y + 25} V${y + 11} L${nc ? x + 11 : x - 12},${y - 13} ${nc ? `M${x},${y - 11} h12` : ""}`} fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      {label && (
        <T x={der ? x + 20 : x - 20} y={y + 6} size={size} bold color={color} anchor={der ? "start" : "end"}>
          {label}
        </T>
      )}
    </g>
  );
}

/** Bobina de relé, contactor o temporizador, con su nombre dentro. Cables de 12 arriba y abajo. */
export function Bobina({ x, y, text, w = 56, color = TPAL.accent, fill = TPAL.accentSoft }: { x: number; y: number; text: string; w?: number; color?: string; fill?: string }) {
  return (
    <g pointerEvents="none">
      <path d={`M${x},${y - 28} V${y + 28}`} stroke={TPAL.ink} strokeWidth={3} strokeLinecap="round" />
      <rect x={x - w / 2} y={y - 16} width={w} height={32} fill={fill} stroke={color} strokeWidth={3} />
      <T x={x} y={y + 7} size={19} bold color={color}>
        {text}
      </T>
    </g>
  );
}

/** Cronograma: una línea por señal; cada valor dura un tramo de `w`. */
export function Crono({ x, y, w, filas, gap = 54, h = 26, size = 19 }: { x: number; y: number; w: number; filas: readonly (readonly [label: string, valores: readonly number[], color: string])[]; gap?: number; h?: number; size?: number }) {
  return (
    <g pointerEvents="none">
      {filas.map(([label, v, color], i) => {
        const base = y + i * gap;
        return (
          <g key={label}>
            <path d={`M${x},${base} H${q(x + w * v.length)}`} stroke={TPAL.steelMid} strokeWidth={1.6} />
            <path d={`M${x},${q(base - h * v[0])} ${v.map((b, k) => `V${q(base - h * b)} H${q(x + w * (k + 1))}`).join(" ")}`} fill="none" stroke={color} strokeWidth={3.6} strokeLinejoin="round" />
            <T x={x - 12} y={base - 3} size={size} bold color={color} anchor="end">
              {label}
            </T>
          </g>
        );
      })}
    </g>
  );
}
