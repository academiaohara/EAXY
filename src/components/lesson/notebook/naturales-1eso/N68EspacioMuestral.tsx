"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Ball, Coin, DieFace } from "./azar";

const N = 3;
const CELL = 72,
  GX = 170,
  GY = 70;

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: Array.from({ length: N * N }, () => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const on = Array.isArray(s.on) && s.on.length === N * N ? s.on.map((v) => v === true) : INITIAL.on;
  return { on, checked: s.checked === true };
};

/** Reto: espacio muestral de sacar dos bolas de {1, 2, 3} sin devolverlas, con orden. */
export function checkPairs(on: boolean[]) {
  const wrong = on.findIndex((v, k) => v && Math.floor(k / N) === k % N);
  if (wrong >= 0) {
    const b = Math.floor(wrong / N) + 1;
    return { ok: false, message: `(${b}, ${b}) no puede salir: la bola ${b} no se devuelve a la urna.` };
  }
  const count = on.filter(Boolean).length;
  if (count < 6) return { ok: false, message: `Has marcado ${count} resultados. Faltan: la primera bola puede ser cualquiera de las 3 y la segunda, cualquiera de las otras 2.` };
  return { ok: true, message: "Conseguido: 3 · 2 = 6 resultados. (1, 2) y (2, 1) son distintos porque importa el orden." };
}

/** Árbol de tres extracciones sin devolución. */
const PERMS = [
  [1, 2, 3],
  [1, 3, 2],
  [2, 1, 3],
  [2, 3, 1],
  [3, 1, 2],
  [3, 2, 1],
];

export default function N68EspacioMuestral() {
  const [state, setState] = useNotebookState("n1e-68", INITIAL, validate);
  const result = state.checked ? checkPairs(state.on) : null;

  const pages: NotebookPage[] = [
    {
      title: "Espacio muestral",
      beats: 3,
      tutor: {
        say: ["El espacio muestral E reúne todos los resultados posibles. Cada uno es un suceso elemental."],
        doubts: [
          {
            id: "llaves",
            label: "¿Por qué entre llaves?",
            message: "Porque E es un conjunto: la lista de resultados, sin repetir ninguno.",
          },
        ],
      },
    },
    {
      title: "Sacar bolas de una urna",
      beats: 3,
      tutor: {
        say: ["Un diagrama de árbol ayuda a no dejarse ningún resultado."],
        doubts: [
          {
            id: "crece",
            label: "¿Y con más bolas?",
            message: "Con 4 bolas saldrían 4 · 3 · 2 · 1 = 24 resultados. Crece muy deprisa.",
          },
        ],
      },
    },
    {
      title: "Sumar dos dados",
      beats: 2,
      tutor: {
        say: ["Al sumar dos dados, E = {2, 3, …, 12}. Pero no todas las sumas salen igual de veces."],
        doubts: [
          {
            id: "siete",
            label: "¿Por qué sale más el 7?",
            message: "Porque hay 6 parejas que suman 7 y solo una que suma 2 o 12.",
          },
        ],
      },
    },
    {
      title: "Reto: dos bolas",
      done: result?.ok === true,
      tutor: {
        say: ["Marca en la tabla todos los resultados posibles al sacar dos bolas sin devolverlas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "La fila es la primera bola y la columna, la segunda. ¿Puede salir dos veces la misma?",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-68"
      title="Espacio muestral"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · todos los resultados">Espacio muestral</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{moneda: } E = \{C,\ X\}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{dado: } E = \{1, 2, 3, 4, 5, 6\}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\text{dado de 8 caras: } E = \{1, 2, \ldots, 8\}" />
                    <Note tone="green">Cada resultado, como el 3, es un suceso elemental.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resultados de una moneda, un dado y un dado de ocho caras">
                    <Coin x={200} y={50} r={26} side="C" />
                    <Coin x={270} y={50} r={26} side="X" />
                    {beat >= 1 && [1, 2, 3, 4, 5, 6].map((n) => <DieFace key={n} x={42 + (n - 1) * 68} y={110} s={50} n={n} />)}
                    {beat >= 2 &&
                      [1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                        <g key={n}>
                          <path d={`M${45 + (n - 1) * 56},${250} l22,-38 l22,38 Z`} fill={n === 3 ? `${C.secant}55` : "#fffef7"} stroke={n === 3 ? C.secant : C.ink} strokeWidth={1.6} />
                          <text x={67 + (n - 1) * 56} y={244} textAnchor="middle" fontSize={14} fill={C.ink}>
                            {n}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const ys = PERMS.map((_, i) => 40 + i * 48);
          const lv1 = [0, 1, 2].map((k) => (ys[2 * k]! + ys[2 * k + 1]!) / 2);
          const color = [C.curve, C.secant, C.tangent];
          return (
            <>
              <PageHeading eyebrow="Explicar · un diagrama de árbol">Sacar bolas de una urna</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Urna con las bolas 1, 2 y 3. Se sacan las tres sin devolverlas. La primera puede ser cualquiera: 3 ramas.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para la segunda quedan 2 bolas: 2 ramas de cada una.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La tercera es la que queda. Importa el orden: (1, 2, 3) y (3, 2, 1) son distintos.</p>
                    <Formula tex="|E| = 3 \cdot 2 \cdot 1 = 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Árbol de tres extracciones sin devolución">
                    <circle cx={40} cy={160} r={6} fill={C.ink} />
                    {[0, 1, 2].map((k) => (
                      <g key={k}>
                        <line x1={40} y1={160} x2={136} y2={lv1[k]} stroke={C.ink} strokeWidth={1.4} />
                        <Ball x={150} y={lv1[k]!} r={14} color={color[k]!} label={String(k + 1)} />
                      </g>
                    ))}
                    {beat >= 1 &&
                      PERMS.map((p, i) => (
                        <g key={`b${i}`}>
                          <line x1={164} y1={lv1[Math.floor(i / 2)]} x2={266} y2={ys[i]} stroke={C.ink} strokeWidth={1.4} />
                          <Ball x={280} y={ys[i]!} r={14} color={color[p[1]! - 1]!} label={String(p[1])} />
                        </g>
                      ))}
                    {beat >= 2 &&
                      PERMS.map((p, i) => (
                        <g key={`c${i}`}>
                          <line x1={294} y1={ys[i]} x2={356} y2={ys[i]} stroke={C.ink} strokeWidth={1.4} />
                          <Ball x={370} y={ys[i]!} r={14} color={color[p[2]! - 1]!} label={String(p[2])} />
                          <text x={396} y={ys[i]! + 5} fontSize={13} fill={C.muted}>
                            ({p.join(", ")})
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const c = 36,
            x0 = 150,
            y0 = 60;
          return (
            <>
              <PageHeading eyebrow="Explicar · una tabla de doble entrada">Sumar dos dados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada casilla es una pareja (primer dado, segundo dado): 6 · 6 = 36 parejas. Dentro, su suma.</p>
                    <Formula tex="E = \{2, 3, 4, \ldots, 12\}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">Las sumas no salen igual de veces: el 7 aparece en 6 casillas y el 2, solo en una.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla de sumas de dos dados">
                    {[1, 2, 3, 4, 5, 6].map((a) => (
                      <g key={a}>
                        <text x={x0 - 14} y={y0 + (a - 0.5) * c + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.curve}>
                          {a}
                        </text>
                        <text x={x0 + (a - 0.5) * c} y={y0 - 10} textAnchor="middle" fontSize={14} fontWeight={600} fill={C.secant}>
                          {a}
                        </text>
                        {[1, 2, 3, 4, 5, 6].map((b) => {
                          const on = beat >= 1 && a + b === 7;
                          return (
                            <g key={b}>
                              <rect x={x0 + (b - 1) * c} y={y0 + (a - 1) * c} width={c} height={c} fill={on ? `${C.secant}55` : "#fffef7"} stroke={C.muted} strokeWidth={1} />
                              <text x={x0 + (b - 0.5) * c} y={y0 + (a - 0.5) * c + 5} textAnchor="middle" fontSize={13} fill={C.ink}>
                                {a + b}
                              </text>
                            </g>
                          );
                        })}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        const toggle = (k: number) => setState((s) => ({ on: s.on.map((v, j) => (j === k ? !v : v)), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dos bolas</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Se sacan dos bolas de la urna, una detrás de otra, sin devolver la primera. Marca todos los resultados posibles.</p>
                <p className="nb-caption">Fila: primera bola. Columna: segunda bola. Pulsar una casilla la marca o la desmarca.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tabla de resultados de dos bolas">
                  {[1, 2, 3].map((b) => (
                    <g key={b} pointerEvents="none">
                      <Ball x={GX - 30} y={GY + (b - 0.5) * CELL} r={15} color={C.curve} label={String(b)} />
                      <Ball x={GX + (b - 0.5) * CELL} y={GY - 30} r={15} color={C.secant} label={String(b)} />
                    </g>
                  ))}
                  <text x={GX - 30} y={GY - 30} textAnchor="middle" fontSize={11} fill={C.muted} pointerEvents="none">
                    1.ª \ 2.ª
                  </text>
                  <g data-notebook-interactive>
                    {state.on.map((on, k) => {
                      const r = Math.floor(k / N),
                        c = k % N;
                      return (
                        <g
                          key={k}
                          role="button"
                          aria-label={`Resultado (${r + 1}, ${c + 1})`}
                          aria-pressed={on}
                          tabIndex={0}
                          style={{ cursor: "pointer" }}
                          onClick={() => toggle(k)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              toggle(k);
                            }
                          }}
                        >
                          <rect
                            x={GX + c * CELL}
                            y={GY + r * CELL}
                            width={CELL}
                            height={CELL}
                            fill={on ? `${solved ? C.tangent : C.point}55` : "#fffef7"}
                            stroke={on ? (solved ? C.tangent : C.point) : C.muted}
                            strokeWidth={on ? 2.4 : 1.2}
                          />
                          <text x={GX + (c + 0.5) * CELL} y={GY + (r + 0.5) * CELL + 5} textAnchor="middle" fontSize={15} fill={on ? C.ink : C.muted}>
                            ({r + 1}, {c + 1})
                          </text>
                        </g>
                      );
                    })}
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
