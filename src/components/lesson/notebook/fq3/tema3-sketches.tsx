"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { BalanzaPesas } from "./materiales";
import { GloboHelioSketch, SalCristalSketch } from "./tema2-sketches";

export { GloboHelioSketch, SalCristalSketch };

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function GotaAguaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 40;
  return (
    <g>
      <path
        d={`M${x},${y - 16 * s} C${x + 10 * s},${y - 2 * s} ${x + 13 * s},${y + 6 * s} ${x + 12 * s},${y + 11 * s} A${12 * s},${11 * s} 0 1 1 ${x - 12 * s},${y + 11 * s} C${x - 13 * s},${y + 6 * s} ${x - 10 * s},${y - 2 * s} ${x},${y - 16 * s} Z`}
        fill={`${C.curve}26`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path d={`M${x - 6 * s},${y + 5 * s} A${6 * s},${7 * s} 0 0 0 ${x - 2 * s},${y + 15 * s}`} fill="none" stroke="#fffef7" strokeWidth={1.8} strokeLinecap="round" />
    </g>
  );
}

function CableCobreFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 56;
  return (
    <g>
      <path d={`M${x - 22 * s},${y + 4 * s} C${x - 10 * s},${y - 14 * s} ${x + 8 * s},${y + 14 * s} ${x + 14 * s},${y - 2 * s}`} fill="none" stroke={C.derivative} strokeWidth={4.5 * s} strokeLinecap="round" />
      <path d={`M${x - 22 * s},${y + 4 * s} C${x - 10 * s},${y - 14 * s} ${x + 8 * s},${y + 14 * s} ${x + 14 * s},${y - 2 * s}`} fill="none" stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" />
      <line x1={x + 14 * s} y1={y - 2 * s} x2={x + 23 * s} y2={y - 6 * s} stroke={C.secant} strokeWidth={2.2 * s} strokeLinecap="round" />
      <line x1={x + 14 * s} y1={y - 2 * s} x2={x + 24 * s} y2={y} stroke={C.secant} strokeWidth={2.2 * s} strokeLinecap="round" />
      <line x1={x + 14 * s} y1={y - 2 * s} x2={x + 22 * s} y2={y + 6 * s} stroke={C.secant} strokeWidth={2.2 * s} strokeLinecap="round" />
    </g>
  );
}

function MatrazEtiquetaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 44;
  return (
    <g>
      <path
        d={`M${x - 5 * s},${y - 16 * s} H${x + 5 * s} V${y - 6 * s} L${x + 14 * s},${y + 12 * s} Q${x + 15 * s},${y + 16 * s} ${x + 10 * s},${y + 16 * s} H${x - 10 * s} Q${x - 15 * s},${y + 16 * s} ${x - 14 * s},${y + 12 * s} L${x - 5 * s},${y - 6 * s} Z`}
        fill="#fffef7"
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d={`M${x - 9 * s},${y + 4 * s} H${x + 9 * s} L${x + 13 * s},${y + 12 * s} Q${x + 13 * s},${y + 15 * s} ${x + 9 * s},${y + 15 * s} H${x - 9 * s} Q${x - 13 * s},${y + 15 * s} ${x - 13 * s},${y + 12 * s} Z`}
        fill={`${C.curve}24`}
      />
      <rect x={x - 7 * s} y={y + 4 * s} width={14 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.secant} strokeWidth={1.2} />
    </g>
  );
}

export function BalanzaPesasSketch({ x, y, w = 56, h = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function GotaAguaSketch({ x, y, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <GotaAguaFallback x={x} y={y} h={h} />
    </FiguraTecnica>
  );
}

export function CableCobreSketch({ x, y, w = 54, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CableCobreFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}

export function MatrazEtiquetaSketch({ x, y, h = 44, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <MatrazEtiquetaFallback x={x} y={y} h={h} />
    </FiguraTecnica>
  );
}
