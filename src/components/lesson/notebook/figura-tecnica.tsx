import type { ReactNode } from "react";

type Props = {
  x: number;
  y: number;
  opacity?: number;
  rotate?: number;
  children: ReactNode;
};

/** Agrupa una figura SVG sin bloquear los controles que hay debajo. */
export function FiguraTecnica({ x, y, opacity, rotate = 0, children }: Props) {
  return (
    <g
      pointerEvents="none"
      aria-hidden="true"
      opacity={opacity}
      transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined}
    >
      {children}
    </g>
  );
}
