import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { BalanzaPesas, SalCristal } from "../fq3/materiales";
import { TazaCafe } from "../fq3/termica";
import { Atomo } from "../fq3/instrumentos";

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

export function BalanzaPesasSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaPesas x={x} y={y} w={w} h={h} />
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

export function EtiquetaSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polygon points="-28,-14 14,-14 32,0 14,14 -28,14" fill="#fffef7" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={-16} cy={0} r={4} fill={C.secant} />
        <line x1={-4} y1={-4} x2={16} y2={-4} stroke={C.muted} strokeWidth={2} />
        <line x1={-4} y1={5} x2={12} y2={5} stroke={C.muted} strokeWidth={2} />
      </g>
    </FiguraTecnica>
  );
}

export function AtomoSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Atomo x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function MatrazAcidoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-8,-32 h16 v18 l20,38 c2,4 -1,8 -6,8 h-44 c-5,0 -8,-4 -6,-8 l20,-38 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M-21,10 h42 l5,12 h-52 z" fill={`${C.derivative}2c`} stroke="none" />
        <circle cx={-6} cy={14} r={2.5} fill={C.derivative} />
        <circle cx={8} cy={8} r={2.2} fill={C.derivative} />
        <line x1={-12} y1={-32} x2={12} y2={-32} stroke={C.ink} strokeWidth={2.8} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

/** Vaso con bicarbonato efervescente. */
export function BicarbonatoVasoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <g transform={`${scaledCenter(x, y, w, h)} rotate(${rotate})`} opacity={opacity}>
      <path d="M-25 -28 L-20 27 Q-20 33 -14 33 H14 Q20 33 20 27 L25 -28" fill="#fffef7" stroke={C.ink} strokeWidth={3} strokeLinecap="round" />
      <path d="M-21 -4 Q-11 -9 0 -4 T21 -4 L17 27 Q17 30 13 30 H-13 Q-17 30 -17 27Z" fill="#bce5ef" />
      {[[4,14,4], [-9,6,3], [8,-6,5], [-5,-16,4], [4,-30,3]].map(([cx,cy,r]) => (
        <circle key={cy} cx={cx} cy={cy} r={r} fill="white" stroke={C.curve} strokeWidth={1.8} />
      ))}
    </g>
  );
}

export function ClavoOxidoSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <line x1={-28} y1={-14} x2={-14} y2={-28} stroke={C.ink} strokeWidth={4} strokeLinecap="round" />
        <path d="M-20,-20 L24,24" stroke={C.ink} strokeWidth={4.5} strokeLinecap="round" />
        <circle cx={2} cy={2} r={5} fill={`${C.curve}55`} />
        <circle cx={12} cy={12} r={4} fill={`${C.curve}55`} />
      </g>
    </FiguraTecnica>
  );
}
