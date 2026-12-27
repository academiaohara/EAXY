import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Coche, Cronometro } from "../fq3/instrumentos";
import { CajaTaller } from "../fq3/mecanica";
import { Pesa } from "../fq3/fuerzas";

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

export function CocheVelocidadSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CajaTallerSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CajaTaller x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PelotaSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={30} fill={`${C.curve}28`} stroke={C.ink} strokeWidth={2.8} />
        <path d="M-21,-21 c12,14 12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M21,-21 c-12,14 -12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      </g>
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

export function CronometroSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Cronometro x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function GruaCargaSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-26,34 V-32 H26" fill="none" stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
        <line x1={-26} y1={-12} x2={-4} y2={-32} stroke={C.ink} strokeWidth={2.2} />
        <line x1={18} y1={-32} x2={18} y2={4} stroke={C.muted} strokeWidth={2.2} />
        <rect x={6} y={4} width={24} height={22} rx={3} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={2.4} />
      </g>
    </FiguraTecnica>
  );
}

export function MacetaBalconSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-16,6 h32 l-5,24 h-22 z" fill={`${C.derivative}55`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <rect x={-19} y={0} width={38} height={7} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <path d="M0,0 v-22 M0,-8 c-10,-8 -14,-2 -12,4 M0,-14 c10,-8 14,-2 12,4" fill="none" stroke={C.tangent} strokeWidth={2.8} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function BombillaLedSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-18,-6 a20,20 0 1 1 36,0 c0,10 -8,14 -8,22 h-20 c0,-8 -8,-12 -8,-22 z" fill="#f7e89666" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <rect x={-9} y={16} width={18} height={14} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.4} />
        <line x1={-32} y1={-12} x2={-24} y2={-8} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={32} y1={-12} x2={24} y2={-8} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={0} y1={-36} x2={0} y2={-28} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}
