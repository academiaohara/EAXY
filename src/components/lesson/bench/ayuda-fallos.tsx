"use client";

import { useCallback, useState } from "react";
import type { Pt } from "./geometry";

/**
 * Ayudas por fallos en las prácticas de la mesa de dibujo (sistema diédrico). Cada pieza que se arrastra lleva su propio
 * contador de fallos seguidos:
 *  - 1.er fallo: solo el aviso con la explicación;
 *  - desde el 2.º: además, una guía en el dibujo (la línea de referencia, la recta sobre la que va…);
 *  - desde el 3.º: además, el sitio marcado con un círculo.
 * En cuanto la pieza se coloca bien, su contador vuelve a cero y la ayuda desaparece.
 */

export const FALLOS_GUIA = 2;
export const FALLOS_SITIO = 3;
export const COLOR_GUIA = "#e0a400";

export function useFallos() {
  const [fallos, setFallos] = useState<Record<string, number>>({});
  /** Anota un fallo de la pieza `k` y devuelve cuántos lleva seguidos. */
  const falla = useCallback(
    (k: string): number => {
      const n = (fallos[k] ?? 0) + 1;
      setFallos((s) => ({ ...s, [k]: n }));
      return n;
    },
    [fallos],
  );
  const acierta = useCallback((k: string) => setFallos((s) => (s[k] ? { ...s, [k]: 0 } : s)), []);
  const reinicia = useCallback(() => setFallos({}), []);
  const de = useCallback((k: string) => fallos[k] ?? 0, [fallos]);
  return { de, falla, acierta, reinicia };
}

/** Añade al aviso de un fallo la ayuda que se acaba de encender en el dibujo. */
export function conAyuda(aviso: string, n: number, hayGuia = true): string {
  if (n >= FALLOS_SITIO) return `${aviso} Te marco el sitio en el dibujo.`;
  if (n >= FALLOS_GUIA && hayGuia) return `${aviso} Te marco una guía en el dibujo.`;
  return aviso;
}

/** Guía de una pieza: líneas por las que va y, tras más fallos, su sitio. */
export function GuiaFallo({ n, lineas = [], sitio, testid }: { n: number; lineas?: [Pt, Pt][]; sitio?: Pt; testid: string }) {
  if (n < FALLOS_GUIA) return null;
  return (
    <g data-testid={testid} data-nivel={n >= FALLOS_SITIO ? "sitio" : "guia"} pointerEvents="none">
      {lineas.map(([a, b], i) => (
        <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={COLOR_GUIA} strokeWidth="7" strokeLinecap="round" opacity="0.35" />
      ))}
      {n >= FALLOS_SITIO && sitio ? (
        <g>
          <circle cx={sitio[0]} cy={sitio[1]} r="12" fill="none" stroke={COLOR_GUIA} strokeWidth="3" opacity="0.9" />
          <circle cx={sitio[0]} cy={sitio[1]} r="12" fill="none" stroke={COLOR_GUIA} strokeWidth="2" opacity="0.6">
            <animate attributeName="r" values="12;20;12" dur="1.6s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0;0.6" dur="1.6s" repeatCount="indefinite" />
          </circle>
        </g>
      ) : null}
    </g>
  );
}

/** Línea de referencia (perpendicular a la L.T.) que pasa por `x`, de arriba abajo de la hoja. */
export const referencia = (x: number, y0 = 56, y1 = 352): [Pt, Pt] => [[x, y0], [x, y1]];
