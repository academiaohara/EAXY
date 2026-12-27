import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { TazaCafe } from "../fq3/termica";
import { Coche } from "../fq3/instrumentos";
import { Surtidor } from "../fq3/industria";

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

export function TazaCafeSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <TazaCafe x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CasetaHuertoSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-32,-4 L0,-30 L32,-4 V32 H-32 Z" fill="#faf6ec" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <rect x={-10} y={8} width={20} height={24} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
      </g>
    </FiguraTecnica>
  );
}

export function CocheVelocidadSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function SurtidorSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Surtidor x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AutobusSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-40} y={-20} width={80} height={38} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        <circle cx={-22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        <circle cx={22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
      </g>
    </FiguraTecnica>
  );
}

export function HervidorAguaSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-22,-14 h36 l4,44 h-44 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <path d="M14,-8 c12,0 14,22 2,26" fill="none" stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
        <path d="M-22,-14 l-10,6 l10,8" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-8,-26 q5,-8 0,-12 M6,-26 q5,-8 0,-12" fill="none" stroke={C.curve} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function PuenteJuntaSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-42} y={-8} width={36} height={16} rx={2} fill="#e8dfd0" stroke={C.ink} strokeWidth={2.4} />
        <rect x={6} y={-8} width={36} height={16} rx={2} fill="#e8dfd0" stroke={C.ink} strokeWidth={2.4} />
        <line x1={-6} y1={-16} x2={-6} y2={16} stroke={C.derivative} strokeWidth={2} strokeDasharray="3 2" />
        <line x1={6} y1={-16} x2={6} y2={16} stroke={C.derivative} strokeWidth={2} strokeDasharray="3 2" />
      </g>
    </FiguraTecnica>
  );
}

export function TermometroMercurioSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-7} y={-38} width={14} height={54} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
        <rect x={-3} y={-14} width={6} height={32} fill={C.derivative} />
        <circle cx={0} cy={26} r={12} fill={C.derivative} stroke={C.ink} strokeWidth={2.6} />
        <line x1={9} y1={-24} x2={15} y2={-24} stroke={C.muted} strokeWidth={2} />
        <line x1={9} y1={-10} x2={15} y2={-10} stroke={C.muted} strokeWidth={2} />
        <line x1={9} y1={4} x2={15} y2={4} stroke={C.muted} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}
