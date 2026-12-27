import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Coche, Cronometro, Persona } from "../fq3/instrumentos";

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

export function PersonaSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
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

export function CronometroSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Cronometro x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PelotaSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={30} fill={`${C.derivative}28`} stroke={C.ink} strokeWidth={2.8} />
        <path d="M-21,-21 c12,14 12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        <path d="M21,-21 c-12,14 -12,28 0,42" fill="none" stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={-30} y1={0} x2={30} y2={0} stroke={C.ink} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function AutobusSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-40} y={-20} width={80} height={38} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        <rect x={-32} y={-12} width={16} height={14} rx={2} fill={`${C.curve}25`} stroke={C.ink} strokeWidth={2} />
        <rect x={-10} y={-12} width={16} height={14} rx={2} fill={`${C.curve}25`} stroke={C.ink} strokeWidth={2} />
        <rect x={12} y={-12} width={20} height={14} rx={2} fill={`${C.curve}25`} stroke={C.ink} strokeWidth={2} />
        <circle cx={-22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        <circle cx={22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
      </g>
    </FiguraTecnica>
  );
}

export function TiovivoCarruselSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M0,-38 L-34,-12 H34 Z" fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <line x1={0} y1={-42} x2={0} y2={26} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
        <line x1={-22} y1={-12} x2={-22} y2={24} stroke={C.curve} strokeWidth={2.4} />
        <line x1={22} y1={-12} x2={22} y2={24} stroke={C.tangent} strokeWidth={2.4} />
        <rect x={-36} y={24} width={72} height={10} rx={4} fill="#faf6ec" stroke={C.ink} strokeWidth={2.6} />
        <circle cx={-22} cy={8} r={5} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
        <circle cx={22} cy={8} r={5} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function ConoTraficoSketch({ x, y, w = 60, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-22,28 L-8,-32 H8 L22,28 Z" fill={`${C.derivative}55`} stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <path d="M-13,-8 H13 L16,6 H-16 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2} />
        <rect x={-30} y={28} width={60} height={8} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.6} />
      </g>
    </FiguraTecnica>
  );
}

export function BalconEdificioSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-10} y={-38} width={44} height={74} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2.6} />
        <rect x={4} y={-24} width={16} height={20} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2} />
        <path d="M-36,-4 h26 v20 h-26 z" fill="none" stroke={C.ink} strokeWidth={2.4} />
        <line x1={-27} y1={-4} x2={-27} y2={16} stroke={C.ink} strokeWidth={2} />
        <line x1={-18} y1={-4} x2={-18} y2={16} stroke={C.ink} strokeWidth={2} />
        <rect x={-38} y={16} width={30} height={7} rx={2} fill={C.ink} />
      </g>
    </FiguraTecnica>
  );
}
