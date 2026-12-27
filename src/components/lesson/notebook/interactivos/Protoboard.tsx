"use client";

import { TPAL, q } from "../tec1/dibujo-tec";
import { Press } from "../tec3/piezas";

/**
 * Placa de pruebas (protoboard) de 14 columnas con dos carriles de alimentación. La pieza dibuja la placa, las
 * conexiones internas y los componentes; `simulate` decide qué hace el circuito siguiendo las uniones reales.
 */

export const COLS = 14;
const TOP_ROWS = ["a", "b", "c", "d", "e"] as const;
const LOW_ROWS = ["f", "g", "h", "i", "j"] as const;
const LETTERS = [...TOP_ROWS, ...LOW_ROWS];

/** Agujero: letra y columna («c5»), o carril y columna («+5», «-5»). */
export type Hole = string;
export type Legs = readonly [Hole, Hole];
export type PartKey = "res" | "led" | "w1" | "w2";
/** En el LED, la primera patilla es el ánodo. */
export type Parts = Record<PartKey, Legs | null>;
export const PART_KEYS: readonly PartKey[] = ["res", "led", "w1", "w2"];
export const EMPTY_PARTS: Parts = { res: null, led: null, w1: null, w2: null };

export const HOLES: readonly Hole[] = ["+", "-", ...LETTERS].flatMap((r) => Array.from({ length: COLS }, (_, c) => `${r}${c + 1}`));
export const isHole = (h: unknown): h is Hole => typeof h === "string" && HOLES.includes(h);

/** Conexión interna a la que pertenece un agujero: un carril, o media columna de cinco. */
export function nodeOf(h: Hole) {
  const row = h[0];
  if (row === "+" || row === "-") return row;
  return `${(TOP_ROWS as readonly string[]).includes(row) ? "arriba" : "abajo"}${h.slice(1)}`;
}

export type BoardOutcome = "corto" | "sin-led" | "puenteado" | "fundido" | "invertido" | "abierto" | "bien";

/** Agrupa las conexiones internas que quedan unidas por esos componentes. */
function joinNodes(links: readonly (Legs | null)[]) {
  const parent = new Map<string, string>();
  const find = (node: string): string => {
    const up = parent.get(node);
    return up === undefined || up === node ? node : find(up);
  };
  for (const l of links) if (l) parent.set(find(nodeOf(l[0])), find(nodeOf(l[1])));
  return (h: Hole) => find(nodeOf(h));
}

export function simulate(p: Parts): BoardOutcome {
  const at = joinNodes([p.w1, p.w2]);
  if (at("+") === at("-")) return "corto";
  if (!p.led) return "sin-led";
  const [a, k] = p.led;
  if (at(a) === at(k)) return "puenteado";
  if (at(a) === at("+") && at(k) === at("-")) return "fundido";
  if (at(a) === at("-") && at(k) === at("+")) return "invertido";
  const via = joinNodes([p.w1, p.w2, p.res]);
  if (via("+") === via("-")) return "abierto";
  if (via(a) === via("+") && via(k) === via("-")) return "bien";
  if (via(a) === via("-") && via(k) === via("+")) return "invertido";
  return "abierto";
}

/** Patillas que no comparten conexión con ninguna otra patilla ni con un carril. */
export function looseLegs(p: Parts): Hole[] {
  const legs = PART_KEYS.flatMap((k) => p[k] ?? []);
  return legs.filter((h) => !"+-".includes(nodeOf(h)) && legs.filter((o) => nodeOf(o) === nodeOf(h)).length < 2);
}

export const holeXY = (h: Hole): [number, number] => {
  const x = 40 + (Number(h.slice(1)) - 1) * 19;
  if (h[0] === "+") return [x, 40];
  if (h[0] === "-") return [x, 58];
  const row = LETTERS.indexOf(h[0] as (typeof LETTERS)[number]);
  return [x, 92 + row * 18 + (row >= 5 ? 14 : 0)];
};

const WIRE = { w1: "#16a34a", w2: "#7c3aed" } as const;

function Part({ kind, legs, state }: { kind: PartKey; legs: Legs; state: "off" | "on" | "burnt" }) {
  const [x1, y1] = holeXY(legs[0]);
  const [x2, y2] = holeXY(legs[1]);
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const len = Math.hypot(x2 - x1, y2 - y1);
  const ang = q((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);
  if (kind === "w1" || kind === "w2") {
    // Curva hacia un lado para que el cable no tape los agujeros que cruza.
    const bow = Math.min(16, len * 0.22) / (len || 1);
    return (
      <g pointerEvents="none">
        <path d={`M${x1},${y1} Q${q(mx + (y2 - y1) * bow * 2)},${q(my - (x2 - x1) * bow * 2)} ${x2},${y2}`} fill="none" stroke={WIRE[kind]} strokeWidth={4} strokeLinecap="round" />
        <circle cx={x1} cy={y1} r={3.4} fill={WIRE[kind]} />
        <circle cx={x2} cy={y2} r={3.4} fill={WIRE[kind]} />
      </g>
    );
  }
  if (kind === "res") {
    const w = Math.max(14, Math.min(40, len * 0.62));
    return (
      <g pointerEvents="none">
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={TPAL.steelStroke} strokeWidth={2.6} strokeLinecap="round" />
        <g transform={`translate(${q(mx)} ${q(my)}) rotate(${ang})`}>
          <rect x={q(-w / 2)} y={-6} width={q(w)} height={12} rx={4} fill="#ecd9b0" stroke={TPAL.woodStroke} strokeWidth={1.4} />
          {["#facc15", "#8b5cf6", "#8b4a1f", "#c9a227"].map((c, k) => (
            <rect key={c} x={q(-w * 0.36 + k * w * 0.2 + (k === 3 ? w * 0.05 : 0))} y={-5.4} width={q(w * 0.09)} height={10.8} fill={c} />
          ))}
        </g>
      </g>
    );
  }
  return (
    <g pointerEvents="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={TPAL.steelStroke} strokeWidth={2.6} strokeLinecap="round" />
      {state === "on" && <circle cx={q(mx)} cy={q(my)} r={24} fill="#ef4444" fillOpacity={0.28} />}
      <g transform={`translate(${q(mx)} ${q(my)}) rotate(${ang})`}>
        <path d="M7,-6 A9.2,9.2 0 1 0 7,6 Z" fill={state === "burnt" ? "#475569" : state === "on" ? "#ef4444" : "#fca5a5"} stroke={TPAL.ink} strokeWidth={1.4} />
        <path d="M-6,0 h5 M-3.5,-2.5 v5" stroke={state === "off" ? TPAL.ink : "#ffffff"} strokeWidth={1.4} />
      </g>
      {state === "burnt" && <path d={`M${q(mx - 11)},${q(my - 11)} l22,22 M${q(mx + 11)},${q(my - 11)} l-22,22`} stroke={TPAL.warn} strokeWidth={2.6} strokeLinecap="round" />}
    </g>
  );
}

/** Placa completa, de x = 14 a 304 e y = 26 a 282. Con `onHole`, cada agujero libre se puede pulsar. */
export function Protoboard({
  parts,
  led = "off",
  strips = "none",
  lit,
  pending = null,
  marks = [],
  onHole,
}: {
  parts: Parts;
  led?: "off" | "on" | "burnt";
  /** Conexiones internas a la vista: ninguna, las columnas o también los carriles. */
  strips?: "none" | "columns" | "all";
  /** Conexión resaltada (la de `pending` se resalta sola). */
  lit?: string;
  pending?: Hole | null;
  /** Agujeros señalados en rojo. */
  marks?: readonly Hole[];
  onHole?: (h: Hole) => void;
}) {
  const used = new Set(PART_KEYS.flatMap((k) => parts[k] ?? []));
  const glow = pending ? nodeOf(pending) : lit;
  const strip = (node: string) => {
    if (node === "+" || node === "-") {
      const y = node === "+" ? 40 : 58;
      return { x: 32, y: y - 7, w: 263, h: 14 };
    }
    const top = node.startsWith("arriba");
    const x = 40 + (Number(node.replace(/\D/g, "")) - 1) * 19;
    return { x: x - 7, y: top ? 84 : 188, w: 14, h: 88 };
  };
  const shown = strips === "none" ? [] : [...(strips === "all" ? ["+", "-"] : []), ...Array.from({ length: COLS }, (_, c) => [`arriba${c + 1}`, `abajo${c + 1}`]).flat()];
  return (
    <g>
      <rect x={14} y={26} width={290} height={256} rx={8} fill="#f8fafc" stroke={TPAL.steelStroke} strokeWidth={1.6} />
      <line x1={32} x2={296} y1={30.5} y2={30.5} stroke={TPAL.warn} strokeWidth={1.6} />
      <line x1={32} x2={296} y1={67.5} y2={67.5} stroke={TPAL.blueprint} strokeWidth={1.6} />
      <rect x={14} y={175.5} width={290} height={9} fill="#cbd5e1" />
      <text x={23} y={45} textAnchor="middle" fontSize={15} fontWeight={700} fill={TPAL.warn}>
        +
      </text>
      <text x={23} y={63} textAnchor="middle" fontSize={15} fontWeight={700} fill={TPAL.blueprint}>
        −
      </text>
      {LETTERS.map((l) => (
        <text key={l} x={24} y={holeXY(`${l}1`)[1] + 4} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={TPAL.muted}>
          {l}
        </text>
      ))}
      {Array.from({ length: COLS }, (_, c) => (
        <text key={c} x={40 + c * 19} y={80} textAnchor="middle" fontSize={11} fontWeight={600} fill={TPAL.muted}>
          {c + 1}
        </text>
      ))}
      {shown.map((node) => {
        const s = strip(node);
        return <rect key={node} x={s.x} y={s.y} width={s.w} height={s.h} rx={5} fill="#fde2b8" stroke={TPAL.copperMid} strokeWidth={1} />;
      })}
      {glow && (() => {
        const s = strip(glow);
        return <rect x={s.x} y={s.y} width={s.w} height={s.h} rx={5} fill="#bbf7d0" stroke={TPAL.ok} strokeWidth={1.6} />;
      })()}
      {HOLES.map((h) => {
        const [x, y] = holeXY(h);
        const dot = <rect x={q(x - 2.8)} y={q(y - 2.8)} width={5.6} height={5.6} rx={1.4} fill={h === pending ? TPAL.ok : "#334155"} />;
        if (!onHole || used.has(h)) return <g key={h}>{dot}</g>;
        const name = h[0] === "+" ? `positivo ${h.slice(1)}` : h[0] === "-" ? `negativo ${h.slice(1)}` : h;
        return (
          <Press key={h} label={`agujero ${name}`} pressed={h === pending} onPress={() => onHole(h)}>
            <rect x={q(x - 9.5)} y={q(y - 9)} width={19} height={18} fill="#ffffff" fillOpacity={0.001} />
            {dot}
          </Press>
        );
      })}
      {PART_KEYS.map((k) => {
        const legs = parts[k];
        return legs ? <Part key={k} kind={k} legs={legs} state={k === "led" ? led : "off"} /> : null;
      })}
      {marks.map((h) => {
        const [x, y] = holeXY(h);
        return <circle key={h} cx={x} cy={y} r={8.5} fill="none" stroke={TPAL.warn} strokeWidth={2.4} pointerEvents="none" />;
      })}
    </g>
  );
}
