"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Jump, Mark, NumberLine } from "./shared";

const CHAIRS = 30;
/** Parejas de divisores de 30 (filas × sillas por fila). */
export const PAIRS_30 = [1, 2, 3, 5] as const;

type State = { rows: number; found: number[] };
const INITIAL: State = { rows: 4, found: [] };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const found = Array.isArray(s.found)
    ? [...new Set(s.found.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 10 && CHAIRS % n === 0))]
    : [];
  return { rows: Math.round(num(s.rows, 4, 1, 10)), found };
};

/** Pareja (el menor de los dos factores) que da un rectángulo de r filas, o null si no es exacto. */
export function pairFor(rows: number) {
  if (CHAIRS % rows !== 0) return null;
  return Math.min(rows, CHAIRS / rows);
}

/** Qué parejas de divisores de 30 se han encontrado ya. */
export function foundPairs(found: number[]) {
  return [...new Set(found.map((r) => pairFor(r)).filter((p): p is number => p !== null))].sort((a, b) => a - b);
}

export function checkDivisors(found: number[]) {
  const pairs = foundPairs(found);
  if (pairs.length === PAIRS_30.length)
    return { ok: true, message: "Conseguido: D(30) = {1, 2, 3, 5, 6, 10, 15, 30}. Cuatro rectángulos, ocho divisores." };
  return null;
}

/** Rejilla de puntos: `count` fichas en filas de `cols`. */
function Grid({ x, y, count, cols, gap, r, color = C.curve }: { x: number; y: number; count: number; cols: number; gap: number; r: number; color?: string }) {
  return (
    <g>
      {Array.from({ length: count }, (_, k) => (
        <circle
          key={k}
          cx={Math.round((x + (k % cols) * gap) * 100) / 100}
          cy={Math.round((y + Math.floor(k / cols) * gap) * 100) / 100}
          r={r}
          fill={color}
        />
      ))}
    </g>
  );
}

export default function N07Divisibilidad() {
  const [state, setState] = useNotebookState("n1e-07", INITIAL, validate);
  const result = checkDivisors(state.found);
  const rows = state.rows;
  const exact = pairFor(rows) !== null;
  const message = result;

  const pages: NotebookPage[] = [
    {
      title: "Divisible: la división exacta",
      beats: 3,
      tutor: {
        say: ["Un número es divisible entre otro cuando, al repartir, no sobra nada."],
        doubts: [
          {
            id: "resto",
            label: "¿Qué tiene que ver el resto?",
            message: "Divisible significa resto 0. Si sobra algo, no lo es.",
          },
        ],
      },
    },
    {
      title: "Múltiplo y divisor",
      beats: 3,
      tutor: {
        say: ["24 = 6 · 4 se lee de dos maneras: 24 es múltiplo de 6, y 6 es divisor de 24."],
        doubts: [
          {
            id: "orden",
            label: "¿Cuál es cuál?",
            message: "El múltiplo es el grande; el divisor, el que cabe en él un número exacto de veces.",
          },
          {
            id: "cuantos",
            label: "¿Cuántos múltiplos hay?",
            message: "Infinitos: la recta sigue saltando. Divisores, en cambio, hay pocos.",
          },
        ],
      },
    },
    {
      title: "Los divisores van por parejas",
      beats: 3,
      tutor: {
        say: ["Cada rectángulo con 36 fichas da dos divisores: el número de filas y el de columnas."],
        doubts: [
          {
            id: "parar",
            label: "¿Cuándo dejo de buscar?",
            message: "Cuando las parejas se cruzan: tras 6 · 6, las siguientes ya las tienes al revés.",
          },
        ],
      },
    },
    {
      title: "Reto: todos los divisores de 30",
      done: result?.ok === true,
      tutor: {
        say: ["Coloca las 30 sillas en filas iguales. Cada rectángulo exacto te da dos divisores. Anótalos todos."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Prueba con 1, 2, 3, 4, 5… filas. Si la última fila queda incompleta, ese número no es divisor.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-07"
      title="Divisibilidad: múltiplos y divisores"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · resto 0">Divisible: la división exacta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una pizzería mete las porciones en cajas de 6.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Con 24 porciones se llenan 4 cajas y no sobra ninguna.</p>
                    <Formula tex="24 : 6 = 4 \quad (\text{resto } 0)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 26, sobran 2 fuera de las cajas.</p>
                    <Formula tex="26 : 6 = 4 \quad (\text{resto } 2)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">24 es divisible entre 6: la división es exacta. 26 no lo es.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Porciones en cajas de 6">
                    {Array.from({ length: 4 }, (_, b) => (
                      <rect key={b} x={30 + b * 106} y={40} width={96} height={70} rx={6} fill="#1d5bbf0c" stroke={C.curve} strokeOpacity={0.5} />
                    ))}
                    <Grid x={50} y={60} count={6} cols={3} gap={28} r={9} />
                    <Grid x={156} y={60} count={6} cols={3} gap={28} r={9} />
                    <Grid x={262} y={60} count={6} cols={3} gap={28} r={9} />
                    <Grid x={368} y={60} count={6} cols={3} gap={28} r={9} />
                    <text x={240} y={140} textAnchor="middle" fontSize={15} fill={C.muted}>
                      24 porciones · 4 cajas
                    </text>
                    {beat >= 1 && (
                      <>
                        <circle cx={200} cy={210} r={9} fill={C.secant} />
                        <circle cx={228} cy={210} r={9} fill={C.secant} />
                        <text x={240} y={250} textAnchor="middle" fontSize={15} fill={C.secant}>
                          con 26 sobran 2
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · una misma igualdad">Múltiplo y divisor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Formula tex="24 = 6 \cdot 4" />
                  <Reveal at={0} beat={beat}>
                    <p>
                      24 es <strong>múltiplo</strong> de 6: se llega a él con saltos de 6.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      6 es <strong>divisor</strong> de 24: cabe en él 4 veces exactas.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Los múltiplos de 6 son 6, 12, 18, 24, 30… Infinitos.</p>
                    <Note tone="green">1 y el propio número son siempre divisores. Un divisor nunca es mayor que el número.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumberLine label="Saltos de 6 en la recta" min={0} max={42} tick={1} every={6}>
                    {(line) => (
                      <>
                        {[0, 6, 12, 18].map((a) => (
                          <Jump key={a} line={line} from={a} to={a + 6} label="+6" color={C.curve} />
                        ))}
                        {beat >= 2 &&
                          [24, 30, 36].map((a) => <Jump key={a} line={line} from={a} to={a + 6} label="+6" color={C.muted} dashed />)}
                        <Mark line={line} at={24} color={C.tangent} />
                      </>
                    )}
                  </NumberLine>
                  <p className="nb-caption">Cuatro saltos de 6 llegan a 24.</p>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const pairs: [number, number][] = [
            [1, 36],
            [2, 18],
            [3, 12],
            [4, 9],
            [6, 6],
          ];
          const shown = beat === 0 ? 2 : 5;
          return (
            <>
              <PageHeading eyebrow="Explicar · rectángulos de 36">Los divisores van por parejas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">¿De cuántas formas se colocan 36 fichas en un rectángulo?</p>
                  <Reveal at={0} beat={beat}>
                    <p>1 fila de 36, 2 filas de 18…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="36 = 1\cdot36 = 2\cdot18 = 3\cdot12 = 4\cdot9 = 6\cdot6" />
                    <p className="nb-caption">5 no sirve: la última fila queda incompleta.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="D(36) = \{1, 2, 3, 4, 6, 9, 12, 18, 36\}" />
                    <Note tone="green">Cada rectángulo da dos divisores. Se para al llegar a 6 · 6.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulos de 36 fichas">
                    {pairs.slice(0, shown).map(([r, c], i) => {
                      const gap = 9.6;
                      const y = [20, 46, 96, 160, 160][i]!;
                      const x = i === 4 ? 300 : 30;
                      return (
                        <g key={r}>
                          <Grid x={x + 5} y={y + 5} count={36} cols={c} gap={gap} r={3.4} color={i % 2 ? C.secant : C.curve} />
                          <text x={x + c * gap + 10} y={y + 9} fontSize={13} fill={C.muted}>
                            {r} × {c}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const cols = Math.ceil(CHAIRS / rows);
        const gap = 13;
        const x0 = 30,
          y0 = 30;
        const pairs = foundPairs(state.found);
        const currentPair = pairFor(rows);
        const already = currentPair !== null && pairs.includes(currentPair);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Todos los divisores de 30</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Baja o sube F para colocar las 30 sillas en más o menos filas. Si el rectángulo sale completo, anótalo.
                </p>
                <div className="nb-controls" data-notebook-interactive>
                  <button
                    type="button"
                    disabled={!exact || already}
                    onClick={() => setState((s) => ({ ...s, found: [...new Set([...s.found, s.rows])] }))}
                  >
                    Anotar rectángulo
                  </button>
                </div>
                {already && (
                  <p className="nb-caption">
                    La pareja {currentPair} × {CHAIRS / currentPair} ya está anotada.
                  </p>
                )}
                <p>
                  Parejas anotadas:{" "}
                  {pairs.length ? pairs.map((p) => `${p} × ${CHAIRS / p}`).join(" · ") : "ninguna"} ({pairs.length} de{" "}
                  {PAIRS_30.length})
                </p>
                <Feedback result={message} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: 30 sillas en filas">
                  {Array.from({ length: rows * cols }, (_, k) => {
                    const placed = k < CHAIRS;
                    return (
                      <rect
                        key={k}
                        x={x0 + (k % cols) * gap}
                        y={y0 + Math.floor(k / cols) * 24}
                        width={10}
                        height={14}
                        rx={2}
                        fill={placed ? (exact ? C.tangent : C.curve) : "none"}
                        stroke={placed ? "none" : C.derivative}
                        strokeDasharray={placed ? undefined : "2 2"}
                      />
                    );
                  })}
                  <text x={x0} y={300} fontSize={15} fill={exact ? C.tangent : C.muted}>
                    {rows} filas de {exact ? CHAIRS / rows : `${cols} (la última incompleta)`}
                  </text>
                  <line x1={x0 - 10} x2={x0 - 10} y1={y0 - 4} y2={y0 + rows * 24 - 6} stroke={C.point} strokeWidth={2} />
                  <text x={x0 - 24} y={y0 + rows * 24 - 1} textAnchor="end" fontSize={14} fontWeight={600} fill={C.point} pointerEvents="none">
                    F
                  </text>
                  <DraggablePoint
                    x={x0 - 10}
                    y={y0 + rows * 24 - 6}
                    label="F"
                    color={C.point}
                    step={24}
                    onMove={(_, py) => {
                      const next = Math.round((py - y0 + 6) / 24);
                      setState((s) => ({ ...s, rows: Math.max(1, Math.min(10, next)) }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Verde: rectángulo completo. Rojo discontinuo: huecos de la última fila.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
