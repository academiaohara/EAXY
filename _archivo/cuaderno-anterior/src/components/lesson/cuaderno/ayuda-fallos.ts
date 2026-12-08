"use client";

import { useCallback, useState } from "react";

/**
 * Ayudas progresivas por fallos en el Cuaderno de Matemáticas (análogo a `bench/ayuda-fallos.tsx`):
 * - 1.er fallo: pista específica que diagnostica el error cometido.
 * - 2.º fallo (`FALLOS_GUIA`): además, se enciende una guía visual directamente sobre la hoja.
 * - 3.er fallo (`FALLOS_DESATASCO`): además, aparece el botón «Ver este paso» para desatascar y continuar.
 * En cuanto el paso se resuelve bien, su contador vuelve a cero.
 */
export const FALLOS_GUIA = 2;
export const FALLOS_DESATASCO = 3;

export type NivelAyuda = 0 | 1 | 2 | 3;

export function nivelDeFallos(n: number): NivelAyuda {
  if (n >= FALLOS_DESATASCO) return 3;
  if (n >= FALLOS_GUIA) return 2;
  if (n >= 1) return 1;
  return 0;
}

export function useAyudaFallos() {
  const [fallos, setFallos] = useState<Record<string, number>>({});

  const falla = useCallback((clave: string): number => {
    let siguiente = 1;
    setFallos((prev) => {
      siguiente = (prev[clave] ?? 0) + 1;
      return { ...prev, [clave]: siguiente };
    });
    return siguiente;
  }, []);

  const acierta = useCallback((clave: string) => {
    setFallos((prev) => (prev[clave] ? { ...prev, [clave]: 0 } : prev));
  }, []);

  const reinicia = useCallback(() => setFallos({}), []);

  const de = useCallback((clave: string): number => fallos[clave] ?? 0, [fallos]);

  const nivel = useCallback((clave: string): NivelAyuda => nivelDeFallos(fallos[clave] ?? 0), [fallos]);

  return { de, nivel, falla, acierta, reinicia };
}
