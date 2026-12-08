"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

/** Fichas de álgebra: cuadrado x² (lado TX), tira x (TX por TU) y cuadradito 1 (TU). */
const TX = 44;
const TU = 14;

type TileKind = "sq" | "x" | "u";
const KINDS: TileKind[] = ["sq", "x", "u"];

const tileStep = (kind: TileKind) => (kind === "sq" ? TX + 6 : kind === "x" ? TU + 5 : TU + 4);
const groupWidth = (kind: TileKind, n: number) =>
  n === 0 ? 0 : (Math.abs(n) - 1) * tileStep(kind) + (kind === "sq" ? TX : TU);

/**
 * |n| fichas iguales en fila; si n < 0 van rojas y discontinuas. Las `gone`
 * últimas se dibujan tachadas: son las que se han anulado con su opuesta.
 */
function TileGroup({ kind, n, x0, y0, gone = 0 }: { kind: TileKind; n: number; x0: number; y0: number; gone?: number }) {
  const neg = n < 0;
  const base = kind === "sq" ? C.point : kind === "x" ? C.curve : C.secant;
  const col = neg ? C.derivative : base;
  const w = kind === "sq" ? TX : TU;
  const h = kind === "u" ? TU : TX;
  const y = kind === "u" ? y0 + TX - TU : y0;
  const total = Math.abs(n);
  return (
    <g pointerEvents="none">
      {Array.from({ length: total }, (_, i) => {
        const x = x0 + i * tileStep(kind);
        const off = i >= total - gone;
        return (
          <g key={i} opacity={off ? 0.3 : 1}>
            <rect x={x} y={y} width={w} height={h} fill={`${col}33`} stroke={col} strokeWidth={1.6} strokeDasharray={neg ? "4 3" : undefined} />
            {off && <line x1={x - 2} y1={y + h + 2} x2={x + w + 2} y2={y - 2} stroke={C.ink} strokeWidth={1.6} />}
          </g>
        );
      })}
    </g>
  );
}

/** Tres columnas de fichas (x², x, 1) en las abscisas `cols`. */
function TileRow({ coefs, y, cols, gone = [0, 0, 0] }: { coefs: number[]; y: number; cols: number[]; gone?: number[] }) {
  return (
    <g>
      {KINDS.map((k, i) => (
        <TileGroup key={k} kind={k} n={coefs[i]!} x0={cols[i]!} y0={y} gone={gone[i]} />
      ))}
    </g>
  );
}

function ColumnHeads({ cols, y }: { cols: number[]; y: number }) {
  return (
    <g pointerEvents="none">
      {["x²", "x", "1"].map((t, i) => (
        <text key={t} x={cols[i]!} y={y} fontSize={14} fill={C.muted}>
          columna {t}
        </text>
      ))}
    </g>
  );
}

function RowLabel({ y, children, color = C.ink }: { y: number; children: ReactNode; color?: string }) {
  return (
    <text x={14} y={y + TX / 2 + 6} fontSize={16} fontWeight={700} fill={color} pointerEvents="none">
      {children}
    </text>
  );
}

const EX_COLS = [70, 240, 340];

/** Reto: A − B con A = 2x² − 3x + 5 y B = x² − 5x + 2. */
const COLS = [
  { label: "x²", a: 2, b: 1, unit: "x²" },
  { label: "x", a: -3, b: -5, unit: "x" },
  { label: "1", a: 5, b: 2, unit: "" },
] as const;
const RETO_COLS = [64, 196, 330];

const TARGET_SIGNS_B = COLS.map((c) => (c.b >= 0 ? -1 : 1));

/** Parejas de fichas opuestas que se pueden anular en la columna i con B mostrado con ese signo. */
const maxPairs = (i: number, signB: number) => {
  const a = COLS[i]!.a;
  const d = signB * Math.abs(COLS[i]!.b);
  return Math.sign(a) !== Math.sign(d) ? Math.min(Math.abs(a), Math.abs(d)) : 0;
};

type State = { signsB: number[]; pairs: number[]; checked: boolean };
const INITIAL: State = {
  signsB: COLS.map((c) => (c.b >= 0 ? 1 : -1)), // empieza como +B, sin cambiar signos
  pairs: [0, 0, 0],
  checked: false,
};

/** Acepta también el estado antiguo ({ signsB, res }): los coeficientes arrastrados se descartan. */
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const signsB =
    Array.isArray(s.signsB) && s.signsB.length === 3
      ? s.signsB.map((v) => (v === -1 ? -1 : 1))
      : INITIAL.signsB;
  const pairs =
    Array.isArray(s.pairs) && s.pairs.length === 3
      ? s.pairs.map((v, i) => Math.round(num(v, 0, 0, maxPairs(i, signsB[i]!))))
      : INITIAL.pairs;
  return { signsB, pairs, checked: s.checked === true };
};

const fmtTerm = (coef: number, unit: string, first = false) => {
  const abs = Math.abs(coef);
  const body = unit === "" || abs !== 1 ? `${abs}${unit}` : unit;
  return coef < 0 ? `− ${body}` : first ? body : `+ ${body}`;
};

/**
 * `signsB`: signo con el que se ve cada término de la segunda fila (el reto pide −B).
 * `pairs`: parejas de fichas opuestas retiradas en cada columna.
 */
export function checkPolySubtraction(signsB: number[], pairs: number[]) {
  if (signsB.length !== 3 || pairs.length !== 3) {
    return { ok: false, message: "Faltan columnas por completar." };
  }
  for (let i = 0; i < 3; i += 1) {
    if (signsB[i] !== TARGET_SIGNS_B[i]) {
      const orig = fmtTerm(COLS[i]!.b, COLS[i]!.unit, i === 0);
      return {
        ok: false,
        message: `En −B, el término ${orig} de B debe cambiar de signo: el menos de A − B afecta a todo el paréntesis.`,
      };
    }
  }
  for (let i = 0; i < 3; i += 1) {
    const left = maxPairs(i, signsB[i]!) - (pairs[i] ?? 0);
    if (left > 0) {
      return {
        ok: false,
        message: `En la columna ${COLS[i]!.label} quedan ${left} ${left === 1 ? "pareja" : "parejas"} de fichas opuestas. Cada pareja suma 0: retírala para ver el resultado.`,
      };
    }
  }
  return {
    ok: true,
    message: "Conseguido: −B = −x² + 5x − 2, y al anular las parejas quedan A − B = x² + 2x + 3.",
  };
}

export default function E31OperacionesPolinomios() {
  const [state, setState] = useNotebookState("n2e-31", INITIAL, validate);
  const result = state.checked ? checkPolySubtraction(state.signsB, state.pairs) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Sumar polinomios en columna",
      beats: 3,
      tutor: {
        say: ["Ordena por grados y deja un hueco (0x) en los términos que faltan: cada columna, una clase de ficha."],
        doubts: [
          {
            id: "hueco",
            label: "¿Para qué sirve el 0x?",
            message: "Para que la columna de la x quede reservada y no sumes x² con x por error.",
          },
        ],
      },
    },
    {
      title: "Restar: sumar el opuesto",
      beats: 3,
      tutor: {
        say: ["Para restar A − B, cambia el signo a todos los términos de B y suma por columnas."],
        doubts: [
          {
            id: "error",
            label: "¿Cuál es el fallo más habitual?",
            message: "Cambiar solo el primer signo de B y dejar los demás igual. El menos afecta a todo el paréntesis.",
          },
        ],
      },
    },
    {
      title: "Producto por un número",
      beats: 3,
      tutor: {
        say: ["El número multiplica a todos los coeficientes, respetando su signo, sin cambiar las letras."],
        doubts: [
          {
            id: "exponentes",
            label: "¿Cambian los exponentes al multiplicar por 2?",
            message: "No: 2 es un número, no lleva x. Multiplica coeficientes: 2 · (−4x²) = −8x².",
          },
        ],
      },
    },
    {
      title: "Resta en columnas",
      done: solved,
      tutor: {
        say: ["Primero convierte B en −B pulsando sus grupos de fichas; después retira las parejas opuestas de cada columna."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "−B cambia los tres signos de B = x² − 5x + 2. Una ficha y su opuesta suman 0, así que pueden retirarse juntas.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n2e-31"
      title="Operaciones con polinomios"
      level="2.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · alinear términos semejantes">Sumar polinomios en columna</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Para sumar <strong>A = 2x² + 4</strong> y <strong>B = x² − 3x + 1</strong>, se ordenan de mayor a menor grado. A no tiene término en x: se deja el hueco.
                  </p>
                  <Formula tex="A = 2x^2 + 0x + 4" />
                  <Reveal at={1} beat={beat}>
                    <p>B se coloca debajo, cada término en su columna:</p>
                    <Formula tex="B = x^2 - 3x + 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se juntan las fichas de cada columna:</p>
                    <Formula tex="A + B = 3x^2 - 3x + 5" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma en columna con fichas: (2x² + 4) + (x² − 3x + 1) = 3x² − 3x + 5">
                    <ColumnHeads cols={EX_COLS} y={30} />
                    <RowLabel y={48} color={C.curve}>
                      A
                    </RowLabel>
                    <TileRow coefs={[2, 0, 4]} y={48} cols={EX_COLS} />
                    <rect x={EX_COLS[1]} y={48} width={52} height={TX} rx={4} fill="none" stroke={C.muted} strokeDasharray="4 4" />
                    <text x={EX_COLS[1]! + 26} y={48 + TX / 2 + 5} textAnchor="middle" fontSize={14} fill={C.muted}>
                      0x
                    </text>

                    {beat >= 1 && (
                      <g>
                        <RowLabel y={112}>B</RowLabel>
                        <TileRow coefs={[1, -3, 1]} y={112} cols={EX_COLS} />
                      </g>
                    )}

                    <line x1={14} y1={176} x2={460} y2={176} stroke={C.ink} strokeWidth={2} />

                    {beat >= 2 && (
                      <g>
                        <RowLabel y={192} color={C.tangent}>
                          A + B
                        </RowLabel>
                        <TileRow coefs={[3, -3, 5]} y={192} cols={EX_COLS} />
                      </g>
                    )}
                  </svg>
                  <p className="nb-caption">Cuadrado: x². Tira: x. Cuadradito: 1. En rojo discontinuo, con signo menos.</p>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const opposite = beat >= 1;
          const cancel = beat >= 2 ? [1, 0, 1] : [0, 0, 0];
          return (
            <>
              <PageHeading eyebrow="Explicar · cambiar todos los signos">Restar: sumar el opuesto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Restar es <strong>sumar el opuesto</strong>: A − B = A + (−B). Con A = 2x² + 4 y:
                  </p>
                  <Formula tex="B = x^2 - 3x + 1" />
                  <Reveal at={1} beat={beat}>
                    <p>
                      El opuesto cambia de signo <strong>todas</strong> las fichas de B, no solo la primera:
                    </p>
                    <Formula tex="-B = -x^2 + 3x - 1" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Al sumar por columnas, una ficha y su opuesta suman 0 y se retiran:</p>
                    <Formula tex="A - B = x^2 + 3x + 3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Resta con fichas: B cambia de signo y las parejas opuestas se anulan">
                    <ColumnHeads cols={EX_COLS} y={30} />
                    <RowLabel y={48} color={C.curve}>
                      A
                    </RowLabel>
                    <TileRow coefs={[2, 0, 4]} y={48} cols={EX_COLS} gone={cancel} />
                    <RowLabel y={112} color={opposite ? C.point : C.ink}>
                      {opposite ? "−B" : "B"}
                    </RowLabel>
                    <TileRow coefs={opposite ? [-1, 3, -1] : [1, -3, 1]} y={112} cols={EX_COLS} gone={cancel} />

                    <line x1={14} y1={176} x2={460} y2={176} stroke={C.ink} strokeWidth={2} />

                    {beat >= 2 && (
                      <g>
                        <RowLabel y={192} color={C.tangent}>
                          A − B
                        </RowLabel>
                        <TileRow coefs={[1, 3, 3]} y={192} cols={EX_COLS} />
                      </g>
                    )}
                  </svg>
                  <p className="nb-caption">Las fichas tachadas son parejas opuestas: suman 0.</p>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · propiedad distributiva">Producto por un número</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Multiplicar un polinomio por 2 es ponerlo dos veces:</p>
                  <Formula tex="2 \cdot (x^2 - 2x + 3)" />
                  <Reveal at={1} beat={beat}>
                    <p>Cada término aparece dos veces, con su signo.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Juntando cada columna, el 2 ha multiplicado a todos los coeficientes. Las letras no cambian:</p>
                    <Formula tex="2 \cdot (x^2 - 2x + 3) = 2x^2 - 4x + 6" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos copias de x² − 2x + 3 en fichas que juntas dan 2x² − 4x + 6">
                    <ColumnHeads cols={EX_COLS} y={30} />
                    <RowLabel y={48}>1.ª</RowLabel>
                    <TileRow coefs={[1, -2, 3]} y={48} cols={EX_COLS} />
                    {beat >= 1 && (
                      <g>
                        <RowLabel y={112}>2.ª</RowLabel>
                        <TileRow coefs={[1, -2, 3]} y={112} cols={EX_COLS} />
                      </g>
                    )}
                    <line x1={14} y1={176} x2={460} y2={176} stroke={C.ink} strokeWidth={2} />
                    {beat >= 2 && (
                      <g>
                        <RowLabel y={192} color={C.tangent}>
                          total
                        </RowLabel>
                        <TileRow coefs={[2, -4, 6]} y={192} cols={EX_COLS} />
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const toggleSignB = (i: number) =>
          setState((s) => ({
            ...s,
            signsB: s.signsB.map((v, idx) => (idx === i ? -v : v)),
            pairs: s.pairs.map((p, idx) => (idx === i ? 0 : p)),
            checked: false,
          }));
        const removePair = (i: number) =>
          setState((s) => {
            if (s.pairs[i]! >= maxPairs(i, s.signsB[i]!)) return s;
            return { ...s, pairs: s.pairs.map((p, idx) => (idx === i ? p + 1 : p)), checked: false };
          });
        const ROW_A = 62;
        const ROW_B = 168;
        const hit = (key: string, x: number, y: number, w: number, label: string, onPick: () => void) => (
          <g
            key={key}
            role="button"
            tabIndex={0}
            aria-label={label}
            style={{ cursor: "pointer" }}
            onClick={onPick}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onPick();
              }
            }}
          >
            <rect x={x - 8} y={y - 8} width={w + 16} height={TX + 16} rx={8} fill="#ffffff" fillOpacity={0.01} stroke={C.muted} strokeDasharray="3 4" />
          </g>
        );

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Resta en columnas</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Calcula <strong>A − B</strong> con fichas, siendo <strong>A = 2x² − 3x + 5</strong> y <strong>B = x² − 5x + 2</strong>.
                </p>
                <p className="nb-caption">
                  1. Pulsa los grupos de fichas de B para cambiarlos de signo. 2. Pulsa una columna de A para retirar una pareja de fichas opuestas. Lo que queda sin tachar es el resultado.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: restar A − B cambiando de signo las fichas de B y retirando parejas opuestas">
                  <ColumnHeads cols={RETO_COLS} y={34} />
                  <RowLabel y={ROW_A} color={C.curve}>
                    A
                  </RowLabel>
                  <RowLabel y={ROW_B}>B</RowLabel>
                  <g data-notebook-interactive="true">
                    {COLS.map((c, i) =>
                      hit(`a${i}`, RETO_COLS[i]!, ROW_A, groupWidth(KINDS[i]!, c.a), `Retirar una pareja opuesta en la columna ${c.label}`, () => removePair(i)),
                    )}
                    {COLS.map((c, i) =>
                      hit(
                        `b${i}`,
                        RETO_COLS[i]!,
                        ROW_B,
                        groupWidth(KINDS[i]!, c.b),
                        `Cambiar de signo el término de B en la columna ${c.label}, ahora ${state.signsB[i]! < 0 ? "negativo" : "positivo"}`,
                        () => toggleSignB(i),
                      ),
                    )}
                  </g>
                  <TileRow coefs={COLS.map((c) => c.a)} y={ROW_A} cols={RETO_COLS} gone={state.pairs} />
                  <TileRow coefs={COLS.map((c, i) => state.signsB[i]! * Math.abs(c.b))} y={ROW_B} cols={RETO_COLS} gone={state.pairs} />
                  {solved && (
                    <text x={240} y={290} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.tangent} pointerEvents="none">
                      A − B = x² + 2x + 3
                    </text>
                  )}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
