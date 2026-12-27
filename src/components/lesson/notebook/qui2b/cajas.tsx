"use client";

import { C } from "../kit";
import { hsub } from "../svg-sub";

/** Química 2.º Bachillerato · diagramas de cajas de orbitales con un estado por caja.
 *  0 vacía; 1 un electrón ↑; 2 un electrón ↓; 3 par ↑↓. */
export type BoxState = 0 | 1 | 2 | 3;

export const electronsIn = (b: BoxState) => (b === 0 ? 0 : b === 3 ? 2 : 1);

const UP = (bx: number, y: number) => `M${bx},${y + 12} V${y - 12} m-4.5,5.5 l4.5,-5.5 l4.5,5.5`;
const DOWN = (bx: number, y: number) => `M${bx},${y - 12} V${y + 12} m-4.5,-5.5 l4.5,5.5 l4.5,-5.5`;

/** Fila de cajas de un subnivel. Si se pasa `onBox`, cada caja es un botón. */
export function BoxRow({
  x,
  y,
  boxes,
  label,
  color,
  onBox,
  w = 36,
}: {
  x: number;
  y: number;
  boxes: BoxState[];
  label: string;
  color: string;
  onBox?: (i: number) => void;
  w?: number;
}) {
  const x0 = x - (boxes.length * w) / 2;
  return (
    <g>
      {boxes.map((b, i) => {
        const bx = x0 + i * w;
        const content = (
          <>
            <rect x={bx + 1} y={y - 20} width={w - 2} height={40} rx={4} fill={b ? `${color}14` : "#fffef7"} stroke={b ? color : C.ink} strokeWidth={b ? 1.5 : 1.2} />
            {(b === 1 || b === 3) && <path d={UP(bx + (b === 3 ? 12 : w / 2), y)} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}
            {(b === 2 || b === 3) && <path d={DOWN(bx + (b === 3 ? 24 : w / 2), y)} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}
          </>
        );
        if (!onBox) return <g key={i}>{content}</g>;
        const name = b === 0 ? "vacía" : b === 1 ? "un electrón hacia arriba" : b === 2 ? "un electrón hacia abajo" : "dos electrones";
        return (
          <g
            key={i}
            role="button"
            tabIndex={0}
            aria-label={`${label}, caja ${i + 1}: ${name}`}
            style={{ cursor: "pointer" }}
            onClick={() => onBox(i)}
            onKeyDown={(ev) => {
              if (ev.key === "Enter" || ev.key === " ") {
                ev.preventDefault();
                onBox(i);
              }
            }}
          >
            {content}
          </g>
        );
      })}
      <text x={x0 - 10} y={y + 5} textAnchor="end" fontSize={14} fontWeight={600} fill={C.ink}>
        {hsub(label)}
      </text>
    </g>
  );
}
