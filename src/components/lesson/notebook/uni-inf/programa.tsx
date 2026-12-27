"use client";

import { CAL } from "../uni-calc/dibujo";
import { MONO, T, pulsable } from "./dibujo";

/**
 * Programas de Python dibujados en la hoja (illi university, Fundamentos de Informática): el código en letra de ancho
 * fijo, para que la sangría se lea bien, con la línea que se ejecuta marcada, trozos en color y fichas que se pulsan.
 * Al lado, la pantalla con lo que escribe el programa.
 */

/** Trozo de una línea: texto normal, texto en color o ficha que se pulsa (con `onPress`). */
export type Pieza = string | { text: string; color: string } | { text: string; label: string; onPress: () => void };
export type Linea = string | readonly Pieza[];

const CLAVES = /\b(def|return|if|elif|else|while|for|in|and|or|not|True|False)\b/;

/** Una línea normal, con las palabras de Python en morado. */
const resalta = (texto: string): Pieza[] =>
  texto.split(/\b(def|return|if|elif|else|while|for|in|and|or|not|True|False)\b/).filter((p) => p !== "").map((p) => (CLAVES.test(p) && /^\w+$/.test(p) ? { text: p, color: CAL.p } : p));

const largo = (p: Pieza) => (typeof p === "string" ? p : p.text).length + (typeof p === "object" && "onPress" in p ? 1 : 0);

export function Programa({ x, y, w, lineas, activa, size = 14, lh = 23, color = CAL.p }: {
  x: number;
  y: number;
  w: number;
  lineas: readonly Linea[];
  /** Líneas marcadas (la que se ejecuta), contando desde 0. */
  activa?: readonly number[];
  size?: number;
  lh?: number;
  /** Color de las fichas. */
  color?: string;
}) {
  const cw = size * 0.56;
  return (
    <g>
      <rect x={x} y={y} width={w} height={lineas.length * lh + 14} rx={8} fill={CAL.card} stroke={CAL.cardBorder} strokeWidth={1.4} />
      {lineas.map((linea, k) => {
        const base = y + 7 + lh * k + lh / 2 + size * 0.35;
        const piezas = typeof linea === "string" ? resalta(linea) : linea;
        return (
          <g key={k}>
            {activa?.includes(k) && (
              <>
                <rect x={x + 3} y={y + 7 + lh * k} width={w - 6} height={lh} rx={5} fill={CAL.fTint} />
                <rect x={x + 3} y={y + 7 + lh * k} width={3} height={lh} fill={CAL.f} />
              </>
            )}
            {piezas.map((p, i) => {
              const col = piezas.slice(0, i).reduce((s, r) => s + largo(r), 0);
              const px = x + 12 + col * cw;
              const texto = typeof p === "string" ? p : p.text;
              const ancho = texto.length * cw;
              const letra = (tx: number, fill: string, bold: boolean) =>
                texto.trim() === "" ? null : (
                  <text x={tx} y={base} fontSize={size} fill={fill} fontWeight={bold ? 700 : undefined} textLength={ancho} lengthAdjust="spacingAndGlyphs" style={{ fontFamily: MONO, whiteSpace: "pre" }}>
                    {texto}
                  </text>
                );
              if (typeof p === "object" && "onPress" in p)
                return (
                  <g key={i} {...pulsable(`${p.label}: ${p.text}`, p.onPress)}>
                    <rect x={px - 1} y={base - size - 1} width={ancho + cw + 2} height={size + 7} rx={5} fill={CAL.pTint} stroke={color} strokeWidth={1.5} />
                    {letra(px + cw / 2, color, true)}
                  </g>
                );
              return <g key={i}>{letra(px, typeof p === "string" ? CAL.ink : p.color, typeof p !== "string")}</g>;
            })}
          </g>
        );
      })}
    </g>
  );
}

/** Pantalla del programa: cada elemento es una línea escrita. */
export function Salida({ x, y, w, lineas, min = 1, titulo = "pantalla", color = CAL.ink, size = 14 }: {
  x: number;
  y: number;
  w: number;
  lineas: readonly string[];
  /** Líneas de alto que se reservan, para que la caja no crezca con los pasos. */
  min?: number;
  titulo?: string;
  color?: string;
  size?: number;
}) {
  const lh = size + 6;
  return (
    <g>
      <T x={x + 2} y={y - 6} size={13} anchor="start" color={CAL.muted}>{titulo}</T>
      <rect x={x} y={y} width={w} height={Math.max(min, lineas.length) * lh + 12} rx={7} fill="#fff" stroke="#94a3b8" strokeWidth={1.4} />
      {lineas.map((l, k) => (
        <text key={k} x={x + 10} y={y + 6 + lh * k + lh / 2 + size * 0.35} fontSize={size} fill={color} style={{ fontFamily: MONO, whiteSpace: "pre" }}>
          {l}
        </text>
      ))}
    </g>
  );
}

/** Cuadrícula de unos y ceros que escriben dos bucles anidados: fila i, columna j. */
export function Rejilla({ x, y, n, lado = 34, valor, hasta = n * n, color = CAL.f, ejes = true }: {
  x: number;
  y: number;
  n: number;
  lado?: number;
  valor: (i: number, j: number) => boolean;
  /** Casillas ya escritas, por orden. */
  hasta?: number;
  color?: string;
  ejes?: boolean;
}) {
  return (
    <g>
      {ejes && Array.from({ length: n }, (_, k) => (
        <g key={k}>
          <T x={x + lado * (k + 0.5)} y={y - 7} size={12.5} color={CAL.muted}>{`j=${k}`}</T>
          <T x={x - 8} y={y + lado * (k + 0.5) + 5} size={12.5} color={CAL.muted} anchor="end">{`i=${k}`}</T>
        </g>
      ))}
      {Array.from({ length: n * n }, (_, k) => {
        const [i, j] = [Math.floor(k / n), k % n];
        const si = valor(i, j);
        const visto = k < hasta;
        return (
          <g key={k}>
            <rect x={x + j * lado} y={y + i * lado} width={lado} height={lado} fill={visto && si ? color : "#fff"} stroke="#94a3b8" strokeWidth={1.2} />
            {visto && <T x={x + lado * (j + 0.5)} y={y + lado * (i + 0.5) + 6} size={lado * 0.5} bold color={si ? "#fff" : CAL.muted}>{si ? "1" : "0"}</T>}
          </g>
        );
      })}
    </g>
  );
}
