"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Atomo } from "../fq3/instrumentos";
import { GloboHelio, SalCristal } from "../fq3/materiales";

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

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
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <Atomo x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function GloboHelioSketch({ x, y, w = 34, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <GloboHelio x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function SalCristalSketch({ x, y, w = 38, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <SalCristal x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function OrbitalLobulosSketch({ x, y, w = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <OrbitalLobulosFallback x={x} y={y} w={w} />
      </FiguraTecnica>
    </g>
  );
}

export function ImanHierroSketch({ x, y, w = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <ImanHierroFallback x={x} y={y} w={w} />
      </FiguraTecnica>
    </g>
  );
}
