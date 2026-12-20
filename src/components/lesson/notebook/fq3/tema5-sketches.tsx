"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";
import { SAL_CRISTAL_SRC, SalCristalSketch } from "./tema2-sketches";
import { BALANZA_PESAS_SRC, BalanzaPesasSketch } from "./tema3-sketches";

export { BALANZA_PESAS_SRC, BalanzaPesasSketch, SAL_CRISTAL_SRC, SalCristalSketch };

export const EMBUDO_FILTRO_SRC = "/lesson/notebook/disoluciones-fq3/embudo-filtro.png";
export const IMAN_HERRADURA_SRC = "/lesson/notebook/disoluciones-fq3/iman-herradura.png";

export const TEMA5_READY_SKETCH_SRCS = [SAL_CRISTAL_SRC, BALANZA_PESAS_SRC] as const;

export const TEMA5_SKETCH_SRCS = [
  SAL_CRISTAL_SRC,
  BALANZA_PESAS_SRC,
  EMBUDO_FILTRO_SRC,
  IMAN_HERRADURA_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function EmbudoFiltroFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 72;
  return (
    <g pointerEvents="none">
      {/* Papel de filtro doblado sobresaliendo arriba */}
      <path
        d={`M${x - 18 * s},${y - 16 * s} L${x - 8 * s},${y - 28 * s} L${x + 2 * s},${y - 22 * s} L${x + 12 * s},${y - 28 * s} L${x + 18 * s},${y - 16 * s}`}
        fill="#fffef7"
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {/* Cono del embudo */}
      <polygon
        points={`${x - 22 * s},${y - 16 * s} ${x + 22 * s},${y - 16 * s} ${x + 4 * s},${y + 8 * s} ${x - 4 * s},${y + 8 * s}`}
        fill={`${C.curve}16`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      {/* Tallo del embudo */}
      <rect
        x={x - 3.5 * s}
        y={y + 8 * s}
        width={7 * s}
        height={16 * s}
        fill={`${C.curve}22`}
        stroke={C.ink}
        strokeWidth={1.5}
      />
      {/* Gota de filtrado cayendo */}
      <path
        d={`M${x},${y + 27 * s} C${x + 4.5 * s},${y + 32 * s} ${x + 4.5 * s},${y + 36 * s} ${x},${y + 36 * s} C${x - 4.5 * s},${y + 36 * s} ${x - 4.5 * s},${y + 32 * s} ${x},${y + 27 * s} Z`}
        fill={`${C.curve}88`}
        stroke={C.curve}
        strokeWidth={1.2}
      />
    </g>
  );
}

function ImanHerraduraFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 68;
  return (
    <g pointerEvents="none">
      {/* Arco rojo en U */}
      <path
        d={`M${x - 16 * s},${y + 6 * s} V${y - 6 * s} A${16 * s},${16 * s} 0 0 1 ${x + 16 * s},${y - 6 * s} V${y + 6 * s} H${x + 8 * s} V${y - 6 * s} A${8 * s},${8 * s} 0 0 0 ${x - 8 * s},${y - 6 * s} V${y + 6 * s} Z`}
        fill={`${C.derivative}55`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      {/* Puntas metálicas grises */}
      <rect x={x - 16 * s} y={y + 6 * s} width={8 * s} height={11 * s} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.4} />
      <rect x={x + 8 * s} y={y + 6 * s} width={8 * s} height={11 * s} fill={`${C.muted}44`} stroke={C.ink} strokeWidth={1.4} />
      {/* Pequeñas rayitas de atracción y limaduras */}
      <line x1={x - 12 * s} y1={y + 21 * s} x2={x - 12 * s} y2={y + 25 * s} stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={x + 12 * s} y1={y + 21 * s} x2={x + 12 * s} y2={y + 25 * s} stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={x - 16 * s} y1={y + 27 * s} x2={x - 9 * s} y2={y + 29 * s} stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
      <line x1={x + 9 * s} y1={y + 29 * s} x2={x + 16 * s} y2={y + 27 * s} stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

export function EmbudoFiltroSketch({ x, y, w = 64, h = 72, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={EMBUDO_FILTRO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<EmbudoFiltroFallback x={x} y={y} h={h} />} />;
}

export function ImanHerraduraSketch({ x, y, w = 68, h = 68, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={IMAN_HERRADURA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<ImanHerraduraFallback x={x} y={y} w={w} />} />;
}
