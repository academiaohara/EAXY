"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";

/** PNG reutilizados (< 150 KB, estilo libreta) y encargos pendientes del tema 2 de 4.º ESO. */
export const ATOMO_SRC = "/lesson/notebook/trabajo-cientifico-fq3/atomo.png";
export const GLOBO_HELIO_SRC = "/lesson/notebook/atomo-fq3/globo-helio.png";
export const SAL_CRISTAL_SRC = "/lesson/notebook/atomo-fq3/sal-cristal.png";

export const ORBITAL_LOBULOS_SRC = "/lesson/notebook/atomo-fq4/orbital-lobulos.png";
export const IMAN_HIERRO_SRC = "/lesson/notebook/atomo-fq4/iman-hierro.png";

export const TEMA2_FQ4_READY_SRCS = [
  ATOMO_SRC,
  GLOBO_HELIO_SRC,
  SAL_CRISTAL_SRC,
] as const;

export const TEMA2_FQ4_PENDING_SRCS = [
  ORBITAL_LOBULOS_SRC,
  IMAN_HIERRO_SRC,
] as const;

export const TEMA2_FQ4_SKETCH_SRCS = [...TEMA2_FQ4_READY_SRCS, ...TEMA2_FQ4_PENDING_SRCS] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

function AtomoFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const rx = r2(w * 0.42);
  const ry = r2(w * 0.16);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(30 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(-30 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(90 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <circle cx={x} cy={y} r={r2(w * 0.1)} fill={C.derivative} stroke={C.ink} strokeWidth={1.2} />
      <circle cx={r2(x + rx * 0.72)} cy={r2(y - ry * 0.65)} r={2.5} fill={C.curve} />
      <circle cx={r2(x - rx * 0.72)} cy={r2(y + ry * 0.65)} r={2.5} fill={C.curve} />
    </g>
  );
}

function GloboHelioFallback({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const rx = r2(w * 0.36);
  const ry = r2(h * 0.32);
  const cy = r2(y - h * 0.14);
  return (
    <g>
      <ellipse cx={x} cy={cy} rx={rx} ry={ry} fill={`${C.curve}30`} stroke={C.ink} strokeWidth={1.5} />
      <polygon points={`${x},${r2(cy + ry)} ${r2(x - 3)},${r2(cy + ry + 5)} ${r2(x + 3)},${r2(cy + ry + 5)}`} fill={C.curve} stroke={C.ink} strokeWidth={1.1} />
      <path d={`M${x},${r2(cy + ry + 5)} q4,6 -2,12 t2,11`} fill="none" stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" />
    </g>
  );
}

function SalCristalFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 44;
  return (
    <g>
      <polygon
        points={`${r2(x - 14 * s)},${r2(y - 2 * s)} ${r2(x - 4 * s)},${r2(y - 9 * s)} ${r2(x + 6 * s)},${r2(y - 2 * s)} ${r2(x - 4 * s)},${r2(y + 5 * s)}`}
        fill={`${C.curve}30`}
        stroke={C.ink}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <polygon
        points={`${r2(x - 14 * s)},${r2(y - 2 * s)} ${r2(x - 4 * s)},${r2(y + 5 * s)} ${r2(x - 4 * s)},${r2(y + 15 * s)} ${r2(x - 14 * s)},${r2(y + 8 * s)}`}
        fill={`${C.secant}24`}
        stroke={C.ink}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <polygon
        points={`${r2(x + 6 * s)},${r2(y - 2 * s)} ${r2(x - 4 * s)},${r2(y + 5 * s)} ${r2(x - 4 * s)},${r2(y + 15 * s)} ${r2(x + 6 * s)},${r2(y + 8 * s)}`}
        fill={`${C.curve}16`}
        stroke={C.ink}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <rect x={r2(x + 5 * s)} y={r2(y + 3 * s)} width={r2(10 * s)} height={r2(10 * s)} rx={1.5} fill={`${C.tangent}30`} stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

function OrbitalLobulosFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 52;
  return (
    <g>
      <circle cx={r2(x - 12 * s)} cy={y} r={r2(9 * s)} fill={`${C.curve}28`} stroke={C.ink} strokeWidth={1.5} />
      <ellipse cx={r2(x + 12 * s)} cy={r2(y - 7 * s)} rx={r2(6.5 * s)} ry={r2(8.5 * s)} fill={`${C.derivative}28`} stroke={C.ink} strokeWidth={1.5} />
      <ellipse cx={r2(x + 12 * s)} cy={r2(y + 8 * s)} rx={r2(6.5 * s)} ry={r2(8.5 * s)} fill={`${C.secant}28`} stroke={C.ink} strokeWidth={1.5} />
      <circle cx={r2(x + 12 * s)} cy={y} r={2} fill={C.ink} />
    </g>
  );
}

function ImanHierroFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 44;
  return (
    <g>
      <path
        d={`M${r2(x - 10 * s)},${r2(y - 12 * s)} V${r2(y + 2 * s)} A${r2(10 * s)},${r2(10 * s)} 0 0,0 ${r2(x + 10 * s)},${r2(y + 2 * s)} V${r2(y - 12 * s)}`}
        fill="none"
        stroke={C.derivative}
        strokeWidth={r2(6 * s)}
        strokeLinecap="butt"
      />
      <path
        d={`M${r2(x - 13 * s)},${r2(y - 12 * s)} V${r2(y + 2 * s)} A${r2(13 * s)},${r2(13 * s)} 0 0,0 ${r2(x + 13 * s)},${r2(y + 2 * s)} V${r2(y - 12 * s)}`}
        fill="none"
        stroke={C.ink}
        strokeWidth={1.4}
      />
      <rect x={r2(x - 13 * s)} y={r2(y - 14 * s)} width={r2(6 * s)} height={r2(5 * s)} fill="#fffef7" stroke={C.ink} strokeWidth={1.2} />
      <rect x={r2(x + 7 * s)} y={r2(y - 14 * s)} width={r2(6 * s)} height={r2(5 * s)} fill={`${C.curve}40`} stroke={C.ink} strokeWidth={1.2} />
      <circle cx={r2(x - 11 * s)} cy={r2(y - 18 * s)} r={1.6} fill={C.ink} />
      <circle cx={r2(x + 10 * s)} cy={r2(y - 19 * s)} r={1.6} fill={C.ink} />
    </g>
  );
}

export function AtomoSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={ATOMO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<AtomoFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function GloboHelioSketch({ x, y, w = 34, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={GLOBO_HELIO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<GloboHelioFallback x={x} y={y} w={w} h={h} />} />
    </g>
  );
}

export function SalCristalSketch({ x, y, w = 38, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={SAL_CRISTAL_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<SalCristalFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function OrbitalLobulosSketch({ x, y, w = 48, h = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={ORBITAL_LOBULOS_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<OrbitalLobulosFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function ImanHierroSketch({ x, y, w = 40, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={IMAN_HIERRO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<ImanHierroFallback x={x} y={y} w={w} />} />
    </g>
  );
}
