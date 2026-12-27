import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Persona, Tierra } from "../fq3/instrumentos";
import { Pesa } from "../fq3/fuerzas";
import { BalanzaPesas } from "../fq3/materiales";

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

export function TierraSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Tierra x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PersonaSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Persona x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PesaSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Pesa x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BalanzaPesasSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PelotaSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={30} fill={`${C.derivative}28`} stroke={C.ink} strokeWidth={2.8} />
        <path d="M-21,-21 c12,14 12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M21,-21 c-12,14 -12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function SateliteOrbitaSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-40} y={-10} width={24} height={20} rx={2} fill={`${C.curve}38`} stroke={C.ink} strokeWidth={2.4} />
        <rect x={16} y={-10} width={24} height={20} rx={2} fill={`${C.curve}38`} stroke={C.ink} strokeWidth={2.4} />
        <line x1={-28} y1={-10} x2={-28} y2={10} stroke={C.ink} strokeWidth={1.6} />
        <line x1={28} y1={-10} x2={28} y2={10} stroke={C.ink} strokeWidth={1.6} />
        <rect x={-12} y={-14} width={24} height={28} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
        <path d="M0,14 v12 M-8,26 a8,8 0 0 0 16,0" fill="none" stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function LunaCrateresSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={30} fill="#f7f1d8" stroke={C.ink} strokeWidth={2.8} />
        <circle cx={-10} cy={-8} r={6} fill="#e8dfc2" stroke={C.muted} strokeWidth={1.8} />
        <circle cx={12} cy={4} r={8} fill="#e8dfc2" stroke={C.muted} strokeWidth={1.8} />
        <circle cx={-6} cy={14} r={4.5} fill="#e8dfc2" stroke={C.muted} strokeWidth={1.8} />
      </g>
    </FiguraTecnica>
  );
}

export function ManzanaNewtonSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M0,-22 c12,-8 26,0 24,18 c-2,16 -12,26 -24,22 c-12,4 -22,-6 -24,-22 c-2,-18 12,-26 24,-18 z" fill={`${C.derivative}44`} stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <path d="M0,-22 c2,-10 6,-14 10,-16" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
        <path d="M2,-30 c8,-6 16,-4 16,2 c-6,4 -12,4 -16,-2 z" fill={`${C.tangent}55`} stroke={C.ink} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}
