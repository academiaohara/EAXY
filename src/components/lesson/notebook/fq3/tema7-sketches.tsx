"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { CajaTaller } from "./mecanica";
import { Pesa } from "./fuerzas";
import { PersonaSketch } from "./tema1-sketches";

export { PersonaSketch };

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

function AutobusFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 64;
  return (
    <g pointerEvents="none">
      <rect x={x - 26 * s} y={y - 12 * s} width={52 * s} height={22 * s} rx={5} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.5} />
      <rect x={x - 21 * s} y={y - 8 * s} width={11 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.ink} strokeWidth={1} />
      <rect x={x - 6 * s} y={y - 8 * s} width={11 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.ink} strokeWidth={1} />
      <rect x={x + 9 * s} y={y - 8 * s} width={12 * s} height={8 * s} rx={1.5} fill="#fffef7" stroke={C.ink} strokeWidth={1} />
      <circle cx={x - 14 * s} cy={y + 11 * s} r={4.5 * s} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      <circle cx={x + 14 * s} cy={y + 11 * s} r={4.5 * s} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
    </g>
  );
}

function DinamometroFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 56;
  return (
    <g pointerEvents="none">
      {/* Anilla superior */}
      <circle cx={x} cy={y - 23 * s} r={4 * s} fill="none" stroke={C.ink} strokeWidth={1.4} />
      {/* Cuerpo cilíndrico graduado */}
      <rect x={x - 7 * s} y={y - 18 * s} width={14 * s} height={32 * s} rx={3} fill="#fffef7" stroke={C.ink} strokeWidth={1.5} />
      {/* Muelle interior */}
      <path
        d={`M${x},${y - 15 * s} L${x - 4 * s},${y - 11 * s} L${x + 4 * s},${y - 7 * s} L${x - 4 * s},${y - 3 * s} L${x + 4 * s},${y + 1 * s} L${x},${y + 5 * s}`}
        fill="none"
        stroke={C.derivative}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
      {/* Marcas de escala */}
      {[-12, -6, 0, 6].map((dy) => (
        <line key={dy} x1={x + 3 * s} y1={y + dy * s} x2={x + 7 * s} y2={y + dy * s} stroke={C.muted} strokeWidth={1} />
      ))}
      {/* Vástago y gancho inferior */}
      <line x1={x} y1={y + 14 * s} x2={x} y2={y + 20 * s} stroke={C.ink} strokeWidth={1.5} />
      <path d={`M${x},${y + 20 * s} C${x + 4.5 * s},${y + 20 * s} ${x + 4.5 * s},${y + 26 * s} ${x},${y + 26 * s} C${x - 3 * s},${y + 26 * s} ${x - 3 * s},${y + 23 * s} ${x - 1 * s},${y + 22 * s}`} fill="none" stroke={C.ink} strokeWidth={1.5} strokeLinecap="round" />
    </g>
  );
}

function RaquetaNieveFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const s = w / 116;
  return (
    <g pointerEvents="none">
      {/* Marco ovalado exterior */}
      <ellipse cx={x} cy={y} rx={52 * s} ry={13 * s} fill={`${C.curve}22`} stroke={C.ink} strokeWidth={1.8} />
      <ellipse cx={x} cy={y} rx={44 * s} ry={8.5 * s} fill="none" stroke={C.curve} strokeWidth={1} />
      {/* Rejilla trenzada */}
      {[-30, -15, 0, 15, 30].map((dx) => (
        <line key={dx} x1={x + dx * s} y1={y - 9 * s} x2={x + dx * s} y2={y + 9 * s} stroke={C.muted} strokeWidth={1} strokeOpacity={0.7} />
      ))}
      {/* Correa central para la bota */}
      <rect x={x - 15 * s} y={y - 7 * s} width={30 * s} height={14 * s} rx={4} fill={`${C.secant}44`} stroke={C.ink} strokeWidth={1.3} />
    </g>
  );
}

export function CajaTallerSketch({ x, y, w = 72, h = 56, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <CajaTaller x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AutobusSketch({ x, y, w = 64, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <AutobusFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}

export function PesaSketch({ x, y, w = 42, h = 48, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Pesa x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function DinamometroSketch({ x, y, h = 56, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <DinamometroFallback x={x} y={y} h={h} />
    </FiguraTecnica>
  );
}

export function RaquetaNieveSketch({ x, y, w = 116, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <RaquetaNieveFallback x={x} y={y} w={w} />
    </FiguraTecnica>
  );
}
