"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { SalCristal } from "../fq3/materiales";
import { Atomo } from "../fq3/instrumentos";
import { TazaCafe } from "../fq3/termica";

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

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
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <SalCristal x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function AtomoSketch({ x, y, w = 38, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <Atomo x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function TazaCafeSketch({ x, y, w = 38, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <TazaCafe x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function CableCobreSketch({ x, y, w = 46, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <CableCobreFallback x={x} y={y} w={w} />
      </FiguraTecnica>
    </g>
  );
}

export function MartilloCristalSketch({ x, y, w = 32, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <MartilloCristalFallback x={x} y={y} w={w} />
      </FiguraTecnica>
    </g>
  );
}

export function HieloFlotandoSketch({ x, y, w = 34, h = 38, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <HieloFlotandoFallback x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}
