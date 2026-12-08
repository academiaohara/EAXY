"use client";

import { DraggablePoint } from "../primitives";
import { C } from "../kit";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { es, notation, type Interval } from "./intervalos";

const MIN = -6,
  MAX = 6,
  X0 = 50,
  X1 = 430;
const sx = (v: number) => X0 + ((v - MIN) / (MAX - MIN)) * (X1 - X0);
const unsx = (p: number) => MIN + ((p - X0) / (X1 - X0)) * (MAX - MIN);
const STEP = sx(0.5) - sx(0);

/**
 * Recta real de −6 a 6 con un tramo marcado. Punto lleno = el extremo entra;
 * punto vacío = no entra. Con `onChange`, los extremos se arrastran (más allá
 * del final de la recta pasan a ±∞) y su corchete se pulsa para abrir o cerrar.
 */
export function IntervalLine({
  iv,
  y = 170,
  color = C.point,
  onChange,
  showNotation = true,
}: {
  iv: Interval;
  y?: number;
  color?: string;
  onChange?: (iv: Interval) => void;
  showNotation?: boolean;
}) {
  const xa = iv.a === null ? X0 - 20 : sx(iv.a);
  const xb = iv.b === null ? X1 + 20 : sx(iv.b);
  const snap = (p: number) => Math.round(unsx(p) * 2) / 2;
  const end = (side: "a" | "b") => {
    const v = side === "a" ? iv.a : iv.b;
    const closed = side === "a" ? iv.ca : iv.cb;
    const x = side === "a" ? xa : xb;
    const glyph = v === null ? (side === "a" ? "(" : ")") : side === "a" ? (closed ? "[" : "(") : closed ? "]" : ")";
    const bracket = (
      <text x={x} y={y - 22} textAnchor="middle" fontSize={30} fontWeight={700} fill={color} fontFamily="Georgia, serif">
        {glyph}
      </text>
    );
    return (
      <g key={side}>
        {v === null ? (
          <path d={side === "a" ? `M${x + 8},${y - 7} L${x - 4},${y} L${x + 8},${y + 7}` : `M${x - 8},${y - 7} L${x + 4},${y} L${x - 8},${y + 7}`} fill="none" stroke={color} strokeWidth={3} pointerEvents="none" />
        ) : (
          <circle cx={x} cy={y} r={7} fill={closed ? color : "#fffef7"} stroke={color} strokeWidth={2.6} pointerEvents="none" />
        )}
        {onChange && v !== null ? (
          <Tap
            label={`Abrir o cerrar el extremo ${side === "a" ? "izquierdo" : "derecho"}`}
            pressed={closed}
            onTap={() => onChange(side === "a" ? { ...iv, ca: !iv.ca } : { ...iv, cb: !iv.cb })}
          >
            <rect x={x - 14} y={y - 52} width={28} height={36} fill="transparent" />
            {bracket}
          </Tap>
        ) : (
          <g pointerEvents="none">{bracket}</g>
        )}
        {onChange && (
          <DraggablePoint
            x={x}
            y={y}
            label={`Extremo ${side === "a" ? "izquierdo" : "derecho"}`}
            color={color}
            step={STEP}
            onMove={(mx) => {
              const raw = unsx(mx);
              if (side === "a") {
                const a = raw < MIN - 0.25 ? null : Math.max(MIN, Math.min(MAX, snap(mx)));
                onChange({ ...iv, a });
              } else {
                const b = raw > MAX + 0.25 ? null : Math.max(MIN, Math.min(MAX, snap(mx)));
                onChange({ ...iv, b });
              }
            }}
          />
        )}
      </g>
    );
  };
  return (
    <g>
      <g pointerEvents="none">
        <line x1={X0 - 34} x2={X1 + 34} y1={y} y2={y} stroke={C.ink} strokeWidth={1.6} />
        {Array.from({ length: MAX - MIN + 1 }, (_, k) => MIN + k).map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={y - 5} y2={y + 5} stroke={C.ink} />
            <text x={sx(v)} y={y + 24} textAnchor="middle" fontSize={12} fill={C.muted}>
              {es(v)}
            </text>
          </g>
        ))}
        <line x1={Math.min(xa, xb)} x2={Math.max(xa, xb)} y1={y} y2={y} stroke={color} strokeWidth={7} strokeOpacity={0.45} strokeLinecap="butt" />
      </g>
      {end("a")}
      {end("b")}
      {showNotation && (
        <text x={240} y={y + 64} textAnchor="middle" fontSize={20} fontWeight={700} fill={color} pointerEvents="none" fontFamily="Georgia, serif">
          {notation(iv)}
        </text>
      )}
    </g>
  );
}
