import { C } from "../kit";
import { FiguraTecnica } from "../figura-tecnica";
import { Surtidor } from "../fq3/industria";
import { Atomo, Coche } from "../fq3/instrumentos";
import { FosilAmonite } from "../fq3/materiales";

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

export function SurtidorSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Surtidor x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CocheVelocidadSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Coche x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function CamionSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-38} y={-18} width={48} height={36} rx={5} fill={`${C.muted}22`} stroke={C.ink} strokeWidth={2.8} />
        <path d="M10,-8 h18 l10,12 v14 h-28 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <rect x={15} y={-4} width={14} height={10} rx={2} fill={`${C.curve}25`} stroke={C.ink} strokeWidth={2} />
        <circle cx={-22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
        <circle cx={22} cy={22} r={8.5} fill="#fffef7" stroke={C.ink} strokeWidth={2.8} />
      </g>
    </FiguraTecnica>
  );
}

export function FosilDatacionSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <FosilAmonite x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function AtomoSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <Atomo x={x} y={y} w={w} h={h} />
    </FiguraTecnica>
  );
}

export function BotellaVinagreSketch({ x, y, w = 64, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <rect x={-9} y={-40} width={18} height={9} rx={2} fill={C.derivative} stroke={C.ink} strokeWidth={2.4} />
        <path d="M-7,-31 v13 l-13,15 v38 c0,4 3,7 7,7 h26 c4,0 7,-3 7,-7 v-38 l-13,-15 v-13 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.8} strokeLinejoin="round" />
        <path d="M-18,12 h36 v22 c0,3 -2,5 -5,5 h-26 c-3,0 -5,-2 -5,-5 z" fill={`${C.tangent}33`} />
        <rect x={-14} y={-1} width={28} height={22} rx={3} fill="#faf6ec" stroke={C.ink} strokeWidth={2} />
        <line x1={-9} y1={7} x2={9} y2={7} stroke={C.tangent} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={-7} y1={14} x2={7} y2={14} stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function AvionQuerosenoSketch({ x, y, w = 72, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-36,4 h58 c10,0 16,-4 18,-8 c-4,-6 -12,-8 -20,-8 h-40 l-12,-14 h-8 l6,14 h-10 l-6,-7 h-4 l4,13 z" fill="#fffef7" stroke={C.ink} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-6,-2 l-16,18 h10 l22,-18 z" fill={`${C.derivative}33`} stroke={C.ink} strokeWidth={2.4} strokeLinejoin="round" />
        <circle cx={-8} cy={-4} r={1.8} fill={C.ink} />
        <circle cx={2} cy={-4} r={1.8} fill={C.ink} />
        <circle cx={12} cy={-4} r={1.8} fill={C.ink} />
        <path d="M-46,10 h14" stroke={C.muted} strokeWidth={2} strokeDasharray="3 3" strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}

export function HeliceAdnSketch({ x, y, w = 68, h = w, opacity = 1, rotate = 0 }: SketchPlacementProps) {
  return (
    <FiguraTecnica x={x} y={y} opacity={opacity} rotate={rotate}>
      <g transform={scaledCenter(x, y, w, h)}>
        <path d="M-16,-38 c24,18 -8,38 16,56 c8,6 10,12 0,20" fill="none" stroke={C.secant} strokeWidth={3} strokeLinecap="round" />
        <path d="M16,-38 c-24,18 8,38 -16,56 c-8,6 -10,12 0,20" fill="none" stroke={C.curve} strokeWidth={3} strokeLinecap="round" />
        <line x1={-10} y1={-28} x2={10} y2={-28} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={-6} y1={-10} x2={6} y2={-10} stroke={C.derivative} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={-7} y1={8} x2={7} y2={8} stroke={C.ink} strokeWidth={2.2} strokeLinecap="round" />
        <line x1={-10} y1={26} x2={10} y2={26} stroke={C.tangent} strokeWidth={2.2} strokeLinecap="round" />
      </g>
    </FiguraTecnica>
  );
}
