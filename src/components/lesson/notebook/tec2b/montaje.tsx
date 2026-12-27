"use client";

import { Fragment, type ReactNode } from "react";
import { Formula, Note } from "../primitives";
import { TPAL } from "../tec1/dibujo-tec";
import { leer } from "../tec1b/automatica";
import type { Hoja } from "../tec1b/leccion";
import { Mandos } from "../tec1b/sostenible";
import { Lienzo, T } from "../tec3/hoja";
import { Caption } from "../tec3/piezas";
import { mark } from "../tec4/fila";
import { Leccion2 } from "./piezas";

/** Montador de lecciones de Tecnología Industrial II (unidades 8 a 13): las hojas y el reto se escriben como datos. */

/** Un paso de texto. Cada trozo es un párrafo con **negritas**; si empieza por «=», una fórmula; si empieza por «>», una nota. */
export type Paso = string | readonly string[];
const rico = (text: string) => text.split("**").map((t, k) => (k % 2 ? <strong key={k}>{t}</strong> : <Fragment key={k}>{t}</Fragment>));
function Texto({ paso }: { paso: Paso }) {
  return (typeof paso === "string" ? [paso] : paso).map((t) => (t.startsWith("=") ? <Formula key={t} tex={t.slice(1)} /> : t.startsWith(">") ? <Note key={t} tone="purple">{t.slice(1)}</Note> : <p key={t}>{rico(t)}</p>));
}

/** Hoja de teoría: dos pasos de texto, cada uno con su dibujo de 480 × 320. */
export const hoja = (eyebrow: string, title: string, say: string, pasos: readonly Paso[], dibujos: readonly (readonly [label: string, dibujo: ReactNode])[], doubt?: readonly [string, string]): Hoja => ({
  eyebrow,
  title,
  say,
  doubt,
  steps: pasos.map((p, k) => <Texto key={k} paso={p} />),
  scene: (beat) => <Lienzo label={dibujos[beat][0]}>{() => dibujos[beat][1]}</Lienzo>,
});

export type Sel<K extends string> = Record<K, number>;
export type Veredicto = { ok: boolean; message: string };
/** Lo que recibe el dibujo del reto: si ya se ha probado, si está bien y cómo hacer pulsable una pieza. */
export type Uso<K extends string> = { tested: boolean; ok: boolean; toca: (key: K) => { label: string; onPress: () => void } };

export type Datos<K extends string> = {
  id: string;
  title: string;
  hojas: readonly Hoja[];
  eyebrow: string;
  reto: string;
  say: string;
  pista: string;
  lead: string;
  hint: string;
  action: string;
  inicial: Sel<K>;
  /** Filas de opciones de la derecha: [clave, rótulo, nombre accesible, opciones]. */
  filas?: readonly (readonly [key: K, title: string, name: string, options: readonly string[]])[];
  /** Piezas del dibujo que cambian al pulsarlas: [clave, nombre accesible, número de estados]. */
  toques?: readonly (readonly [key: K, name: string, states: number])[];
  caption: string;
  panel?: string;
  pruebas?: (s: Sel<K>) => readonly (readonly [label: string, value: string, good: boolean])[];
  parado: string;
  estado: (s: Sel<K>, ok: boolean) => string;
  /** Centro y altura del rótulo de estado. */
  pie?: readonly [x: number, y: number];
  placa?: readonly [ok: string, bad: string];
  check: (s: Sel<K>) => Veredicto;
  dibujo: (s: Sel<K>, uso: Uso<K>) => ReactNode;
};

/** Crea la lección. El componente lleva sus datos en `datos`, que usan los tests para recorrer todas las combinaciones. */
export function crear<K extends string>(d: Datos<K>) {
  type S = Sel<K> & { checked: boolean };
  const { filas = [], toques = [], pruebas, pie = [122, 300] } = d;
  const initial = { ...d.inicial, checked: false } as S;
  const sizes = Object.fromEntries([...filas.map(([k, , , o]) => [k, o.length]), ...toques.map(([k, , c]) => [k, c])]) as Sel<K>;
  const scene = (state: S, change: (p: Partial<S>) => void) => {
    const { ok } = d.check(state);
    const tested = state.checked;
    const set = (key: K, v: number) => change({ [key]: v } as unknown as Partial<S>);
    const toca = (key: K) => {
      const [, name, count] = toques.find(([k]) => k === key)!;
      return { label: name, onPress: () => set(key, (state[key] + 1) % count) };
    };
    return (
      <Lienzo label={d.caption}>
        {() => (
          <>
            <Caption x={14} y={20} text={d.caption} />
            {d.dibujo(state, { tested, ok, toca })}
            <T x={pie[0]} y={pie[1]} size={18} bold color={!tested ? TPAL.muted : ok ? TPAL.ok : TPAL.warn}>
              {tested ? d.estado(state, ok) : d.parado}
            </T>
            {(pruebas || filas.length > 0) && (
              <Mandos
                filas={filas.map(([key, title, name, options]) => [title, name, options, state[key], (k: number) => set(key, k)] as const)}
                title={d.panel ?? ""}
                rows={(pruebas?.(state) ?? []).map(([label, value, good]) => [label, tested ? value : "sin probar", mark(tested, good)] as const)}
                badge={tested && d.placa ? d.placa[ok ? 0 : 1] : null}
                ok={ok}
              />
            )}
          </>
        )}
      </Lienzo>
    );
  };
  const Montada = () => (
    <Leccion2<S>
      id={d.id}
      title={d.title}
      initial={initial}
      validate={(raw) => leer(raw, initial, sizes as unknown as Parameters<typeof leer<S>>[2])}
      check={d.check}
      hojas={d.hojas}
      reto={{ eyebrow: d.eyebrow, title: d.reto, say: d.say, pista: d.pista, lead: <>{d.lead}</>, hint: d.hint, action: d.action, scene }}
    />
  );
  return Object.assign(Montada, { datos: { id: d.id, inicial: d.inicial as Record<string, number>, sizes: sizes as Record<string, number>, filas: filas as readonly (readonly [string, string, string, readonly string[]])[], toques: toques as readonly (readonly [string, string, number])[], check: d.check as (s: Record<string, number>) => Veredicto } });
}

export const bien = (message: string): Veredicto => ({ ok: true, message });
export const mal = (message: string): Veredicto => ({ ok: false, message });

/** Trazo y rectángulo con los valores habituales, para que los dibujos se lean de un vistazo. */
export const P = ({ d, s = TPAL.ink, w = 2.4, f = "none", dash }: { d: string; s?: string; w?: number; f?: string; dash?: string }) => <path d={d} fill={f} stroke={s} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" strokeLinecap="round" />;
export const R = ({ x, y, w, h, f = "#ffffff", s = TPAL.steelStroke, sw = 2, rx = 0 }: { x: number; y: number; w: number; h: number; f?: string; s?: string; sw?: number; rx?: number }) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={f} stroke={s} strokeWidth={sw} />;
