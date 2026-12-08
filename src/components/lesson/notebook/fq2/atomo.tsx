"use client";

import { DraggablePoint } from "../primitives";
import { C } from "../kit";

/** Piezas compartidas del tema 04 (estructura de la materia) de Física y Química 2.º ESO. */

/** Electrones por capa (modelo de capas sencillo: 2, 8, 8…). */
export function shells(electrons: number) {
  const caps = [2, 8, 8, 18];
  const out: number[] = [];
  let left = Math.max(0, electrons);
  for (const cap of caps) {
    if (left <= 0) break;
    out.push(Math.min(cap, left));
    left -= cap;
  }
  return out;
}

export const ELEMENTS = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar"];
export const ELEMENT_NAMES = ["", "hidrógeno", "helio", "litio", "berilio", "boro", "carbono", "nitrógeno", "oxígeno", "flúor", "neón", "sodio", "magnesio", "aluminio", "silicio", "fósforo", "azufre", "cloro", "argón"];

/** Átomo de capas: núcleo con protones y neutrones, y electrones en órbitas. */
export function Atom({ cx, cy, protons, neutrons, electrons, scale = 1 }: { cx: number; cy: number; protons: number; neutrons: number; electrons: number; scale?: number }) {
  const sh = shells(electrons);
  // Protones y neutrones intercalados para que el núcleo se vea mezclado.
  const nucleus: boolean[] = [];
  for (let k = 0; k < Math.max(protons, neutrons); k++) {
    if (k < protons) nucleus.push(true);
    if (k < neutrons) nucleus.push(false);
  }
  return (
    <g>
      {nucleus.map((isProton, i) => {
        const a = i * 2.4;
        const r = 4 * Math.sqrt(i) * scale;
        return <circle key={i} cx={cx + r * Math.cos(a)} cy={cy + r * Math.sin(a)} r={5 * scale} fill={isProton ? C.derivative : C.muted} />;
      })}
      {sh.map((n, s) => {
        const r = (46 + s * 32) * scale;
        return (
          <g key={s}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.muted} strokeDasharray="4 4" />
            {Array.from({ length: n }, (_, i) => {
              const a = (2 * Math.PI * i) / n - Math.PI / 2;
              return <circle key={i} cx={cx + r * Math.cos(a)} cy={cy + r * Math.sin(a)} r={5 * scale} fill={C.curve} />;
            })}
          </g>
        );
      })}
    </g>
  );
}

/**
 * Carril para contar arrastrando: un punto que recorre `max` casillas. Se usa
 * para fijar cuántas partículas hay, sin teclear números.
 */
export function Rail({
  x0,
  y,
  width,
  value,
  max,
  label,
  color,
  onChange,
}: {
  x0: number;
  y: number;
  width: number;
  value: number;
  max: number;
  label: string;
  color: string;
  onChange: (v: number) => void;
}) {
  const step = width / max;
  return (
    <g>
      <line x1={x0} x2={x0 + width} y1={y} y2={y} stroke={C.muted} strokeWidth={2} />
      {Array.from({ length: max + 1 }, (_, i) => (
        <circle key={i} cx={x0 + i * step} cy={y} r={i <= value ? 3.5 : 2} fill={i <= value && i > 0 ? color : C.muted} />
      ))}
      <text x={x0 - 10} y={y + 4} textAnchor="end" fontSize={13} fill={color}>
        {label}
      </text>
      <text x={x0 + width + 12} y={y + 5} fontSize={15} fill={color}>
        {value}
      </text>
      <DraggablePoint
        x={x0 + value * step}
        y={y}
        label={`${label}: ${value}`}
        color={color}
        step={step}
        onMove={(mx) => onChange(Math.max(0, Math.min(max, Math.round((mx - x0) / step))))}
      />
    </g>
  );
}
