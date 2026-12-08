"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";

const START = 84;
const PRIMES = [2, 3, 5, 7] as const;

type State = { used: number[]; wrong: string | null };
const INITIAL: State = { used: [], wrong: null };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const used: number[] = [];
  let n = START;
  for (const p of Array.isArray(s.used) ? s.used : []) {
    if (typeof p === "number" && (PRIMES as readonly number[]).includes(p) && n % p === 0 && n > 1) {
      used.push(p);
      n /= p;
    }
  }
  return { used, wrong: typeof s.wrong === "string" ? s.wrong : null };
};

/** Lo que queda por descomponer tras dividir entre los primos usados. */
export const remaining = (used: number[]) => used.reduce((n, p) => n / p, START);

/** Escribe un producto de primos agrupando potencias: 2² · 3 · 7. */
export function powerForm(factors: number[]) {
  const counts = new Map<number, number>();
  for (const p of [...factors].sort((a, b) => a - b)) counts.set(p, (counts.get(p) ?? 0) + 1);
  return [...counts].map(([p, k]) => (k > 1 ? `${p}^{${k}}` : `${p}`)).join(" \\cdot ");
}

/** Intentar dividir entre p: explica por qué no se puede o devuelve null si se puede. */
export function tryPrime(used: number[], p: number) {
  const n = remaining(used);
  if (n === 1) return "Ya has llegado a 1: la descomposición está completa.";
  if (n % p === 0) return null;
  return `${n} no es divisible entre ${p}. Usa los criterios: ¿es par?, ¿suman sus cifras un múltiplo de 3?`;
}

export function checkFactorization(used: number[]) {
  if (remaining(used) === 1)
    return { ok: true, message: `Conseguido: 84 = ${powerForm(used).replace(/\^\{(\d)\}/g, (_, k) => (k === "2" ? "²" : "³")).replace(/\\cdot/g, "·")}.` };
  return null;
}

/** Escalera de divisiones: número | primo, hasta llegar a 1. */
function Ladder({ start, primes, x = 150, y = 34, rowH = 34, lit = -1 }: { start: number; primes: number[]; x?: number; y?: number; rowH?: number; lit?: number }) {
  const rows: number[] = [start];
  for (const p of primes) rows.push(rows[rows.length - 1]! / p);
  return (
    <g>
      <line x1={x + 10} x2={x + 10} y1={y - 22} y2={y + (rows.length - 1) * rowH - 10} stroke={C.ink} strokeWidth={1.6} />
      {rows.map((n, i) => (
        <g key={i}>
          <text x={x} y={y + i * rowH} textAnchor="end" fontSize={22} fill={n === 1 ? C.tangent : C.ink}>
            {n}
          </text>
          {i < primes.length && (
            <text x={x + 22} y={y + i * rowH} fontSize={22} fontWeight={600} fill={i === lit ? C.secant : C.curve}>
              {primes[i]}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

export default function N09FactoresPrimos() {
  const [state, setState] = useNotebookState("n1e-09", INITIAL, validate);
  const result = checkFactorization(state.used);
  const feedback = result ?? (state.wrong ? { ok: false, message: state.wrong } : null);

  const pages: NotebookPage[] = [
    {
      title: "Primos y compuestos",
      beats: 3,
      tutor: {
        say: ["Un primo solo se puede colocar en una fila. Un compuesto admite otros rectángulos."],
        doubts: [
          {
            id: "uno",
            label: "¿Y el 1?",
            message: "No es primo ni compuesto: solo tiene un divisor.",
          },
          {
            id: "dos",
            label: "¿Hay primos pares?",
            message: "Solo el 2. Cualquier otro par es divisible entre 2.",
          },
        ],
      },
    },
    {
      title: "Dividir entre primos",
      beats: 3,
      tutor: {
        say: ["Se divide entre el primo más pequeño que se pueda, y se repite hasta llegar a 1."],
        doubts: [
          {
            id: "cuatro",
            label: "¿Puedo dividir entre 4?",
            message: "Funciona, pero 4 no es primo: tendrías que romperlo después en 2 · 2.",
          },
        ],
      },
    },
    {
      title: "Una sola descomposición",
      beats: 2,
      tutor: {
        say: ["Empieces por donde empieces, al final salen los mismos primos."],
        doubts: [
          {
            id: "orden",
            label: "¿Importa el orden?",
            message: "No: el orden de los factores no cambia el producto. Se escriben de menor a mayor.",
          },
        ],
      },
    },
    {
      title: "Reto: rompe 84 en primos",
      done: result?.ok === true,
      tutor: {
        say: ["Pulsa un primo para dividir. Si no es divisor, te lo diré. Sigue hasta llegar a 1."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "84 es par: empieza por el 2.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-09"
      title="Descomposición en factores primos"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · las piezas que no se rompen">Primos y compuestos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      13 fichas solo forman una fila: 13 = 1 · 13. Es <strong>primo</strong>: sus únicos divisores son 1 y él.
                    </p>
                    <Formula tex="D(13) = \{1, 13\}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      12 fichas forman varios rectángulos. Es <strong>compuesto</strong>.
                    </p>
                    <Formula tex="D(12) = \{1, 2, 3, 4, 6, 12\}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Primos hasta 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="13 fichas en una fila y 12 fichas en rectángulos">
                    {Array.from({ length: 13 }, (_, k) => (
                      <circle key={k} cx={40 + k * 30} cy={50} r={10} fill={C.secant} />
                    ))}
                    <text x={40} y={86} fontSize={14} fill={C.muted}>
                      13: solo 1 × 13
                    </text>
                    {beat >= 1 &&
                      [
                        { r: 2, c: 6, x: 40 },
                        { r: 3, c: 4, x: 260 },
                      ].map((g) => (
                        <g key={g.r}>
                          {Array.from({ length: 12 }, (_, k) => (
                            <circle key={k} cx={g.x + (k % g.c) * 30} cy={140 + Math.floor(k / g.c) * 30} r={10} fill={C.curve} />
                          ))}
                          <text x={g.x} y={140 + g.r * 30 + 10} fontSize={14} fill={C.muted}>
                            12 = {g.r} × {g.c}
                          </text>
                        </g>
                      ))}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el método">Dividir entre primos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Descomponemos 360.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Es par: se divide entre 2 mientras se pueda. 360, 180, 90, 45.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>45 no es par, pero sus cifras suman 9: entre 3. 45, 15, 5. Y el 5 entre 5.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="360 = 2^3 \cdot 3^2 \cdot 5" />
                    <Note tone="green">Los factores repetidos se escriben como potencias.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Escalera de divisiones de 360">
                    <Ladder start={360} primes={beat === 0 ? [2, 2, 2] : [2, 2, 2, 3, 3, 5]} x={210} y={40} rowH={38} />
                  </svg>
                  <p className="nb-caption">A la izquierda, lo que queda; a la derecha, el primo entre el que se divide.</p>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · factorización única">Una sola descomposición</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Partimos 360 de dos formas distintas.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="360 = 8 \cdot 45 = (2\cdot2\cdot2)\cdot(3\cdot3\cdot5)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="360 = 12 \cdot 30 = (2\cdot2\cdot3)\cdot(2\cdot3\cdot5)" />
                    <Note tone="green">Los mismos primos, en otro orden: 2³ · 3² · 5. La descomposición es única.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos árboles de factores de 360 con las mismas hojas">
                    {[
                      { x: 120, a: 8, b: 45, la: [2, 2, 2], lb: [3, 3, 5], show: 0 },
                      { x: 360, a: 12, b: 30, la: [2, 2, 3], lb: [2, 3, 5], show: 1 },
                    ].map((t) => (
                      <g key={t.x} opacity={beat >= t.show ? 1 : 0.12}>
                        <text x={t.x} y={40} textAnchor="middle" fontSize={22} fontWeight={600} fill={C.ink}>
                          360
                        </text>
                        <path d={`M${t.x},48 L${t.x - 50},90 M${t.x},48 L${t.x + 50},90`} stroke={C.muted} />
                        <text x={t.x - 50} y={112} textAnchor="middle" fontSize={20} fill={C.ink}>
                          {t.a}
                        </text>
                        <text x={t.x + 50} y={112} textAnchor="middle" fontSize={20} fill={C.ink}>
                          {t.b}
                        </text>
                        {[...t.la.map((p, i) => ({ p, x: t.x - 80 + i * 30 })), ...t.lb.map((p, i) => ({ p, x: t.x + 20 + i * 30 }))].map((l, i) => (
                          <g key={i}>
                            <path d={`M${i < 3 ? t.x - 50 : t.x + 50},120 L${l.x},170`} stroke={C.muted} strokeWidth={0.8} />
                            <circle cx={l.x} cy={186} r={14} fill={`${l.p === 2 ? C.curve : l.p === 3 ? C.secant : C.tangent}26`} stroke={l.p === 2 ? C.curve : l.p === 3 ? C.secant : C.tangent} />
                            <text x={l.x} y={192} textAnchor="middle" fontSize={16} fontWeight={600} fill={C.ink}>
                              {l.p}
                            </text>
                          </g>
                        ))}
                      </g>
                    ))}
                  </svg>
                  <p className="nb-caption">Azul: 2 · Naranja: 3 · Verde: 5. Las mismas hojas en los dos árboles.</p>
                </div>
              </div>
            </>
          );
        const n = remaining(state.used);
        const done = n === 1;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Rompe 84 en primos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Pulsa el primo entre el que quieres dividir. La escalera baja hasta llegar a 1.</p>
                <div className="nb-controls" data-notebook-interactive>
                  {PRIMES.map((p) => (
                    <button
                      key={p}
                      type="button"
                      disabled={done}
                      aria-label={`Dividir entre ${p}`}
                      onClick={() => {
                        const why = tryPrime(state.used, p);
                        setState((s) => (why ? { ...s, wrong: why } : { used: [...s.used, p], wrong: null }));
                      }}
                      style={{ fontSize: "1.3em", minWidth: "2.2em" }}
                    >
                      {p}
                    </button>
                  ))}
                  {state.used.length > 0 && (
                    <button type="button" onClick={() => setState(INITIAL)}>
                      Empezar de nuevo
                    </button>
                  )}
                </div>
                <Feedback result={feedback} />
                {done && <Formula tex={`84 = ${powerForm(state.used)}`} />}
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: escalera de divisiones de 84">
                  <Ladder start={START} primes={state.used} x={230} y={44} rowH={42} lit={state.used.length - 1} />
                  {!done && (
                    <text x={252} y={44 + state.used.length * 42} fontSize={22} fill={C.point}>
                      ?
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
