"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { DieFace } from "./azar";

const CELL = 38,
  GX = 200,
  GY = 64,
  TARGET = 8;

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: Array.from({ length: 36 }, () => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const on = Array.isArray(s.on) && s.on.length === 36 ? s.on.map((v) => v === true) : INITIAL.on;
  return { on, checked: s.checked === true };
};

/** Reto: el suceso «la suma es 8» al tirar dos dados. */
export function checkSum(on: boolean[]) {
  const wrong = on.findIndex((v, k) => v && Math.floor(k / 6) + (k % 6) + 2 !== TARGET);
  if (wrong >= 0) {
    const a = Math.floor(wrong / 6) + 1,
      b = (wrong % 6) + 1;
    return { ok: false, message: `(${a}, ${b}) suma ${a + b}, no 8.` };
  }
  const n = on.filter(Boolean).length;
  if (n < 5) return { ok: false, message: `Has marcado ${n} parejas, todas bien, pero faltan parejas que suman 8.` };
  return { ok: true, message: "Conseguido: el suceso tiene 5 sucesos elementales: (2, 6), (3, 5), (4, 4), (5, 3) y (6, 2)." };
}

export default function N69Sucesos() {
  const [state, setState] = useNotebookState("n1e-69", INITIAL, validate);
  const result = state.checked ? checkSum(state.on) : null;

  const pages: NotebookPage[] = [
    {
      title: "Suceso, seguro e imposible",
      beats: 3,
      tutor: {
        say: ["Un suceso es un grupo de sucesos elementales: los resultados que cumplen una condición."],
        doubts: [
          {
            id: "vacio",
            label: "¿Qué es ∅?",
            message: "El conjunto vacío: ningún resultado cumple la condición. Así se escribe el suceso imposible.",
          },
        ],
      },
    },
    {
      title: "Cartas del 1 al 8",
      beats: 2,
      tutor: {
        say: ["Con las cartas del 1 al 8, cada condición marca un grupo de cartas: ese es el suceso."],
        doubts: [
          {
            id: "comun",
            label: "¿Una carta puede estar en dos sucesos?",
            message: "Sí: el 6 es múltiplo de 3 y también es mayor que 5.",
          },
        ],
      },
    },
    {
      title: "Reto: suma 8",
      done: result?.ok === true,
      tutor: {
        say: ["Se tiran dos dados. Marca todas las parejas del suceso «la suma es 8»."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Para cada número del primer dado, ¿qué tiene que salir en el segundo? Con un 1 no hay manera.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-69"
      title="Sucesos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const rows = [
            { name: "A", test: (n: number) => n % 2 === 0, color: C.secant },
            { name: "E", test: () => true, color: C.tangent },
            { name: "∅", test: () => false, color: C.derivative },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · grupos de resultados">Suceso, seguro e imposible</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>«Sale par» es un suceso con tres sucesos elementales:</p>
                    <Formula tex="A = \{2, 4, 6\}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      «Sale menos de 7» lo cumplen todos: es el <strong>suceso seguro</strong>, igual a E.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      «Sale un 8» no lo cumple ninguno: es el <strong>suceso imposible</strong>, ∅.
                    </p>
                    <Note tone="green">Todo suceso está entre ∅ y E.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sucesos de un dado: par, seguro e imposible">
                    {rows.slice(0, beat + 1).map((r, i) => (
                      <g key={r.name}>
                        <text x={70} y={64 + i * 100} textAnchor="middle" fontSize={20} fontWeight={600} fill={r.color}>
                          {r.name}
                        </text>
                        {[1, 2, 3, 4, 5, 6].map((n) => (
                          <DieFace key={n} x={100 + (n - 1) * 58} y={36 + i * 100} s={46} n={n} on={r.test(n)} color={r.color} />
                        ))}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1) {
          const rows = [
            { tex: "\\text{múltiplo de 3} = \\{3, 6\\}", test: (n: number) => n % 3 === 0, color: C.secant },
            { tex: "\\text{mayor que 5} = \\{6, 7, 8\\}", test: (n: number) => n > 5, color: C.curve },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · una condición, un grupo">Cartas del 1 al 8</PageHeading>
              <div className="nb-columns">
                <div>
                  {rows.map((r, i) => (
                    <Reveal key={r.tex} at={i} beat={beat}>
                      <Formula tex={r.tex} />
                    </Reveal>
                  ))}
                  <Reveal at={1} beat={beat}>
                    <p className="nb-caption">El 6 está en los dos sucesos.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cartas del 1 al 8 con dos sucesos marcados">
                    {rows.slice(0, beat + 1).map((r, i) =>
                      [1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                        const on = r.test(n);
                        return (
                          <g key={`${i}-${n}`}>
                            <rect x={22 + (n - 1) * 56} y={50 + i * 130} width={46} height={70} rx={6} fill={on ? `${r.color}55` : "#fffef7"} stroke={on ? r.color : C.ink} strokeWidth={on ? 2.4 : 1.4} />
                            <text x={45 + (n - 1) * 56} y={92 + i * 130} textAnchor="middle" fontSize={20} fill={C.ink}>
                              {n}
                            </text>
                          </g>
                        );
                      }),
                    )}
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
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Suma 8</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Se tiran dos dados. Marca todas las parejas del suceso «la suma es 8».</p>
                <p className="nb-caption">Fila: primer dado. Columna: segundo dado. Pulsar una casilla la marca o la desmarca.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: tabla de parejas de dos dados">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <g key={n} pointerEvents="none">
                      <DieFace x={GX - 42} y={GY + (n - 1) * CELL + 4} s={30} n={n} color={C.curve} />
                      <DieFace x={GX + (n - 1) * CELL + 4} y={GY - 42} s={30} n={n} color={C.secant} />
                    </g>
                  ))}
                  <g data-notebook-interactive>
                    {state.on.map((on, k) => {
                      const r = Math.floor(k / 6),
                        c = k % 6;
                      return (
                        <rect
                          key={k}
                          role="button"
                          aria-label={`Pareja (${r + 1}, ${c + 1})`}
                          aria-pressed={on}
                          tabIndex={0}
                          x={GX + c * CELL}
                          y={GY + r * CELL}
                          width={CELL}
                          height={CELL}
                          fill={on ? `${solved ? C.tangent : C.point}66` : "#fffef7"}
                          stroke={C.muted}
                          strokeWidth={1.2}
                          style={{ cursor: "pointer" }}
                          onClick={() => toggle(k)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              toggle(k);
                            }
                          }}
                        />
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
