import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { BalanzaPesas, SalCristal } from "../fq3/materiales";
import { Pesa } from "../fq3/fuerzas";
import { CajaTaller } from "../fq3/mecanica";
import { Atomo } from "../fq3/instrumentos";

export interface SketchPlacementProps {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
}

const r2 = (n: number) => Number(n.toFixed(2));

function scaledCenter(x: number, y: number, w: number, h: number) {
  return `translate(${r2(x)} ${r2(y)}) scale(${r2(w / 100)} ${r2(h / 100)})`;
}

export function BalanzaPesasSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function SalCristalSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <SalCristal x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PesaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Pesa x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CajaTallerSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CajaTaller x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AtomoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Atomo x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function MineralHierroSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polygon points="-32,14 -24,-18 4,-26 30,-8 26,22 -12,26" fill={`${C.curve}38`} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <polyline points="-24,-18 0,-4 30,-8" fill="none" stroke={C.ink} strokeWidth={1.8} />
        <line x1={0} y1={-4} x2={-12} y2={26} stroke={C.ink} strokeWidth={1.8} />
      </g>
    </FiguraTecnica>
  );
}

export function HornoCalSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-28,28 v-38 c0,-12 12,-20 28,-20 c16,0 28,8 28,20 v38 z" fill="#faf6ec" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M-12,28 v-18 a12,12 0 0,1 24,0 v18 z" fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2.2} />
        <path d="M-4,-32 c-2,-6 4,-10 2,-14 M6,-32 c2,-6 -2,-10 2,-14" fill="none" stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function BombonaGasSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-18} y={-14} width={36} height={46} rx={10} fill={`${C.secant}2e`} stroke={C.ink} strokeWidth={2.5} />
        <path d="M-10,-14 v-10 h20 v10" fill="none" stroke={C.ink} strokeWidth={2.3} />
        <line x1={0} y1={-24} x2={0} y2={-34} stroke={C.ink} strokeWidth={2.6} />
        <line x1={-7} y1={-34} x2={7} y2={-34} stroke={C.derivative} strokeWidth={2.8} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}
