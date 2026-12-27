"use client";

import { Chip } from "../tec3/hoja";
import { Caption, type SpecStatus } from "../tec3/piezas";

/** Fila de fichas de 206 px con su rótulo: una opción activa de varias. */
export function Fila({ y, title, options, active, name, onPick, x = 256, w = 206 }: { y: number; title: string; options: readonly string[]; active: number; name: string; onPick: (k: number) => void; x?: number; w?: number }) {
  const each = (w - 4 * (options.length - 1)) / options.length;
  return (
    <g>
      <Caption x={x} y={y} text={title} />
      {options.map((o, k) => (
        <Chip key={o} x={x + k * (each + 4)} y={y + 6} w={each} text={o} label={`${name}: ${o}`} active={active === k} onPress={() => onPick(k)} />
      ))}
    </g>
  );
}

/** Marca de una fila del pliego: sin probar, cumple o no cumple. */
export const mark = (tested: boolean, good: boolean): SpecStatus => (!tested ? "pending" : good ? "ok" : "fail");
