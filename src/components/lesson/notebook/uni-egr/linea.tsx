"use client";

import { useId, type ReactNode } from "react";
import { CAL, n, q } from "../uni-calc/dibujo";
import { hsub } from "../svg-sub";
import type { Marco } from "./montaje";
import { entera, enGeo, type Geo, type Tipo, type V2, type Zona } from "./pieza";

/** Líneas normalizadas (ISO 128) y acotación, en tinta limpia: nada de trazo manuscrito en las vistas. */

export const TINTA = {
  linea: "#111827",
  eje: "#8a4b12",
  corte: "#1d4ed8",
  cota: "#334155",
  rayado: "#475569",
  falta: "#e08a00",
  sobra: "#d4342b",
  fondo: "#0f766e",
  papel: "#ffffff",
} as const;

export const ESTILO: Record<Tipo, { w: number; dash?: string; color: string }> = {
  vista: { w: 2.6, color: TINTA.linea },
  oculta: { w: 1.4, dash: "7 4", color: TINTA.linea },
  eje: { w: 1.1, dash: "15 4 3 4", color: TINTA.eje },
  fina: { w: 1.1, color: TINTA.linea },
  rotura: { w: 1.1, color: TINTA.linea },
};

/** Trazado SVG de una línea de la vista. */
export function dGeo(g: Geo, m: Marco): string {
  const P = (p: V2) => `${m.X(p[0])} ${m.Y(p[1])}`;
  if (g.k === "seg") return `M${P(g.a)}L${P(g.b)}`;
  if (g.k === "poli") return `M${g.pts.map(P).join("L")}`;
  const r = q(g.r * m.k);
  const barre = g.a1 > g.a0 ? 0 : 1;
  if (Math.abs(g.a1 - g.a0) > 2 * Math.PI - 1e-6) return `M${P(enGeo(g, 0))}A${r} ${r} 0 1 ${barre} ${P(enGeo(g, 0.5))}A${r} ${r} 0 1 ${barre} ${P(enGeo(g, 0))}`;
  return `M${P(enGeo(g, 0))}A${r} ${r} 0 ${Math.abs(g.a1 - g.a0) > Math.PI ? 1 : 0} ${barre} ${P(enGeo(g, 1))}`;
}
/** Contorno de una zona con sus huecos (relleno `evenodd`). */
export const dZona = (z: Zona, m: Marco) =>
  z.lazos.map((l) => l.map((g, k) => (k === 0 || (g.k === "arc" && entera(g)) ? dGeo(g, m) : dGeo(g, m).replace(/^M[^LA]*/, ""))).join("") + "Z").join("");

/** Una línea del dibujo con su tipo normalizado. La de rotura sale irregular. */
export function Trazo({ geo, tipo, m, color, w }: { geo: Geo; tipo: Tipo; m: Marco; color?: string; w?: number }) {
  const e = ESTILO[tipo];
  let d = dGeo(geo, m);
  if (tipo === "rotura" && geo.k === "seg") {
    const [a, b] = [[m.X(geo.a[0]), m.Y(geo.a[1])], [m.X(geo.b[0]), m.Y(geo.b[1])]] as [V2, V2];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const N = Math.max(2, Math.round(l / 13));
    const pt = (k: number) => {
      const s = k === 0 || k === N ? 0 : (k % 2 ? 3.2 : -2.6) * (k % 3 ? 1 : 0.5);
      return `${q(a[0] + ((b[0] - a[0]) * k) / N - ((b[1] - a[1]) / l) * s)} ${q(a[1] + ((b[1] - a[1]) * k) / N + ((b[0] - a[0]) / l) * s)}`;
    };
    d = `M${pt(0)}` + Array.from({ length: N }, (_, k) => `L${pt(k + 1)}`).join("");
  }
  return <path d={d} fill="none" stroke={color ?? e.color} strokeWidth={w ?? e.w} strokeDasharray={e.dash} strokeLinecap={tipo === "vista" ? "round" : "butt"} strokeLinejoin="round" />;
}

/** Definición del rayado a 45°: devuelve el `fill`. Cada pieza de un conjunto lleva su inclinación o su paso (`serie`). */
export function useRayado() {
  const id = `ray${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const SERIES = [[45, 8], [135, 8], [45, 5], [135, 5], [45, 12], [135, 12]] as const;
  return {
    relleno: (serie = 0) => `url(#${id}-${serie % SERIES.length})`,
    defs: (
      <defs>
        {SERIES.map(([ang, paso], k) => (
          <pattern key={k} id={`${id}-${k}`} width={paso} height={paso} patternUnits="userSpaceOnUse" patternTransform={`rotate(${ang === 45 ? -45 : 45})`}>
            <line x1={0} y1={paso / 2} x2={paso} y2={paso / 2} stroke={TINTA.rayado} strokeWidth={1} />
          </pattern>
        ))}
      </defs>
    ),
  };
}

/** La libreta escribe a mano los textos de las figuras; en una lámina van con letra de imprenta. */
export const LETRA = { fontFamily: "var(--font-sans), sans-serif", fontVariantNumeric: "tabular-nums" } as const;
/** Texto técnico del dibujo. */
export function Rotulo({ x, y, children, size = 16, color = CAL.ink, anchor = "middle", bold = false, giro, fondo = false }: {
  x: number; y: number; children: ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; bold?: boolean; giro?: number;
  /** Borra las líneas que pasan por detrás. */
  fondo?: boolean;
}) {
  return (
    <text x={q(x)} y={q(y)} fontSize={size} fill={color} textAnchor={anchor} fontWeight={bold ? 700 : 500} style={LETRA} transform={giro ? `rotate(${giro} ${q(x)} ${q(y)})` : undefined}
      stroke={fondo ? TINTA.papel : undefined} strokeWidth={fondo ? 5 : undefined} paintOrder={fondo ? "stroke" : undefined}>
      {typeof children === "string" ? hsub(children) : children}
    </text>
  );
}
export function Punta({ x, y, dx, dy, l = 10, color = TINTA.cota }: { x: number; y: number; dx: number; dy: number; l?: number; color?: string }) {
  const m = Math.hypot(dx, dy) || 1;
  const [u, v] = [dx / m, dy / m];
  const w = l * 0.17;
  return <polygon points={`${q(x)},${q(y)} ${q(x - u * l - v * w)},${q(y - v * l + u * w)} ${q(x - u * l + v * w)},${q(y - v * l - u * w)}`} fill={color} />;
}

/** Traza del plano de corte: trazo y punto fino, extremos y quiebros gruesos, flechas y letra. `pts` y `dir` en píxeles. */
export function PlanoCorte({ pts, dir, letra = "A", color = TINTA.corte }: { pts: readonly V2[]; dir: V2; letra?: string; color?: string }) {
  const G = 15;
  const gruesos: [V2, V2][] = [];
  pts.forEach((p, k) => {
    for (const o of [pts[k - 1], pts[k + 1]]) {
      if (!o) continue;
      const l = Math.hypot(o[0] - p[0], o[1] - p[1]) || 1;
      const s = Math.min(k === 0 || k === pts.length - 1 ? G : 8, l / 2);
      gruesos.push([p, [p[0] + ((o[0] - p[0]) / l) * s, p[1] + ((o[1] - p[1]) / l) * s]]);
    }
  });
  const F = 24;
  return (
    <g>
      <path d={`M${pts.map((p) => `${q(p[0])} ${q(p[1])}`).join("L")}`} fill="none" stroke={color} strokeWidth={1.2} strokeDasharray="15 4 3 4" />
      {gruesos.map(([a, b], k) => <line key={k} x1={q(a[0])} y1={q(a[1])} x2={q(b[0])} y2={q(b[1])} stroke={color} strokeWidth={3.4} />)}
      {[0, pts.length - 1].map((k) => {
        const [p, o] = [pts[k]!, pts[k === 0 ? 1 : k - 1]!];
        const l = Math.hypot(p[0] - o[0], p[1] - o[1]) || 1;
        const fuera: V2 = [(p[0] - o[0]) / l, (p[1] - o[1]) / l];
        // La flecha apoya la punta en el extremo grueso y señala hacia dónde se mira.
        const base: V2 = [p[0] - fuera[0] * 3, p[1] - fuera[1] * 3];
        // Perpendicular a su tramo, del lado hacia el que se mira.
        const s = -fuera[1] * dir[0] + fuera[0] * dir[1] >= 0 ? 1 : -1;
        const mira: V2 = [-fuera[1] * s, fuera[0] * s];
        const cola: V2 = [base[0] - mira[0] * F, base[1] - mira[1] * F];
        return (
          <g key={k}>
            <line x1={q(cola[0])} y1={q(cola[1])} x2={q(base[0] - mira[0] * 8)} y2={q(base[1] - mira[1] * 8)} stroke={color} strokeWidth={1.4} />
            <Punta x={base[0]} y={base[1]} dx={mira[0]} dy={mira[1]} l={12} color={color} />
            <Rotulo x={cola[0] + fuera[0] * 11} y={cola[1] + fuera[1] * 11 + 6} size={18} bold color={color}>{letra}</Rotulo>
          </g>
        );
      })}
    </g>
  );
}

/** Cota como dato, en milímetros de su vista. `en` = coordenada en la que va la línea de cota. */
export type CotaLineal = {
  t: "h" | "v"; de: V2; a: V2; pre?: string; texto?: string;
  /** De qué lado va (h: arriba o abajo; v: izq o der) y en qué fila, contando desde la vista (1). */
  lado?: "arriba" | "abajo" | "izq" | "der";
  nivel?: number;
  /** Alternativa a `lado`: coordenada exacta de la línea de cota, en mm de la vista. */
  en?: number;
};
/** Separación en píxeles de la primera fila de cotas y entre filas. */
export const FILAS = { primera: 24, paso: 23 } as const;
/** Diámetro o radio con línea de referencia que sale a `ang` grados del centro. */
export type CotaRedonda = { t: "diam" | "radio"; c: V2; r: number; ang: number; texto?: string; largo?: number };
export type Cota = CotaLineal | CotaRedonda;

export function CotaSvg({ c, m, color = TINTA.cota, size = 14, aparta = 0 }: { c: Cota; m: Marco; color?: string; size?: number; /** Píxeles de más por los lados, para dejar sitio a la traza del corte. */ aparta?: number }) {
  const linea = (x1: number, y1: number, x2: number, y2: number, k?: string) => <line key={k} x1={q(x1)} y1={q(y1)} x2={q(x2)} y2={q(y2)} stroke={color} strokeWidth={1} />;
  if ("r" in c) {
    const a = (c.ang * Math.PI) / 180;
    const [ux, uy] = [Math.cos(a), -Math.sin(a)];
    const [cx, cy, r] = [m.X(c.c[0]), m.Y(c.c[1]), c.r * m.k];
    const L = c.largo ?? 26;
    const [bx, by] = [cx + ux * (r + L), cy + uy * (r + L)];
    const s = ux >= 0 ? 1 : -1;
    const texto = c.texto ?? `${c.t === "diam" ? "Ø" : "R"}${n(c.t === "diam" ? 2 * c.r : c.r)}`;
    const w = texto.length * size * 0.52 + 6;
    return (
      <g>
        {linea(cx + ux * r, cy + uy * r, bx, by)}
        {linea(bx, by, bx + s * w, by)}
        <Punta x={cx + ux * r} y={cy + uy * r} dx={-ux} dy={-uy} color={color} />
        <Rotulo x={bx + (s * w) / 2} y={by - 4} size={size} color={color} fondo>{texto}</Rotulo>
      </g>
    );
  }
  const hor = c.t === "h";
  const valor = Math.abs(hor ? c.a[0] - c.de[0] : c.a[1] - c.de[1]);
  const texto = c.texto ?? `${c.pre ?? ""}${n(valor)}`;
  const [p, s] = [c.de, c.a].map((e): V2 => [m.X(e[0]), m.Y(e[1])]) as [V2, V2];
  const f0 = FILAS.primera + ((c.nivel ?? 1) - 1) * FILAS.paso;
  const lado = c.lado ?? (hor ? "abajo" : "der");
  const en = c.en !== undefined ? (hor ? m.Y(c.en) : m.X(c.en))
    : lado === "arriba" ? m.Y(m.v1) - f0 : lado === "abajo" ? m.Y(m.v0) + f0 : lado === "izq" ? m.X(m.u0) - f0 - aparta : m.X(m.u1) + f0 + aparta;
  const [i, f] = hor ? [Math.min(p[0], s[0]), Math.max(p[0], s[0])] : [Math.min(p[1], s[1]), Math.max(p[1], s[1])];
  const cabe = f - i > (hor ? texto.length * size * 0.55 : size) + 24;
  const aux = (e: V2, k: string) => {
    const base = hor ? e[1] : e[0];
    const d = Math.sign(en - base) || 1;
    return hor ? linea(e[0], base + 3 * d, e[0], en + 5 * d, k) : linea(base + 3 * d, e[1], en + 5 * d, e[1], k);
  };
  const cola = cabe ? 0 : 16;
  return (
    <g>
      {aux(p, "a")}
      {aux(s, "b")}
      {hor ? linea(i - cola, en, f + cola, en) : linea(en, i - cola, en, f + cola)}
      {hor ? (
        <>
          <Punta x={i} y={en} dx={cabe ? -1 : 1} dy={0} color={color} />
          <Punta x={f} y={en} dx={cabe ? 1 : -1} dy={0} color={color} />
          <Rotulo x={(i + f) / 2} y={en - 5} size={size} color={color} fondo>{texto}</Rotulo>
        </>
      ) : (
        <>
          <Punta x={en} y={i} dx={0} dy={cabe ? -1 : 1} color={color} />
          <Punta x={en} y={f} dx={0} dy={cabe ? 1 : -1} color={color} />
          <Rotulo x={en - 5} y={(i + f) / 2} size={size} color={color} giro={-90} fondo>{texto}</Rotulo>
        </>
      )}
    </g>
  );
}
