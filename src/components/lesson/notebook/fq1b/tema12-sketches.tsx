import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Cronometro, Regla, Tierra } from "../fq3/instrumentos";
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

export function TierraGravitacionSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Tierra x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CronometroGravitacionSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Cronometro x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function ReglaOrbitaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Regla x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PesaMasaSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Pesa x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function SolOrbitaSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={24} fill={`${C.secant}88`} stroke={C.ink} strokeWidth={2.4} />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const t = (deg * Math.PI) / 180;
          return <line key={deg} x1={r2(30 * Math.cos(t))} y1={r2(30 * Math.sin(t))} x2={r2(38 * Math.cos(t))} y2={r2(38 * Math.sin(t))} stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />;
        })}
      </g>
    </FiguraTecnica>
  );
}

export function SateliteEspacialSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-36} y={-10} width={22} height={20} rx={2} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2} />
        <rect x={-10} y={-12} width={20} height={24} rx={3} fill="#efe6d2" stroke={C.ink} strokeWidth={2.2} />
        <rect x={14} y={-10} width={22} height={20} rx={2} fill={`${C.curve}33`} stroke={C.ink} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function CoheteEscapeSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M0,-32 C12,-14 14,6 10,20 H-10 C-14,6 -12,-14 0,-32 Z" fill="#fffef7" stroke={C.ink} strokeWidth={2.3} strokeLinejoin="round" />
        <circle cx={0} cy={-6} r={5} fill={`${C.curve}55`} stroke={C.ink} strokeWidth={1.6} />
        <path d="M-10,12 L-18,24 H-8 M10,12 L18,24 H8" fill={`${C.derivative}44`} stroke={C.ink} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function LunaCrateresSketch({ x, y, w = 36, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={24} fill="#efe6d2" stroke={C.ink} strokeWidth={2.3} />
        <circle cx={-7} cy={-6} r={5} fill="none" stroke={C.muted} strokeWidth={1.6} />
        <circle cx={8} cy={6} r={4} fill="none" stroke={C.muted} strokeWidth={1.6} />
        <circle cx={-3} cy={11} r={3} fill="none" stroke={C.muted} strokeWidth={1.4} />
      </g>
    </FiguraTecnica>
  );
}
