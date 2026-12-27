"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { BalanzaPesas, GloboHelio, SalCristal } from "../fq3/materiales";
import { Pesa } from "../fq3/fuerzas";

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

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
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <GloboHelio x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function BalanzaPesasSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <BalanzaPesas x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function PesaSketch({ x, y, w = 36, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <Pesa x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function SalCristalSketch({ x, y, w = 36, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <SalCristal x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function LlamaFuegoSketch({ x, y, w = 46, h = 54, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <LlamaFuegoFallback x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function LimonPhSketch({ x, y, w = 36, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <LimonPhFallback x={x} y={y} w={w} />
      </FiguraTecnica>
    </g>
  );
}

export function BotellaLejiaSketch({ x, y, w = 34, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <BotellaLejiaFallback x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function PilaRedoxSketch({ x, y, w = 34, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <PilaRedoxFallback x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}
