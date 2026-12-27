"use client";

import { DibujoCotas, type HojaCotas } from "./acotar";
import { CAL } from "../uni-calc/dibujo";
import type { CotaDe } from "./vistas";

/** Lámina que se va acotando: cada grupo de cotas entra en su paso y el último sale resaltado. */
export function PorPasos({ d, grupos, beat, label, rojas = [] }: {
  d: HojaCotas; grupos: readonly (readonly CotaDe[])[]; beat: number; label: string; /** Pasos cuyas cotas están mal. */ rojas?: readonly number[];
}) {
  const hasta = Math.min(beat, grupos.length - 1);
  const vistos = grupos.slice(0, hasta + 1);
  return (
    <DibujoCotas d={d} label={label} cotas={vistos.flat()} colores={vistos.flatMap((g, k) => g.map(() => (rojas.includes(k) ? CAL.bad : k === hasta ? CAL.p : undefined)))} />
  );
}
