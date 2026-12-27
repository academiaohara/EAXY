import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Atomo, Regla } from "../fq3/instrumentos";
import { FosilAmonite, SalCristal } from "../fq3/materiales";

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

export function AtomoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Atomo x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function FosilDatacionSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <FosilAmonite x={x} y={y} w={w} h={h} />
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

export function ReglaLapizSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Regla x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BalonSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={34} fill="#fffef7" stroke={C.ink} strokeWidth={2.6} />
        <polygon points="0,-12 11,-4 7,10 -7,10 -11,-4" fill={C.ink} />
        <line x1={0} y1={-12} x2={0} y2={-33} stroke={C.ink} strokeWidth={2} />
        <line x1={11} y1={-4} x2={31} y2={-11} stroke={C.ink} strokeWidth={2} />
        <line x1={-11} y1={-4} x2={-31} y2={-11} stroke={C.ink} strokeWidth={2} />
        <line x1={7} y1={10} x2={20} y2={28} stroke={C.ink} strokeWidth={2} />
        <line x1={-7} y1={10} x2={-20} y2={28} stroke={C.ink} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function LaminaOroSketch({ x, y, w = 62, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-40} y={-14} width={20} height={28} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.5} />
        <circle cx={-30} cy={0} r={4} fill={C.curve} />
        <rect x={4} y={-34} width={9} height={68} rx={2} fill="#e8c85a" stroke={C.ink} strokeWidth={2.5} />
        <line x1={-20} y1={-6} x2={36} y2={-6} stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={-20} y1={6} x2={36} y2={6} stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M-20,0 L4,0 L-16,-22" fill="none" stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </FiguraTecnica>
  );
}

export function PrismaEspectroSketch({ x, y, w = 62, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <line x1={-44} y1={8} x2={-12} y2={-2} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
        <polygon points="0,-32 -28,28 28,28" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <line x1={11} y1={-4} x2={42} y2={-14} stroke="#e0453a" strokeWidth={2.5} strokeLinecap="round" />
        <line x1={14} y1={2} x2={44} y2={2} stroke="#5bb85b" strokeWidth={2.5} strokeLinecap="round" />
        <line x1={17} y1={8} x2={42} y2={18} stroke="#6a4fd0" strokeWidth={2.5} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function NubeOrbitalSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <line x1={-38} y1={0} x2={38} y2={0} stroke={C.muted} strokeWidth={1.6} strokeDasharray="3 3" />
        <line x1={0} y1={-38} x2={0} y2={38} stroke={C.muted} strokeWidth={1.6} strokeDasharray="3 3" />
        <ellipse cx={-16} cy={0} rx={20} ry={12} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2.4} />
        <ellipse cx={16} cy={0} rx={20} ry={12} fill={`${C.curve}26`} stroke={C.curve} strokeWidth={2.4} />
        {[
          [-20, -4],
          [-12, 5],
          [-24, 3],
          [14, -5],
          [22, 4],
          [18, 0],
        ].map(([dx, dy], i) => (
          <circle key={i} cx={dx} cy={dy} r={1.8} fill={C.ink} />
        ))}
        <circle cx={0} cy={0} r={3.5} fill={C.derivative} />
      </g>
    </FiguraTecnica>
  );
}
