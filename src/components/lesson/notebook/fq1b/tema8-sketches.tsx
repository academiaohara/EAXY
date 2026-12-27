import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Atomo, Coche } from "../fq3/instrumentos";
import { ArbolFinca, Surtidor } from "../fq3/industria";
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

export function AtomoCarbonoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Atomo x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function SurtidorHidrocarburoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Surtidor x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function EtiquetaNombreSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polygon points="-28,-14 14,-14 30,0 14,14 -28,14" fill="#fffef7" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <circle cx={14} cy={0} r={4} fill="none" stroke={C.derivative} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function ArbolOrganicoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <ArbolFinca x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function TazaCafeinaSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <TazaCafe x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CocheCombustionSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BencenoAnilloSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    return `${r2(30 * Math.cos(a))},${r2(30 * Math.sin(a))}`;
  }).join(" ");
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polygon points={hex} fill={`${C.derivative}18`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <circle cx={0} cy={0} r={17} fill="none" stroke={C.derivative} strokeWidth={2.2} strokeDasharray="4 3" />
      </g>
    </FiguraTecnica>
  );
}

export function TermometroEbullicionSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-7} y={-34} width={14} height={46} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <circle cx={0} cy={22} r={12} fill={`${C.curve}44`} stroke={C.ink} strokeWidth={2.4} />
        <line x1={0} y1={-12} x2={0} y2={20} stroke={C.curve} strokeWidth={4} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function CapaOzonoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-34,18 a36,36 0 0,1 68,0" fill={`${C.tangent}22`} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M-40,-4 a44,44 0 0,1 80,0" fill="none" stroke={C.curve} strokeWidth={2.6} strokeDasharray="5 3" strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}
