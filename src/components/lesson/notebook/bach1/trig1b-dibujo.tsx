"use client";

import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { AngleArc } from "../naturales-1eso/geo";
import { norm360 } from "./trig1b";

/** Circunferencia goniométrica completa en el marco 480 × 320. */
export const GCX = 240,
  GCY = 160,
  GR = 118;
const rad = (d: number) => (d * Math.PI) / 180;
export const onCircle = (a: number, r = GR) => ({ x: GCX + r * Math.cos(rad(a)), y: GCY - r * Math.sin(rad(a)) });

const PI_LABELS: Record<number, string> = { 0: "0", 90: "π/2", 180: "π", 270: "3π/2" };

/**
 * Ejes, circunferencia y marcas: `marks` = "deg" (cada 30° con su número),
 * "pi" (solo cuadrantes en radianes) o "none".
 */
export function GonioCircle({ marks = "deg", axisTicks = false }: { marks?: "deg" | "pi" | "none"; axisTicks?: boolean }) {
  return (
    <g pointerEvents="none">
      {axisTicks &&
        Array.from({ length: 21 }, (_, k) => (k - 10) / 10).map((v) =>
          v === 0 ? null : (
            <g key={v}>
              <line x1={GCX + v * GR} x2={GCX + v * GR} y1={GCY - (Math.round(v * 10) % 5 === 0 ? 6 : 3)} y2={GCY + (Math.round(v * 10) % 5 === 0 ? 6 : 3)} stroke={C.ink} />
              <line x1={GCX - (Math.round(v * 10) % 5 === 0 ? 6 : 3)} x2={GCX + (Math.round(v * 10) % 5 === 0 ? 6 : 3)} y1={GCY - v * GR} y2={GCY - v * GR} stroke={C.ink} />
              {Math.round(v * 10) % 5 === 0 && (
                <text x={GCX + v * GR} y={GCY + 18} textAnchor="middle" fontSize={10} fill={C.muted}>
                  {String(v).replace(".", ",").replace("-", "−")}
                </text>
              )}
            </g>
          ),
        )}
      <line x1={GCX - GR - 22} x2={GCX + GR + 22} y1={GCY} y2={GCY} stroke={C.ink} strokeWidth={1.2} />
      <line x1={GCX} x2={GCX} y1={GCY - GR - 18} y2={GCY + GR + 18} stroke={C.ink} strokeWidth={1.2} />
      <circle cx={GCX} cy={GCY} r={GR} fill="none" stroke={C.muted} strokeWidth={1.6} />
      {marks !== "none" &&
        Array.from({ length: 12 }, (_, k) => k * 30).map((a) => {
          if (marks === "pi" && a % 90 !== 0) return null;
          const p = onCircle(a, GR - 6);
          const q = onCircle(a, GR + 6);
          const t = onCircle(a, GR + 22);
          return (
            <g key={a}>
              <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={C.ink} />
              <text x={t.x} y={t.y + 4} textAnchor="middle" fontSize={11} fill={C.muted}>
                {marks === "pi" ? PI_LABELS[a] : `${a}°`}
              </text>
            </g>
          );
        })}
    </g>
  );
}

/** Radio hasta el ángulo `a`, con seno (vertical) y coseno (horizontal) opcionales y el arco desde 0°. */
export function AngleRay({ a, color = C.point, name, sin = false, cosine = false, arc = true, arcR = 30 }: { a: number; color?: string; name?: string; sin?: boolean; cosine?: boolean; arc?: boolean; arcR?: number }) {
  const P = onCircle(a);
  const n = onCircle(a, GR + 16);
  return (
    <g pointerEvents="none">
      {arc && norm360(a) > 0 && <AngleArc x={GCX} y={GCY} from={0} to={norm360(a)} r={arcR} color={color} />}
      {cosine && <line x1={GCX} x2={P.x} y1={GCY} y2={GCY} stroke={C.curve} strokeWidth={5} strokeOpacity={0.75} />}
      {sin && <line x1={P.x} x2={P.x} y1={GCY} y2={P.y} stroke={C.tangent} strokeWidth={5} strokeOpacity={0.75} />}
      <line x1={GCX} y1={GCY} x2={P.x} y2={P.y} stroke={color} strokeWidth={2.4} />
      <circle cx={P.x} cy={P.y} r={5} fill={color} />
      {name && (
        <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={color}>
          {name}
        </text>
      )}
    </g>
  );
}

/** Punto que recorre la circunferencia de `snap` en `snap` grados; ↑/← giran a la izquierda y ↓/→ a la derecha. */
export function CircleHandle({ a, label, color = C.point, snap = 1, onChange }: { a: number; label: string; color?: string; snap?: number; onChange: (a: number) => void }) {
  const P = onCircle(a);
  return (
    <g
      onKeyDownCapture={(ev) => {
        const k = ev.key === "ArrowUp" || ev.key === "ArrowLeft" ? 1 : ev.key === "ArrowDown" || ev.key === "ArrowRight" ? -1 : 0;
        if (!k) return;
        ev.preventDefault();
        ev.stopPropagation();
        onChange(norm360(a + k * snap));
      }}
    >
      <DraggablePoint
        x={P.x}
        y={P.y}
        label={label}
        color={color}
        step={8}
        onMove={(mx, my) => {
          const ang = (Math.atan2(GCY - my, mx - GCX) * 180) / Math.PI;
          onChange(norm360(Math.round(ang / snap) * snap));
        }}
      />
    </g>
  );
}
