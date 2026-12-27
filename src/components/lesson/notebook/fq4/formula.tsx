"use client";

import type { KeyboardEvent } from "react";
import { C } from "../kit";
import { hsub } from "../svg-sub";

/**
 * Banco de iones para formular (tema 04 de Física y Química 4.º ESO), en el
 * marco 480 × 320. Arriba, los cationes; abajo, los aniones. Pulsar el rótulo
 * de un ion cambia de variante (Fe²⁺ ↔ Fe³⁺, fosfato ↔ fosfito…); pulsar su
 * fila añade un ion (de 1 a 4, y vuelve a 1). Una barra compara las cargas y
 * se escribe la fórmula, con paréntesis si el ion poliatómico se repite.
 */

export type Ion = { sym: string; q: number; name: string; poly?: boolean };
export type Bench = { ci: number; ai: number; nc: number; na: number };

const SUB: Record<string, string> = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
const sub = (n: number) => (n > 1 ? String(n).split("").map((d) => SUB[d]).join("") : "");
const SUP: Record<string, string> = { "1": "", "2": "²", "3": "³", "4": "⁴" };
/** «Fe³⁺», «PO₄³⁻», «Cl⁻». */
export const ionLabel = (ion: Ion) => `${ion.sym}${SUP[String(Math.abs(ion.q))]}${ion.q > 0 ? "⁺" : "⁻"}`;

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** Fórmula con nc cationes y na aniones: «Fe₂O₃», «Ca₃(PO₄)₂», «Fe(OH)₃». */
export function formulaOf(cation: Ion, anion: Ion, nc: number, na: number) {
  const part = (ion: Ion, n: number) => (ion.poly && n > 1 ? `(${ion.sym})${sub(n)}` : `${ion.sym}${sub(n)}`);
  return `${part(cation, nc)}${part(anion, na)}`;
}

/** Carga total, si es neutro y si la proporción es la mínima. */
export function benchStatus(cation: Ion, anion: Ion, nc: number, na: number) {
  const total = cation.q * nc + anion.q * na;
  return { total, neutral: total === 0, minimal: gcd(nc, na) === 1 };
}

export const validBench = (raw: unknown, nCat: number, nAn: number): raw is Bench => {
  const b = raw as Bench;
  const int = (v: unknown, lo: number, hi: number) => typeof v === "number" && Number.isInteger(v) && v >= lo && v <= hi;
  return !!b && int(b.ci, 0, nCat - 1) && int(b.ai, 0, nAn - 1) && int(b.nc, 1, 4) && int(b.na, 1, 4);
};

const press = (fn: () => void) => ({
  role: "button" as const,
  tabIndex: 0,
  style: { cursor: "pointer" },
  onClick: fn,
  onKeyDown: (ev: KeyboardEvent) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      fn();
    }
  },
});

/** La etiqueta conserva los índices Unicode para los lectores de pantalla. */
export function IonFormula({ formula }: { formula: string }) {
  return <tspan role="img" aria-label={formula}>{hsub(formula)}</tspan>;
}

function IonBall({ x, y, ion, color }: { x: number; y: number; ion: Ion; color: string }) {
  const r = ion.poly ? 24 : 19;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#fffef7" />
      <circle cx={x} cy={y} r={r} fill={`${color}2c`} stroke={color} strokeWidth={1.8} />
      <text x={x} y={y + 4.5} textAnchor="middle" fontSize={ion.poly ? 11.5 : 13} fontWeight={700} fill={C.ink}>
        {hsub(ionLabel(ion))}
      </text>
    </g>
  );
}

export function IonBench({
  cations,
  anions,
  value,
  onChange,
  done = false,
}: {
  cations: Ion[];
  anions: Ion[];
  value: Bench;
  onChange: (b: Bench) => void;
  done?: boolean;
}) {
  const cat = cations[value.ci];
  const an = anions[value.ai];
  const st = benchStatus(cat, an, value.nc, value.na);
  const set = (patch: Partial<Bench>) => onChange({ ...value, ...patch });
  const rows = [
    { ion: cat, list: cations, n: value.nc, y: 62, color: C.derivative, label: "catión", next: () => set({ ci: (value.ci + 1) % cations.length }), add: () => set({ nc: (value.nc % 4) + 1 }) },
    { ion: an, list: anions, n: value.na, y: 144, color: C.curve, label: "anión", next: () => set({ ai: (value.ai + 1) % anions.length }), add: () => set({ na: (value.na % 4) + 1 }) },
  ];
  const plus = cat.q * value.nc;
  const minus = -an.q * value.na;
  return (
    <g>
      <rect x={8} y={8} width={464} height={304} rx={12} fill="#fffef7" stroke={done ? C.tangent : "#d9d0be"} strokeWidth={done ? 1.5 : 1.2} pointerEvents="none" />
      {rows.map((r) => (
        <g key={r.label}>
          <g {...press(r.next)} aria-label={`${r.label}: ${r.ion.name} (${ionLabel(r.ion)})${r.list.length > 1 ? ". Pulsa para cambiarlo" : ""}`}>
            <rect x={16} y={r.y - 24} width={108} height={48} rx={10} fill="#efe6d2" stroke={done ? C.tangent : "#b9a988"} strokeWidth={1.2} />
            <text x={70} y={r.y - 4} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.muted}>
              {`${r.label}${r.list.length > 1 ? " ⇄" : ""}`}
            </text>
            <text x={70} y={r.y + 14} textAnchor="middle" fontSize={r.ion.name.length > 14 ? 9 : 11} fontWeight={600} fill={C.ink}>
              {r.ion.name}
            </text>
          </g>
          <g {...press(r.add)} aria-label={`${r.n} ${r.n === 1 ? "ion" : "iones"} ${ionLabel(r.ion)}. Pulsa para añadir uno`}>
            <rect x={132} y={r.y - 28} width={330} height={56} rx={10} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1} />
            {Array.from({ length: r.n }, (_, i) => (
              <IonBall key={i} x={166 + i * 58} y={r.y} ion={r.ion} color={done ? C.tangent : r.color} />
            ))}
            <text x={450} y={r.y + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={r.color}>
              {`×${r.n}`}
            </text>
          </g>
        </g>
      ))}
      {/* Balanza de cargas */}
      <g pointerEvents="none">
        <rect x={72} y={194} width={336} height={44} rx={8} fill="#faf6ec" stroke="#d9d0be" />
        <line x1={240} x2={240} y1={194} y2={238} stroke={C.ink} strokeWidth={1.4} />
        <rect x={240} y={200} width={Math.min(plus, 12) * 13} height={13} rx={4} fill={`${C.derivative}88`} />
        <rect x={240 - Math.min(minus, 12) * 13} y={219} width={Math.min(minus, 12) * 13} height={13} rx={4} fill={`${C.curve}88`} />
        <text x={240} y={258} textAnchor="middle" fontSize={12} fontWeight={600} fill={st.neutral ? (st.minimal ? C.tangent : C.secant) : C.muted}>
          {`cargas: +${plus} y −${minus}${st.neutral ? (st.minimal ? " · neutro" : " · simplificable") : ""}`}
        </text>
        <rect x={116} y={268} width={248} height={36} rx={9} fill={done ? `${C.tangent}18` : "#faf6ec"} stroke={done ? C.tangent : "#d9d0be"} />
        <text x={240} y={292} textAnchor="middle" fontSize={22} fontWeight={700} fill={done ? C.tangent : C.ink}>
          <IonFormula formula={formulaOf(cat, an, value.nc, value.na)} />
        </text>
      </g>
    </g>
  );
}

/**
 * Corrección común de los retos de formular: primero el catión y el anión que
 * pide el nombre, después la neutralidad y, por último, la proporción mínima.
 */
export function checkBench(
  cations: Ion[],
  anions: Ion[],
  b: Bench,
  target: { ci: number; ai: number },
  text: { cation: string; anion: string; ok: string },
) {
  const cat = cations[b.ci];
  const an = anions[b.ai];
  const st = benchStatus(cat, an, b.nc, b.na);
  if (b.ci !== target.ci) return { ok: false, message: text.cation };
  if (b.ai !== target.ai) return { ok: false, message: text.anion };
  if (!st.neutral) return { ok: false, message: `${formulaOf(cat, an, b.nc, b.na)} tiene cargas +${cat.q * b.nc} y −${-an.q * b.na}: el compuesto tiene que ser neutro.` };
  if (!st.minimal) return { ok: false, message: `${formulaOf(cat, an, b.nc, b.na)} es neutro, pero la fórmula usa la proporción mínima de iones: simplifica.` };
  return { ok: true, message: text.ok };
}
