"use client";

import type { ReactNode } from "react";
import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { norm, type Polar, type Z } from "./complejos";

/** Plano complejo de −5 a 5 en los dos ejes, con la misma escala, en el marco 480 × 320. */
export const CX = 240,
  CY = 160,
  U = 28,
  LIM = 5;
export const zx = (a: number) => CX + a * U;
export const zy = (b: number) => CY - b * U;
const rad = (d: number) => (d * Math.PI) / 180;
export const fromPolar = ([r, t]: Polar): Z => [r * Math.cos(rad(t)), r * Math.sin(rad(t))];

export function ComplexPlane({ polarGrid = false, xy = false, children }: { polarGrid?: boolean; xy?: boolean; children?: ReactNode }) {
  const ticks = Array.from({ length: 2 * LIM + 1 }, (_, k) => k - LIM);
  return (
    <g>
      <g pointerEvents="none">
        {!polarGrid &&
          ticks.map((v) => (
            <g key={v}>
              <line x1={zx(v)} x2={zx(v)} y1={zy(LIM)} y2={zy(-LIM)} stroke="#bed0e3" strokeOpacity={0.5} />
              <line x1={zx(-LIM)} x2={zx(LIM)} y1={zy(v)} y2={zy(v)} stroke="#bed0e3" strokeOpacity={0.5} />
            </g>
          ))}
        {polarGrid && (
          <>
            {[1, 2, 3, 4, 5].map((r) => (
              <circle key={r} cx={CX} cy={CY} r={r * U} fill="none" stroke="#bed0e3" strokeOpacity={0.7} />
            ))}
            {Array.from({ length: 12 }, (_, k) => k * 30).map((t) => (
              <line key={t} x1={CX} y1={CY} x2={zx(5 * Math.cos(rad(t)))} y2={zy(5 * Math.sin(rad(t)))} stroke="#bed0e3" strokeOpacity={0.6} />
            ))}
          </>
        )}
        <line x1={zx(-LIM) - 12} x2={zx(LIM) + 12} y1={CY} y2={CY} stroke={C.ink} strokeWidth={1.4} />
        <line x1={CX} x2={CX} y1={zy(LIM) - 10} y2={zy(-LIM) + 10} stroke={C.ink} strokeWidth={1.4} />
        <text x={zx(LIM) + 16} y={CY + 4} fontSize={12} fontWeight={700} fill={C.ink}>
          {xy ? "x" : "Re"}
        </text>
        <text x={CX + 6} y={zy(LIM) - 2} fontSize={12} fontWeight={700} fill={C.ink}>
          {xy ? "y" : "Im"}
        </text>
        {[-4, -2, 2, 4].map((v) => (
          <g key={v}>
            <text x={zx(v)} y={CY + 15} textAnchor="middle" fontSize={10} fill={C.muted}>
              {String(v).replace("-", "−")}
            </text>
            <text x={CX - 5} y={zy(v) + 4} textAnchor="end" fontSize={10} fill={C.muted}>
              {`${String(v).replace("-", "−")}${xy ? "" : "i"}`}
            </text>
          </g>
        ))}
      </g>
      {children}
    </g>
  );
}

/** Punto del plano con su nombre; con `vector`, también la flecha desde el origen. */
export function ZPoint({ z, name, color = C.point, vector = false, dx = 8, dy = -8 }: { z: Z; name?: string; color?: string; vector?: boolean; dx?: number; dy?: number }) {
  return (
    <g pointerEvents="none">
      {vector && <line x1={CX} y1={CY} x2={zx(z[0])} y2={zy(z[1])} stroke={color} strokeWidth={2.2} />}
      <circle cx={zx(z[0])} cy={zy(z[1])} r={5} fill={color} />
      {name && (
        <text x={zx(z[0]) + dx} y={zy(z[1]) + dy} fontSize={13} fontWeight={700} fill={color} textAnchor={dx < 0 ? "end" : "start"}>
          {name}
        </text>
      )}
    </g>
  );
}

/** Punto arrastrable que cae en coordenadas enteras; las flechas lo mueven una unidad. */
export function ZHandle({ z, label, color = C.point, onChange }: { z: Z; label: string; color?: string; onChange: (z: Z) => void }) {
  const clamp = (v: number) => Math.max(-LIM, Math.min(LIM, Math.round(v)));
  return <DraggablePoint x={zx(z[0])} y={zy(z[1])} label={label} color={color} step={U} onMove={(mx, my) => onChange([clamp((mx - CX) / U), clamp((CY - my) / U)])} />;
}

/**
 * Punto en forma polar: el módulo va de 1 en 1 (de 1 a 5) y el argumento de
 * 15° en 15°. Con el teclado, ↑/↓ cambian el módulo y ←/→ giran.
 */
export function PolarHandle({ p, label, color = C.point, onChange }: { p: Polar; label: string; color?: string; onChange: (p: Polar) => void }) {
  const [x, y] = fromPolar(p);
  return (
    <g
      onKeyDownCapture={(ev) => {
        const [r, t] = p;
        const next: Polar | null =
          ev.key === "ArrowUp"
            ? [Math.min(5, r + 1), t]
            : ev.key === "ArrowDown"
              ? [Math.max(1, r - 1), t]
              : ev.key === "ArrowLeft"
                ? [r, norm(t + 15)]
                : ev.key === "ArrowRight"
                  ? [r, norm(t - 15)]
                  : null;
        if (!next) return;
        ev.preventDefault();
        ev.stopPropagation();
        onChange(next);
      }}
    >
      <DraggablePoint
        x={zx(x)}
        y={zy(y)}
        label={label}
        color={color}
        step={U}
        onMove={(mx, my) => {
          const a = (mx - CX) / U;
          const b = (CY - my) / U;
          const r = Math.max(1, Math.min(5, Math.round(Math.hypot(a, b))));
          const t = norm(Math.round((Math.atan2(b, a) * 180) / Math.PI / 15) * 15);
          onChange([r, t]);
        }}
      />
    </g>
  );
}
