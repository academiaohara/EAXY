"use client";

import type { KeyboardEvent } from "react";
import { C } from "../kit";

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

function IonBall({ x, y, ion, color }: { x: number; y: number; ion: Ion; color: string }) {
  const r = ion.poly ? 24 : 19;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`${color}33`} stroke={color} strokeWidth={1.8} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize={ion.poly ? 11 : 13} fill={C.ink}>
        {ionLabel(ion)}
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
    { ion: cat, list: cations, n: value.nc, y: 70, color: C.derivative, label: "catión", next: () => set({ ci: (value.ci + 1) % cations.length }), add: () => set({ nc: (value.nc % 4) + 1 }) },
    { ion: an, list: anions, n: value.na, y: 160, color: C.curve, label: "anión", next: () => set({ ai: (value.ai + 1) % anions.length }), add: () => set({ na: (value.na % 4) + 1 }) },
  ];
  const plus = cat.q * value.nc;
  const minus = -an.q * value.na;
  return (
    <g>
      {rows.map((r) => (
        <g key={r.label}>
          <g {...press(r.next)} aria-label={`${r.label}: ${r.ion.name} (${ionLabel(r.ion)})${r.list.length > 1 ? ". Pulsa para cambiarlo" : ""}`}>
            <rect x={14} y={r.y - 20} width={104} height={40} rx={10} fill="#efe6d2" stroke={done ? C.tangent : "#b9a988"} />
            <text x={66} y={r.y - 2} textAnchor="middle" fontSize={11} fill={C.muted}>
              {r.label}
            </text>
            <text x={66} y={r.y + 13} textAnchor="middle" fontSize={r.ion.name.length > 14 ? 9 : 11} fill={C.ink}>
              {r.ion.name}
            </text>
          </g>
          <g {...press(r.add)} aria-label={`${r.n} ${r.n === 1 ? "ion" : "iones"} ${ionLabel(r.ion)}. Pulsa para añadir uno`}>
            <rect x={130} y={r.y - 30} width={340} height={60} fill="transparent" />
            {Array.from({ length: r.n }, (_, i) => (
              <IonBall key={i} x={160 + i * 56} y={r.y} ion={r.ion} color={done ? C.tangent : r.color} />
            ))}
          </g>
        </g>
      ))}
      {/* Balanza de cargas */}
      <line x1={240} x2={240} y1={206} y2={250} stroke={C.ink} />
      <rect x={240} y={210} width={plus * 12} height={14} fill={`${C.derivative}66`} />
      <rect x={240 - minus * 12} y={230} width={minus * 12} height={14} fill={`${C.curve}66`} />
      <text x={240} y={268} textAnchor="middle" fontSize={12} fill={st.neutral ? C.tangent : C.muted}>
        {`cargas: +${plus} y −${minus}`}
      </text>
      <text x={240} y={300} textAnchor="middle" fontSize={24} fill={done ? C.tangent : C.ink}>
        {formulaOf(cat, an, value.nc, value.na)}
      </text>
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
