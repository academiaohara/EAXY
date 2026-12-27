import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Coche, Persona } from "../fq3/instrumentos";
import { BalanzaPesas } from "../fq3/materiales";
import { CajaTaller } from "../fq3/mecanica";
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

export function PersonaAscensorSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Persona x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BalanzaEquilibrioSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CajaTallerSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CajaTaller x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PesaDinamicaSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Pesa x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CamionMomentoSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-36} y={-20} width={46} height={34} rx={4} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <path d="M10,-8 h18 l8,12 v10 h-26 z" fill={`${C.curve}22`} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <circle cx={-20} cy={20} r={8} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <circle cx={20} cy={20} r={8} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
      </g>
    </FiguraTecnica>
  );
}

export function CocheImpulsoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AscensorCabinaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <line x1={0} y1={-36} x2={0} y2={-18} stroke={C.ink} strokeWidth={2.4} />
        <rect x={-22} y={-18} width={44} height={48} rx={5} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <line x1={0} y1={-18} x2={0} y2={30} stroke={C.muted} strokeWidth={1.6} />
      </g>
    </FiguraTecnica>
  );
}

export function MuelleEspiralSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polyline points="0,-34 0,-24 -14,-16 14,-8 -14,0 14,8 -14,16 0,24 0,34" fill="none" stroke={C.curve} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </FiguraTecnica>
  );
}

export function CuboAguaSketch({ x, y, w = 46, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-20,-6 a20,20 0 0,1 40,0" fill="none" stroke={C.muted} strokeWidth={2.2} />
        <polygon points="-22,-6 22,-6 16,28 -16,28" fill={`${C.curve}2e`} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
      </g>
    </FiguraTecnica>
  );
}
