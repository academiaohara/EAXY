"use client";

import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Pesa } from "../fq3/fuerzas";
import { Coche, Cronometro, Regla } from "../fq3/instrumentos";
import { BalanzaPesas } from "../fq3/materiales";

type SketchProps = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  opacity?: number;
  rotate?: number;
};

const r2 = (n: number) => Number(n.toFixed(2));

function BrujulaVectorFallback({ x, y, w }: { x: number; y: number; w: number }) {
  const r = w * 0.4;
  const rad = (-32 * Math.PI) / 180;
  const nx = r2(Math.cos(rad) * r * 0.68);
  const ny = r2(Math.sin(rad) * r * 0.68);
  const px = r2(-Math.sin(rad) * r * 0.2);
  const py = r2(Math.cos(rad) * r * 0.2);
  return (
    <g>
      <circle cx={x} cy={r2(y - r * 1.15)} r={r2(r * 0.18)} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <circle cx={x} cy={y} r={r2(r)} fill="#fffef7" stroke={C.ink} strokeWidth={1.7} />
      <circle cx={x} cy={y} r={r2(r * 0.82)} fill={`${C.secant}18`} stroke={C.muted} strokeOpacity={0.5} strokeWidth={1} />
      {[0, 90, 180, 270].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={r2(x + Math.cos(a) * r * 0.72)}
            y1={r2(y + Math.sin(a) * r * 0.72)}
            x2={r2(x + Math.cos(a) * r * 0.94)}
            y2={r2(y + Math.sin(a) * r * 0.94)}
            stroke={C.ink}
            strokeWidth={1.3}
          />
        );
      })}
      <polygon points={`${r2(x + nx)},${r2(y + ny)} ${r2(x + px)},${r2(y + py)} ${r2(x - px)},${r2(y - py)}`} fill={C.derivative} stroke={C.ink} strokeWidth={1} strokeLinejoin="round" />
      <polygon points={`${r2(x - nx)},${r2(y - ny)} ${r2(x + px)},${r2(y + py)} ${r2(x - px)},${r2(y - py)}`} fill={`${C.curve}65`} stroke={C.ink} strokeWidth={1} strokeLinejoin="round" />
      <circle cx={x} cy={y} r={2} fill={C.ink} />
    </g>
  );
}

function MuellePesaFallback({ x, y, h }: { x: number; y: number; h: number }) {
  const s = h / 64;
  const topY = y - 26 * s;
  const springTop = topY + 6 * s;
  const springBottom = y + 8 * s;
  const turns = 6;
  const dx = 7 * s;
  let d = `M${r2(x)},${r2(topY)} L${r2(x)},${r2(springTop)}`;
  for (let i = 1; i <= turns; i++) {
    const yy = springTop + ((springBottom - springTop) * i) / (turns + 1);
    const xx = i % 2 === 1 ? x + dx : x - dx;
    d += ` L${r2(xx)},${r2(yy)}`;
  }
  d += ` L${r2(x)},${r2(springBottom)} L${r2(x)},${r2(springBottom + 5 * s)}`;

  return (
    <g>
      <line x1={r2(x - 14 * s)} y1={r2(topY)} x2={r2(x + 14 * s)} y2={r2(topY)} stroke={C.ink} strokeWidth={2} strokeLinecap="round" />
      {[-10, -4, 2, 8].map((ox) => (
        <line key={ox} x1={r2(x + ox * s)} y1={r2(topY)} x2={r2(x + (ox + 3) * s)} y2={r2(topY - 4 * s)} stroke={C.ink} strokeWidth={1.2} />
      ))}
      <path d={d} fill="none" stroke={C.ink} strokeWidth={1.6} strokeLinejoin="round" strokeLinecap="round" />
      <path
        d={`M${r2(x - 7 * s)},${r2(springBottom + 5 * s)} H${r2(x + 7 * s)} L${r2(x + 10 * s)},${r2(springBottom + 19 * s)} H${r2(x - 10 * s)} Z`}
        fill={`${C.derivative}40`}
        stroke={C.ink}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </g>
  );
}

export function PesaSketch({ x, y, w = 42, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <Pesa x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function CronometroSketch({ x, y, w = 44, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <Cronometro x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function CocheVelocidadSketch({ x, y, w = 68, h = 38, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <Coche x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function BalanzaPesasSketch({ x, y, w = 52, h = w, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <BalanzaPesas x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function ReglaLapizSketch({ x, y, w = 56, h = 42, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <Regla x={x} y={y} w={w} h={h} />
      </FiguraTecnica>
    </g>
  );
}

export function BrujulaVectorSketch({ x, y, w = 40, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <BrujulaVectorFallback x={x} y={y} w={w} />
      </FiguraTecnica>
    </g>
  );
}

export function MuellePesaSketch({ x, y, h = 62, opacity = 1, rotate = 0 }: SketchProps) {
  return (
    <g pointerEvents="none">
      <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
        <MuellePesaFallback x={x} y={y} h={h} />
      </FiguraTecnica>
    </g>
  );
}
