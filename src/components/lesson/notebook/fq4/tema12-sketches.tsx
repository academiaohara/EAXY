import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Coche, Cronometro, Regla, Tierra } from "../fq3/instrumentos";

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

export function TierraSketch({ x, y, w = 56, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Tierra x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CronometroSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Cronometro x={x} y={y} w={w} h={h} />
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

export function CocheVelocidadSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CasetaHuertoSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-32,-4 L0,-30 L32,-4 V32 H-32 Z" fill="#faf6ec" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <rect x={-10} y={8} width={20} height={24} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
      </g>
    </FiguraTecnica>
  );
}

export function AntenaRadioSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-18,36 L0,-28 L18,36 M-12,14 H12 M-7,-4 H7" fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={0} cy={-30} r={4} fill={C.derivative} />
        <path d="M12,-38 a14,14 0 0 1 0,18 M20,-42 a22,22 0 0 1 0,26" fill="none" stroke={C.curve} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function BarcoSonarSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-36,4 H36 L26,20 H-26 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <rect x={-12} y={-14} width={24} height={18} rx={3} fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={2.4} />
        <path d="M-14,30 a16,16 0 0 0 28,0 M-22,38 a26,26 0 0 0 44,0" fill="none" stroke={C.secant} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function AltavozOndaSketch({ x, y, w = 58, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-34,-12 h16 l20,-18 v60 l-20,-18 h-16 z" fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M12,-14 a18,18 0 0 1 0,28 M22,-22 a28,28 0 0 1 0,44" fill="none" stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}
