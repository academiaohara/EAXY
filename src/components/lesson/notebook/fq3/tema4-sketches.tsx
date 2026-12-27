"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { ArbolFinca, Surtidor } from "./industria";
import { CronometroSketch, TierraSketch } from "./tema1-sketches";
import { BalanzaPesasSketch } from "./tema3-sketches";

export { BalanzaPesasSketch, CronometroSketch, TierraSketch };

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function LlamaFuegoFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 52;
  return (
    <g>
      <path
        d={`M${x},${y - 22 * s} C${x + 14 * s},${y - 6 * s} ${x + 18 * s},${y + 12 * s} ${x},${y + 20 * s} C${x - 18 * s},${y + 12 * s} ${x - 14 * s},${y - 6 * s} ${x},${y - 22 * s} Z`}
        fill={`${C.derivative}38`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <path
        d={`M${x},${y - 6 * s} C${x + 7 * s},${y + 2 * s} ${x + 8 * s},${y + 13 * s} ${x},${y + 17 * s} C${x - 8 * s},${y + 13 * s} ${x - 7 * s},${y + 2 * s} ${x},${y - 6 * s} Z`}
        fill={`${C.secant}66`}
        stroke={C.secant}
        strokeWidth={1.2}
      />
    </g>
  );
}

function FabricaChimeneaFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 96;
  return (
    <g>
      <rect x={x - 10 * s} y={y - 34 * s} width={18 * s} height={46 * s} fill={`${C.muted}28`} stroke={C.ink} strokeWidth={1.6} />
      <polygon
        points={`${x - 42 * s},${y + 42 * s} ${x - 42 * s},${y + 8 * s} ${x - 14 * s},${y + 20 * s} ${x - 14 * s},${y + 8 * s} ${x + 16 * s},${y + 20 * s} ${x + 16 * s},${y + 8 * s} ${x + 42 * s},${y + 20 * s} ${x + 42 * s},${y + 42 * s}`}
        fill="#fffef7"
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
      <rect x={x - 32 * s} y={y + 24 * s} width={10 * s} height={10 * s} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.1} />
      <rect x={x - 4 * s} y={y + 24 * s} width={10 * s} height={10 * s} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.1} />
      <rect x={x + 22 * s} y={y + 24 * s} width={10 * s} height={10 * s} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.1} />
    </g>
  );
}

export function ArbolFincaSketch({ x, y, w = 44, h = 52, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <ArbolFinca x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function SurtidorSketch({ x, y, w = 36, h = 46, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Surtidor x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function LlamaFuegoSketch({ x, y, h = 52, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <LlamaFuegoFallback x={x} y={y} h={h} />
    </FiguraTecnica>
  );
}

export function FabricaChimeneaSketch({ x, y, w = 104, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <FabricaChimeneaFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}
