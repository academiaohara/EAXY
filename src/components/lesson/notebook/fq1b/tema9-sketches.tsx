import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Coche, Cronometro, Persona, Regla } from "../fq3/instrumentos";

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

export function CocheCurvaSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CronometroCinematicaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Cronometro x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PelotaTiroSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={26} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.5} />
        <path d="M-18,-14 c10,12 10,18 0,28 M18,-14 c-10,12 -10,18 0,28" fill="none" stroke={C.ink} strokeWidth={1.8} />
      </g>
    </FiguraTecnica>
  );
}

export function PersonaTrenSketch({ x, y, w = 40, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Persona x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function VehiculoMarcoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-36} y={-20} width={72} height={36} rx={6} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.4} />
        <circle cx={-20} cy={20} r={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
        <circle cx={20} cy={20} r={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
      </g>
    </FiguraTecnica>
  );
}

export function ReglaEjesSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Regla x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BarcaRioSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-28,6 L-18,22 H18 L28,6 Z" fill="#efe6d2" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <line x1={0} y1={6} x2={0} y2={-22} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        <polygon points="0,-20 22,-8 0,-2" fill={`${C.tangent}44`} stroke={C.ink} strokeWidth={1.8} />
      </g>
    </FiguraTecnica>
  );
}

export function MuelaDiscoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={28} fill="#efe6d2" stroke={C.ink} strokeWidth={2.4} />
        <circle cx={0} cy={0} r={8} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
        <path d="M-16,-16 A22,22 0 0 1 16,-16" fill="none" stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function MotoArranqueSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={-20} cy={14} r={10} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <circle cx={20} cy={14} r={10} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <path d="M-20,14 L-4,-6 H14 L20,14 M2,-6 L10,-16" fill="none" stroke={C.derivative} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </FiguraTecnica>
  );
}
