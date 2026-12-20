"use client";

import type { KeyboardEvent } from "react";
import { C } from "../kit";
import { MoleculeDrawing, template, type Molecule } from "./Moleculas";

/**
 * Banco de reacción para ajustar ecuaciones químicas, en el marco 480 × 320
 * de `.nb-graph`. Cada sustancia es una columna con tantas moléculas dibujadas
 * (bolas y varillas) como dice su coeficiente.
 *
 * - Pulsar «+ fórmula» añade una molécula; pulsar una molécula la quita.
 * - Abajo, el recuento de átomos de cada elemento a cada lado de la flecha.
 * - Sin `interactive`, solo dibuja (para explicar por pasos).
 */

export type Species = { key: string; side: "R" | "P"; label: string; mol: Molecule };
export type Counts = Record<string, number>;

/** Moléculas de uso frecuente, con el centro en (0, 0). */
export const MOL = {
  H2: template([["H", -18, 0], ["H", 18, 0]], [[0, 1, 1]]),
  O2: template([["O", -22, 0], ["O", 22, 0]], [[0, 1, 2]]),
  N2: template([["N", -22, 0], ["N", 22, 0]], [[0, 1, 3]]),
  H2O: template([["O", 0, -8], ["H", -30, 14], ["H", 30, 14]], [[0, 1, 1], [0, 2, 1]]),
  CO2: template([["O", -44, 0], ["C", 0, 0], ["O", 44, 0]], [[0, 1, 2], [1, 2, 2]]),
  CH4: template([["C", 0, 0], ["H", -36, 0], ["H", 36, 0], ["H", 0, -30], ["H", 0, 30]], [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]),
  NH3: template([["N", 0, -6], ["H", -32, 12], ["H", 32, 12], ["H", 0, 30]], [[0, 1, 1], [0, 2, 1], [0, 3, 1]]),
};

/** Átomos de cada elemento en una molécula. */
export function atomsOf(m: Molecule) {
  return m.atoms.reduce<Record<string, number>>((acc, a) => ({ ...acc, [a.el]: (acc[a.el] ?? 0) + 1 }), {});
}

/** Átomos de cada elemento en un lado de la ecuación. */
export function sideAtoms(species: Species[], counts: Counts, side: "R" | "P") {
  return species
    .filter((s) => s.side === side)
    .reduce<Record<string, number>>((acc, s) => {
      const per = atomsOf(s.mol);
      return Object.fromEntries([...new Set([...Object.keys(acc), ...Object.keys(per)])].map((el) => [el, (acc[el] ?? 0) + (per[el] ?? 0) * (counts[s.key] ?? 0)]));
    }, {});
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/** Estado del ajuste: recuento por elemento, si está ajustada y si los coeficientes son los mínimos. */
export function balanceStatus(species: Species[], counts: Counts) {
  const left = sideAtoms(species, counts, "R");
  const right = sideAtoms(species, counts, "P");
  const els = [...new Set([...Object.keys(left), ...Object.keys(right)])];
  const rows = els.map((el) => ({ el, left: left[el] ?? 0, right: right[el] ?? 0 }));
  const empty = species.some((s) => (counts[s.key] ?? 0) === 0);
  const balanced = !empty && rows.every((r) => r.left === r.right);
  const minimal = species.map((s) => counts[s.key] ?? 0).reduce(gcd) === 1;
  return { rows, empty, balanced, minimal };
}

/** Ecuación escrita con sus coeficientes: «CH₄ + 2 O₂ → CO₂ + 2 H₂O». */
export function equation(species: Species[], counts: Counts) {
  const side = (s: "R" | "P") =>
    species
      .filter((sp) => sp.side === s)
      .map((sp) => `${(counts[sp.key] ?? 0) === 1 ? "" : `${counts[sp.key] ?? 0} `}${sp.label}`)
      .join(" + ");
  return `${side("R")} → ${side("P")}`;
}

/** Comprueba coeficientes guardados (para `useNotebookState`). */
export function validCounts(raw: unknown, keys: string[], max = 4): raw is Counts {
  const c = raw as Counts;
  return !!c && keys.every((k) => Number.isInteger(c[k]) && c[k] >= 0 && c[k] <= max);
}

const press = (fn: () => void) => ({
  onClick: fn,
  onKeyDown: (ev: KeyboardEvent) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      fn();
    }
  },
});

export function ReactionBench({
  species,
  counts,
  onChange,
  max = 4,
  interactive = true,
  done = false,
  scale = 0.62,
}: {
  species: Species[];
  counts: Counts;
  onChange?: (c: Counts) => void;
  max?: number;
  interactive?: boolean;
  done?: boolean;
  scale?: number;
}) {
  const reactants = species.filter((s) => s.side === "R");
  const products = species.filter((s) => s.side === "P");
  const colX = (s: Species) => {
    const list = s.side === "R" ? reactants : products;
    const i = list.indexOf(s);
    const [x0, x1] = s.side === "R" ? [20, 215] : [265, 460];
    return x0 + ((i + 0.5) * (x1 - x0)) / list.length;
  };
  const st = balanceStatus(species, counts);
  const set = (key: string, v: number) => onChange?.({ ...counts, [key]: Math.max(0, Math.min(max, v)) });
  const compact = max > 4;
  const Y0 = compact ? 30 : 40;
  const DY = compact ? 32 : 48;
  const drawingScale = compact ? Math.min(scale, 0.4) : scale;

  return (
    <g>
      <rect x={8} y={8} width={464} height={226} rx={12} fill={done ? `${C.tangent}10` : "#fbf8ef"} stroke={done ? C.tangent : "#d9cfb8"} />
      <path d="M222,118 h22 m-8,-7 l8,7 l-8,7" fill="none" stroke={C.ink} strokeWidth={2.4} />
      {species.map((s, i) => {
        const x = colX(s);
        const n = counts[s.key] ?? 0;
        const next = species[i + 1];
        return (
          <g key={s.key}>
            {next && next.side === s.side && (
              <text x={(x + colX(next)) / 2} y={124} textAnchor="middle" fontSize={18} fill={C.muted}>
                +
              </text>
            )}
            {Array.from({ length: n }, (_, k) => (
              <g
                key={k}
                {...(interactive
                  ? { role: "button", tabIndex: 0, "aria-label": `Quitar una molécula de ${s.label} (hay ${n})`, style: { cursor: "pointer" }, ...press(() => set(s.key, n - 1)) }
                  : {})}
              >
                <rect x={x - 46} y={Y0 + k * DY - (DY - 2) / 2} width={92} height={DY - 2} rx={8} fill="transparent" />
                <MoleculeDrawing value={s.mol} x={x} y={Y0 + k * DY} scale={drawingScale} color={done ? C.tangent : "#6b5a45"} />
              </g>
            ))}
            <text x={x} y={226} textAnchor="middle" fontSize={15} fill={C.ink}>
              {`${n === 1 ? "" : `${n} `}${s.label}`}
            </text>
            {interactive && (
              <g role="button" tabIndex={0} aria-label={n >= max ? `${s.label}: no caben más moléculas` : `Añadir una molécula de ${s.label}`} style={{ cursor: n >= max ? "not-allowed" : "pointer" }} opacity={n >= max ? 0.4 : 1} {...press(() => set(s.key, n + 1))}>
                <rect x={x - 30} y={242} width={60} height={24} rx={12} fill="#efe6d2" stroke="#d9cfb8" />
                <text x={x} y={259} textAnchor="middle" fontSize={13} fill={C.ink}>
                  {`+ ${s.label}`}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {/* Recuento de átomos */}
      {st.rows.map((r, i) => {
        const ok = r.left === r.right;
        const x = 240 + (i - (st.rows.length - 1) / 2) * 120;
        return (
          <text key={r.el} x={x} y={298} textAnchor="middle" fontSize={15} fill={ok ? C.tangent : C.derivative}>
            {`${r.el}: ${r.left} ${ok ? "=" : "≠"} ${r.right}`}
          </text>
        );
      })}
    </g>
  );
}
