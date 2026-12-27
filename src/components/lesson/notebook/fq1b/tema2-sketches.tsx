import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { BalanzaPesas, GloboHelio, SalCristal } from "../fq3/materiales";
import { Atomo, Regla } from "../fq3/instrumentos";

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

export function BalanzaPesasSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function GloboHelioSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <GloboHelio x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function SalCristalSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <SalCristal x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function ReglaLapizSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Regla x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AtomoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Atomo x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AlcalinoAguaSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-24,-22 v50 c0,4 4,8 8,8 h32 c4,0 8,-4 8,-8 v-50" fill="#fffef7" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-22,2 c8,-4 16,4 22,0 c6,-4 14,4 22,0 v24 h-44 z" fill={`${C.derivative}28`} stroke="none" />
        <rect x={-8} y={-2} width={14} height={10} rx={2} fill={C.curve} stroke={C.ink} strokeWidth={2} />
        <circle cx={-4} cy={-16} r={3.5} fill="#fffef7" stroke={C.secant} strokeWidth={1.8} />
        <circle cx={8} cy={-24} r={4.5} fill="#fffef7" stroke={C.secant} strokeWidth={1.8} />
        <circle cx={0} cy={-34} r={3} fill="#fffef7" stroke={C.secant} strokeWidth={1.8} />
      </g>
    </FiguraTecnica>
  );
}

export function LingoteAluminioSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polygon points="-32,14 -20,-14 20,-14 32,14" fill="#d9d0be" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <polygon points="-20,-14 -4,-26 32,-26 20,-14" fill="#faf6ec" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <line x1={-10} y1={-4} x2={6} y2={-4} stroke="#fffef7" strokeWidth={3} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function ImanElectronesSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-24,-10 v18 a24,24 0 0,0 48,0 v-18 h-12 v18 a12,12 0 0,1 -24,0 v-18 z" fill={`${C.curve}36`} stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <rect x={-24} y={-18} width={12} height={8} fill={C.derivative} stroke={C.ink} strokeWidth={2} />
        <rect x={12} y={-18} width={12} height={8} fill={C.secant} stroke={C.ink} strokeWidth={2} />
        <circle cx={-8} cy={-28} r={3.5} fill={C.derivative} />
        <circle cx={10} cy={-32} r={3.5} fill={C.derivative} />
      </g>
    </FiguraTecnica>
  );
}
