"use client";

import type { ComponentProps } from "react";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Leccion } from "../tec1b/leccion";
import { T } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";
import { hsub } from "../svg-sub";

/** Piezas comunes de Tecnología Industrial II (2.º Bachillerato) · Unidad 1 Estructura de los materiales y ensayos. */

export function Leccion2<S extends { checked: boolean }>(props: Omit<ComponentProps<typeof Leccion<S>>, "level">) {
  // La cifra y su unidad no se separan al partir la línea.
  const glue = (text: string) => text.replace(/(\d) (?=(?:%|°C|kg|kN|km|mm|µm|min|MPa|HB|HRC|HV|g|m|s|u|V|A|N|J|kJ|W|kW|kWh|Pa|kPa|bar|L|rad|€)(?![\p{L}]))/gu, "$1\u00a0");
  const check = (s: S) => {
    const r = props.check(s);
    return { ...r, message: glue(r.message) };
  };
  const { hint } = props.reto;
  const reto = { ...props.reto, hint: typeof hint === "string" ? glue(hint) : hint };
  return <Leccion<S> {...props} reto={reto} check={check} level="Tecnología Industrial II; 2.º Bachillerato" />;
}

/** Como `T`, para rótulos con índices o exponentes (10⁻¹⁴, Na⁺, σ_F): los compone con la letra a mano. */
export function Ts({ x, y, children, size, color = TPAL.ink, bold = false, anchor = "middle" }: ComponentProps<typeof T> & { size: number }) {
  return (
    <text x={q(x)} y={q(y)} textAnchor={anchor} fontSize={size} fontWeight={bold ? 700 : 500} fill={color} pointerEvents="none">
      {hsub(children)}
    </text>
  );
}

/** Átomo o ion: círculo con su símbolo dentro. */
export function Bola({ x, y, r, text, fill = TPAL.blueprintSoft, stroke = TPAL.blueprint, size = 18 }: { x: number; y: number; r: number; text?: string; fill?: string; stroke?: string; size?: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={q(x)} cy={q(y)} r={q(r)} fill={fill} stroke={stroke} strokeWidth={2} />
      {text && (
        <Ts x={x} y={y + size * 0.33} size={size} bold color={stroke}>
          {text}
        </Ts>
      )}
    </g>
  );
}

/** Colores fijos de los iones: naranja el positivo, azul el negativo. */
export const CATION = { fill: TPAL.copperLight, stroke: TPAL.copperDark } as const;
export const ANION = { fill: "#dbeafe", stroke: TPAL.blueprint } as const;

/** Núcleo con `p` protones (naranja) y `n` neutrones (gris) apretados en espiral. */
export function Nucleo({ x, y, p, n, r = 8 }: { x: number; y: number; p: number; n: number; r?: number }) {
  const total = p + n;
  return (
    <g pointerEvents="none">
      {Array.from({ length: total }, (_, k) => {
        const a = k * 2.4;
        const d = r * 1.12 * Math.sqrt(k + 0.4);
        const proton = Math.floor(((k + 1) * p) / total) > Math.floor((k * p) / total);
        return <circle key={k} cx={q(x + d * Math.cos(a))} cy={q(y + d * Math.sin(a))} r={r} fill={proton ? TPAL.copperMid : TPAL.steelMid} stroke={proton ? TPAL.copperDark : TPAL.steelStroke} strokeWidth={1.4} />;
      })}
    </g>
  );
}

/** Capa externa de un átomo: ocho huecos, `e` de ellos ocupados por electrones. */
export function Capa({ x, y, r = 46, text, e, fill, stroke }: { x: number; y: number; r?: number; text: string; e: number; fill?: string; stroke?: string }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={r} fill="none" stroke={TPAL.steelDark} strokeWidth={1.6} strokeDasharray="4 4" />
      <Bola x={x} y={y} r={r * 0.5} text={text} fill={fill} stroke={stroke} size={r * 0.42} />
      {Array.from({ length: 8 }, (_, k) => {
        const a = ((Math.floor(k / 2) * 90 + (k % 2 ? 14 : -14)) * Math.PI) / 180;
        return <circle key={k} cx={q(x + r * Math.cos(a))} cy={q(y + r * Math.sin(a))} r={5.5} fill={k < e ? TPAL.blueprint : "#ffffff"} stroke={k < e ? TPAL.blueprintDark : TPAL.steelDark} strokeWidth={1.4} />;
      })}
    </g>
  );
}

/** Contador con un botón para quitar y otro para poner. */
export function Contador({ x, y, w = 206, title, name, value, min = 0, max, onChange }: { x: number; y: number; w?: number; title: string; name: string; value: number; min?: number; max: number; onChange: (v: number) => void }) {
  const key = (dx: number, sign: string, label: string, to: number) => (
    <Press label={`${name}: ${label}`} onPress={() => onChange(Math.min(max, Math.max(min, to)))}>
      <rect x={x + dx} y={y + 6} width={52} height={26} rx={6} fill="#ffffff" stroke={TPAL.accent} strokeWidth={1.4} />
      <T x={x + dx + 26} y={y + 26} size={20} bold color={TPAL.accent}>
        {sign}
      </T>
    </Press>
  );
  return (
    <g>
      <Caption x={x} y={y} text={title} />
      {key(0, "−", "quitar uno", value - 1)}
      <T x={x + w / 2} y={y + 26} size={21} bold>
        {String(value)}
      </T>
      {key(w - 52, "+", "poner uno", value + 1)}
    </g>
  );
}

export type Reparto = { sel: number; place: number[]; checked: boolean };
/** Lee un reparto guardado de `pieces` fichas en `slots` huecos (−1: sin colocar). */
export function leerReparto(raw: unknown, pieces: number, slots: number): Reparto {
  const s = (raw ?? {}) as Partial<Reparto>;
  const inside = (v: unknown, len: number) => (typeof v === "number" && Number.isInteger(v) && v >= 0 && v < len ? v : -1);
  return { sel: inside(s.sel, pieces), place: Array.from({ length: pieces }, (_, k) => inside(Array.isArray(s.place) ? s.place[k] : -1, slots)), checked: s.checked === true };
}
/** Pone la ficha elegida en un hueco; si ya está lleno, sale la primera que había. */
export function poner(s: Reparto, slot: number, room: number): Partial<Reparto> {
  if (s.sel < 0) return {};
  const place = [...s.place];
  const inside = place.flatMap((v, k) => (v === slot && k !== s.sel ? [k] : []));
  if (inside.length >= room) place[inside[0]] = -1;
  place[s.sel] = slot;
  return { sel: -1, place };
}

/** Ficha que se elige para colocarla después en un hueco. */
export function Ficha({ x, y, w, h, text, sub, name, active, used, onPress }: { x: number; y: number; w: number; h: number; text: string; sub?: string; name: string; active: boolean; used: boolean; onPress: () => void }) {
  return (
    <Press label={`ficha: ${name}`} onPress={onPress} pressed={active}>
      <rect x={q(x)} y={q(y)} width={q(w)} height={h} rx={7} fill={active ? TPAL.accentSoft : used ? TPAL.panel : "#ffffff"} stroke={active ? TPAL.accent : TPAL.steelDark} strokeWidth={active ? 2.4 : 1.4} strokeDasharray={used && !active ? "4 4" : undefined} />
      <T x={x + w / 2} y={sub ? y + h * 0.46 : y + h / 2 + 5} size={sub ? 20 : 15} bold color={active ? TPAL.accent : used ? TPAL.steelDark : TPAL.ink}>
        {text}
      </T>
      {sub ? (
        <T x={x + w / 2} y={y + h - 8} size={14} color={used && !active ? TPAL.steelDark : TPAL.muted}>
          {sub}
        </T>
      ) : null}
    </Press>
  );
}

/** Posiciones de una celda cúbica en perspectiva: grupo (0 vértices, 1 a 3 parejas de caras, 4 centro) y coordenadas en aristas. */
export const SITIOS: readonly (readonly [group: number, x: number, y: number, z: number])[] = [
  ...[1, 0].flatMap((z) => [[0, 0, 0, z], [0, 1, 0, z], [0, 0, 1, z], [0, 1, 1, z]] as [number, number, number, number][]),
  [1, 0.5, 0.5, 1],
  [3, 0.5, 0, 0.5],
  [2, 0, 0.5, 0.5],
  [4, 0.5, 0.5, 0.5],
  [2, 1, 0.5, 0.5],
  [3, 0.5, 1, 0.5],
  [1, 0.5, 0.5, 0],
];
/** Pasa una posición de la celda (en aristas, y hacia arriba) al dibujo; (x, y) es el vértice delantero inferior izquierdo. */
export const enCelda = (x: number, y: number, s: number, [, a, b, c]: readonly [number, number, number, number]) => [q(x + s * (a + 0.42 * c)), q(y - s * (b + 0.32 * c))] as const;
/** Aristas de la celda cúbica; las tres ocultas, a trazos. */
export function Aristas({ x, y, s }: { x: number; y: number; s: number }) {
  const [dx, dy] = [q(s * 0.42), q(-s * 0.32)];
  return (
    <g fill="none" stroke={TPAL.steelStroke} strokeWidth={2} strokeLinejoin="round" pointerEvents="none">
      <path d={`M${x + dx},${q(y + dy)} v${-s} M${x + dx},${q(y + dy)} h${s} M${x + dx},${q(y + dy)} l${-dx},${-dy}`} strokeDasharray="5 5" strokeWidth={1.4} />
      <path d={`M${x},${y} h${s} v${-s} h${-s} Z M${x},${y - s} l${dx},${dy} h${s} l${-dx},${-dy} M${x + s + dx},${q(y - s + dy)} v${s} l${-dx},${-dy}`} />
    </g>
  );
}
/** Celda cúbica con los grupos de posiciones indicados ocupados: BCC = [0, 4]; FCC = [0, 1, 2, 3]. */
export function Celda({ x, y, s, groups, r = 9 }: { x: number; y: number; s: number; groups: readonly number[]; r?: number }) {
  return (
    <g pointerEvents="none">
      <Aristas x={x} y={y} s={s} />
      {SITIOS.filter(([g]) => groups.includes(g)).map((site) => {
        const [cx, cy] = enCelda(x, y, s, site);
        return <circle key={`${cx},${cy}`} cx={cx} cy={cy} r={r} fill={site[0] === 0 ? TPAL.steelMid : TPAL.accentSoft} stroke={site[0] === 0 ? TPAL.steelStroke : TPAL.accent} strokeWidth={2} />;
      })}
    </g>
  );
}
export const BCC = [0, 4] as const;
export const FCC = [0, 1, 2, 3] as const;
