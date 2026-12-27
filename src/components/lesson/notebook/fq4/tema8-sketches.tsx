import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { CajaTaller } from "../fq3/mecanica";
import { Pesa } from "../fq3/fuerzas";
import { Coche, Persona } from "../fq3/instrumentos";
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

export function CajaTallerSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CajaTaller x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PesaSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Pesa x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PersonaSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Persona x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CocheVelocidadSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BalanzaPesasSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function MuelleDinamometroSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-14} y={-40} width={28} height={60} rx={6} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
        <path d="M0,-32 v10 l-7,5 l14,8 l-14,8 l14,8 l-7,5 v10" fill="none" stroke={C.curve} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0,26 v8 c0,5 8,5 8,0" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function PoleaAtwoodSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={-16} r={16} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        <circle cx={0} cy={-16} r={3.5} fill={C.ink} />
        <line x1={-16} y1={-16} x2={-16} y2={14} stroke={C.ink} strokeWidth={2.4} />
        <line x1={16} y1={-16} x2={16} y2={22} stroke={C.ink} strokeWidth={2.4} />
        <rect x={-25} y={14} width={18} height={16} rx={3} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2.2} />
        <rect x={7} y={22} width={18} height={18} rx={3} fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={2.2} />
      </g>
    </FiguraTecnica>
  );
}

export function LamparaColganteSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <line x1={-20} y1={-40} x2={20} y2={-40} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
        <line x1={0} y1={-40} x2={0} y2={-6} stroke={C.ink} strokeWidth={2.6} />
        <path d="M-24,20 Q0,-14 24,20 Z" fill={`${C.derivative}44`} stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <path d="M-8,20 a8,8 0 0 0 16,0" fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
      </g>
    </FiguraTecnica>
  );
}
