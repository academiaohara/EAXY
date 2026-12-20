"use client";

import { C } from "../kit";
import { Sketch } from "../primitives";

/** PNG reutilizados (< 150 KB, estilo libreta) y encargos pendientes del tema 5 de 4.º ESO. */
export const GLOBO_HELIO_SRC = "/lesson/notebook/atomo-fq3/globo-helio.png";
export const BALANZA_PESAS_SRC = "/lesson/notebook/algebra-2eso/balanza-pesas.png";
export const PESA_SRC = "/lesson/notebook/ecuaciones-2eso/pesa.png";
export const SAL_CRISTAL_SRC = "/lesson/notebook/atomo-fq3/sal-cristal.png";

export const LLAMA_FUEGO_SRC = "/lesson/notebook/reacciones-fq4/llama-fuego.png";
export const LIMON_PH_SRC = "/lesson/notebook/reacciones-fq4/limon-ph.png";
export const BOTELLA_LEJIA_SRC = "/lesson/notebook/reacciones-fq4/botella-lejia.png";
export const PILA_REDOX_SRC = "/lesson/notebook/reacciones-fq4/pila-redox.png";

export const TEMA5_FQ4_READY_SRCS = [
  GLOBO_HELIO_SRC,
  BALANZA_PESAS_SRC,
  PESA_SRC,
  SAL_CRISTAL_SRC,
] as const;

export const TEMA5_FQ4_PENDING_SRCS = [
  LLAMA_FUEGO_SRC,
  LIMON_PH_SRC,
  BOTELLA_LEJIA_SRC,
  PILA_REDOX_SRC,
] as const;

export const TEMA5_FQ4_SKETCH_SRCS = [...TEMA5_FQ4_READY_SRCS, ...TEMA5_FQ4_PENDING_SRCS] as const;

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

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

function PesaFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 44;
  return (
    <g>
      <circle cx={x} cy={r2(y - 12 * s)} r={r2(4 * s)} fill="none" stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${r2(x - 9 * s)},${r2(y - 7 * s)} H${r2(x + 9 * s)} L${r2(x + 13 * s)},${r2(y + 14 * s)} H${r2(x - 13 * s)} Z`} fill={`${C.secant}45`} stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
    </g>
  );
}

function SalCristalFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 44;
  return (
    <g>
      <polygon points={`${r2(x - 14 * s)},${r2(y - 2 * s)} ${r2(x - 4 * s)},${r2(y - 9 * s)} ${r2(x + 6 * s)},${r2(y - 2 * s)} ${r2(x - 4 * s)},${r2(y + 5 * s)}`} fill={`${C.curve}30`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <polygon points={`${r2(x - 14 * s)},${r2(y - 2 * s)} ${r2(x - 4 * s)},${r2(y + 5 * s)} ${r2(x - 4 * s)},${r2(y + 15 * s)} ${r2(x - 14 * s)},${r2(y + 8 * s)}`} fill={`${C.secant}24`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <polygon points={`${r2(x + 6 * s)},${r2(y - 2 * s)} ${r2(x - 4 * s)},${r2(y + 5 * s)} ${r2(x - 4 * s)},${r2(y + 15 * s)} ${r2(x + 6 * s)},${r2(y + 8 * s)}`} fill={`${C.curve}16`} stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round" />
      <rect x={r2(x + 5 * s)} y={r2(y + 3 * s)} width={r2(10 * s)} height={r2(10 * s)} rx={1.5} fill={`${C.tangent}30`} stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

function LlamaFuegoFallback({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const s = w / 46;
  const sh = h / 54;
  return (
    <g>
      <path
        d={`M${x},${r2(y - 22 * sh)} Q${r2(x + 16 * s)},${r2(y - 6 * sh)} ${r2(x + 14 * s)},${r2(y + 8 * sh)} Q${r2(x + 12 * s)},${r2(y + 20 * sh)} ${x},${r2(y + 20 * sh)} Q${r2(x - 14 * s)},${r2(y + 20 * sh)} ${r2(x - 14 * s)},${r2(y + 6 * sh)} Q${r2(x - 14 * s)},${r2(y - 8 * sh)} ${x},${r2(y - 22 * sh)} Z`}
        fill={`${C.derivative}38`}
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path
        d={`M${x},${r2(y - 5 * sh)} Q${r2(x + 8 * s)},${r2(y + 4 * sh)} ${r2(x + 6 * s)},${r2(y + 13 * sh)} Q${x},${r2(y + 18 * sh)} ${r2(x - 6 * s)},${r2(y + 13 * sh)} Q${r2(x - 8 * s)},${r2(y + 4 * sh)} ${x},${r2(y - 5 * sh)} Z`}
        fill="#fde68a"
        stroke={C.derivative}
        strokeWidth={1.1}
      />
    </g>
  );
}

function LimonPhFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = r2(w * 0.42);
  return (
    <g>
      <path d={`M${r2(x - r)},${y} A${r},${r} 0 0,0 ${r2(x + r)},${y} Z`} fill="#fde68a" stroke={C.ink} strokeWidth={1.5} strokeLinejoin="round" />
      <line x1={r2(x - r * 0.72)} y1={y} x2={r2(x + r * 0.72)} y2={y} stroke="#ca8a04" strokeWidth={1.2} />
      <line x1={x} y1={y} x2={x} y2={r2(y + r * 0.75)} stroke="#ca8a04" strokeWidth={1} />
    </g>
  );
}

function BotellaLejiaFallback({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const s = w / 34;
  const sh = h / 42;
  return (
    <g>
      <rect x={r2(x - 4 * s)} y={r2(y - 18 * sh)} width={r2(8 * s)} height={r2(5 * sh)} rx={1.5} fill={C.curve} stroke={C.ink} strokeWidth={1.2} />
      <path
        d={`M${r2(x - 4 * s)},${r2(y - 13 * sh)} L${r2(x - 11 * s)},${r2(y - 4 * sh)} V${r2(y + 16 * sh)} H${r2(x + 11 * s)} V${r2(y - 4 * sh)} L${r2(x + 4 * s)},${r2(y - 13 * sh)} Z`}
        fill={`${C.curve}24`}
        stroke={C.ink}
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path d={`M${r2(x + 6 * s)},${r2(y - 7 * sh)} q${r2(7 * s)},0 ${r2(7 * s)},${r2(7 * sh)} q0,${r2(6 * sh)} ${r2(-3 * s)},${r2(7 * sh)}`} fill="none" stroke={C.ink} strokeWidth={1.4} />
    </g>
  );
}

function PilaRedoxFallback({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const s = w / 32;
  const sh = h / 40;
  return (
    <g>
      <rect x={r2(x - 4 * s)} y={r2(y - 17 * sh)} width={r2(8 * s)} height={r2(4 * sh)} rx={1} fill={C.muted} stroke={C.ink} strokeWidth={1.2} />
      <rect x={r2(x - 10 * s)} y={r2(y - 13 * sh)} width={r2(20 * s)} height={r2(28 * sh)} rx={3} fill={`${C.secant}35`} stroke={C.ink} strokeWidth={1.5} />
      <rect x={r2(x - 10 * s)} y={r2(y - 13 * sh)} width={r2(20 * s)} height={r2(10 * sh)} rx={2} fill={`${C.derivative}38`} stroke={C.ink} strokeWidth={1.2} />
    </g>
  );
}

export function GloboHelioSketch({ x, y, w = 36, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={GLOBO_HELIO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<GloboHelioFallback x={x} y={y} w={w} h={h} />} />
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

export function PesaSketch({ x, y, w = 36, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={PESA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<PesaFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function SalCristalSketch({ x, y, w = 36, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={SAL_CRISTAL_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<SalCristalFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function LlamaFuegoSketch({ x, y, w = 46, h = 54, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={LLAMA_FUEGO_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<LlamaFuegoFallback x={x} y={y} w={w} h={h} />} />
    </g>
  );
}

export function LimonPhSketch({ x, y, w = 36, h = 30, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={LIMON_PH_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<LimonPhFallback x={x} y={y} w={w} />} />
    </g>
  );
}

export function BotellaLejiaSketch({ x, y, w = 34, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={BOTELLA_LEJIA_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<BotellaLejiaFallback x={x} y={y} w={w} h={h} />} />
    </g>
  );
}

export function PilaRedoxSketch({ x, y, w = 34, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <Sketch src={PILA_REDOX_SRC} x={x} y={y} w={w} h={h} opacity={opacity} rotate={rotate} fallback={<PilaRedoxFallback x={x} y={y} w={w} h={h} />} />
    </g>
  );
}
