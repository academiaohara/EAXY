"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";

/**
 * Ábaco de madera de tres varillas (centenas, decenas y unidades), basado en
 * el prototipo de Codex. Dibujo para el marco 480 × 320 de `.nb-graph`.
 *
 * - Sin `interactive`, solo dibuja `value` (las hojas lo animan por pasos).
 * - Con `carry`, la décima bola sale de las unidades y viaja a las decenas
 *   (`value` es entonces el número antes del canje, con 9 unidades).
 * - Con `interactive`, cada varilla es un botón: pulsarla añade una bola y, si
 *   llega a diez, se hace el canje animado con la varilla siguiente. Si la hoja
 *   cambia `value` (otro paso), el ábaco vuelve a lo que dice la hoja.
 */
export type AbacusDigits = { c: number; d: number; u: number };
type Rod = keyof AbacusDigits;

const RODS: { key: Rod; x: number; name: string; plural: string; color: string }[] = [
  { key: "c", x: 110, name: "Centenas", plural: "centenas", color: "#77a9cf" },
  { key: "d", x: 240, name: "Decenas", plural: "decenas", color: "#83ae7b" },
  { key: "u", x: 370, name: "Unidades", plural: "unidades", color: "#e5ad45" },
];
const NEXT: Record<Rod, Rod | null> = { u: "d", d: "c", c: null };
const BEAD_Y0 = 228,
  BEAD_STEP = 15,
  CARRY_MS = 900;

/** Suma una bola a una varilla; si llega a 10, la deja en 0 y pasa una a la siguiente. */
export function addBead(v: AbacusDigits, rod: Rod): { value: AbacusDigits; carried: Rod | null } | null {
  if (v[rod] < 9) return { value: { ...v, [rod]: v[rod] + 1 }, carried: null };
  const next = NEXT[rod];
  if (!next) return null;
  const up = addBead({ ...v, [rod]: 0 }, next);
  return up && { value: up.value, carried: rod };
}

export const abacusNumber = (v: AbacusDigits) => v.c * 100 + v.d * 10 + v.u;

function Bead({ x, y, color, dim = false }: { x: number; y: number; color: string; dim?: boolean }) {
  return (
    <g opacity={dim ? 0.3 : 1} style={{ transition: "opacity 700ms ease" }}>
      <ellipse cx={x} cy={y + 2} rx={24} ry={8} fill="#302015" opacity={0.18} />
      <ellipse cx={x} cy={y} rx={24} ry={8} fill={color} stroke="#00000033" strokeWidth={1} />
      <ellipse cx={x - 2} cy={y - 2} rx={16} ry={2.6} fill="#fff" fillOpacity={0.3} />
    </g>
  );
}

/** Lo que se ve en un instante: bolas por varilla y, si lo hay, el canje en curso. */
type View = { beads: AbacusDigits; carrying: Rod | null };

export function Abaco({
  value,
  carry = false,
  interactive = false,
}: {
  value: AbacusDigits;
  carry?: boolean;
  interactive?: boolean;
}) {
  const reduced = useReducedMotion();
  const sheetKey = `${value.c}-${value.d}-${value.u}-${carry}`;
  const [own, setOwn] = useState<{ key: string; v: AbacusDigits; carrying: Rod | null } | null>(null);
  const active = own && own.key === sheetKey ? own : null;

  useEffect(() => {
    if (!active?.carrying) return;
    const t = window.setTimeout(() => setOwn((o) => (o ? { ...o, carrying: null } : o)), reduced ? 0 : CARRY_MS);
    return () => window.clearTimeout(t);
  }, [active?.carrying, reduced]);

  // Durante un canje, la varilla de origen enseña sus 9 bolas apagadas y la
  // siguiente aún no tiene la bola que llega.
  const view: View = active
    ? active.carrying
      ? {
          beads: { ...active.v, [active.carrying]: 9, [NEXT[active.carrying]!]: Math.max(0, active.v[NEXT[active.carrying]!] - 1) },
          carrying: active.carrying,
        }
      : { beads: active.v, carrying: null }
    : { beads: value, carrying: carry ? "u" : null };

  const add = (rod: Rod) => {
    if (view.carrying) return;
    const r = addBead(active?.v ?? value, rod);
    if (r) setOwn({ key: sheetKey, v: r.value, carrying: r.carried });
  };

  const from = RODS.find((r) => r.key === view.carrying);
  const to = RODS.find((r) => r.key === (view.carrying ? NEXT[view.carrying] : null));
  const lead = view.beads.c > 0 ? "c" : view.beads.d > 0 || view.carrying === "u" ? "d" : "u";

  return (
    <g>
      {/* Marco de madera */}
      <rect x={28} y={14} width={424} height={250} rx={14} fill="#7f4b2d" stroke="#5b3524" strokeWidth={2} />
      <rect x={40} y={26} width={400} height={226} rx={8} fill="#f2ead8" />
      <path d="M175 34v210 M305 34v210" stroke="#b8a58a" strokeWidth={1.5} strokeDasharray="5 6" />
      {RODS.map((rod) => (
        <g
          key={rod.key}
          {...(interactive
            ? {
                role: "button",
                tabIndex: 0,
                "aria-label": `Añadir una bola a las ${rod.plural}`,
                style: { cursor: view.carrying ? "wait" : "pointer" },
                onClick: () => add(rod.key),
                onKeyDown: (ev: React.KeyboardEvent) => {
                  if (ev.key === "Enter" || ev.key === " ") {
                    ev.preventDefault();
                    add(rod.key);
                  }
                },
              }
            : {})}
        >
          <rect x={rod.x - 55} y={34} width={110} height={212} fill="transparent" />
          <text x={rod.x} y={54} textAnchor="middle" fill="#453b31" fontSize={15} fontWeight={600}>
            {rod.name}
          </text>
          <line x1={rod.x} y1={70} x2={rod.x} y2={238} stroke="#987c5d" strokeWidth={5} strokeLinecap="round" />
          <line x1={rod.x - 2} y1={72} x2={rod.x - 2} y2={236} stroke="#fff8e9" strokeOpacity={0.6} strokeWidth={1.2} />
          {Array.from({ length: view.beads[rod.key] }, (_, k) => (
            <Bead key={k} x={rod.x} y={BEAD_Y0 - k * BEAD_STEP} color={rod.color} dim={view.carrying === rod.key} />
          ))}
        </g>
      ))}
      {/* La décima bola viaja a la varilla siguiente */}
      {from && to && (
        <g key={`${from.key}-${sheetKey}-${abacusNumber(active?.v ?? value)}`} pointerEvents="none">
          {!reduced && (
            <animateTransform
              attributeName="transform"
              type="translate"
              from="0 0"
              to={`${to.x - from.x - 28} ${BEAD_Y0 - view.beads[to.key] * BEAD_STEP - (BEAD_Y0 + 4)}`}
              dur={`${CARRY_MS}ms`}
              fill="freeze"
            />
          )}
          <Bead x={from.x + 28} y={BEAD_Y0 + 4} color="#f0bf57" />
        </g>
      )}
      {/* Las cifras, sin ceros a la izquierda; durante el canje, «10» en rojo */}
      {RODS.map((rod) => {
        const pos = { c: 0, d: 1, u: 2 }[rod.key];
        if (pos < { c: 0, d: 1, u: 2 }[lead]) return null;
        const ten = view.carrying === rod.key;
        return (
          <text key={rod.key} x={rod.x} y={298} textAnchor="middle" fontSize={24} fontWeight={600} fill={ten ? "#c2410c" : "#121a3d"} fontFamily="Georgia, serif">
            {ten ? "10" : view.beads[rod.key]}
          </text>
        );
      })}
    </g>
  );
}
