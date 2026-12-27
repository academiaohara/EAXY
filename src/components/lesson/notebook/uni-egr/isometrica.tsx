"use client";

import { useState, type ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { pulsable } from "../uni-inf/dibujo";
import { useNotebookState } from "../state";
import { LETRA, TINTA } from "./linea";
import { aristasVistas, caja3, circulo, proyectar, solucionTrama, tramosTrama, type Ejes, type P3, type Proy, type Solido3 } from "./isometrica-datos";
import type { UsoLamina } from "./lamina";

/** Perspectivas dibujadas (isométrica y caballera) y la trama isométrica en la que dibuja el alumno. */

export type Pt = (p: P3) => [number, number];
export type Aux = { pts: readonly P3[]; color?: string; dash?: string; w?: number };

/** Encaja la proyección de la caja de `marco` en un hueco de `w` × `h`. */
export function encuadre(marco: Solido3, t: Proy, w: number, h: number, margen = 26): Pt {
  const [lo, hi] = caja3(marco);
  const esq = [lo[0], hi[0]].flatMap((x) => [lo[1], hi[1]].flatMap((y) => [lo[2], hi[2]].map((z) => proyectar(t, [x, y, z]))));
  const us = esq.map((p) => p[0]);
  const vs = esq.map((p) => p[1]);
  const [u0, u1, v0, v1] = [Math.min(...us), Math.max(...us), Math.min(...vs), Math.max(...vs)];
  const k = Math.min((w - 2 * margen) / (u1 - u0), (h - 2 * margen) / (v1 - v0));
  return (p) => {
    const [u, v] = proyectar(t, p);
    return [q(w / 2 + (u - (u0 + u1) / 2) * k), q(h / 2 - (v - (v0 + v1) / 2) * k)];
  };
}
export const dQuebrada = (P: Pt, pts: readonly P3[]) => `M${pts.map((p) => P(p).join(" ")).join("L")}`;

/** Aristas vistas de la pieza, ya en el papel. */
export function LineasPersp({ solido, t, P, color = TINTA.linea, w = 2.4 }: { solido: Solido3; t: Proy; P: Pt; color?: string; w?: number }) {
  return <>{aristasVistas(solido, t).map((l, k) => <path key={k} d={dQuebrada(P, l)} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />)}</>;
}

/** Figura de una perspectiva: la pieza (si la hay), líneas auxiliares y rótulos sobre puntos del espacio. */
export function Perspectiva({ marco, t, solido, aux = [], rotulos = [], label, w = 480, h = 320, margen, children }: {
  marco: Solido3; t: Proy; solido?: Solido3; aux?: readonly Aux[]; rotulos?: readonly { p: P3; t: string; dx?: number; dy?: number; color?: string }[];
  label: string; w?: number; h?: number; margen?: number; children?: (P: Pt) => ReactNode;
}) {
  const P = encuadre(marco, t, w, h, margen);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} className="nb-graph" style={{ flex: 1, minHeight: 0, background: TINTA.papel, borderRadius: 14 }}>
      {aux.map((a, k) => <path key={k} d={dQuebrada(P, a.pts)} fill="none" stroke={a.color ?? CAL.f} strokeWidth={a.w ?? 1.2} strokeDasharray={a.dash} />)}
      {solido && <LineasPersp solido={solido} t={t} P={P} />}
      {children?.(P)}
      {rotulos.map((r, k) => {
        const [x, y] = P(r.p);
        return <text key={k} x={x + (r.dx ?? 0)} y={y + (r.dy ?? 0)} textAnchor="middle" fontSize={16} fontWeight={650} fill={r.color ?? CAL.ink} style={LETRA}>{r.t}</text>;
      })}
    </svg>
  );
}

// ── Reto: dibujar en la trama isométrica ────────────────────────────────

export type Cara = "frontal" | "lateral" | "horizontal";
const EJE: Record<Cara, Ejes> = { frontal: "y", lateral: "x", horizontal: "z" };
export const CARAS: readonly Cara[] = ["horizontal", "lateral", "frontal"];
export type RetoIso = {
  solido: Solido3;
  /** Lado de la trama en mm. */
  g: number;
  /** Agujero cuya elipse se elige: centro en el espacio y radio. */
  agujero: { c: P3; r: number };
  /** Líneas de la trama que se dan hechas. */
  dadas?: readonly (readonly [number, number, number, number])[];
  bien: string;
};
export type EstadoIso = { l: [number, number, number, number][]; e: Cara; checked: boolean };

export function corregirIso(reto: RetoIso, e: EstadoIso): { ok: boolean; message: string } {
  const sol = new Set(solucionTrama(reto.solido, reto.g));
  const mio = new Set([...(reto.dadas ?? []), ...e.l].flatMap((s) => tramosTrama(...s)));
  const faltan = [...sol].filter((t) => !mio.has(t)).length;
  const sobran = [...mio].filter((t) => !sol.has(t)).length;
  if (!faltan && !sobran) {
    return e.e === "frontal" ? { ok: true, message: reto.bien } : { ok: false, message: "Las aristas están bien. La elipse no: el agujero está en la cara de delante, la que sigue el eje X y el eje Z." };
  }
  const partes = [faltan ? `faltan ${faltan} tramos de arista` : "", sobran ? `sobran ${sobran} (aristas que no existen o que quedan tapadas)` : ""].filter(Boolean);
  return { ok: false, message: `Todavía no: ${partes.join(" y ")}.` };
}

/** La elipse isométrica del agujero en una de las tres caras. */
function elipseDe(reto: RetoIso, cara: Cara): P3[] {
  const [x, y, z] = reto.agujero.c;
  const eje = EJE[cara];
  return eje === "x" ? circulo("x", [y, z], reto.agujero.r, x) : eje === "y" ? circulo("y", [x, z], reto.agujero.r, y) : circulo("z", [x, y], reto.agujero.r, z);
}

export function useRetoIso(clave: string, reto: RetoIso, lado: ReactNode): UsoLamina {
  const inicial: EstadoIso = { l: [], e: "horizontal", checked: false };
  const [s, setS] = useNotebookState<EstadoIso>(clave, inicial, (raw) => {
    const v = (raw ?? {}) as Partial<EstadoIso>;
    return {
      l: Array.isArray(v.l) ? v.l.filter((x) => Array.isArray(x) && x.length === 4 && x.every(Number.isInteger)) : [],
      e: CARAS.includes(v.e as Cara) ? (v.e as Cara) : "horizontal",
      checked: v.checked === true,
    };
  });
  const [desde, setDesde] = useState<[number, number] | null>(null);
  const [lo, hi] = caja3(reto.solido);
  const [ni, nj, nk] = [0, 1, 2].map((e) => Math.round((hi[e]! - lo[e]!) / reto.g)) as [number, number, number];
  const [aMin, aMax, bMax] = [-nj, ni, ni + nj + 2 * nk];
  const [w, h] = [420, 330];
  const paso = Math.min((w - 40) / ((aMax - aMin) * 0.866), (h - 30) / (bMax / 2));
  const X = (a: number) => q(w / 2 + (a - (aMin + aMax) / 2) * 0.866 * paso);
  const Y = (b: number) => q(h - 15 - (b / 2) * paso);
  const nodos: [number, number][] = [];
  for (let a = aMin; a <= aMax; a += 1) for (let b = 0; b <= bMax; b += 1) if ((a + b) % 2 === 0) nodos.push([a, b]);
  // La trama mide en milímetros del sólido: el nudo (a, b) es el punto de papel de proyectar().
  const P = (p: P3): [number, number] => {
    const [u, v] = proyectar({ tipo: "iso" }, [p[0] / reto.g, p[1] / reto.g, p[2] / reto.g]);
    return [q(X(0) + u * paso), q(Y(0) - v * paso)];
  };
  const result = s.checked ? corregirIso(reto, s) : null;
  const pulsa = (a: number, b: number) => {
    if (!desde) return setDesde([a, b]);
    if (desde[0] !== a || desde[1] !== b) setS({ ...s, l: [...s.l, [desde[0], desde[1], a, b]], checked: false });
    setDesde(null);
  };
  const boton = { border: `1.5px solid ${CAL.cardBorder}`, background: "#fff", borderRadius: 10, padding: "0.25em 0.8em" };
  return {
    result,
    onCheck: () => setS((v) => ({ ...v, checked: true })),
    onReset: () => {
      setDesde(null);
      setS(inicial);
    },
    hoja: (
      <div data-notebook-interactive="true" style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: "1em", flex: 1, minHeight: 0 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5em", minHeight: 0 }}>
          {lado}
          <div style={{ display: "flex", gap: "0.5em", flexWrap: "wrap", fontSize: "0.85em" }}>
            <button type="button" style={boton} aria-label={`Elipse del agujero: ${s.e}`} onClick={() => setS({ ...s, e: CARAS[(CARAS.indexOf(s.e) + 1) % 3]!, checked: false })}>Elipse: cara {s.e}; cambiar</button>
            <button type="button" style={boton} aria-label="Quitar la última línea" disabled={!s.l.length} onClick={() => setS({ ...s, l: s.l.slice(0, -1), checked: false })}>Quitar línea</button>
          </div>
        </div>
        <svg viewBox={`0 0 ${w} ${h}`} role="group" aria-label="Trama isométrica" className="nb-graph" style={{ background: TINTA.papel, borderRadius: 14, width: "100%", height: "100%", maxHeight: 390 }}>
          {reto.dadas?.map(([a, b, c, d], k) => <line key={`d${k}`} x1={X(a)} y1={Y(b)} x2={X(c)} y2={Y(d)} stroke={TINTA.linea} strokeWidth={2.8} strokeLinecap="round" />)}
          {s.l.map(([a, b, c, d], k) => <line key={k} x1={X(a)} y1={Y(b)} x2={X(c)} y2={Y(d)} stroke={result?.ok ? CAL.ok : TINTA.linea} strokeWidth={2.8} strokeLinecap="round" />)}
          <path d={dQuebrada(P, elipseDe(reto, s.e))} fill="none" stroke={result?.ok ? CAL.ok : TINTA.linea} strokeWidth={2.4} />
          {nodos.map(([a, b]) => {
            const activo = desde?.[0] === a && desde[1] === b;
            return (
              <g key={`${a},${b}`} {...pulsable(`Nudo ${a}; ${b}`, () => pulsa(a, b))} style={{ cursor: "pointer" }}>
                <circle cx={X(a)} cy={Y(b)} r={11} fill="transparent" />
                <circle cx={X(a)} cy={Y(b)} r={activo ? 6 : 2.6} fill={activo ? CAL.p : "#94a3b8"} />
              </g>
            );
          })}
        </svg>
      </div>
    ),
  };
}
