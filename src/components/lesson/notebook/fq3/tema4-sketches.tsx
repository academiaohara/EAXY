"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";
import { CRONOMETRO_SRC, CronometroSketch, TIERRA_SRC, TierraSketch } from "./tema1-sketches";
import { BALANZA_PESAS_SRC, BalanzaPesasSketch } from "./tema3-sketches";

export { BALANZA_PESAS_SRC, BalanzaPesasSketch, CRONOMETRO_SRC, CronometroSketch, TIERRA_SRC, TierraSketch };

export const ARBOL_FINCA_SRC = "/lesson/notebook/ecuaciones-2eso/arbol-finca.png";
export const SURTIDOR_SRC = "/lesson/notebook/proporcionalidad-2eso/surtidor.png";
export const LLAMA_FUEGO_SRC = "/lesson/notebook/reaccion-fq3/llama-fuego.png";
export const FABRICA_CHIMENEA_SRC = "/lesson/notebook/reaccion-fq3/fabrica-chimenea.png";

export const TEMA4_READY_SKETCH_SRCS = [
  CRONOMETRO_SRC,
  TIERRA_SRC,
  BALANZA_PESAS_SRC,
  ARBOL_FINCA_SRC,
  SURTIDOR_SRC,
] as const;

export const TEMA4_SKETCH_SRCS = [
  CRONOMETRO_SRC,
  TIERRA_SRC,
  BALANZA_PESAS_SRC,
  ARBOL_FINCA_SRC,
  SURTIDOR_SRC,
  LLAMA_FUEGO_SRC,
  FABRICA_CHIMENEA_SRC,
] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function ArbolFincaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 48;
  return (
    <g>
      <rect x={x - 4 * s} y={y + 4 * s} width={8 * s} height={18 * s} rx={2} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x} cy={y - 8 * s} r={12 * s} fill={`${C.tangent}28`} stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x - 9 * s} cy={y - 1 * s} r={9 * s} fill={`${C.tangent}24`} stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x + 9 * s} cy={y - 1 * s} r={9 * s} fill={`${C.tangent}24`} stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

function SurtidorFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 46;
  return (
    <g>
      <rect x={x - 11 * s} y={y - 18 * s} width={20 * s} height={34 * s} rx={4 * s} fill={`${C.curve}20`} stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 7 * s} y={y - 13 * s} width={12 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.ink} strokeWidth={1.2} />
      <path d={`M${x + 9 * s},${y - 8 * s} C${x + 17 * s},${y - 8 * s} ${x + 17 * s},${y + 12 * s} ${x + 9 * s},${y + 12 * s}`} fill="none" stroke={C.ink} strokeWidth={1.5} strokeLinecap="round" />
      <line x1={x - 14 * s} y1={y + 16 * s} x2={x + 12 * s} y2={y + 16 * s} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
    </g>
  );
}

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
  return <Sketch src={ARBOL_FINCA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<ArbolFincaFallback x={x} y={y} h={h} />} />;
}

export function SurtidorSketch({ x, y, w = 36, h = 46, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={SURTIDOR_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<SurtidorFallback x={x} y={y} h={h} />} />;
}

export function LlamaFuegoSketch({ x, y, w = 44, h = 52, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={LLAMA_FUEGO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<LlamaFuegoFallback x={x} y={y} h={h} />} />;
}

export function FabricaChimeneaSketch({ x, y, w = 104, h = 104, opacity = 1, rotate = 0 }: SketchProps) {
  return <Sketch src={FABRICA_CHIMENEA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<FabricaChimeneaFallback x={x} y={y} w={w} />} />;
}
