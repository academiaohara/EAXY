"use client";

import type { KeyboardEvent } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Arrow } from "../fq2/fuerzas";
import { Boxes, SUBSHELLS, configText, unpaired } from "../fq4/L04Configuracion";

/** Física y Química 1.º Bachillerato · 01 Estructura atómica · 4. Configuración electrónica. */

type Key = (typeof SUBSHELLS)[number]["key"];
/** Reto: cromo, Z = 24 = 18 (argón) + 6. Por la estabilidad del d semilleno: [Ar] 4s¹ 3d⁵. */
export const VALENCE_E = 6;

type State = { e: Record<Key, number>; checked: boolean };
const EMPTY: Record<Key, number> = { "4s": 0, "3d": 0, "4p": 0 };
const INITIAL: State = { e: EMPTY, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const e = s.e as Record<Key, number> | undefined;
  const ok = !!e && SUBSHELLS.every((sh) => Number.isInteger(e[sh.key]) && e[sh.key] >= 0 && e[sh.key] <= sh.orbitals * 2);
  return ok ? { e: e as Record<Key, number>, checked: s.checked === true } : INITIAL;
};

export function checkChromium(e: Record<Key, number>) {
  const total = e["4s"] + e["3d"] + e["4p"];
  if (total !== VALENCE_E) return { ok: false, message: `Has colocado ${total} electrones. El cromo tiene 24: 18 del argón y 6 más.` };
  if (e["4p"] > 0) return { ok: false, message: "El 4p tiene más energía que el 3d y el 4s: en el cromo queda vacío." };
  if (e["4s"] === 2) return { ok: false, message: "4s² 3d⁴ es lo que da el orden de llenado, pero el cromo es una excepción: pasando un electrón del 4s al 3d, el 3d queda semilleno, que es más estable." };
  if (e["4s"] === 0) return { ok: false, message: "En el cromo neutro el 4s no se vacía del todo: conserva un electrón." };
  return { ok: true, message: `Conseguido: [Ar] 4s¹ 3d⁵. Los ${1 + unpaired(5, 5)} electrones de fuera del argón quedan desapareados: el cromo es paramagnético.` };
}

const ROWS: Record<Key, { x: number; y: number }> = { "4p": { x: 290, y: 50 }, "3d": { x: 290, y: 130 }, "4s": { x: 290, y: 210 } };

/** Regla de las diagonales: subniveles por filas (n) y columnas (l). */
const GRID = [
  ["1s"],
  ["2s", "2p"],
  ["3s", "3p", "3d"],
  ["4s", "4p", "4d", "4f"],
  ["5s", "5p"],
];
const GX = (col: number) => 120 + col * 70;
const GY = (row: number) => 50 + row * 50;

export default function L04Configuracion() {
  const [state, setState] = useNotebookState("fq1b-04", INITIAL, validate);
  const result = state.checked ? checkChromium(state.e) : null;
  const solved = result?.ok === true;
  const add = (key: Key, max: number) => setState((s) => ({ e: { ...s.e, [key]: s.e[key] >= max ? 0 : s.e[key] + 1 }, checked: false }));

  const pages: NotebookPage[] = [
    {
      title: "Orden de llenado",
      beats: 2,
      tutor: {
        say: ["Los electrones ocupan primero los subniveles de menor energía, que se ordenan por n + l."],
        doubts: [{ id: "4s3d", label: "¿Por qué el 4s antes que el 3d?", message: "Para el 4s, n + l = 4; para el 3d, 3 + 2 = 5. Con menos n + l, menos energía." }],
      },
    },
    {
      title: "Excepciones e iones",
      beats: 2,
      tutor: {
        say: ["Los subniveles d semillenos (d⁵) o llenos (d¹⁰) son especialmente estables, y eso cambia algunas configuraciones."],
        doubts: [{ id: "cation", label: "¿Qué electrones pierde el Fe para dar Fe²⁺?", message: "Los de la capa más externa, los 4s: Fe²⁺ es [Ar] 3d⁶, no [Ar] 4s² 3d⁴." }],
      },
    },
    {
      title: "Llena los orbitales del cromo",
      done: solved,
      tutor: {
        say: ["El cromo tiene Z = 24. Sobre el núcleo de argón, coloca los 6 electrones que faltan con su configuración real."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mira lo que le pasa al cobre: un electrón del 4s pasa al 3d si así el 3d queda lleno o semilleno." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq1b-04" title="Configuración electrónica" level="Física y Química · 1.º Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · Aufbau, Pauli y Hund">Orden de llenado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada electrón entra en el subnivel libre de menor energía, con como mucho 2 por orbital (Pauli) y desapareados mientras se pueda (Hund).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El orden sale de seguir las diagonales:</p>
                    <Formula tex="1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s\ldots" />
                    <Note tone="blue">Notación abreviada: Na = [Ne] 3s¹.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla de las diagonales para el orden de llenado">
{beat >= 1 &&
                      [0, 1, 2, 3, 4].map((d) => {
                        /** Diagonal de n + l = d + 1: empieza en la casilla con el l más alto posible (l < n). */
                        const c = Math.floor(d / 2);
                        return <Arrow key={d} x1={GX(c) + 24} y1={GY(d - c) - 18} x2={GX(0) - 22} y2={GY(d) + 20} color={d === 3 ? C.derivative : C.secant} />;
                      })}
                    {GRID.map((row, r) =>
                      row.map((label, c) => (
                        <text key={label} x={GX(c)} y={GY(r) + 5} textAnchor="middle" fontSize={16} fill={C.ink} stroke="#fffef7" strokeWidth={5} paintOrder="stroke">
                          {label}
                        </text>
                      )),
                    )}
                                      </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · d⁵ y d¹⁰">Excepciones e iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Por el orden de llenado, el cobre (Z = 29) sería [Ar] 4s² 3d⁹.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Pero un electrón del 4s pasa al 3d y lo deja lleno: [Ar] 4s¹ 3d¹⁰. Ocurre lo mismo cuando así el d queda semilleno, con 5 electrones.</p>
                    <Note tone="blue">Los cationes pierden primero los electrones de mayor n: Fe²⁺ = [Ar] 3d⁶.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Configuración del cobre: prevista y real">
                    <Boxes x={290} y={100} n={beat >= 1 ? 10 : 9} orbitals={5} label="3d" color={beat >= 1 ? C.tangent : C.curve} />
                    <Boxes x={290} y={200} n={beat >= 1 ? 1 : 2} orbitals={1} label="4s" color={beat >= 1 ? C.tangent : C.curve} />
                    {beat >= 1 && <Arrow x1={320} y1={190} x2={360} y2={128} color={C.derivative} />}
                    <text x={240} y={280} textAnchor="middle" fontSize={16} fill={C.ink}>
                      {beat >= 1 ? "Cu: [Ar] 4s¹ 3d¹⁰" : "Cu: [Ar] 4s² 3d⁹ ?"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Llena los orbitales del cromo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El cromo tiene Z = 24. Sobre el núcleo de argón ([Ar], 18 electrones), coloca los 6 electrones que faltan como están realmente.</p>
                <p className="nb-caption">Pulsa una fila de orbitales para añadir un electrón. Cuando está llena, otra pulsación la vacía.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: diagrama de orbitales del cromo">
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
