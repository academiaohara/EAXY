"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { hsub } from "../svg-sub";
import { Control, Atom, Magnet, Lobes } from "./laboratorio";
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
  if (e["4s"] < 2) return { ok: false, message: "En el hierro, completa el 4s antes de repartir los electrones en 3d." };
  return { ok: true, message: `Conseguido: [Ar] 4s² 3d⁶. Por la regla de Hund, el 3d queda con un orbital apareado y ${unpaired(6, 5)} electrones desapareados.` };
}

/** Fila de cajas de orbitales con sus flechas, centrada en (x, y). */
export function Boxes({ x, y, n, orbitals, label, color }: { x: number; y: number; n: number; orbitals: number; label: string; color: string }) {
  const w = 34;
  const x0 = x - (orbitals * w) / 2;
  const fill = hund(n, orbitals);
  return (
    <g>
      {fill.map((k, i) => {
        const bx = x0 + i * w;
        return (
          <g key={i}>
            <rect x={bx + 1} y={y - 20} width={w - 2} height={40} rx={4} fill={k > 0 ? `${color}14` : "#fffef7"} stroke={k > 0 ? color : C.ink} strokeWidth={k > 0 ? 1.5 : 1.2} />
            {k >= 1 && <path d={`M${bx + 11},${y + 12} V${y - 12} m-4.5,5.5 l4.5,-5.5 l4.5,5.5`} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}
            {k >= 2 && <path d={`M${bx + 23},${y - 12} V${y + 12} m-4.5,-5.5 l4.5,5.5 l4.5,-5.5`} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      })}
      <text x={x0 - 10} y={y + 5} textAnchor="end" fontSize={14} fontWeight={600} fill={C.ink}>
        {hsub(label)}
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
    setState((s) => ({ e: { ...s.e, [key]: Math.min(max, s.e[key] + 1) }, checked: false }));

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
        say: ["El hierro tiene Z = 26. Partiendo de la configuración [Ar] (18 electrones), coloca los 8 que faltan en sus orbitales."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Orden de energía: 4s, después 3d, después 4p. En el 3d, primero un electrón en cada caja y luego se aparean." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq4-04" title="Configuración electrónica" level="Física y Química; 4.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; s, p, d, f">Niveles, subniveles y orbitales</PageHeading>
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
                    <rect x={14} y={10} width={452} height={300} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={28} y={22} width={256} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                    <text x={156} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      SUBNIVELES Y CAPACIDAD MÁXIMA
                    </text>
                    <Lobes x={422} y={44} w={48} h={40} />

                    <text x={32} y={96} fontSize={11.5} fontWeight={600} fill={C.muted}>
                      1 orbital
                    </text>
                    <Boxes x={298} y={92} n={beat >= 1 ? 2 : 0} orbitals={1} label="s · 2 e⁻" color={C.curve} />

                    <text x={32} y={164} fontSize={11.5} fontWeight={600} fill={C.muted}>
                      3 orbitales
                    </text>
                    <Boxes x={298} y={160} n={beat >= 1 ? 5 : 0} orbitals={3} label="p · 6 e⁻" color={C.curve} />

                    <text x={32} y={232} fontSize={11.5} fontWeight={600} fill={C.muted}>
                      5 orbitales
                    </text>
                    <Boxes x={298} y={228} n={0} orbitals={5} label="d · 10 e⁻" color={C.curve} />

                    {beat === 0 ? (
                      <text x={240} y={286} textAnchor="middle" fontSize={12} fill={C.muted}>
                        {hsub("Subnivel f: 7 orbitales (máximo 14 e⁻)")}
                      </text>
                    ) : (
                      <g>
                        <Atom x={60} y={282} w={34} h={34} />
                        <rect x={88} y={268} width={358} height={28} rx={9} fill={`${C.curve}14`} stroke={`${C.curve}55`} />
                        <text x={267} y={286} textAnchor="middle" fontSize={12.5} fontWeight={700} fill={C.curve}>
                          {hsub("Cl (Z = 17): 1s² 2s² 2p⁶ 3s² 3p⁵")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; energía, Pauli y Hund">Reglas de llenado</PageHeading>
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
                    <rect x={14} y={12} width={192} height={296} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <rect x={26} y={22} width={168} height={22} rx={11} fill={`${C.curve}1c`} stroke={`${C.curve}60`} />
                    <text x={110} y={37} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={C.curve}>
                      ORDEN DE ENERGÍA
                    </text>

                    {[
                      { lbl: "1s", x: 52, y: 78, hi: false },
                      { lbl: "2s", x: 52, y: 118, hi: false },
                      { lbl: "2p", x: 100, y: 118, hi: false },
                      { lbl: "3s", x: 52, y: 158, hi: false },
                      { lbl: "3p", x: 100, y: 158, hi: false },
                      { lbl: "3d", x: 148, y: 158, hi: true },
                      { lbl: "4s", x: 52, y: 198, hi: true },
                      { lbl: "4p", x: 100, y: 198, hi: false },
                    ].map((node) => (
                      <g key={node.lbl}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={14}
                          fill={node.hi ? `${C.derivative}22` : "#faf6ec"}
                          stroke={node.hi ? C.derivative : C.ink}
                          strokeWidth={node.hi ? 1.6 : 1.1}
                        />
                        <text x={node.x} y={node.y + 4} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={node.hi ? C.derivative : C.ink}>
                          {node.lbl}
                        </text>
                      </g>
                    ))}
                    <line x1={116} y1={145} x2={36} y2={210} stroke={C.derivative} strokeWidth={1.5} strokeDasharray="3 2" />
                    <line x1={164} y1={145} x2={84} y2={210} stroke={C.curve} strokeWidth={1.3} strokeDasharray="3 2" />
                    <text x={110} y={244} textAnchor="middle" fontSize={11.5} fontWeight={700} fill={C.ink}>
                      3p → 4s → 3d → 4p
                    </text>
                    <text x={110} y={266} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                      En el orden de llenado,
                    </text>
                    <text x={110} y={282} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                      4s precede a 3d
                    </text>

                    <rect x={216} y={12} width={250} height={296} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    {beat >= 1 && (
                      <g>
                        <text x={232} y={36} fontSize={12} fontWeight={700} fill={C.ink}>
                          Principio de Pauli
                        </text>
                        <rect x={256} y={50} width={38} height={42} rx={4} fill={`${C.tangent}14`} stroke={C.tangent} strokeWidth={1.5} />
                        <path d="M268,83 V59 m-4.5,5.5 l4.5,-5.5 l4.5,5.5" fill="none" stroke={C.tangent} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M282,59 V83 m-4.5,-5.5 l4.5,5.5 l4.5,-5.5" fill="none" stroke={C.tangent} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                        <text x={275} y={110} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.tangent}>
                          espines opuestos
                        </text>

                        <rect x={372} y={50} width={38} height={42} rx={4} fill={`${C.derivative}14`} stroke={C.derivative} strokeWidth={1.5} />
                        <path d="M384,83 V59 m-4,5 l4,-5 l4,5" fill="none" stroke={C.derivative} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M398,83 V59 m-4,5 l4,-5 l4,5" fill="none" stroke={C.derivative} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                        <line x1={368} y1={50} x2={414} y2={92} stroke={C.derivative} strokeWidth={1.8} />
                        <text x={391} y={110} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.derivative}>
                          mismo espín: no
                        </text>
                      </g>
                    )}

                    <line x1={230} y1={132} x2={452} y2={132} stroke="#d9d0be" />
                    <text x={232} y={156} fontSize={12} fontWeight={700} fill={C.ink}>
                      Regla de Hund
                    </text>
                    <Boxes x={364} y={206} n={beat >= 2 ? 3 : beat >= 1 ? 2 : 0} orbitals={3} label="2p" color={C.derivative} />
                    {beat >= 2 && (
                      <g>
                        <rect x={232} y={252} width={218} height={34} rx={8} fill={`${C.derivative}18`} stroke={`${C.derivative}60`} />
                        <text x={341} y={273} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.derivative}>
                          {hsub("N: 2p³ → ↑ ↑ ↑ (3 desapareados)")}
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Llena los orbitales del hierro</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El hierro tiene Z = 26. A partir de la configuración [Ar] (18 electrones), coloca los 8 electrones que faltan.</p>
                <p className="nb-caption">Pulsa una fila de orbitales para añadir un electrón. Usa el signo − para retirar un electrón de esa fila.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" data-notebook-interactive aria-label="Reto: diagrama de orbitales del hierro">
                  <g pointerEvents="none">
                    <rect x={50} y={12} width={418} height={240} rx={12} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.3} />
                    <line x1={30} y1={242} x2={30} y2={26} stroke={C.muted} strokeWidth={1.6} />
                    <polygon points="30,18 26,27 34,27" fill={C.muted} />
                    <text x={18} y={145} fontSize={11} fontWeight={600} fill={C.muted} transform="rotate(-90 18 145)">
                      energía
                    </text>
                  </g>

                  {SUBSHELLS.map((sh) => {
                    const r = ROWS[sh.key];
                    const max = sh.orbitals * 2;
                    const press = () => { if (state.e[sh.key] < max) add(sh.key, max); };
                    const count = state.e[sh.key];
                    return (
                      <g key={sh.key}>
                        <g aria-disabled={count === max}
                          role="button"
                          tabIndex={0}
                          aria-label={`Subnivel ${sh.key}: ${count} de ${max} electrones. ${count === max ? "Subnivel lleno" : "Pulsa para añadir uno"}`}
                          style={{ cursor: count === max ? "default" : "pointer" }}
                          onClick={press}
                          onKeyDown={(ev: KeyboardEvent) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault();
                              press();
                            }
                          }}
                        >
                          <rect
                            x={108}
                            y={r.y - 26}
                            width={348}
                            height={52}
                            rx={9}
                            fill={count > 0 ? (solved ? `${C.tangent}10` : `${C.curve}08`) : "#faf6ec"}
                            stroke={count > 0 ? (solved ? C.tangent : `${C.curve}55`) : "#d9d0be"}
                            strokeWidth={1.1}
                          />
                          <Boxes x={r.x} y={r.y} n={count} orbitals={sh.orbitals} label={sh.key} color={solved ? C.tangent : C.curve} />
                          <text x={444} y={r.y + 4} textAnchor="end" fontSize={11.5} fontWeight={700} fill={count > 0 ? (solved ? C.tangent : C.curve) : C.muted}>
                            {hsub(`${count} / ${max} e⁻`)}
                          </text>
                        </g>
                        <Control disabled={count === 0} label={`Retirar electrón de ${sh.key}`} act={() => setState(s => ({ e: {...s.e, [sh.key]: Math.max(0, s.e[sh.key]-1)}, checked:false }))}>
                          <rect x={61} y={r.y-20} width={40} height={40} rx={10} fill="#fbe8de" stroke={C.derivative}/>
                          <text x={81} y={r.y+7} textAnchor="middle" fontSize={24} fill={C.derivative}>−</text>
                        </Control>
                      </g>
                    );
                  })}

                  <g pointerEvents="none">
                    <rect x={50} y={262} width={418} height={48} rx={10} fill="#fffef7" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={solved ? 1.5 : 1.2} />
                    <Magnet x={78} y={286} w={34} h={34} />
                    <text x={246} y={292} textAnchor="middle" fontSize={16} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                      {hsub(configText(state.e))}
                    </text>
                    <text x={454} y={291} textAnchor="end" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      {hsub(`${state.e["4s"] + state.e["3d"] + state.e["4p"]} / ${VALENCE_E} e⁻`)}
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
