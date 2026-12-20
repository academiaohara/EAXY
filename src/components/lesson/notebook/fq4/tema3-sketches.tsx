"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";

/** PNG reutilizados (< 150 KB, estilo libreta) y encargos pendientes del tema 3 de 4.º ESO. */
export const SAL_CRISTAL_SRC = "/lesson/notebook/atomo-fq3/sal-cristal.png";
export const ATOMO_SRC = "/lesson/notebook/trabajo-cientifico-fq3/atomo.png";
export const TAZA_CAFE_SRC = "/lesson/notebook/sistemas-2eso/taza-cafe.png";

export const CABLE_COBRE_SRC = "/lesson/notebook/enlace-fq4/cable-cobre.png";
export const MARTILLO_CRISTAL_SRC = "/lesson/notebook/enlace-fq4/martillo-cristal.png";
export const HIELO_FLOTANDO_SRC = "/lesson/notebook/enlace-fq4/hielo-flotando.png";

export const TEMA3_FQ4_READY_SRCS = [
  SAL_CRISTAL_SRC,
  ATOMO_SRC,
  TAZA_CAFE_SRC,
] as const;

export const TEMA3_FQ4_PENDING_SRCS = [
  CABLE_COBRE_SRC,
  MARTILLO_CRISTAL_SRC,
  HIELO_FLOTANDO_SRC,
] as const;

export const TEMA3_FQ4_SKETCH_SRCS = [...TEMA3_FQ4_READY_SRCS, ...TEMA3_FQ4_PENDING_SRCS] as const;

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

function AtomoFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const rx = r2(w * 0.42);
  const ry = r2(w * 0.16);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(30 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(-30 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <ellipse cx={x} cy={y} rx={rx} ry={ry} transform={`rotate(90 ${x} ${y})`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <circle cx={x} cy={y} r={r2(w * 0.1)} fill={C.derivative} stroke={C.ink} strokeWidth={1.2} />
      <circle cx={r2(x + rx * 0.72)} cy={r2(y - ry * 0.65)} r={2.4} fill={C.curve} />
    </g>
  );
}

function TazaCafeFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 40;
  return (
    <g>
      <path d={`M${r2(x - 7 * s)},${r2(y - 10 * s)} q-2,-5 1,-9`} fill="none" stroke={C.muted} strokeWidth={1.3} strokeLinecap="round" />
      <path d={`M${r2(x + 1 * s)},${r2(y - 11 * s)} q2,-5 -1,-9`} fill="none" stroke={C.muted} strokeWidth={1.3} strokeLinecap="round" />
      <path
        d={`M${r2(x - 11 * s)},${r2(y - 5 * s)} h${r2(18 * s)} v${r2(13 * s)} q0,${r2(6 * s)} ${r2(-9 * s)},${r2(6 * s)} q${r2(-9 * s)},0 ${r2(-9 * s)},${r2(-6 * s)} z`}
        fill={`${C.derivative}24`}
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path d={`M${r2(x + 7 * s)},${r2(y - 2 * s)} q${r2(6 * s)},0 ${r2(6 * s)},${r2(4.5 * s)} q0,${r2(4.5 * s)} ${r2(-6 * s)},${r2(4.5 * s)}`} fill="none" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

function CableCobreFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 46;
  return (
    <g>
      {[-5, 0, 5].map((dy) => (
        <ellipse
          key={dy}
          cx={x}
          cy={r2(y + dy * s)}
          rx={r2(14 * s)}
          ry={r2(6 * s)}
          fill="none"
          stroke={C.derivative}
          strokeWidth={2.2}
        />
      ))}
      <path d={`M${r2(x - 14 * s)},${r2(y + 5 * s)} q${r2(-6 * s)},${r2(6 * s)} ${r2(-10 * s)},${r2(3 * s)}`} fill="none" stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
      <path d={`M${r2(x + 14 * s)},${r2(y - 5 * s)} q${r2(6 * s)},${r2(-6 * s)} ${r2(10 * s)},${r2(-3 * s)}`} fill="none" stroke={C.ink} strokeWidth={1.6} strokeLinecap="round" />
    </g>
  );
}

function MartilloCristalFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 36;
  return (
    <g transform={`rotate(-32 ${x} ${y})`}>
      <rect x={r2(x - 2.5 * s)} y={r2(y - 2 * s)} width={r2(5 * s)} height={r2(18 * s)} rx={2} fill={`${C.secant}45`} stroke={C.ink} strokeWidth={1.4} />
      <path
        d={`M${r2(x - 11 * s)},${r2(y - 9 * s)} h${r2(18 * s)} q${r2(4 * s)},0 ${r2(5 * s)},${r2(4 * s)} l${r2(-4 * s)},${r2(3 * s)} h${r2(-19 * s)} z`}
        fill={`${C.muted}40`}
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </g>
  );
}

function HieloFlotandoFallback({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const s = w / 36;
  const sh = h / 40;
  return (
    <g>
      <path
        d={`M${r2(x - 12 * s)},${r2(y - 12 * sh)} L${r2(x - 9 * s)},${r2(y + 14 * sh)} H${r2(x + 9 * s)} L${r2(x + 12 * s)},${r2(y - 12 * sh)}`}
        fill="#fffef7"
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d={`M${r2(x - 10.5 * s)},${r2(y - 2 * sh)} H${r2(x + 10.5 * s)} L${r2(x + 9 * s)},${r2(y + 14 * sh)} H${r2(x - 9 * s)} Z`}
        fill={`${C.curve}28`}
      />
      <rect x={r2(x - 5 * s)} y={r2(y - 8 * sh)} width={r2(10 * s)} height={r2(9 * sh)} rx={2} fill="#e7f6fe" stroke={C.curve} strokeWidth={1.3} />
    </g>
  );
}

export function SalCristalSketch({ x, y, w = 40, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={SAL_CRISTAL_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<SalCristalFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function AtomoSketch({ x, y, w = 38, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={ATOMO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<AtomoFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function TazaCafeSketch({ x, y, w = 38, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={TAZA_CAFE_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<TazaCafeFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function CableCobreSketch({ x, y, w = 46, h = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={CABLE_COBRE_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<CableCobreFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function MartilloCristalSketch({ x, y, w = 32, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={MARTILLO_CRISTAL_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<MartilloCristalFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function HieloFlotandoSketch({ x, y, w = 34, h = 38, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={HIELO_FLOTANDO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<HieloFlotandoFallback x={x} y={y} w={w} h={h} />} />
    </g>
  );
}
