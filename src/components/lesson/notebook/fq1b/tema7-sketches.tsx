import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { BalanzaPesas } from "../fq3/materiales";
import { Coche, Tierra } from "../fq3/instrumentos";
import { Pesa } from "../fq3/fuerzas";
import { TazaCafe } from "../fq3/termica";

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

export function BalanzaPesasSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CocheVelocidadSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function TierraSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Tierra x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PesaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Pesa x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function TazaCafeSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <TazaCafe x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PilaDaniellSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-36} y={-8} width={28} height={36} rx={3} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.2} />
        <rect x={8} y={-8} width={28} height={36} rx={3} fill={`${C.derivative}22`} stroke={C.ink} strokeWidth={2.2} />
        <path d="M-22,-18 V-32 H22 V-18" fill="none" stroke={C.secant} strokeWidth={2.4} strokeLinecap="round" />
        <rect x={-25} y={-20} width={6} height={32} fill={C.curve} />
        <rect x={19} y={-20} width={6} height={32} fill={C.derivative} />
      </g>
    </FiguraTecnica>
  );
}

export function BuretaValoracionSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-7} y={-36} width={14} height={54} rx={2} fill="#fffef7" stroke={C.ink} strokeWidth={2.2} />
        <rect x={-5} y={-14} width={10} height={30} fill={`${C.derivative}33`} />
        <line x1={-12} y1={14} x2={12} y2={14} stroke={C.curve} strokeWidth={3} strokeLinecap="round" />
        <path d="M0,18 L0,28" stroke={C.ink} strokeWidth={2} />
        <circle cx={0} cy={35} r={3} fill={C.derivative} />
      </g>
    </FiguraTecnica>
  );
}

export function ChimeneaIndustriaSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polygon points="-24,32 -14,-14 10,-14 20,32" fill="#faf6ec" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M-2,-20 c-6,-6 0,-14 8,-14 c8,0 14,6 10,14" fill="none" stroke={C.muted} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}
