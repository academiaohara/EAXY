"use client";

import { IecInductor, PAL } from "../../uni-me/tema1-primitivas";
import type { ExerciseFigure } from "../ExerciseSheet";
import { Frame, type Slot, SlotLines, wire } from "./trafos-apuntes-figuras";

/** Una reactancia en serie de la cadena (síncrona, transformador, línea o red) con sus rótulos encima. */
export type Tramo = { slots: Slot[]; color?: string };

/**
 * Circuito equivalente por fase de los problemas de Generadores I: la fuerza electromotriz E₀ a la izquierda, las
 * reactancias en serie y, a la derecha, los bornes de la red. Entre tramos se marca la tensión de cada punto (bornes del
 * alternador, del transformador…), como en los apuntes. Los rótulos siguen la regla de los de Transformadores: dato en
 * negro, lo pedido en rojo y, desde el paso `at`, el resultado en verde.
 */
export function cadena(spec: {
  label: string;
  title?: Slot[];
  /** Rótulo encima de la fuente: «Generador», «Máquina»… */
  source?: string;
  e0: Slot[];
  tramos: Tramo[];
  /** Tensión en cada punto tras cada tramo; el último es el de la red. */
  nodes: Slot[][];
  current?: Slot[];
  red?: Slot[];
}): ExerciseFigure {
  function Cadena({ beat }: { beat: number }) {
    const top = 118;
    const bottom = 222;
    const mid = (top + bottom) / 2;
    const sx = 62;
    const start = 96;
    const end = 404;
    const span = (end - start) / spec.tramos.length;
    const center = (k: number) => start + span * (k + 0.5);
    const node = (k: number) => (k === spec.tramos.length - 1 ? end : start + span * (k + 1));
    return (
      <Frame label={spec.label}>
        <SlotLines x={240} y={24} slots={spec.title} beat={beat} />
        <g {...wire}>
          <line x1={sx} y1={top} x2={sx} y2={mid - 18} />
          <line x1={sx} y1={mid + 18} x2={sx} y2={bottom} />
          <line x1={sx} y1={top} x2={end} y2={top} />
          <line x1={sx} y1={bottom} x2={end} y2={bottom} />
        </g>
        <circle cx={sx} cy={mid} r={18} fill="#ffffff" stroke={PAL.primary} strokeWidth={2} />
        <text x={sx} y={mid - 3} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.primary}>
          +
        </text>
        <text x={sx} y={mid + 12} textAnchor="middle" fontSize={13} fontWeight={700} fill={PAL.primary}>
          −
        </text>
        <text x={sx} y={top - 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.ink}>
          {spec.source ?? "Generador"}
        </text>
        <SlotLines x={sx - 4} y={bottom + 26} slots={spec.e0} beat={beat} anchor="start" />
        {spec.tramos.map((tramo, k) => (
          <g key={k}>
            <rect x={center(k) - 24} y={top - 8} width={48} height={16} fill="#ffffff" stroke="none" />
            <IecInductor cx={center(k)} cy={top} color={tramo.color ?? (k === 0 ? PAL.primary : PAL.secondary)} length={42} />
            <SlotLines x={center(k)} y={top - 18} slots={tramo.slots} beat={beat} up />
          </g>
        ))}
        {spec.nodes.map((slots, k) => {
          const x = node(k);
          const last = k === spec.nodes.length - 1;
          return (
            <g key={k}>
              <circle cx={x} cy={top} r={last ? 4 : 3} fill={last ? "#ffffff" : PAL.ink} stroke={PAL.ink} strokeWidth={1.6} />
              {last && <circle cx={x} cy={bottom} r={4} fill="#ffffff" stroke={PAL.ink} strokeWidth={1.6} />}
              <text x={x - 8} y={top + 20} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.muted}>
                +
              </text>
              <text x={x - 8} y={bottom - 8} textAnchor="middle" fontSize={12} fontWeight={700} fill={PAL.muted}>
                −
              </text>
              <SlotLines x={last ? x - 14 : x - 8} y={mid - 4} slots={slots} beat={beat} anchor={last ? "end" : "middle"} />
            </g>
          );
        })}
        <SlotLines x={250} y={bottom + 26} slots={spec.current} beat={beat} />
        <SlotLines x={end} y={bottom + 26} slots={spec.red} beat={beat} anchor="end" />
      </Frame>
    );
  }
  return Cadena;
}
