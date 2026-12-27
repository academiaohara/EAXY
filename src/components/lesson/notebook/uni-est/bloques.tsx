"use client";

import type { ReactNode } from "react";
import { CAL, q } from "../uni-calc/dibujo";
import { Tx } from "../uni-alg/hojas";
import { Hoja } from "../uni-alg/matriz";
import { pulsable } from "../uni-inf/dibujo";

/** Diagramas de bloques de fiabilidad: serie, paralelo y k de n. */
export type Sistema =
  | { t: "b"; id: string; n: string; sub?: string }
  | { t: "serie"; de: readonly Sistema[] }
  | { t: "paralelo"; de: readonly Sistema[] }
  | { t: "k"; k: number; de: readonly Sistema[] };

export const b = (id: string, n: string = id, sub?: string): Sistema => ({ t: "b", id, n, ...(sub ? { sub } : {}) });
export const serie = (...de: Sistema[]): Sistema => ({ t: "serie", de });
export const paralelo = (...de: Sistema[]): Sistema => ({ t: "paralelo", de });
export const kden = (k: number, ...de: Sistema[]): Sistema => ({ t: "k", k, de });

/** ¿Queda camino con esos bloques averiados? */
export function funciona(s: Sistema, caidos: readonly string[]): boolean {
  if (s.t === "b") return !caidos.includes(s.id);
  if (s.t === "serie") return s.de.every((x) => funciona(x, caidos));
  const vivos = s.de.filter((x) => funciona(x, caidos)).length;
  return vivos >= (s.t === "k" ? s.k : 1);
}

/** Fiabilidad con bloques independientes. */
export function fiabilidad(s: Sistema, R: Readonly<Record<string, number>>): number {
  if (s.t === "b") return R[s.id] ?? 1;
  const partes = s.de.map((x) => fiabilidad(x, R));
  if (s.t === "serie") return partes.reduce((a, p) => a * p, 1);
  if (s.t === "paralelo") return 1 - partes.reduce((a, p) => a * (1 - p), 1);
  let dist = [1];
  for (const p of partes) {
    const nueva = new Array<number>(dist.length + 1).fill(0);
    dist.forEach((v, i) => {
      nueva[i] = nueva[i]! + v * (1 - p);
      nueva[i + 1] = nueva[i + 1]! + v * p;
    });
    dist = nueva;
  }
  return dist.slice(s.k).reduce((a, v) => a + v, 0);
}

const HUECO = 18;
const BRAZO = 18;
const ENTRE = 10;
type Medida = { w: number; h: number };
function medida(s: Sistema, bw: number, bh: number): Medida {
  if (s.t === "b") return { w: bw, h: bh };
  const hijos = s.de.map((x) => medida(x, bw, bh));
  if (s.t === "serie") return { w: hijos.reduce((a, m) => a + m.w, HUECO * (hijos.length - 1)), h: Math.max(...hijos.map((m) => m.h)) };
  return { w: Math.max(...hijos.map((m) => m.w)) + 2 * BRAZO, h: hijos.reduce((a, m) => a + m.h, ENTRE * (hijos.length - 1)) };
}

const cable = (d: string, key: string) => <path key={key} d={d} fill="none" stroke={CAL.ink} strokeWidth={2} />;

export type BloquesProps = {
  sistema: Sistema;
  cx?: number;
  cy?: number;
  bw?: number;
  bh?: number;
  /** Bloques averiados (rojos y tachados). */
  caidos?: readonly string[];
  /** Bloques que se sabe que funcionan (verdes). */
  fijos?: readonly string[];
  /** Bloques señalados (ocre). */
  marcados?: readonly string[];
  onPulsa?: (id: string) => void;
  /** Texto del botón de cada bloque. */
  rotuloBoton?: (id: string) => string;
  /** La salida dice si queda camino. */
  estado?: boolean;
};

export function Bloques({ sistema, cx = 240, cy = 160, bw = 68, bh = 46, caidos = [], fijos = [], marcados = [], onPulsa, rotuloBoton, estado = false }: BloquesProps) {
  const m = medida(sistema, bw, bh);
  const piezas: ReactNode[] = [];
  const dibuja = (s: Sistema, x: number, y: number, key: string) => {
    if (s.t === "b") {
      const roto = caidos.includes(s.id);
      const fijo = fijos.includes(s.id);
      const marca = marcados.includes(s.id);
      const color = roto ? CAL.bad : fijo ? CAL.ok : marca ? CAL.g : CAL.f;
      const fondo = roto ? CAL.badTint : fijo ? CAL.okTint : marca ? CAL.gTint : CAL.fTint;
      piezas.push(
        <g key={key} {...(onPulsa ? pulsable(rotuloBoton ? rotuloBoton(s.id) : `Bloque ${s.id}: ${roto ? "averiado" : "funciona"}`, () => onPulsa(s.id)) : {})}>
          <rect x={q(x)} y={q(y - bh / 2)} width={bw} height={bh} rx={5} fill={fondo} stroke={color} strokeWidth={2.4} />
          <Tx x={q(x + bw / 2)} y={q(s.sub ? y - 3 : y + 6)} size={17} bold anchor="middle" color={CAL.ink}>{s.n}</Tx>
          {s.sub && <Tx x={q(x + bw / 2)} y={q(y + 16)} size={15} anchor="middle" color={color}>{s.sub}</Tx>}
          {roto && <path d={`M ${q(x + 4)} ${q(y + bh / 2 - 4)} L ${q(x + bw - 4)} ${q(y - bh / 2 + 4)}`} stroke={CAL.bad} strokeWidth={3} />}
        </g>,
      );
      return;
    }
    const w = medida(s, bw, bh).w;
    if (s.t === "serie") {
      let px = x;
      s.de.forEach((hijo, i) => {
        const hw = medida(hijo, bw, bh).w;
        if (i > 0) piezas.push(cable(`M ${q(px - HUECO)} ${q(y)} H ${q(px)}`, `${key}c${i}`));
        dibuja(hijo, px, y, `${key}.${i}`);
        px += hw + HUECO;
      });
      return;
    }
    const alturas = s.de.map((h) => medida(h, bw, bh).h);
    let py = y - medida(s, bw, bh).h / 2;
    const centros = alturas.map((h) => {
      const c = py + h / 2;
      py += h + ENTRE;
      return c;
    });
    const izq = x + 6;
    const der = x + w - 6;
    piezas.push(cable(`M ${q(x)} ${q(y)} H ${q(izq)} M ${q(der)} ${q(y)} H ${q(x + w)}`, `${key}e`));
    piezas.push(cable(`M ${q(izq)} ${q(centros[0]!)} V ${q(centros[centros.length - 1]!)} M ${q(der)} ${q(centros[0]!)} V ${q(centros[centros.length - 1]!)}`, `${key}v`));
    s.de.forEach((hijo, i) => {
      const hw = medida(hijo, bw, bh).w;
      const hx = x + (w - hw) / 2;
      piezas.push(cable(`M ${q(izq)} ${q(centros[i]!)} H ${q(hx)} M ${q(hx + hw)} ${q(centros[i]!)} H ${q(der)}`, `${key}h${i}`));
      dibuja(hijo, hx, centros[i]!, `${key}.${i}`);
    });
    if (s.t === "k") piezas.push(<Tx key={`${key}k`} x={q(x + w / 2)} y={q(y + medida(s, bw, bh).h / 2 + 22)} size={17} bold anchor="middle" color={CAL.p}>{`bastan ${s.k} de ${s.de.length}`}</Tx>);
  };
  const x0 = cx - m.w / 2;
  dibuja(sistema, x0, cy, "s");
  const pasa = funciona(sistema, caidos);
  return (
    <g>
      {cable(`M ${q(x0 - 18)} ${q(cy)} H ${q(x0)} M ${q(x0 + m.w)} ${q(cy)} H ${q(x0 + m.w + 18)}`, "ext")}
      <circle cx={q(x0 - 22)} cy={q(cy)} r={5} fill={CAL.ink} />
      <circle cx={q(x0 + m.w + 22)} cy={q(cy)} r={estado ? 8 : 5} fill={estado ? (pasa ? CAL.ok : CAL.bad) : CAL.ink} />
      {piezas}
    </g>
  );
}

/** Hoja completa con un diagrama. */
export function Diagrama({ label, children, interactive, ...props }: BloquesProps & { label: string; children?: ReactNode; interactive?: boolean }) {
  return (
    <Hoja label={label} interactive={interactive}>
      <Bloques {...props} />
      {children}
    </Hoja>
  );
}
