"use client";

import { useState, type ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { hsub } from "../svg-sub";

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

/** Acción sobre una pieza del dibujo, también accesible desde el teclado. */
export function Piece({ label, act, children, disabled = false, focusable = true }: {
  label: string; act: () => void; children: ReactNode; disabled?: boolean; focusable?: boolean;
}) {
  const [focus, setFocus] = useState(false);
  return (
    <g role="button" aria-label={label} aria-disabled={disabled} tabIndex={focusable ? 0 : -1}
      data-notebook-interactive="true"
      style={{ cursor: disabled ? "default" : "pointer", outline: focus ? `2px solid ${C.point}` : undefined, outlineOffset: 3 }}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
      onClick={(event) => { event.stopPropagation(); if (!disabled) act(); }}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        event.stopPropagation();
        if (!disabled && !event.repeat) act();
      }}>
      {children}
    </g>
  );
}

/** Átomo de capas. En el reto de iones se puede transferir un electrón exterior. */
export function Atom({ cx, cy, protons, neutrons, electrons, scale = 1, release }: {
  cx: number; cy: number; protons: number; neutrons: number; electrons: number; scale?: number; release?: () => void;
}) {
  const sh = shells(electrons);
  // Protones y neutrones intercalados para que el núcleo se vea mezclado.
  const nucleus: boolean[] = [];
  for (let k = 0; k < Math.max(protons, neutrons); k++) {
    if (k < protons) nucleus.push(true);
    if (k < neutrons) nucleus.push(false);
  }
  const totalNucleons = protons + neutrons;
  const haloR = (5.8 * Math.sqrt(Math.max(1, totalNucleons - 1)) + 8) * scale;
  return (
    <g>
      {totalNucleons > 0 && <circle cx={cx} cy={cy} r={haloR} fill={`${C.derivative}14`} />}
      {nucleus.map((isProton, i) => {
        const a = i * 2.4;
        const r = 5.8 * Math.sqrt(i) * scale;
        const nx = cx + r * Math.cos(a);
        const ny = cy + r * Math.sin(a);
        return (
          <g key={i}>
            <circle cx={nx} cy={ny} r={5 * scale} fill={isProton ? C.derivative : C.muted} stroke="#fffef7" strokeWidth={0.9 * scale} />
            {isProton && <path d="M-2.4 0 H2.4 M0 -2.4 V2.4" transform={`translate(${nx} ${ny}) scale(${scale})`} stroke="#fff" strokeWidth={1.2} strokeLinecap="round" />}
          </g>
        );
      })}
      {sh.map((n, s) => {
        const r = (46 + s * 32) * scale;
        return (
          <g key={s}>
            <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.curve} strokeWidth={1.3} opacity={0.36} />
            {Array.from({ length: n }, (_, i) => {
              const a = (2 * Math.PI * i) / n - Math.PI / 2;
              const ex = cx + r * Math.cos(a);
              const ey = cy + r * Math.sin(a);
              const outer = release && s === sh.length - 1;
              const dot = (
                <g key={i}>
                  {outer && <circle cx={ex} cy={ey} r={16} fill={`${C.curve}12`} stroke={C.curve} strokeDasharray="3 3" />}
                  <circle cx={ex} cy={ey} r={(outer ? 10 : 6) * scale} fill={C.curve} stroke="#fff" strokeWidth={1.1} />
                  <path d={`M${ex - 3 * scale} ${ey} h${6 * scale}`} stroke="white" strokeWidth={1.5} strokeLinecap="round" />
                </g>
              );
              return outer && release ? (
                <Piece key={i} label="Ceder un electrón de la última capa" act={release} focusable={i === 0}>{dot}</Piece>
              ) : dot;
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
        {hsub(label)}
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
