"use client";

import { useState, type ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { hsub } from "../svg-sub";
import { BotonSvg, CAL, Lectura, n, q } from "../uni-calc/dibujo";
import { Segmento, type Ejes } from "../uni-calc/grafica";
import { intercambiar, sumarFila, type Matriz } from "./tema2";

/**
 * Piezas de dibujo del Tema 2 de Álgebra (illi university), en el marco 480 × 320 de la hoja: una matriz con
 * paréntesis y pivotes marcados, la mesa de operaciones de fila (Fᵢ + k·Fⱼ, intercambio y deshacer), una regla con un
 * asa para los parámetros y la recta a·x + b·y = c dentro de una gráfica.
 */

/** Hoja de dibujo vacía, 480 × 320. */
export function Hoja({ label, interactive = false, children }: { label: string; interactive?: boolean; children: ReactNode }) {
  return (
    <svg
      className="nb-graph"
      viewBox="0 0 480 320"
      role={interactive ? "group" : "img"}
      aria-label={label}
      {...(interactive ? { "data-notebook-interactive": "true" } : {})}
    >
      <title>{label}</title>
      {children}
    </svg>
  );
}

export type Celda = number | string;
const celda = (v: Celda) => (typeof v === "number" ? n(v) : v);

/**
 * Matriz dibujada con paréntesis. `sep` pone la raya de la ampliada antes de esa columna; `marca` tiñe celdas;
 * `pivotes` las rodea con un círculo.
 */
export function MatrizSvg({
  x,
  y,
  filas,
  cw = 44,
  ch = 30,
  sep,
  color = CAL.ink,
  marca,
  pivotes = [],
  fontSize = 17,
}: {
  x: number;
  y: number;
  filas: Celda[][];
  cw?: number;
  ch?: number;
  sep?: number;
  color?: string;
  marca?: (i: number, j: number) => string | undefined;
  pivotes?: [number, number][];
  fontSize?: number;
}) {
  const cols = filas[0]?.length ?? 0;
  const w = cols * cw;
  const h = filas.length * ch;
  const pad = 10;
  return (
    <g>
      {filas.map((fila, i) =>
        fila.map((_, j) => {
          const fill = marca?.(i, j);
          return fill ? <rect key={`m${i}-${j}`} x={x + pad + j * cw + 2} y={y + i * ch + 2} width={cw - 4} height={ch - 4} rx={5} fill={fill} /> : null;
        }),
      )}
      {pivotes.map(([i, j]) => (
        <circle key={`p${i}-${j}`} cx={q(x + pad + (j + 0.5) * cw)} cy={q(y + (i + 0.5) * ch)} r={Math.min(cw, ch) / 2 - 1} fill="none" stroke={CAL.ok} strokeWidth={1.8} />
      ))}
      <path d={`M${x + 8},${y} Q${x - 2},${y + h / 2} ${x + 8},${y + h}`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <path
        d={`M${x + 2 * pad + w - 8},${y} Q${x + 2 * pad + w + 2},${y + h / 2} ${x + 2 * pad + w - 8},${y + h}`}
        fill="none"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      {sep !== undefined && <line x1={x + pad + sep * cw} y1={y + 4} x2={x + pad + sep * cw} y2={y + h - 4} stroke={color} strokeWidth={1.4} />}
      {filas.map((fila, i) =>
        fila.map((v, j) => (
          <text key={`t${i}-${j}`} x={q(x + pad + (j + 0.5) * cw)} y={q(y + (i + 0.5) * ch + fontSize * 0.35)} textAnchor="middle" fontSize={fontSize} fill={color}>
            {hsub(celda(v))}
          </text>
        )),
      )}
    </g>
  );
}

/** Ancho total que ocupa una `MatrizSvg`. */
export const anchoMatriz = (cols: number, cw = 44) => cols * cw + 20;

/** Flecha horizontal con un rótulo encima (la operación que se hace entre dos matrices). */
export function FlechaPaso({ x, y, w = 56, label, color = CAL.p }: { x: number; y: number; w?: number; label?: string; color?: string }) {
  return (
    <g>
      <line x1={x} y1={y} x2={x + w - 6} y2={y} stroke={color} strokeWidth={1.8} />
      <path d={`M${x + w},${y} l-9,-5 v10 z`} fill={color} />
      {label && (
        <text x={x + w / 2} y={y - 8} textAnchor="middle" fontSize={12} fill={color}>
          {hsub(label)}
        </text>
      )}
    </g>
  );
}

/** Nombre de la operación Fd + k·Fp, como «F₂ − 2F₁». */
export function nombreOperacion(d: number, p: number, k: number) {
  const abs = Math.abs(k);
  return `F_${d + 1} ${k < 0 ? "−" : "+"} ${abs === 1 ? "" : abs}F_${p + 1}`;
}

/**
 * Mesa de operaciones de fila: se elige la fila que cambia, la que se le suma y el número k, y se aplica. Guarda la
 * historia para deshacer. La matriz actual es la última de `historia`.
 */
export function MesaFilas({
  label,
  historia,
  onChange,
  sep,
  cw = 48,
  solved = false,
  pie = [],
}: {
  label: string;
  historia: Matriz[];
  onChange: (historia: Matriz[]) => void;
  sep?: number;
  cw?: number;
  solved?: boolean;
  pie?: ReactNode[];
}) {
  const m = historia[historia.length - 1]!;
  const filas = m.length;
  const [d, setD] = useState(1);
  const [p, setP] = useState(0);
  const [k, setK] = useState(-1);
  const valida = d !== p && k !== 0;
  const ancho = anchoMatriz(m[0]!.length, cw);
  const mx = Math.max(36, (300 - ancho) / 2 + 14);
  const ch = 38;
  const my = 120 - (filas * ch) / 2;
  const ultima = historia.length > 1 ? `Último paso; ${historia.length - 1} operaci${historia.length === 2 ? "ón" : "ones"}` : "Matriz de partida";
  const tone = solved ? CAL.ok : CAL.ink;
  const bx = 318;
  const bw = 40;
  return (
    <Hoja label={label} interactive>
      <text x={mx} y={my - 16} fontSize={12} fill={CAL.muted}>
        {ultima}
      </text>
      {m.map((_, i) => (
        <text key={i} x={mx - 10} y={my + (i + 0.5) * ch + 5} textAnchor="end" fontSize={14} fontWeight={700} fill={i === d ? CAL.p : i === p ? CAL.g : CAL.muted}>
          {hsub(`F_${i + 1}`)}
        </text>
      ))}
      <MatrizSvg
        x={mx}
        y={my}
        filas={m}
        cw={cw}
        ch={ch}
        sep={sep}
        color={tone}
        marca={(i) => (solved ? undefined : i === d ? CAL.pTint : i === p ? CAL.gTint : undefined)}
      />
      {pie.length > 0 && <Lectura x={20} y={250} w={270} lines={pie} tone={solved ? "ok" : "neutral"} />}

      <text x={bx} y={22} fontSize={12} fill={CAL.p} fontWeight={700}>
        Fila que cambia
      </text>
      {m.map((_, i) => (
        <BotonSvg key={`d${i}`} x={bx + i * (bw + 6)} y={30} w={bw} label={`Fila que cambia F${i + 1}`} text={`F_${i + 1}`} active={d === i} onPress={() => setD(i)} />
      ))}
      <text x={bx} y={80} fontSize={12} fill={CAL.g} fontWeight={700}>
        Fila que se le suma
      </text>
      {m.map((_, i) => (
        <BotonSvg key={`p${i}`} x={bx + i * (bw + 6)} y={88} w={bw} label={`Fila que se suma F${i + 1}`} text={`F_${i + 1}`} color={CAL.g} active={p === i} onPress={() => setP(i)} />
      ))}
      <text x={bx} y={138} fontSize={12} fill={CAL.ink} fontWeight={700}>
        Veces que se suma; k
      </text>
      <BotonSvg x={bx} y={146} w={34} label="Disminuir k" text="−" disabled={k <= -5} onPress={() => setK((v) => Math.max(-5, v - 1))} />
      <text x={bx + 70} y={165} textAnchor="middle" fontSize={17} fontWeight={700} fill={CAL.ink}>
        {`k = ${n(k)}`}
      </text>
      <BotonSvg x={bx + 106} y={146} w={34} label="Aumentar k" text="+" disabled={k >= 5} onPress={() => setK((v) => Math.min(5, v + 1))} />
      <BotonSvg
        x={bx}
        y={190}
        w={146}
        h={30}
        label="Aplicar la operación"
        text={valida ? `${nombreOperacion(d, p, k)}` : "Elige dos filas"}
        disabled={!valida}
        onPress={() => onChange([...historia, sumarFila(m, d, p, k)])}
      />
      <BotonSvg
        x={bx}
        y={228}
        w={146}
        h={28}
        label="Intercambiar las filas"
        text={d !== p ? `F_${d + 1} ↔ F_${p + 1}` : "Intercambiar"}
        color={CAL.g}
        disabled={d === p}
        onPress={() => onChange([...historia, intercambiar(m, d, p)])}
      />
      <BotonSvg x={bx} y={266} w={146} h={28} label="Deshacer" text="Deshacer" color={CAL.muted} disabled={historia.length <= 1} onPress={() => onChange(historia.slice(0, -1))} />
    </Hoja>
  );
}

/** Regla horizontal con un asa que toma valores de `paso` en `paso` (un parámetro del ejercicio). */
export function Regla({
  x,
  y,
  w,
  min,
  max,
  paso = 1,
  valor,
  nombre,
  label,
  color = CAL.p,
  onChange,
}: {
  x: number;
  y: number;
  w: number;
  min: number;
  max: number;
  paso?: number;
  valor: number;
  nombre: string;
  label: string;
  color?: string;
  onChange: (v: number) => void;
}) {
  const X = (v: number) => x + ((v - min) / (max - min)) * w;
  const marcas = Array.from({ length: Math.round((max - min) / paso) + 1 }, (_, k) => min + k * paso);
  const snap = (px: number) => {
    const v = min + Math.round(((px - x) / w) * ((max - min) / paso)) * paso;
    return Number(Math.min(max, Math.max(min, v)).toFixed(6));
  };
  return (
    <g>
      <text x={x - 14} y={y + 5} textAnchor="end" fontSize={16} fontWeight={700} fill={color}>
        {nombre}
      </text>
      <line x1={x} y1={y} x2={x + w} y2={y} stroke={CAL.axis} strokeWidth={1.4} />
      {marcas.map((v) => (
        <g key={v}>
          <line x1={q(X(v))} y1={y - 5} x2={q(X(v))} y2={y + 5} stroke={CAL.axis} strokeWidth={1} />
          <text x={q(X(v))} y={y + 20} textAnchor="middle" fontSize={12} fill={CAL.muted}>
            {n(v)}
          </text>
        </g>
      ))}
      <DraggablePoint x={q(X(valor))} y={y} label={label} color={color} step={w / ((max - min) / paso)} onMove={(px) => onChange(snap(px))} />
    </g>
  );
}

/** La recta a·x + b·y = c, recortada a la vista de la gráfica. */
export function Linea({ e, a, b, c, color = CAL.f, dashed = false, width = 2.2 }: { e: Ejes; a: number; b: number; c: number; color?: string; dashed?: boolean; width?: number }) {
  const { xMin, xMax, yMin, yMax } = e.vista;
  if (a === 0 && b === 0) return null;
  const pts: [number, number][] =
    Math.abs(b) >= Math.abs(a)
      ? [
          [xMin, (c - a * xMin) / b],
          [xMax, (c - a * xMax) / b],
        ]
      : [
          [(c - b * yMin) / a, yMin],
          [(c - b * yMax) / a, yMax],
        ];
  return <Segmento e={e} a={pts[0]!} b={pts[1]!} color={color} dashed={dashed} width={width} />;
}

/** Ecuación «a·x + b·y = c» escrita para un rótulo. */
export function ecuacion(a: number, b: number, c: number) {
  const t = (k: number, v: string, first: boolean) => {
    if (k === 0) return "";
    const s = k < 0 ? "−" : first ? "" : "+";
    const abs = Math.abs(k);
    return `${first ? s : ` ${s} `}${abs === 1 ? "" : n(abs)}${v}`;
  };
  const left = `${t(a, "x", true)}${t(b, "y", a === 0)}`;
  return `${left || "0"} = ${n(c)}`;
}
