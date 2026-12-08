"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

/** Física y Química 4.º ESO · 02 El átomo y la tabla periódica · 1. Configuración electrónica. */

/** Subniveles que se rellenan sobre el núcleo de argón, en orden de energía, con su número de orbitales. */
export const SUBSHELLS = [
  { key: "4s", orbitals: 1 },
  { key: "3d", orbitals: 5 },
  { key: "4p", orbitals: 3 },
] as const;
type Key = (typeof SUBSHELLS)[number]["key"];
/** Reto: hierro, Z = 26 = 18 (argón) + 8: [Ar] 4s² 3d⁶. */
export const TARGET: Record<Key, number> = { "4s": 2, "3d": 6, "4p": 0 };
export const VALENCE_E = 8;

type State = { e: Record<Key, number>; checked: boolean };
const EMPTY: Record<Key, number> = { "4s": 0, "3d": 0, "4p": 0 };
const INITIAL: State = { e: EMPTY, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const e = s.e as Record<Key, number> | undefined;
  const ok = !!e && SUBSHELLS.every((sh) => Number.isInteger(e[sh.key]) && e[sh.key] >= 0 && e[sh.key] <= sh.orbitals * 2);
  return ok ? { e: e as Record<Key, number>, checked: s.checked === true } : INITIAL;
};

/**
 * Reparto de n electrones en `orbitals` orbitales según Hund: primero uno en cada
 * orbital (↑), después se aparean (↑↓). Devuelve los electrones de cada orbital.
 */
export function hund(n: number, orbitals: number) {
  return Array.from({ length: orbitals }, (_, i) => (n > i ? 1 : 0) + (n > orbitals + i ? 1 : 0));
}
/** Electrones desapareados de un subnivel. */
export const unpaired = (n: number, orbitals: number) => hund(n, orbitals).filter((x) => x === 1).length;

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
const sup = (n: number) => String(n).split("").map((c) => SUP[c]).join("");
/** «[Ar] 4s² 3d⁶»: solo los subniveles con electrones. */
export const configText = (e: Record<Key, number>) =>
  `[Ar] ${SUBSHELLS.filter((sh) => e[sh.key] > 0)
    .map((sh) => `${sh.key}${sup(e[sh.key])}`)
    .join(" ")}`.trim();

export function checkIron(e: Record<Key, number>) {
  const total = e["4s"] + e["3d"] + e["4p"];
  if (total !== VALENCE_E) return { ok: false, message: `Has colocado ${total} electrones. El hierro tiene 26: 18 del argón y 8 más.` };
  if (e["4p"] > 0) return { ok: false, message: "El 4p tiene más energía que el 3d: no se ocupa hasta que el 3d está lleno." };
  if (e["4s"] < 2) return { ok: false, message: "El 4s tiene menos energía que el 3d: se llena antes." };
  return { ok: true, message: `Conseguido: [Ar] 4s² 3d⁶. Por la regla de Hund, el 3d queda con un orbital apareado y ${unpaired(6, 5)} electrones desapareados.` };
}

/** Fila de cajas de orbitales con sus flechas, centrada en (x, y). */
export function Boxes({ x, y, n, orbitals, label, color }: { x: number; y: number; n: number; orbitals: number; label: string; color: string }) {
  const w = 34;
  const x0 = x - (orbitals * w) / 2;
  const fill = hund(n, orbitals);
  return (
    <g>
      {fill.map((k, i) => (
        <g key={i}>
          <rect x={x0 + i * w} y={y - 20} width={w} height={40} fill="#fffef7" stroke={C.ink} />
          {k >= 1 && <path d={`M${x0 + i * w + 11},${y + 12} V${y - 12} m-5,6 l5,-6 l5,6`} fill="none" stroke={color} strokeWidth={2} />}
          {k >= 2 && <path d={`M${x0 + i * w + 23},${y - 12} V${y + 12} m-5,-6 l5,6 l5,-6`} fill="none" stroke={color} strokeWidth={2} />}
        </g>
      ))}
      <text x={x0 - 10} y={y + 5} textAnchor="end" fontSize={15} fill={C.ink}>
        {label}
      </text>
    </g>
  );
}

const ROWS: Record<Key, { x: number; y: number }> = { "4p": { x: 280, y: 50 }, "3d": { x: 280, y: 130 }, "4s": { x: 280, y: 210 } };

export default function L04Configuracion() {
  const [state, setState] = useNotebookState("fq4-04", INITIAL, validate);
  const result = state.checked ? checkIron(state.e) : null;
  const solved = result?.ok === true;
  const add = (key: Key, max: number) =>
    setState((s) => ({ e: { ...s.e, [key]: s.e[key] >= max ? 0 : s.e[key] + 1 }, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Niveles, subniveles y orbitales",
      beats: 2,
      tutor: {
        say: ["Los electrones ocupan niveles (n = 1, 2, 3…) divididos en subniveles s, p, d y f, formados por orbitales."],
        doubts: [{ id: "orbital", label: "¿Qué es un orbital?", message: "Una zona del espacio donde es probable encontrar al electrón. Cada orbital admite dos electrones como máximo." }],
      },
    },
    {
      title: "Reglas de llenado",
      beats: 3,
      tutor: {
        say: ["Los electrones ocupan primero los subniveles de menor energía, y dentro de cada uno se reparten según Hund."],
        doubts: [{ id: "excepciones", label: "¿Hay excepciones?", message: "Sí: el cromo (4s¹ 3d⁵) y el cobre (4s¹ 3d¹⁰), porque un d semilleno o lleno es especialmente estable." }],
      },
    },
    {
      title: "Llena los orbitales del hierro",
      done: solved,
      tutor: {
        say: ["El hierro tiene Z = 26. Sobre el núcleo de argón (18 electrones), coloca los 8 que faltan en sus orbitales."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Orden de energía: 4s, después 3d, después 4p. En el 3d, primero un electrón en cada caja y luego se aparean." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-04" title="Configuración electrónica" level="Física y Química · 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · s, p, d, f">Niveles, subniveles y orbitales</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada subnivel tiene orbitales: s, 1; p, 3; d, 5; f, 7. Cada orbital admite 2 electrones.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La configuración dice cuántos electrones hay en cada subnivel. El cloro (Z = 17):</p>
                    <Formula tex="1s^2\ 2s^2\ 2p^6\ 3s^2\ 3p^5" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cajas de orbitales s, p y d">
                    <Boxes x={300} y={70} n={beat >= 1 ? 2 : 0} orbitals={1} label="s · 2 e⁻" color={C.curve} />
                    <Boxes x={300} y={150} n={beat >= 1 ? 5 : 0} orbitals={3} label="p · 6 e⁻" color={C.curve} />
                    <Boxes x={300} y={230} n={0} orbitals={5} label="d · 10 e⁻" color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · energía, Pauli y Hund">Reglas de llenado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Mínima energía</strong>: 1s, 2s, 2p, 3s, 3p, <strong>4s, 3d</strong>, 4p… El 4s va antes que el 3d.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Pauli</strong>: en un orbital caben 2 electrones con espines opuestos, ↑↓.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Hund</strong>: en un subnivel, primero un electrón en cada orbital y después se aparean.</p>
                    <Note tone="blue">Nitrógeno, 2p³: tres electrones desapareados.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Orbitales 2p del nitrógeno según la regla de Hund">
                    <Boxes x={300} y={120} n={beat >= 2 ? 3 : beat >= 1 ? 2 : 0} orbitals={3} label="2p" color={C.derivative} />
                    {beat >= 2 && (
                      <text x={300} y={190} textAnchor="middle" fontSize={13} fill={C.ink}>
                        N: 2p³ → ↑ ↑ ↑
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Llena los orbitales del hierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El hierro tiene Z = 26. Sobre el núcleo de argón ([Ar], 18 electrones), coloca los 8 electrones que faltan.</p>
                <p className="nb-caption">Pulsa una fila de orbitales para añadir un electrón. Cuando está llena, otra pulsación la vacía.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama de orbitales del hierro">
                  {SUBSHELLS.map((sh) => {
                    const r = ROWS[sh.key];
                    const max = sh.orbitals * 2;
                    const press = () => add(sh.key, max);
                    return (
                      <g
                        key={sh.key}
                        role="button"
                        tabIndex={0}
                        aria-label={`Subnivel ${sh.key}: ${state.e[sh.key]} de ${max} electrones. Pulsa para añadir uno`}
                        style={{ cursor: "pointer" }}
                        onClick={press}
                        onKeyDown={(ev: KeyboardEvent) => {
                          if (ev.key === "Enter" || ev.key === " ") {
                            ev.preventDefault();
                            press();
                          }
                        }}
                      >
                        <rect x={60} y={r.y - 28} width={400} height={56} fill="transparent" />
                        <Boxes x={r.x} y={r.y} n={state.e[sh.key]} orbitals={sh.orbitals} label={sh.key} color={solved ? C.tangent : C.curve} />
                      </g>
                    );
                  })}
                  <text x={20} y={140} fontSize={11} fill={C.muted} transform="rotate(-90 20 140)">
                    energía →
                  </text>
                  <text x={240} y={290} textAnchor="middle" fontSize={16} fill={solved ? C.tangent : C.ink}>
                    {configText(state.e)}
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
