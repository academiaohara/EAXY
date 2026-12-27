"use client";

import type { ReactNode } from "react";
import { C } from "../kit";
import { decimalNumber } from "../format";
import { hsub } from "../svg-sub";

/**
 * Piezas comunes de Cálculo (illi university): paleta y tarjetas de lectura en el estilo de Máquinas Eléctricas
 * (`uni-me/tema1-primitivas.tsx`): trazo regular, tintas planas y tarjetas redondeadas con cifras tabulares.
 */

export const LEVEL = "Cálculo; Tema 1";
export const LEVEL_2 = "Cálculo; Tema 2";
export const LEVEL_3 = "Cálculo; Tema 3";
export const LEVEL_4 = "Cálculo; Tema 4";

export const CAL = {
  /** La función: azul de tinta. */
  f: C.curve,
  fTint: "#edf4ff",
  /** Rectas tangentes y lo que sale bien. */
  ok: C.tangent,
  okTint: "#e8f7ee",
  /** Secantes, aproximaciones y la segunda función. */
  g: C.secant,
  gTint: "#fffbeb",
  /** Puntos y parámetros que se arrastran. */
  p: C.point,
  pTint: "#f6eefb",
  /** Errores, asíntotas y lo que no vale. */
  bad: C.derivative,
  badTint: "#fff3ee",
  ink: C.ink,
  muted: C.muted,
  grid: "#d8e3ef",
  axis: "#334155",
  card: "#f8fafc",
  cardBorder: "#e2e8f0",
} as const;

/**
 * Redondea una coordenada a centésimas: las funciones trigonométricas pueden diferir en el último decimal entre el
 * servidor y el navegador, y eso rompe la hidratación.
 */
export const q = (v: number) => Math.round(v * 100) / 100;

/** Número para rótulos: coma decimal, signo menos tipográfico y sin ceros de más. */
export const n = (v: number, digits = 2) => decimalNumber(v, digits).plain;

/** «= 0,5» o «≈ 0,33» para rótulos del dibujo. */
export const rel = (v: number, digits = 2) => {
  const d = decimalNumber(v, digits);
  return `${d.exact ? "=" : "≈"}\u00A0${d.plain}`;
};

/** Tarjeta de lectura en el dibujo: líneas con cifras tabulares, en verde cuando el reto está conseguido. */
export function Lectura({
  x,
  y,
  w,
  lines,
  tone = "neutral",
  align = "middle",
}: {
  x: number;
  y: number;
  w: number;
  lines: ReactNode[];
  tone?: "neutral" | "ok" | "bad" | "p";
  align?: "middle" | "start";
}) {
  const color = tone === "ok" ? CAL.ok : tone === "bad" ? CAL.bad : tone === "p" ? CAL.p : CAL.ink;
  const fill = tone === "ok" ? CAL.okTint : tone === "bad" ? CAL.badTint : tone === "p" ? CAL.pTint : CAL.card;
  const h = 12 + lines.length * 17;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={tone === "neutral" ? CAL.cardBorder : color} strokeOpacity={0.5} />
      {lines.map((line, k) => (
        <text
          key={k}
          x={align === "middle" ? x + w / 2 : x + 10}
          y={y + 20 + k * 17}
          textAnchor={align}
          fontSize={12.5}
          fontWeight={k === 0 ? 700 : 500}
          fill={color}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {hsub(line)}
        </text>
      ))}
    </g>
  );
}

/** Botón dibujado dentro del SVG (+, −, elegir una opción): pulsable con el ratón y con el teclado. */
export function BotonSvg({
  x,
  y,
  w = 30,
  h = 26,
  label,
  text,
  onPress,
  active = false,
  disabled = false,
  color = CAL.p,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  label: string;
  text: string;
  onPress: () => void;
  active?: boolean;
  disabled?: boolean;
  color?: string;
}) {
  return (
    <g
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-pressed={active}
      aria-disabled={disabled}
      data-notebook-interactive="true"
      style={{ cursor: disabled ? "default" : "pointer" }}
      onClick={() => !disabled && onPress()}
      onKeyDown={(event) => {
        if (disabled || (event.key !== "Enter" && event.key !== " ")) return;
        event.preventDefault();
        onPress();
      }}
    >
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={7}
        fill={active ? color : "#fffef7"}
        stroke={disabled ? CAL.cardBorder : color}
        strokeWidth={1.4}
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + 5}
        textAnchor="middle"
        fontSize={14}
        fontWeight={700}
        fill={active ? "#fffef7" : disabled ? CAL.muted : color}
      >
        {hsub(text)}
      </text>
    </g>
  );
}
