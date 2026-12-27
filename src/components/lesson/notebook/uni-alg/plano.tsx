"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { CAL, q } from "../uni-calc/dibujo";
import { Grafica, type Ejes, type Marca } from "../uni-calc/grafica";

/**
 * Plano complejo de Álgebra (illi university): el graficador de Cálculo con ejes «Re» e «Im» y la misma escala en los
 * dos ejes, para que los ángulos y las circunferencias se vean como son. Encima van vectores, circunferencias, arcos
 * de ángulo, polígonos y dos asas: una que salta por una rejilla y otra en polares (módulo y ángulo).
 */

export type Cx = [number, number];

/** Rectángulo de dibujo del graficador (480 × 320 con márgenes): ancho 426 y alto 276. */
const ANCHO = 426;
const ALTO = 276;

/** Vista con la misma escala en los dos ejes: centro y alto en unidades. */
export function vistaPlano(cx: number, cy: number, alto: number) {
  const ancho = (alto * ANCHO) / ALTO;
  return { xMin: cx - ancho / 2, xMax: cx + ancho / 2, yMin: cy - alto / 2, yMax: cy + alto / 2 };
}

export function Plano({
  label,
  centro = [0, 0],
  alto,
  interactive = false,
  xMarcas,
  yMarcas,
  overlay,
  ejes = ["Re", "Im"],
  children,
}: {
  label: string;
  /** Rótulos de los ejes: «Re» e «Im» en el plano complejo; «x» e «y» en el plano real. */
  ejes?: [string, string];
  centro?: Cx;
  alto: number;
  interactive?: boolean;
  xMarcas?: Marca[];
  yMarcas?: Marca[];
  overlay?: (e: Ejes) => ReactNode;
  children: (e: Ejes) => ReactNode;
}) {
  return (
    <Grafica
      label={label}
      vista={vistaPlano(centro[0], centro[1], alto)}
      xLabel={ejes[0]}
      yLabel={ejes[1]}
      xMarcas={xMarcas}
      yMarcas={yMarcas}
      interactive={interactive}
      overlay={overlay}
    >
      {children}
    </Grafica>
  );
}

/**
 * Rótulo con la forma polar r_θ: el subíndice va tras `_{…}`, también detrás de una cifra («1,2_{π/6}»), que el
 * rótulo general (`hsub`) solo admite tras una letra.
 */
export function conSub(text: string): ReactNode {
  const parts = text.split(/_\{([^}]*)\}/);
  if (parts.length === 1) return text;
  return parts.map((part, k) =>
    k % 2 === 1 ? (
      <tspan key={k} dy="0.3em" fontSize="72%">
        {part}
      </tspan>
    ) : (
      <tspan key={k} dy={k === 0 ? undefined : "-0.3em"}>
        {part}
      </tspan>
    ),
  );
}

/** Píxeles por unidad del plano (igual en los dos ejes). */
export const escala = (e: Ejes) => e.X(1) - e.X(0);

/** Vector de `a` a `b` con punta de flecha. */
export function Vector({
  e,
  a = [0, 0],
  b,
  color = CAL.f,
  width = 2.2,
  dashed = false,
}: {
  e: Ejes;
  a?: Cx;
  b: Cx;
  color?: string;
  width?: number;
  dashed?: boolean;
}) {
  const x1 = e.X(a[0]);
  const y1 = e.Y(a[1]);
  const x2 = e.X(b[0]);
  const y2 = e.Y(b[1]);
  const len = Math.hypot(x2 - x1, y2 - y1);
  if (len < 1) return null;
  const ux = (x2 - x1) / len;
  const uy = (y2 - y1) / len;
  const head = Math.min(10, len * 0.4);
  const bx = x2 - ux * head;
  const by = y2 - uy * head;
  const px = -uy * head * 0.45;
  const py = ux * head * 0.45;
  return (
    <g>
      <line x1={q(x1)} y1={q(y1)} x2={q(bx)} y2={q(by)} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "5 4" : undefined} />
      <polygon points={`${q(x2)},${q(y2)} ${q(bx + px)},${q(by + py)} ${q(bx - px)},${q(by - py)}`} fill={color} />
    </g>
  );
}

/** Circunferencia de centro `c` y radio `r` (en unidades del plano), con relleno opcional. */
export function Circulo({
  e,
  c = [0, 0],
  r,
  color = CAL.muted,
  dashed = true,
  fill = "none",
  fillOpacity = 1,
  width = 1.5,
}: {
  e: Ejes;
  c?: Cx;
  r: number;
  color?: string;
  dashed?: boolean;
  fill?: string;
  fillOpacity?: number;
  width?: number;
}) {
  return (
    <circle
      cx={q(e.X(c[0]))}
      cy={q(e.Y(c[1]))}
      r={q(r * escala(e))}
      fill={fill}
      fillOpacity={fillOpacity}
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dashed ? "5 4" : undefined}
    />
  );
}

/** Arco de ángulo alrededor de `c`, de `desde` a `hasta` (radianes, sentido antihorario si hasta > desde). */
export function Arco({
  e,
  c = [0, 0],
  desde,
  hasta,
  radio = 26,
  color = CAL.p,
  flecha = false,
}: {
  e: Ejes;
  c?: Cx;
  desde: number;
  hasta: number;
  /** Radio en píxeles. */
  radio?: number;
  color?: string;
  flecha?: boolean;
}) {
  if (Math.abs(hasta - desde) < 1e-9) return null;
  const cx = e.X(c[0]);
  const cy = e.Y(c[1]);
  const pts: string[] = [];
  const n = Math.max(8, Math.ceil(Math.abs(hasta - desde) * 24));
  for (let k = 0; k <= n; k += 1) {
    const t = desde + ((hasta - desde) * k) / n;
    pts.push(`${q(cx + radio * Math.cos(t))},${q(cy - radio * Math.sin(t))}`);
  }
  const t = hasta;
  const s = Math.sign(hasta - desde);
  // Punta tangente al arco en el extremo final.
  const ex = cx + radio * Math.cos(t);
  const ey = cy - radio * Math.sin(t);
  const tx = -Math.sin(t) * s;
  const ty = -Math.cos(t) * s;
  return (
    <g>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={1.6} />
      {flecha && (
        <polygon
          points={`${q(ex + tx * 6)},${q(ey + ty * 6)} ${q(ex - tx * 2 + Math.cos(t) * 4)},${q(ey - ty * 2 - Math.sin(t) * 4)} ${q(ex - tx * 2 - Math.cos(t) * 4)},${q(ey - ty * 2 + Math.sin(t) * 4)}`}
          fill={color}
        />
      )}
    </g>
  );
}

/** Polígono cerrado por los puntos dados. */
export function Poligono({
  e,
  pts,
  color = CAL.g,
  fill = CAL.gTint,
  fillOpacity = 0.6,
  dashed = false,
}: {
  e: Ejes;
  pts: readonly Cx[];
  color?: string;
  fill?: string;
  fillOpacity?: number;
  dashed?: boolean;
}) {
  return (
    <polygon
      points={pts.map(([x, y]) => `${q(e.X(x))},${q(e.Y(y))}`).join(" ")}
      fill={fill}
      fillOpacity={fillOpacity}
      stroke={color}
      strokeWidth={1.6}
      strokeDasharray={dashed ? "5 4" : undefined}
    />
  );
}

/** Marca de ángulo recto en `c` entre las direcciones de `u` y `v`. */
export function AnguloRecto({ e, c = [0, 0], u, v, color = CAL.ok }: { e: Ejes; c?: Cx; u: Cx; v: Cx; color?: string }) {
  const s = 11;
  const unit = (w: Cx) => {
    const dx = e.X(w[0]) - e.X(0);
    const dy = e.Y(w[1]) - e.Y(0);
    const l = Math.hypot(dx, dy) || 1;
    return [dx / l, dy / l] as const;
  };
  const [ux, uy] = unit(u);
  const [vx, vy] = unit(v);
  const cx = e.X(c[0]);
  const cy = e.Y(c[1]);
  const p = (a: number, b: number) => `${q(cx + a)},${q(cy + b)}`;
  return <polyline points={`${p(ux * s, uy * s)} ${p(ux * s + vx * s, uy * s + vy * s)} ${p(vx * s, vy * s)}`} fill="none" stroke={color} strokeWidth={1.6} />;
}

/** Asa que salta por los nudos de una rejilla de paso `paso`; las flechas la mueven un nudo. */
export function ArrastreRejilla({
  e,
  z,
  label,
  onChange,
  paso = 1,
  min = [e.vista.xMin, e.vista.yMin],
  max = [e.vista.xMax, e.vista.yMax],
  color = CAL.p,
}: {
  e: Ejes;
  z: Cx;
  label: string;
  onChange: (z: Cx) => void;
  paso?: number;
  min?: Cx;
  max?: Cx;
  color?: string;
}) {
  const snap = (v: number, lo: number, hi: number) => Number(Math.min(hi, Math.max(lo, Math.round(v / paso) * paso)).toFixed(6));
  return (
    <DraggablePoint
      x={q(e.X(z[0]))}
      y={q(e.Y(z[1]))}
      label={label}
      color={color}
      step={paso * escala(e)}
      onMove={(mx, my) => {
        const next: Cx = [snap(e.unX(mx), min[0], max[0]), snap(e.unY(my), min[1], max[1])];
        if (next[0] !== z[0] || next[1] !== z[1]) onChange(next);
      }}
    />
  );
}

/** Lleva un índice de ángulo (múltiplos de 2π/`vuelta`) al intervalo (−vuelta/2; vuelta/2]. */
export function principalK(k: number, vuelta = 24) {
  const m = ((k % vuelta) + vuelta) % vuelta;
  return m > vuelta / 2 ? m - vuelta : m;
}

/**
 * Asa en polares: el módulo salta de `rPaso` en `rPaso` y el ángulo de 2π/`vuelta` en 2π/`vuelta` (por defecto, π/12).
 * Con el teclado, ← y → giran (← en sentido antihorario) y ↑ y ↓ cambian el módulo.
 */
export function ArrastrePolar({
  e,
  r,
  k,
  label,
  onChange,
  rPaso = 0.5,
  rMin = 0.5,
  rMax = 3,
  vuelta = 24,
  color = CAL.p,
}: {
  e: Ejes;
  r: number;
  k: number;
  label: string;
  onChange: (r: number, k: number) => void;
  rPaso?: number;
  rMin?: number;
  rMax?: number;
  vuelta?: number;
  color?: string;
}) {
  const a = (2 * Math.PI) / vuelta;
  const clampR = (v: number) => Number(Math.min(rMax, Math.max(rMin, Math.round(v / rPaso) * rPaso)).toFixed(6));
  const onKey = (event: KeyboardEvent<SVGGElement>) => {
    const keys: Record<string, [number, number]> = {
      ArrowLeft: [0, 1],
      ArrowRight: [0, -1],
      ArrowUp: [rPaso, 0],
      ArrowDown: [-rPaso, 0],
    };
    const move = keys[event.key];
    if (!move) return;
    event.preventDefault();
    event.stopPropagation();
    const nr = clampR(r + move[0]);
    const nk = principalK(k + move[1], vuelta);
    if (nr !== r || nk !== k) onChange(nr, nk);
  };
  return (
    <g onKeyDownCapture={onKey}>
      <DraggablePoint
        x={q(e.X(r * Math.cos(k * a)))}
        y={q(e.Y(r * Math.sin(k * a)))}
        label={label}
        color={color}
        step={rPaso * escala(e)}
        onMove={(mx, my) => {
          const x = e.unX(mx);
          const y = e.unY(my);
          const nr = rMin === rMax ? rMin : clampR(Math.hypot(x, y));
          const nk = principalK(Math.round(Math.atan2(y, x) / a), vuelta);
          if (nr !== r || nk !== k) onChange(nr, nk);
        }}
      />
    </g>
  );
}
