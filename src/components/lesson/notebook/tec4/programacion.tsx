"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/lesson/stage/use-reduced-motion";
import { TPAL, q } from "../tec1/dibujo-tec";
import { Notebook, type NotebookPage } from "../notebook";
import { useNotebookState } from "../state";
import type { NotebookTutor } from "../tutor";
import { ChallengeSheet, T, TheorySheet } from "../tec3/hoja";
import { Caption, Press } from "../tec3/piezas";

/** Piezas de programación (Tecnología 4.º ESO · 05): código, listas, consola y reproductor de pasos. */

const MONO = "ui-monospace, Consolas, monospace";
/** Ancho de un carácter respecto al cuerpo de letra; `textLength` lo mantiene en cualquier equipo. */
const CW = 0.56;
export const codeWidth = (text: string, size: number) => text.length * size * CW;

/** Código dentro de un párrafo. */
export function K({ children }: { children: string }) {
  return <code style={{ fontFamily: MONO, fontSize: "0.86em", background: TPAL.blueprintSoft, borderRadius: 4, padding: "0.05em 0.3em", overflowWrap: "anywhere" }}>{children}</code>;
}

/** Línea de código en el dibujo: respeta la sangría y ocupa siempre el mismo ancho. */
export function Code({ x, y, text, size = 13, color = TPAL.ink, bold = false, anchor = "start" }: { x: number; y: number; text: string; size?: number; color?: string; bold?: boolean; anchor?: "start" | "middle" }) {
  const body = text.trimStart();
  if (!body) return null;
  const indent = codeWidth(text.slice(0, text.length - body.length), size);
  const w = codeWidth(body, size);
  return (
    <text x={q(anchor === "middle" ? x - w / 2 : x + indent)} y={q(y)} fontSize={size} fontWeight={bold ? 700 : 500} fill={color} textLength={q(w)} lengthAdjust="spacingAndGlyphs" pointerEvents="none" style={{ fontFamily: MONO, fontSizeAdjust: "none", whiteSpace: "pre" }}>
      {body}
    </text>
  );
}

/** Programa con las líneas numeradas; `active` marca la que se ejecuta y `bad`, la que falla. */
export function Listing({ x, y, w, lines, active = [], bad = -1, size = 13, row = 24 }: { x: number; y: number; w: number; lines: readonly string[]; active?: readonly number[]; bad?: number; size?: number; row?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={w} height={lines.length * row + 10} rx={7} fill="#ffffff" stroke={TPAL.steelStroke} strokeWidth={1.6} />
      {lines.map((line, k) => {
        const yy = y + 5 + k * row;
        const on = bad === k || active.includes(k);
        return (
          <g key={k}>
            {on && <rect x={q(x + 3)} y={q(yy)} width={w - 6} height={row} rx={4} fill={bad === k ? TPAL.warnSoft : TPAL.accentSoft} />}
            <Code x={x + 8} y={yy + row / 2 + size * 0.34} text={String(k + 1)} size={size * 0.8} color={TPAL.steelDark} />
            <Code x={x + 24} y={yy + row / 2 + size * 0.34} text={line} size={size} bold={on} color={bad === k ? TPAL.warn : on ? TPAL.accent : TPAL.ink} />
          </g>
        );
      })}
    </g>
  );
}

export type CellTone = "plain" | "on" | "ok" | "bad" | "off";
const CELL = {
  plain: { fill: TPAL.blueprintSoft, stroke: TPAL.blueprint, text: TPAL.blueprintDark },
  on: { fill: TPAL.accentSoft, stroke: TPAL.accent, text: TPAL.accent },
  ok: { fill: TPAL.okSoft, stroke: TPAL.ok, text: TPAL.ok },
  bad: { fill: TPAL.warnSoft, stroke: TPAL.warn, text: TPAL.warn },
  off: { fill: "#ffffff", stroke: TPAL.steelMid, text: TPAL.steelDark },
} as const;

/** Lista dibujada como casillas seguidas, con el índice debajo si `indexes`. */
export function Cells({ x, y, w = 48, h = 38, values, tones, indexes = true, size = 17 }: { x: number; y: number; w?: number; h?: number; values: readonly (string | number)[]; tones?: (k: number) => CellTone; indexes?: boolean; size?: number }) {
  return (
    <g pointerEvents="none">
      {values.map((v, k) => {
        const c = CELL[tones?.(k) ?? "plain"];
        return (
          <g key={k}>
            <rect x={q(x + k * w)} y={q(y)} width={w - 3} height={h} rx={5} fill={c.fill} stroke={c.stroke} strokeWidth={1.8} />
            <T x={x + k * w + (w - 3) / 2} y={y + h / 2 + size * 0.34} size={size} bold color={c.text}>
              {String(v)}
            </T>
            {indexes && (
              <T x={x + k * w + (w - 3) / 2} y={y + h + 17} size={13} color={TPAL.muted}>
                {String(k)}
              </T>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Variable: su nombre encima y el valor dentro de la caja. */
export function Var({ x, y, w = 90, name, value, tone = "plain" }: { x: number; y: number; w?: number; name: string; value: string; tone?: CellTone }) {
  const c = CELL[tone];
  return (
    <g pointerEvents="none">
      <Code x={x + w / 2} y={y - 8} text={name} size={14} bold anchor="middle" color={TPAL.muted} />
      <rect x={q(x)} y={q(y)} width={w} height={38} rx={6} fill={c.fill} stroke={c.stroke} strokeWidth={2} />
      <Code x={x + w / 2} y={y + 25} text={value} size={16} bold anchor="middle" color={c.text} />
    </g>
  );
}

/** Pantalla con lo que escribe el programa. */
export function Consola({ x, y, w, lines, tone = "plain", size = 12 }: { x: number; y: number; w: number; lines: readonly string[]; tone?: "plain" | "ok" | "bad"; size?: number }) {
  return (
    <g pointerEvents="none">
      <rect x={q(x)} y={q(y)} width={w} height={lines.length * 19 + 12} rx={6} fill="#1e293b" stroke={TPAL.steelStroke} strokeWidth={1.4} />
      {lines.map((l, k) => (
        <Code key={k} x={x + 10} y={y + 20 + k * 19} text={l} size={size} bold color={tone === "ok" ? "#86efac" : tone === "bad" ? "#fca5a5" : "#e2e8f0"} />
      ))}
    </g>
  );
}

/** Fila de fragmentos de código entre los que se elige uno. */
export function CodeFila({ x, y, w, title, options, active, name, onPick, size = 11.5 }: { x: number; y: number; w: number; title: string; options: readonly string[]; active: number; name: string; onPick: (k: number) => void; size?: number }) {
  const each = (w - 5 * (options.length - 1)) / options.length;
  return (
    <g>
      <Caption x={x} y={y} text={title} />
      {options.map((o, k) => (
        <Press key={o} label={`${name}: ${o}`} pressed={active === k} onPress={() => onPick(k)}>
          <rect x={q(x + k * (each + 5))} y={q(y + 6)} width={q(each)} height={24} rx={6} fill={active === k ? TPAL.accentSoft : "#ffffff"} stroke={active === k ? TPAL.accent : TPAL.panelBorder} strokeWidth={active === k ? 1.6 : 1.1} />
          <Code x={x + k * (each + 5) + each / 2} y={y + 22} text={o} size={size} bold anchor="middle" color={active === k ? TPAL.accent : TPAL.ink} />
        </Press>
      ))}
    </g>
  );
}

/** Reproduce `total` pasos y se queda en el último; con el movimiento reducido enseña el final. */
export function Play({ total, ms = 600, children }: { total: number; ms?: number; children: (k: number) => ReactNode }) {
  const reduced = useReducedMotion();
  const [k, setK] = useState(0);
  const last = Math.max(0, total - 1);
  useEffect(() => {
    if (reduced || k >= last) return;
    const h = setTimeout(() => setK(k + 1), ms);
    return () => clearTimeout(h);
  }, [k, last, ms, reduced]);
  return <>{children(reduced ? last : Math.min(k, last))}</>;
}

/** Parte un mensaje largo de la consola en renglones de `max` caracteres. */
export function wrap(text: string, max: number): string[] {
  return text.split(" ").reduce<string[]>((rows, word) => {
    const last = rows.at(-1);
    if (last !== undefined && last.length + word.length + 1 <= max) rows[rows.length - 1] = `${last} ${word}`;
    else rows.push(word);
    return rows;
  }, []);
}

type Tutor = NotebookTutor;
export type Teoria = { eyebrow: string; title: string; steps: ReactNode[]; scene: (beat: number) => ReactNode; tutor: Tutor };
export type Reto<S extends object> = {
  eyebrow: string;
  title: string;
  lead: ReactNode;
  hint: string;
  action: string;
  initial: S;
  /** Repara lo guardado; siempre devuelve un estado válido. */
  read: (raw: Partial<S>) => S;
  check: (s: S) => { ok: boolean; message: string };
  /** `keep` conserva la comprobación hecha: para cambios que solo afectan a la vista. */
  scene: (s: S, tested: boolean, onChange: (next: S, keep?: boolean) => void) => ReactNode;
  tutor: Tutor;
};

/** Lección del tema: hojas de teoría (un paso por bloque de texto) y el reto al final. */
export function Leccion<S extends object>({ id, title, teoria, reto }: { id: string; title: string; teoria: readonly Teoria[]; reto: Reto<S> }) {
  const initial = { ...reto.initial, checked: false };
  const [state, setState] = useNotebookState<S & { checked: boolean }>(id, initial, (raw) => {
    const s = (raw ?? {}) as Partial<S & { checked: boolean }>;
    return { ...reto.read(s), checked: s.checked === true };
  });
  const result = state.checked ? reto.check(state) : null;
  const pages: NotebookPage[] = [...teoria.map((h) => ({ title: h.title, beats: h.steps.length, tutor: h.tutor })), { title: reto.title, done: result?.ok === true, tutor: reto.tutor }];
  return (
    <Notebook lessonId={id} title={title} level="Tecnología; 4.º ESO" pages={pages} onReset={() => setState(initial)}>
      {(page, beat) => {
        const h = teoria[page];
        if (h)
          return (
            <TheorySheet eyebrow={`Explicar; ${h.eyebrow}`} title={h.title} beat={beat} steps={h.steps}>
              {h.scene(Math.min(beat, h.steps.length - 1))}
            </TheorySheet>
          );
        return (
          <ChallengeSheet eyebrow={reto.eyebrow} title={reto.title} lead={reto.lead} hint={reto.hint} action={reto.action} onCheck={() => setState((s) => ({ ...s, checked: true }))} result={result}>
            {reto.scene(state, state.checked, (next, keep = false) => setState({ ...next, checked: keep }))}
          </ChallengeSheet>
        );
      }}
    </Notebook>
  );
}
