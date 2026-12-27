"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Prisma } from "./instrumentos";
import { GloboHelio, LataAluminio, FosilAmonite, SalCristal } from "./materiales";

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function BalanzaIsotoposFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 64;
  return (
    <g>
      <line x1={x} y1={y - 16 * s} x2={x} y2={y + 14 * s} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      <line x1={x - 14 * s} y1={y + 14 * s} x2={x + 14 * s} y2={y + 14 * s} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
      <line x1={x - 22 * s} y1={y - 10 * s} x2={x + 22 * s} y2={y - 10 * s} stroke={C.curve} strokeWidth={2} strokeLinecap="round" />
      {[-20, 20].map((dx) => (
        <g key={dx}>
          <line x1={x + dx * s} y1={y - 10 * s} x2={x + (dx - 6) * s} y2={y + 4 * s} stroke={C.ink} strokeWidth={1.1} />
          <line x1={x + dx * s} y1={y - 10 * s} x2={x + (dx + 6) * s} y2={y + 4 * s} stroke={C.ink} strokeWidth={1.1} />
          <path d={`M${x + (dx - 8) * s},${y + 4 * s} Q${x + dx * s},${y + 10 * s} ${x + (dx + 8) * s},${y + 4 * s} Z`} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.3} />
        </g>
      ))}
    </g>
  );
}

export function PrismaEspectroSketch({ x, y, w = 60, h = 45, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Prisma x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function SalCristalSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <SalCristal x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function FosilDatacionSketch({ x, y, w = 48, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <FosilAmonite x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BalanzaIsotoposSketch({ x, y, w = 56, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <BalanzaIsotoposFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}

export function GloboHelioSketch({ x, y, w = 32, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <GloboHelio x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function LataAluminioSketch({ x, y, w = 28, h = 36, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <LataAluminio x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}
