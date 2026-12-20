"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";

/** PNG reutilizados (< 150 KB, estilo libreta) y encargos pendientes del tema 4 de 4.º ESO. */
export const SAL_CRISTAL_SRC = "/lesson/notebook/atomo-fq3/sal-cristal.png";
export const BALANZA_PESAS_SRC = "/lesson/notebook/algebra-2eso/balanza-pesas.png";
export const ATOMO_SRC = "/lesson/notebook/trabajo-cientifico-fq3/atomo.png";

export const CLAVO_OXIDADO_SRC = "/lesson/notebook/formulacion-fq4/clavo-oxidado.png";
export const MATRAZ_ACIDO_SRC = "/lesson/notebook/formulacion-fq4/matraz-acido.png";
export const CONCHA_CALIZA_SRC = "/lesson/notebook/formulacion-fq4/concha-caliza.png";

export const TEMA4_FQ4_READY_SRCS = [
  SAL_CRISTAL_SRC,
  BALANZA_PESAS_SRC,
  ATOMO_SRC,
] as const;

export const TEMA4_FQ4_PENDING_SRCS = [
  CLAVO_OXIDADO_SRC,
  MATRAZ_ACIDO_SRC,
  CONCHA_CALIZA_SRC,
] as const;

export const TEMA4_FQ4_SKETCH_SRCS = [...TEMA4_FQ4_READY_SRCS, ...TEMA4_FQ4_PENDING_SRCS] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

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

function BalanzaPesasFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 52;
  return (
    <g>
      <path d={`M${r2(x - 13 * s)},${r2(y + 16 * s)} H${r2(x + 13 * s)} L${r2(x + 6 * s)},${r2(y + 10 * s)} H${r2(x - 6 * s)} Z`} fill={`${C.secant}40`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <line x1={x} y1={r2(y - 11 * s)} x2={x} y2={r2(y + 10 * s)} stroke={C.ink} strokeWidth={1.7} />
      <line x1={r2(x - 18 * s)} y1={r2(y - 9 * s)} x2={r2(x + 18 * s)} y2={r2(y - 9 * s)} stroke={C.ink} strokeWidth={1.7} strokeLinecap="round" />
      <path d={`M${r2(x - 18 * s)},${r2(y - 9 * s)} L${r2(x - 23 * s)},${r2(y + 5 * s)} H${r2(x - 13 * s)} Z`} fill="none" stroke={C.ink} strokeWidth={1.2} />
      <path d={`M${r2(x + 18 * s)},${r2(y - 9 * s)} L${r2(x + 13 * s)},${r2(y + 5 * s)} H${r2(x + 23 * s)} Z`} fill="none" stroke={C.ink} strokeWidth={1.2} />
      <rect x={r2(x - 22 * s)} y={r2(y + 5 * s)} width={r2(8 * s)} height={r2(4 * s)} rx={1} fill={`${C.curve}45`} stroke={C.ink} strokeWidth={1.2} />
      <rect x={r2(x + 14 * s)} y={r2(y + 5 * s)} width={r2(8 * s)} height={r2(4 * s)} rx={1} fill={`${C.derivative}45`} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

function AtomoFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const rx = r2(w * 0.42);
  const ry = r2(w * 0.16);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(30 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(-30 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(90 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <circle cx={x} cy={y} r={r2(w * 0.1)} fill={C.derivative} stroke={C.ink} strokeWidth={1.2} />
      <circle cx={r2(x + rx * 0.72)} cy={r2(y - ry * 0.65)} r={2.3} fill={C.curve} />
    </g>
  );
}

function ClavoOxidadoFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 44;
  return (
    <g transform={`rotate(-28 ${x} ${y})`}>
      <rect x={r2(x - 16 * s)} y={r2(y - 6 * s)} width={r2(4 * s)} height={r2(12 * s)} rx={1.5} fill={`${C.muted}45`} stroke={C.ink} strokeWidth={1.4} />
      <path
        d={`M${r2(x - 12 * s)},${r2(y - 2.5 * s)} H${r2(x + 10 * s)} L${r2(x + 18 * s)},${y} L${r2(x + 10 * s)},${r2(y + 2.5 * s)} H${r2(x - 12 * s)} Z`}
        fill={`${C.muted}35`}
        stroke={C.ink}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      <circle cx={r2(x - 3 * s)} cy={r2(y - 1 * s)} r={r2(2.6 * s)} fill={C.derivative} fillOpacity={0.65} />
      <circle cx={r2(x + 5 * s)} cy={r2(y + 1 * s)} r={r2(2.2 * s)} fill={C.derivative} fillOpacity={0.65} />
    </g>
  );
}

function MatrazAcidoFallback({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const s = w / 36;
  const sh = h / 42;
  return (
    <g>
      <path
        d={`M${r2(x - 5 * s)},${r2(y - 15 * sh)} V${r2(y - 4 * sh)} L${r2(x - 14 * s)},${r2(y + 15 * sh)} H${r2(x + 14 * s)} L${r2(x + 5 * s)},${r2(y - 4 * sh)} V${r2(y - 15 * sh)}`}
        fill="#fffef7"
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path d={`M${r2(x - 11 * s)},${r2(y + 6 * sh)} H${r2(x + 11 * s)} L${r2(x + 14 * s)},${r2(y + 15 * sh)} H${r2(x - 14 * s)} Z`} fill={`${C.derivative}38`} />
      <rect x={r2(x + 2 * s)} y={r2(y - 17 * sh)} width={r2(3.5 * s)} height={r2(13 * sh)} rx={1} transform={`rotate(14 ${x} ${y})`} fill={`${C.secant}70`} stroke={C.ink} strokeWidth={1} />
    </g>
  );
}

function ConchaCalizaFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 42;
  return (
    <g>
      <path
        d={`M${r2(x - 14 * s)},${r2(y + 4 * s)} Q${r2(x - 15 * s)},${r2(y - 12 * s)} ${x},${r2(y - 12 * s)} Q${r2(x + 15 * s)},${r2(y - 12 * s)} ${r2(x + 14 * s)},${r2(y + 4 * s)} L${r2(x + 6 * s)},${r2(y + 12 * s)} H${r2(x - 6 * s)} Z`}
        fill={`${C.secant}28`}
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <line x1={x} y1={r2(y - 11 * s)} x2={x} y2={r2(y + 11 * s)} stroke={C.ink} strokeOpacity={0.5} strokeWidth={1.1} />
      <line x1={r2(x - 8 * s)} y1={r2(y - 8 * s)} x2={r2(x - 3 * s)} y2={r2(y + 11 * s)} stroke={C.ink} strokeOpacity={0.5} strokeWidth={1.1} />
      <line x1={r2(x + 8 * s)} y1={r2(y - 8 * s)} x2={r2(x + 3 * s)} y2={r2(y + 11 * s)} stroke={C.ink} strokeOpacity={0.5} strokeWidth={1.1} />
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

export function BalanzaPesasSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={BALANZA_PESAS_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<BalanzaPesasFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function AtomoSketch({ x, y, w = 36, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={ATOMO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<AtomoFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function ClavoOxidadoSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={CLAVO_OXIDADO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<ClavoOxidadoFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function MatrazAcidoSketch({ x, y, w = 34, h = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={MATRAZ_ACIDO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<MatrazAcidoFallback x={x} y={y} w={w} h={h} />} />
    </g>
  );
}

export function ConchaCalizaSketch({ x, y, w = 38, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={CONCHA_CALIZA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<ConchaCalizaFallback x={x} y={y} w={w} />} />
    </g>
  );
}
