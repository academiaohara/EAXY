"use client";

import { FiguraTecnica } from "../figura-tecnica";
import { Atomo, Coche, Cronometro, Persona, Regla, Tierra } from "./instrumentos";

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

export function CronometroSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Cronometro x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function TierraSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Tierra x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AtomoSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Atomo x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function PersonaSketch({ x, y, w = 28, h = 38, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Persona x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CocheVelocidadSketch({ x, y, w = 84, h = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function ReglaLapizSketch({ x, y, w = 62, h = 46, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Regla x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}
