import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { CajaTaller } from "../fq3/mecanica";
import { Coche, Cronometro, Regla } from "../fq3/instrumentos";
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

export function CajaTrabajoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CajaTaller x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CocheEnergiaSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PelotaEnergiaSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <circle cx={0} cy={0} r={26} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.5} />
        <path d="M-18,-14 c10,12 10,18 0,28 M18,-14 c-10,12 -10,18 0,28" fill="none" stroke={C.ink} strokeWidth={1.8} />
      </g>
    </FiguraTecnica>
  );
}

export function CronometroPotenciaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Cronometro x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PesaEnergiaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Pesa x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function ReglaAlturaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Regla x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function MontanaRusaSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-36,22 H36 M-8,22 A18,18 0 1,1 8,22" fill="none" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        <circle cx={-26} cy={14} r={6} fill={C.point} stroke={C.ink} strokeWidth={1.6} />
      </g>
    </FiguraTecnica>
  );
}

export function GruaPotenciaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <line x1={-18} y1={-32} x2={-18} y2={28} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
        <line x1={-24} y1={-26} x2={26} y2={-26} stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />
        <line x1={14} y1={-26} x2={14} y2={4} stroke={C.muted} strokeWidth={2} />
        <rect x={4} y={4} width={20} height={18} rx={3} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function MuelleComprimidoSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polyline points="0,-30 0,-22 -14,-14 14,-7 -14,0 14,7 -14,14 0,22 0,30" fill="none" stroke={C.derivative} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </FiguraTecnica>
  );
}
