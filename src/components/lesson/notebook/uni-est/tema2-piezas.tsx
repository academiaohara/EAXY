"use client";

/** Estadística; Tema 2: diagrama de Venn, tabla de doble entrada y árbol de probabilidad. */
import { CAL, q } from "../uni-calc/dibujo";
import { T, pulsable } from "../uni-inf/dibujo";
import type { Region } from "./tema2";

const NOMBRE_REGION: Record<Region, string> = { a: "solo el primero", ab: "los dos", b: "solo el segundo", n: "ninguno" };

const FORMAS: Record<Exclude<Region, "n">, string> = {
  a: "M 240 90.2 A 90 90 0 1 0 240 239.8 A 90 90 0 0 1 240 90.2 Z",
  ab: "M 240 90.2 A 90 90 0 0 1 240 239.8 A 90 90 0 0 1 240 90.2 Z",
  b: "M 240 90.2 A 90 90 0 1 1 240 239.8 A 90 90 0 0 0 240 90.2 Z",
};

export function Venn({ label, activas = [], textos = {}, nombres = ["A", "B"], disjuntos = false, uno = false, pie, onPress, color = CAL.f, tint = CAL.fTint }: {
  label: string;
  activas?: readonly Region[];
  textos?: Partial<Record<Region, string>>;
  nombres?: readonly [string, string];
  disjuntos?: boolean;
  /** Un solo suceso: se dibuja únicamente el círculo de A. */
  uno?: boolean;
  pie?: string;
  onPress?: (r: Region) => void;
  color?: string;
  tint?: string;
}) {
  const relleno = (r: Region) => (activas.includes(r) ? tint : CAL.card);
  const props = (r: Region) => (onPress ? pulsable(`Zona ${NOMBRE_REGION[r]}: ${activas.includes(r) ? "pintada" : "sin pintar"}`, () => onPress(r)) : {});
  const pos: Record<Region, [number, number]> = disjuntos
    ? { a: [140, 172], ab: [240, 172], b: [340, 172], n: [240, 276] }
    : { a: [150, 172], ab: [240, 172], b: [330, 172], n: [404, 276] };
  return (
    <svg viewBox="0 0 480 320" role={onPress ? "group" : "img"} aria-label={label}>
      <g {...props("n")}>
        <rect x={40} y={42} width={400} height={248} rx={12} fill={relleno("n")} stroke={CAL.ink} strokeWidth={2} />
      </g>
      <T x={58} y={68} size={20} bold>Ω</T>
      {uno ? (
        <circle cx={240} cy={172} r={90} fill={relleno("a")} stroke={CAL.ink} strokeWidth={2.4} />
      ) : disjuntos ? (
        <>
          <circle cx={140} cy={165} r={82} fill={relleno("a")} stroke={CAL.ink} strokeWidth={2.4} />
          <circle cx={340} cy={165} r={82} fill={relleno("b")} stroke={CAL.ink} strokeWidth={2.4} />
        </>
      ) : (
        (["a", "ab", "b"] as const).map((r) => (
          <g key={r} {...props(r)}>
            <path d={FORMAS[r]} fill={relleno(r)} stroke={CAL.ink} strokeWidth={2.4} strokeLinejoin="round" />
          </g>
        ))
      )}
      <g style={{ pointerEvents: "none" }}>
        <T x={uno ? 160 : disjuntos ? 140 : 122} y={uno ? 98 : 72} size={20} bold color={color}>{nombres[0]}</T>
        {!uno && <T x={disjuntos ? 340 : 358} y={72} size={20} bold color={color}>{nombres[1]}</T>}
        {(Object.keys(pos) as Region[]).map((r) => textos[r] ? <T key={r} x={pos[r][0]} y={pos[r][1]} size={18} bold>{textos[r]!}</T> : null)}
      </g>
      {pie && <T x={240} y={312} size={18} bold color={color}>{pie}</T>}
    </svg>
  );
}

export type Tono = "f" | "g" | "p" | "ok";
const TONOS: Record<Tono, [string, string]> = { f: [CAL.fTint, CAL.f], g: [CAL.gTint, CAL.g], p: [CAL.pTint, CAL.p], ok: [CAL.okTint, CAL.ok] };

/** Tabla 2 × 2 con totales. `marcas` y `onCell` usan claves «fila-columna» (0 a 2). */
export function TablaDoble({ label, filas, cols, valores, marcas = {}, pie = [], onCell, y = 40, children }: {
  label: string;
  filas: readonly [string, string];
  cols: readonly [string, string];
  valores: readonly (readonly string[])[];
  marcas?: Record<string, Tono>;
  pie?: readonly string[];
  onCell?: (key: string) => void;
  y?: number;
  children?: React.ReactNode;
}) {
  const xs = [30, 150, 250, 350];
  const ws = [120, 100, 100, 100];
  const rf = [...filas, "Total"];
  const cc = [...cols, "Total"];
  return (
    <svg viewBox="0 0 480 320" role={onCell ? "group" : "img"} aria-label={label}>
      {cc.map((c, j) => (
        <g key={c}>
          <rect x={xs[j + 1]} y={y} width={ws[j + 1]} height={40} fill={CAL.grid} stroke={CAL.cardBorder} strokeWidth={1.4} />
          <T x={xs[j + 1]! + 50} y={y + 26} size={18} bold>{c}</T>
        </g>
      ))}
      {rf.map((f, i) => (
        <g key={f}>
          <rect x={xs[0]} y={y + 40 + i * 44} width={ws[0]} height={44} fill={CAL.grid} stroke={CAL.cardBorder} strokeWidth={1.4} />
          <T x={90} y={y + 68 + i * 44} size={18} bold>{f}</T>
          {cc.map((c, j) => {
            const key = `${i}-${j}`;
            const tono = marcas[key];
            return (
              <g key={c} {...(onCell ? pulsable(`Casilla ${f}; ${c}`, () => onCell(key)) : {})}>
                <rect x={xs[j + 1]} y={y + 40 + i * 44} width={ws[j + 1]} height={44} fill={tono ? TONOS[tono][0] : CAL.card} stroke={tono ? TONOS[tono][1] : CAL.cardBorder} strokeWidth={tono ? 2.6 : 1.4} />
                <T x={xs[j + 1]! + 50} y={y + 69 + i * 44} size={19} bold={Boolean(tono)}>{valores[i]![j]!}</T>
              </g>
            );
          })}
        </g>
      ))}
      {pie.map((t, k) => <T key={t} x={240} y={y + 208 + k * 28} size={19} bold color={CAL.p}>{t}</T>)}
      {children}
    </svg>
  );
}

export type Nodo = { x: number; y: number; n: string; padre?: number; p?: string; tono?: Tono; fin?: string; w?: number; key?: string };

/** Árbol: cada nodo se une con su padre y la probabilidad va sobre la rama. */
export function Grafo({ label, nodos, pie = [], onNodo, marcado, children }: {
  label: string;
  nodos: readonly Nodo[];
  pie?: readonly string[];
  onNodo?: (key: string) => void;
  marcado?: (key: string) => string;
  children?: React.ReactNode;
}) {
  return (
    <svg viewBox="0 0 480 320" role={onNodo ? "group" : "img"} aria-label={label}>
      {nodos.map((c, k) => {
        if (c.padre === undefined) return null;
        const a = nodos[c.padre]!;
        const x1 = a.x + (a.w ?? 62) / 2;
        const x2 = c.x - (c.w ?? 62) / 2;
        return <line key={k} x1={x1} y1={a.y} x2={x2} y2={c.y} stroke={c.tono ? TONOS[c.tono][1] : CAL.axis} strokeWidth={c.tono ? 3.4 : 1.8} />;
      })}
      {nodos.map((c, k) => {
        const w = c.w ?? 62;
        const a = c.padre === undefined ? null : nodos[c.padre]!;
        const x1 = a ? a.x + (a.w ?? 62) / 2 : 0;
        const x2 = c.x - w / 2;
        const press = onNodo && c.key;
        return (
          <g key={k}>
            {a && c.p && (
              <>
                <rect x={q((x1 + x2) / 2 - 24)} y={q((a.y + c.y) / 2 - 11)} width={48} height={22} rx={6} fill={CAL.card} />
                <T x={q((x1 + x2) / 2)} y={q((a.y + c.y) / 2 + 6)} size={16} bold={Boolean(c.tono)} color={c.tono ? TONOS[c.tono][1] : CAL.ink}>{c.p}</T>
              </>
            )}
            <g {...(press ? pulsable(`Camino ${nodos[c.padre!]!.n}; ${c.n}: ${marcado?.(c.key!) || "sin marcar"}`, () => onNodo(c.key!)) : {})}>
              <rect x={x2} y={c.y - 16} width={w} height={32} rx={8} fill={c.tono ? TONOS[c.tono][0] : CAL.card} stroke={c.tono ? TONOS[c.tono][1] : CAL.ink} strokeWidth={c.tono ? 2.6 : 1.6} />
              <T x={c.x} y={c.y + 6} size={17} bold>{c.n}</T>
            </g>
            {c.fin && <T x={c.x + w / 2 + 8} y={c.y + 6} size={16} anchor="start" bold={Boolean(c.tono)} color={c.tono ? TONOS[c.tono][1] : CAL.ink}>{c.fin}</T>}
          </g>
        );
      })}
      {pie.map((t, k) => <T key={t} x={240} y={(pie.length > 1 ? 284 : 300) + k * 25} size={18} bold color={CAL.p}>{t}</T>)}
      {children}
    </svg>
  );
}

export type Rama = { n: string; p: string; hijas: readonly { n: string; p: string; fin?: string }[] };

/** Árbol de dos niveles. `nivel` 1: primeras ramas; 2: segundas; 3: con el producto de cada camino. */
export function nodosArbol(ramas: readonly Rama[], nivel = 3, marcas: Record<string, Tono> = {}): Nodo[] {
  const tres = ramas.length === 3;
  const ys = tres ? [52, 140, 228] : [76, 204];
  const d = tres ? 22 : 34;
  const nodos: Nodo[] = [{ x: 40, y: 140, n: "Inicio", w: 60 }];
  ramas.forEach((rama, i) => {
    const idx = nodos.length;
    const tonoRama = rama.hijas.some((_, j) => marcas[`${i}-${j}`]) ? marcas[`${i}-0`] ?? marcas[`${i}-1`] : marcas[`${i}`];
    nodos.push({ x: 172, y: ys[i]!, w: rama.n.length > 5 ? 76 : undefined, n: rama.n, p: rama.p, padre: 0, tono: tonoRama });
    if (nivel < 2) return;
    rama.hijas.forEach((h, j) => {
      const key = `${i}-${j}`;
      nodos.push({ x: 318, y: ys[i]! + (j ? d : -d), n: h.n, p: h.p, padre: idx, tono: marcas[key], fin: nivel >= 3 ? h.fin : undefined, key });
    });
  });
  return nodos;
}
