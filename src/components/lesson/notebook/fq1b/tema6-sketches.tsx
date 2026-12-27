import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { BalanzaPesas, GloboHelio, SalCristal } from "../fq3/materiales";
import { TazaCafe } from "../fq3/termica";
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

export function GloboHelioSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <GloboHelio x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function SalCristalSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <SalCristal x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function TazaCafeSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <TazaCafe x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BalanzaPesasSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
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

export function TermometroSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-7} y={-36} width={14} height={54} rx={7} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <circle cx={0} cy={26} r={12} fill={C.curve} stroke={C.ink} strokeWidth={2.4} />
        <rect x={-3} y={-10} width={6} height={32} fill={C.curve} />
        <line x1={9} y1={-24} x2={16} y2={-24} stroke={C.muted} strokeWidth={2} />
        <line x1={9} y1={-8} x2={16} y2={-8} stroke={C.muted} strokeWidth={2} />
        <line x1={9} y1={8} x2={16} y2={8} stroke={C.muted} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function JeringaEmboloSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-26} y={-12} width={44} height={24} rx={3} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <rect x={-10} y={-10} width={6} height={20} fill={C.ink} />
        <line x1={-36} y1={0} x2={-10} y2={0} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
        <line x1={-36} y1={-10} x2={-36} y2={10} stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
        <line x1={18} y1={0} x2={34} y2={0} stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function ProbetaAcidoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-12} y={-34} width={24} height={62} rx={3} fill="#fffef7" stroke={C.ink} strokeWidth={2.4} />
        <rect x={-10} y={-4} width={20} height={30} fill={`${C.derivative}33`} />
        <line x1={-20} y1={28} x2={20} y2={28} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
        <line x1={2} y1={-20} x2={10} y2={-20} stroke={C.muted} strokeWidth={1.8} />
        <line x1={2} y1={-8} x2={10} y2={-8} stroke={C.muted} strokeWidth={1.8} />
        <line x1={2} y1={4} x2={10} y2={4} stroke={C.muted} strokeWidth={1.8} />
      </g>
    </FiguraTecnica>
  );
}
