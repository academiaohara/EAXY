"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** Agarre SVG con desplazamiento relativo para conservar el punto de contacto. */
export function Agarre({ x, y, label, onMove, onStep, children }: {
  x: number;
  y: number;
  label: string;
  onMove: (x: number, y: number) => void;
  onStep: (direction: number, key: string) => void;
  children: ReactNode;
}) {
  const offset = useRef({ x: 0, y: 0 });
  function local(e: PointerEvent<SVGGElement>) {
    const svg = e.currentTarget.ownerSVGElement;
    const matrix = svg?.getScreenCTM();
    if (!svg || !matrix) return null;
    const p = svg.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    return p.matrixTransform(matrix.inverse());
  }
  return <g transform={`translate(${x} ${y})`} role="button" tabIndex={0}
    aria-label={label} className="nb-drag-point" data-notebook-interactive="true"
    onPointerDown={(e) => {
      const p = local(e);
      if (!p) return;
      e.preventDefault();
      e.stopPropagation();
      offset.current = { x: p.x - x, y: p.y - y };
      e.currentTarget.focus();
      e.currentTarget.setPointerCapture(e.pointerId);
    }}
    onPointerMove={(e) => {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
      const p = local(e);
      if (p) onMove(p.x - offset.current.x, p.y - offset.current.y);
    }}
    onPointerUp={(e) => {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    }}
    onKeyDown={(e) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      onStep(e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 1, e.key);
    }}>
    <rect x={-15} y={-15} width={30} height={30} fill="transparent" />
    {children}
  </g>;
}
