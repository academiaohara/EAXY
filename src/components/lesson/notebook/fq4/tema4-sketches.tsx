"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { BalanzaPesas, SalCristal } from "../fq3/materiales";
import { Atomo } from "../fq3/instrumentos";

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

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
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <SalCristal x={x} y={y} w={w} h={h} />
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

export function AtomoSketch({ x, y, w = 36, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <Atomo x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function ClavoOxidadoSketch({ x, y, w = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <ClavoOxidadoFallback x={x} y={y} w={w} />
      </FiguraTecnica>
    </g>
  );
}

export function MatrazAcidoSketch({ x, y, w = 34, h = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <MatrazAcidoFallback x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function ConchaCalizaSketch({ x, y, w = 38, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <ConchaCalizaFallback x={x} y={y} w={w} />
      </FiguraTecnica>
    </g>
  );
}
