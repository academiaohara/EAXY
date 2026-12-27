"use client";

import type { KeyboardEvent } from "react";
import { Control } from "../fq4/laboratorio";
import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { hsub } from "../svg-sub";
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
  if (e["4s"] === 2)
    return {
      ok: false,
      message:
        "4s² 3d⁴ es lo que da el orden de llenado, pero el cromo es una excepción: pasando un electrón del 4s al 3d, el 3d queda semilleno, que es más estable.",
    };
  if (e["4s"] === 0) return { ok: false, message: "En el cromo neutro el 4s no se vacía del todo: conserva un electrón." };
  return {
    ok: true,
    message: `Conseguido: [Ar] 4s¹ 3d⁵. Los ${1 + unpaired(5, 5)} electrones de fuera del argón quedan desapareados: el cromo es paramagnético.`,
  };
}

const ROWS: Record<Key, { x: number; y: number; nl: string }> = {
  "4p": { x: 278, y: 84, nl: "n + l = 5" },
  "3d": { x: 278, y: 152, nl: "n + l = 5" },
  "4s": { x: 278, y: 220, nl: "n + l = 4" },
};

/** Regla de las diagonales: subniveles por filas (n) y columnas (l). */
const GRID = [["1s"], ["2s", "2p"], ["3s", "3p", "3d"], ["4s", "4p", "4d", "4f"], ["5s", "5p"]];
const GX = (col: number) => 122 + col * 72;
const GY = (row: number) => 76 + row * 46;

export default function L04Configuracion() {
  const [state, setState] = useNotebookState("fq1b-04", INITIAL, validate);
  const result = state.checked ? checkChromium(state.e) : null;
  const solved = result?.ok === true;
  const totalE = state.e["4s"] + state.e["3d"] + state.e["4p"];
  const totalUnpaired = unpaired(state.e["4s"], 1) + unpaired(state.e["3d"], 5) + unpaired(state.e["4p"], 3);
  function change(key: Key, delta: number, max: number) {
    if ((delta > 0 && totalE >= VALENCE_E) || state.e[key] + delta < 0 || state.e[key] + delta > max) return;
    setState({ e: { ...state.e, [key]: state.e[key] + delta }, checked: false });
  }

  const pages: NotebookPage[] = [
    {
      title: "Orden de llenado",
      beats: 2,
      tutor: {
        say: ["Los electrones ocupan primero los subniveles de menor energía, que se ordenan por n + l."],
        doubts: [
          {
            id: "4s3d",
            label: "¿Por qué el 4s antes que el 3d?",
            message: "Para el 4s, n + l = 4; para el 3d, 3 + 2 = 5. Con menos n + l, menos energía.",
          },
        ],
      },
    },
    {
      title: "Excepciones e iones",
      beats: 2,
      tutor: {
        say: ["Los subniveles d semillenos (d⁵) o llenos (d¹⁰) son especialmente estables, y eso cambia algunas configuraciones."],
        doubts: [
          {
            id: "cation",
            label: "¿Qué electrones pierde el Fe para dar Fe²⁺?",
            message: "Los de la capa más externa, los 4s: Fe²⁺ es [Ar] 3d⁶, no [Ar] 4s² 3d⁴.",
          },
        ],
      },
    },
    {
      title: "Llena los orbitales del cromo",
      done: solved,
      tutor: {
        say: ["El cromo tiene Z = 24. Sobre la configuración del argón, coloca los 6 electrones que faltan con su configuración real."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Mira lo que le pasa al cobre: un electrón del 4s pasa al 3d si así el 3d queda lleno o semilleno.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="fq1b-04"
      title="Configuración electrónica"
      level="Física y Química; 1.º Bachillerato"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; Aufbau, Pauli y Hund">Orden de llenado</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Cada electrón entra en el subnivel libre de menor energía, con como mucho 2 por orbital (Pauli) y desapareados mientras se pueda
                      (Hund).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El orden sale de seguir las diagonales:</p>
                    <Formula tex="1s\ 2s\ 2p\ 3s\ 3p\ 4s\ 3d\ 4p\ 5s\ldots" />
                    <Note tone="blue">Notación abreviada: Na = [Ne] 3s¹.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Regla de las diagonales para el orden de llenado">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={34} y={24} width={226} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                    <text x={147} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      Diagrama de Moeller (orden n + l)
                    </text>
                    {beat >= 1 &&
                      [0, 1, 2, 3, 4].map((d) => {
                        /** Diagonal de n + l = d + 1: empieza en la casilla con el l más alto posible (l < n). */
                        const c = Math.floor(d / 2);
                        return (
                          <Arrow
                            key={d}
                            x1={GX(c) + 26}
                            y1={GY(d - c) - 18}
                            x2={GX(0) - 24}
                            y2={GY(d) + 18}
                            color={d === 3 ? C.derivative : C.secant}
                          />
                        );
                      })}
                    {GRID.map((row, r) =>
                      row.map((label, c) => (
                        <g key={label}>
                          <rect
                            x={GX(c) - 18}
                            y={GY(r) - 13}
                            width={36}
                            height={26}
                            rx={7}
                            fill="#fffef7"
                            stroke={r + c === 3 ? C.derivative : "#d9d0be"}
                            strokeWidth={r + c === 3 ? 1.5 : 1.1}
                          />
                          <text x={GX(c)} y={GY(r) + 5} textAnchor="middle" fontSize={15} fontWeight={600} fill={C.ink}>
                            {label}
                          </text>
                        </g>
                      )),
                    )}
                    {beat >= 1 && (
                      <g>
                        <rect x={286} y={24} width={158} height={24} rx={12} fill={`${C.derivative}18`} stroke={C.derivative} />
                        <text x={365} y={40} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.derivative}>
                          4s antes que 3d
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
              <PageHeading eyebrow="Explicar; d⁵ y d¹⁰">Excepciones e iones</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Por el orden de llenado, el cobre (Z = 29) sería [Ar] 4s² 3d⁹.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Pero un electrón del 4s pasa al 3d y lo deja lleno: [Ar] 4s¹ 3d¹⁰. Ocurre lo mismo cuando así el d queda semilleno, con 5
                      electrones.
                    </p>
                    <Note tone="blue">Los cationes pierden primero los electrones de mayor n: Fe²⁺ = [Ar] 3d⁶.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Configuración del cobre: prevista y real">
                    <rect x={18} y={14} width={444} height={292} rx={12} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.5} />
                    <rect x={34} y={24} width={236} height={24} rx={12} fill="#fffef7" stroke="#d9d0be" />
                    <text x={152} y={40} textAnchor="middle" fontSize={12} fontWeight={600} fill={C.ink}>
                      {beat >= 1 ? "Cobre real: capa 3d completa (d¹⁰)" : "Según Moeller: capa 3d con un hueco"}
                    </text>

                    <rect x={44} y={66} width={392} height={74} rx={10} fill="#fffef7" stroke={beat >= 1 ? C.tangent : "#d9d0be"} strokeWidth={1.4} />
                    <Boxes x={290} y={103} n={beat >= 1 ? 10 : 9} orbitals={5} label="3d" color={beat >= 1 ? C.tangent : C.curve} />

                    <rect x={44} y={162} width={392} height={74} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.4} />
                    <Boxes x={290} y={199} n={beat >= 1 ? 1 : 2} orbitals={1} label="4s" color={beat >= 1 ? C.tangent : C.curve} />

                    {beat >= 1 && (
                      <g>
                        <Arrow x1={322} y1={184} x2={364} y2={132} color={C.derivative} />
                        <rect x={324} y={140} width={104} height={20} rx={10} fill="#fffef7" stroke={C.derivative} />
                        <text x={376} y={154} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.derivative}>
                          salta 1 electrón
                        </text>
                      </g>
                    )}

                    <rect
                      x={100}
                      y={252}
                      width={280}
                      height={36}
                      rx={12}
                      fill="#fffef7"
                      stroke={beat >= 1 ? C.tangent : "#d9d0be"}
                      strokeWidth={1.4}
                    />
                    <text x={240} y={275} textAnchor="middle" fontSize={16} fontWeight={700} fill={beat >= 1 ? C.tangent : C.ink}>
                      {hsub(beat >= 1 ? "Cu: [Ar] 4s¹ 3d¹⁰" : "Cu: [Ar] 4s² 3d⁹ ?")}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Llena los orbitales del cromo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El cromo tiene Z = 24. Sobre el núcleo de argón ([Ar], 18 electrones), coloca los 6 electrones que faltan como están realmente.
                </p>
                <p className="nb-caption">
                  Reparte los seis electrones pulsando las filas. Usa el signo − para retirar uno y colocarlo en otro subnivel.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: diagrama de orbitales del cromo">
                  <rect x={14} y={10} width={316} height={32} rx={10} fill="#faf6ec" stroke="#d9d0be" strokeWidth={1.3} />
                  <text x={28} y={30} fontSize={11.5} fontWeight={600} fill={totalE > VALENCE_E ? C.curve : C.ink}>
                    {`Valencia: ${totalE} / ${VALENCE_E} e⁻`}
                  </text>
                  {Array.from({ length: VALENCE_E }, (_, idx) => (
                    <circle
                      key={idx}
                      cx={156 + idx * 24}
                      cy={26}
                      r={6.5}
                      fill={idx < totalE ? (totalE > VALENCE_E ? C.curve : solved ? C.tangent : C.point) : "#fffef7"}
                      stroke={idx < totalE ? (totalE > VALENCE_E ? C.curve : C.point) : "#d9d0be"}
                      strokeWidth={1.4}
                    />
                  ))}

                  <g
                    role="button"
                    tabIndex={0}
                    aria-label="Vaciar orbitales"
                    style={{ cursor: "pointer" }}
                    onClick={() => setState(INITIAL)}
                    onKeyDown={(ev: KeyboardEvent) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        setState(INITIAL);
                      }
                    }}
                  >
                    <rect x={342} y={10} width={124} height={32} rx={10} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.4} />
                    <text x={404} y={30} textAnchor="middle" fontSize={11.5} fontWeight={600} fill={C.muted}>
                      Vaciar orbitales
                    </text>
                  </g>

                  {SUBSHELLS.map((sh) => {
                    const r = ROWS[sh.key];
                    const max = sh.orbitals * 2;
                    const count = state.e[sh.key];
                    const press = () => change(sh.key, 1, max);
                    const full = totalE >= VALENCE_E || count === max;
                    return (
                      <g key={sh.key}>
                        <g
                          role="button"
                          aria-disabled={full}
                          tabIndex={0}
                          aria-label={`Subnivel ${sh.key}: ${count} de ${max} electrones. Pulsa para añadir uno`}
                          style={{ cursor: full ? "default" : "pointer" }}
                          onClick={press}
                          onKeyDown={(ev: KeyboardEvent) => {
                            if (ev.key === "Enter" || ev.key === " ") {
                              ev.preventDefault();
                              press();
                            }
                          }}
                        >
                          <rect
                            x={44}
                            y={r.y - 28}
                            width={366}
                            height={56}
                            rx={11}
                            fill={count > 0 ? "#faf6ec" : "#fffef7"}
                            stroke={solved && count > 0 ? C.tangent : count > 0 ? C.point : "#d9d0be"}
                            strokeWidth={1.4}
                          />
                          <rect x={56} y={r.y - 12} width={68} height={24} rx={8} fill="#fffef7" stroke="#d9d0be" />
                          <text x={90} y={r.y + 4} textAnchor="middle" fontSize={10.5} fontWeight={600} fill={C.muted}>
                            {r.nl}
                          </text>
                          <Boxes x={r.x} y={r.y} n={count} orbitals={sh.orbitals} label={sh.key} color={solved ? C.tangent : C.curve} />
                          <rect x={372} y={r.y - 12} width={34} height={24} rx={8} fill="#fffef7" stroke="#d9d0be" />
                          <text x={389} y={r.y + 4} textAnchor="middle" fontSize={11} fontWeight={700} fill={count > 0 ? C.ink : C.muted}>
                            {`${count}/${max}`}
                          </text>
                        </g>
                        <Control label={`Retirar electrón de ${sh.key}`} disabled={count === 0} act={() => change(sh.key, -1, max)}>
                          <rect x="418" y={r.y - 22} width="44" height="44" rx="11" fill="#ffefdb" stroke={C.derivative} />
                          <path d={`M430 ${r.y}h20`} stroke={C.derivative} strokeLinecap="round" strokeWidth="3" />
                        </Control>
                      </g>
                    );
                  })}

                  <text x={22} y={152} fontSize={11} fontWeight={600} fill={C.muted} transform="rotate(-90 22 152)">
                    energía →
                  </text>

                  <rect x={14} y={266} width={270} height={42} rx={11} fill="#faf6ec" stroke={solved ? C.tangent : "#d9d0be"} strokeWidth={1.5} />
                  <text x={149} y={292} textAnchor="middle" fontSize={15} fontWeight={700} fill={solved ? C.tangent : C.ink}>
                    {hsub(configText(state.e))}
                  </text>

                  <rect x={294} y={266} width={172} height={42} rx={11} fill="#fffef7" stroke="#d9d0be" strokeWidth={1.4} />
                  <text x={380} y={284} textAnchor="middle" fontSize={11} fontWeight={600} fill={C.muted}>
                    {`desapareados: ${totalUnpaired}`}
                  </text>
                  <text x={380} y={300} textAnchor="middle" fontSize={11} fontWeight={700} fill={totalUnpaired > 0 ? C.derivative : C.muted}>
                    {totalUnpaired > 0 ? "paramagnético" : totalE > 0 ? "diamagnético" : "sin electrones"}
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
