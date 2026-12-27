import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { GloboHelio, SalCristal } from "../fq3/materiales";
import { Atomo, Regla } from "../fq3/instrumentos";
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

export function SalCristalSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <SalCristal x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function ReglaLapizSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Regla x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function TazaCafeSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <TazaCafe x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function GloboHelioSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <GloboHelio x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AtomoSketch({ x, y, w = 50, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Atomo x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function GotaAguaSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M0,-34 c18,22 26,34 26,48 a26,26 0 0,1 -52,0 c0,-14 8,-26 26,-48 z" fill={`${C.derivative}24`} stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-12,14 a12,12 0 0,0 10,12" fill="none" stroke="#fffef7" strokeWidth={2.5} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function CubitoHieloSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <polygon points="-22,-6 8,-6 8,20 -22,20" fill="#e6f4f8" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points="-22,-6 -8,-20 22,-20 8,-6" fill="#fffef7" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <polygon points="8,-6 22,-20 22,6 8,20" fill="#cbe5ef" stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M-36,22 q12,-6 24,0 t24,0 t24,0" fill="none" stroke={C.derivative} strokeWidth={2.4} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function ChipSilicioSketch({ x, y, w = 54, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        {[-16, 0, 16].map((p) => (
          <g key={p}>
            <line x1={p} y1={-32} x2={p} y2={32} stroke={C.secant} strokeWidth={3} strokeLinecap="round" />
            <line x1={-32} y1={p} x2={32} y2={p} stroke={C.secant} strokeWidth={3} strokeLinecap="round" />
          </g>
        ))}
        <rect x={-22} y={-22} width={44} height={44} rx={5} fill="#2b303a" stroke={C.ink} strokeWidth={2.6} />
        <rect x={-12} y={-12} width={24} height={24} rx={2} fill="#464f5e" stroke="#fffef7" strokeWidth={1.2} />
      </g>
    </FiguraTecnica>
  );
}
