"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { dec, FractionBar, HundredSquare } from "./shared";

/** Reto: colorear el 35 % de una cuadrícula de 40 casillas (14). */
const CELLS = 40;
const COLS = 8;

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: Array.from({ length: CELLS }, () => false), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const on = Array.isArray(s.on) && s.on.length === CELLS ? s.on.map((v) => v === true) : INITIAL.on;
  return { on, checked: s.checked === true };
};

export function checkPercent(on: boolean[]) {
  const k = on.filter(Boolean).length;
  if (k === 14) return { ok: true, message: "Conseguido: 35 % de 40 = (40 : 100) · 35 = 14. O bien: 10 % son 4, y 35 % son 4 + 4 + 4 + 2." };
  if (k === 35) return { ok: false, message: "Has coloreado 35 casillas: 35 % no son 35 casillas, son 35 de cada 100." };
  return { ok: false, message: `Has coloreado ${k} de 40: es el ${k % 2 === 0 ? (k * 100) / 40 : dec((k * 100) / 40, 1)} %. Te piden el 35 %.` };
}

export default function N35Porcentajes() {
  const [state, setState] = useNotebookState("n1e-35", INITIAL, validate);
  const result = state.checked ? checkPercent(state.on) : null;
  const count = state.on.filter(Boolean).length;

  const pages: NotebookPage[] = [
    {
      title: "Partes de cada 100",
      beats: 2,
      tutor: {
        say: ["Un porcentaje dice cuántas partes se toman de cada 100."],
        doubts: [
          {
            id: "comparar",
            label: "¿Para qué sirve?",
            message: "Para comparar cantidades de distinto tamaño: el 80 % significa lo mismo con 100 o con 5 000 casos.",
          },
        ],
      },
    },
    {
      title: "El a % de una cantidad",
      beats: 3,
      tutor: {
        say: ["Se divide la cantidad entre 100 y se multiplica por el porcentaje. Es una fracción de denominador 100."],
        doubts: [
          {
            id: "fraccion",
            label: "¿Qué tiene que ver con las fracciones?",
            message: "20 % = 20/100 = 1/5. El 20 % de 300 es 1/5 de 300 = 60.",
          },
        ],
      },
    },
    {
      title: "Porcentajes de cabeza",
      beats: 3,
      tutor: {
        say: ["Hay porcentajes que son fracciones sencillas: 50 % = 1/2, 25 % = 1/4, 10 % = 1/10."],
        doubts: [
          {
            id: "doce",
            label: "¿Y el 12 %?",
            message: "10 % + 1 % + 1 %. Del 380: 38 + 3,8 + 3,8 = 45,6.",
          },
        ],
      },
    },
    {
      title: "Reto: el 35 % de la cuadrícula",
      done: result?.ok === true,
      tutor: {
        say: ["La cuadrícula tiene 40 casillas. Pulsa casillas hasta colorear el 35 %."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "El 10 % de 40 son 4 casillas. El 35 % es tres veces y media eso.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-35"
      title="Porcentajes"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · por ciento">Partes de cada 100</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      El 20 % (veinte por ciento) es 20 de cada 100.
                    </p>
                    <Formula tex="20\,\% = \frac{20}{100} = 0{,}2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El 100 % es el total. El 50 %, la mitad.</p>
                    <Note tone="green">Un porcentaje es una fracción de denominador 100.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrícula de cien con veinte casillas coloreadas">
                    <HundredSquare x={110} y={20} size={260} cells={beat === 0 ? 20 : 50} color={beat === 0 ? C.curve : C.secant} />
                    <text x={240} y={305} textAnchor="middle" fontSize={17} fontWeight={600} fill={beat === 0 ? C.curve : C.secant}>
                      {beat === 0 ? "20 %" : "50 %"}
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir entre 100 y multiplicar">El a % de una cantidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En un aparcamiento hay 300 coches y el 20 % son rojos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El 1 % de 300: 300 : 100 = 3 coches.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El 20 %: 20 · 3 = 60 coches.</p>
                    <Formula tex="20\,\%\ \text{de}\ 300 = (300 : 100) \cdot 20 = 60" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>O como fracción: 20 % = 1/5, y 1/5 de 300 = 60.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Trescientos coches en décimos">
                    <FractionBar x={30} y={110} w={420} h={60} d={10} n={beat >= 1 ? 2 : 0} color={C.derivative} />
                    {Array.from({ length: 10 }, (_, k) => (
                      <text key={k} x={30 + 21 + k * 42} y={146} textAnchor="middle" fontSize={13} fill={C.ink}>
                        30
                      </text>
                    ))}
                    <text x={240} y={90} textAnchor="middle" fontSize={15} fill={C.muted}>
                      300 coches · cada trozo es el 10 %
                    </text>
                    {beat >= 1 && (
                      <text x={72} y={200} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.derivative}>
                        20 % = 60
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const rows: [string, string, number, number][] = [
            ["50 %", "1/2", 2, 1],
            ["25 %", "1/4", 4, 1],
            ["10 %", "1/10", 10, 1],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · cálculo mental">Porcentajes de cabeza</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>50 % de 80 = la mitad = 40.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>25 % de 80 = la cuarta parte = 20. 10 % de 80 = 8.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Combinando: 35 % = 25 % + 10 %. De 80: 20 + 8 = 28.</p>
                    <Note tone="green">El 10 % se calcula moviendo la coma: 10 % de 380 = 38.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Medio, cuarto y décimo de una barra">
                    {rows.map(([p, f, d, n], i) =>
                      beat >= (i === 0 ? 0 : 1) ? (
                        <g key={p}>
                          <FractionBar x={36} y={40 + i * 80} w={310} h={40} d={d} n={n} color={[C.curve, C.secant, C.point][i]} />
                          <text x={358} y={66 + i * 80} fontSize={15} fill={[C.curve, C.secant, C.point][i]}>
                            {p} = {f}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        const u = 44;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El 35 % de la cuadrícula</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La cuadrícula tiene 40 casillas. Pulsa casillas hasta colorear el 35 %.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: cuadrícula de cuarenta casillas">
                  <g data-notebook-interactive>
                    {state.on.map((v, k) => (
                      <rect
                        key={k}
                        role="button"
                        aria-label={`Casilla ${k + 1}`}
                        aria-pressed={v}
                        tabIndex={0}
                        x={64 + (k % COLS) * u}
                        y={30 + Math.floor(k / COLS) * u}
                        width={u - 4}
                        height={u - 4}
                        rx={4}
                        fill={v ? (solved ? `${C.tangent}88` : `${C.secant}77`) : "#fffef7"}
                        stroke={C.curve}
                        style={{ cursor: "pointer" }}
                        onClick={() => setState((s) => ({ on: s.on.map((w, j) => (j === k ? !w : w)), checked: false }))}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setState((s) => ({ on: s.on.map((w, j) => (j === k ? !w : w)), checked: false }));
                          }
                        }}
                      />
                    ))}
                  </g>
                  <text x={240} y={295} textAnchor="middle" fontSize={15} fill={C.muted}>
                    coloreadas: {count}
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
