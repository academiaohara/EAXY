"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 0, b: 0, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: Math.round(num(s.a, 0, 0, 9)), b: Math.round(num(s.b, 0, 0, 9)), checked: s.checked === true };
};

/** Reto: 2a3b divisible entre 6 y entre 11 (solo 2838). */
export function checkDigits(a: number, b: number) {
  const n = 2000 + a * 100 + 30 + b;
  const shown = `${2} ${a}${3}${b}`;
  if (b % 2) return { ok: false, message: `${shown} acaba en ${b}, impar: no es divisible entre 2, así que tampoco entre 6.` };
  const sum = 2 + a + 3 + b;
  if (sum % 3) return { ok: false, message: `Las cifras de ${shown} suman ${sum}, que no es múltiplo de 3: no es divisible entre 3 ni entre 6.` };
  const alt = 2 + 3 - (a + b);
  if (alt % 11) return { ok: false, message: `Es divisible entre 6, pero (2 + 3) − (${a} + ${b}) = ${alt < 0 ? `−${-alt}` : alt}, que no es 0 ni múltiplo de 11.` };
  return { ok: true, message: `Conseguido: ${n === 2838 ? "2 838" : shown}. Acaba en par, sus cifras suman 21 y (2 + 3) − (8 + 8) = −11.` };
}

/** Número con cifras en tarjetas; `mark` colorea algunas posiciones. */
function Digits({ x, y, digits, mark = () => null }: { x: number; y: number; digits: string; mark?: (i: number) => string | null }) {
  return (
    <g>
      {digits.split("").map((d, i) => {
        const m = mark(i);
        return (
          <g key={i}>
            <rect x={x + i * 50} y={y} width={44} height={56} rx={6} fill={m ? `${m}44` : "#fffef7"} stroke={m ?? C.muted} strokeWidth={m ? 2.2 : 1.4} />
            <text x={x + i * 50 + 22} y={y + 38} textAnchor="middle" fontSize={28} fill={C.ink}>
              {d}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Page({ eyebrow, title, left, children }: { eyebrow: string; title: string; left: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageHeading eyebrow={eyebrow}>{title}</PageHeading>
      <div className="nb-columns">
        <div>{left}</div>
        <div>
          <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={title}>
            {children}
          </svg>
        </div>
      </div>
    </>
  );
}

export default function E02Criterios() {
  const [state, setState] = useNotebookState("n2e-02", INITIAL, validate);
  const result = state.checked ? checkDigits(state.a, state.b) : null;

  const pages: NotebookPage[] = [
    {
      title: "Cómo acaba: 2, 5 y 10",
      beats: 2,
      tutor: { say: ["Para el 2, el 5 y el 10 basta con mirar la última cifra."], doubts: [{ id: "por", label: "¿Por qué la última?", message: "Las decenas, centenas… ya son múltiplos de 10, y por tanto de 2 y de 5. Solo decide la última cifra." }] },
    },
    {
      title: "Suma de cifras: 3 y 9",
      beats: 2,
      tutor: { say: ["Para el 3 y el 9 se suman todas las cifras."], doubts: [{ id: "nueve", label: "¿Divisible entre 3 implica entre 9?", message: "No: 12 suma 3 y no es múltiplo de 9. Al revés sí: si es divisible entre 9, lo es entre 3." }] },
    },
    {
      title: "Dos últimas cifras: 4",
      beats: 1,
      tutor: { say: ["Para el 4 se miran las dos últimas cifras."], doubts: [{ id: "cien", label: "¿Por qué dos?", message: "Porque 100 es múltiplo de 4: las centenas y lo demás no cambian nada." }] },
    },
    {
      title: "Se combinan: 6 y 12",
      beats: 2,
      tutor: { say: ["6 = 2 · 3 y 12 = 3 · 4: se comprueban los dos criterios."], doubts: [{ id: "doce", label: "¿Vale 2 y 6 para el 12?", message: "No: 18 es divisible entre 2 y entre 6, y no entre 12. Hay que usar 3 y 4, que no comparten factores." }] },
    },
    {
      title: "Entre 11",
      beats: 2,
      tutor: { say: ["Se suman las cifras alternas, unas por un lado y otras por otro, y se restan."], doubts: [{ id: "neg", label: "¿Y si sale negativo?", message: "Vale igual: −11 también es múltiplo de 11." }] },
    },
    {
      title: "Reto: 2a3b entre 6 y entre 11",
      done: result?.ok === true,
      tutor: { say: ["Gira las cifras a y b para que el número sea divisible entre 6 y entre 11."], doubts: [{ id: "pista", label: "Dame una pista", message: "Para el 11: (2 + 3) − (a + b) tiene que ser 0 o −11. Para el 6: b par y cifras que sumen un múltiplo de 3." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-02" title="Criterios de divisibilidad" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <Page
              eyebrow="Explicar · la última cifra"
              title="Cómo acaba: 2, 5 y 10"
              left={
                <>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Entre <strong>2</strong>: la última cifra es par (0, 2, 4, 6, 8). 7 350 lo es.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Entre <strong>5</strong>: acaba en 0 o en 5. Entre <strong>10</strong>: acaba en 0. 7 350 es divisible entre los tres.
                    </p>
                  </Reveal>
                </>
              }
            >
              <Digits x={140} y={120} digits="7350" mark={(i) => (i === 3 ? C.secant : null)} />
            </Page>
          );
        if (page === 1)
          return (
            <Page
              eyebrow="Explicar · sumar las cifras"
              title="Suma de cifras: 3 y 9"
              left={
                <>
                  <Reveal at={0} beat={beat}>
                    <p>5 742: sus cifras suman 18, múltiplo de 3 y de 9. Es divisible entre los dos.</p>
                    <Formula tex="5 + 7 + 4 + 2 = 18" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1 236: suman 12, múltiplo de 3 pero no de 9.</p>
                  </Reveal>
                </>
              }
            >
              <Digits x={140} y={60} digits="5742" mark={() => C.curve} />
              <text x={240} y={150} textAnchor="middle" fontSize={16} fill={C.curve}>
                suma 18
              </text>
              {beat >= 1 && (
                <>
                  <Digits x={140} y={180} digits="1236" mark={() => C.secant} />
                  <text x={240} y={270} textAnchor="middle" fontSize={16} fill={C.secant}>
                    suma 12
                  </text>
                </>
              )}
            </Page>
          );
        if (page === 2)
          return (
            <Page
              eyebrow="Explicar · las dos últimas"
              title="Dos últimas cifras: 4"
              left={
                <>
                  <p>7 316 es divisible entre 4 porque 16 lo es. Lo de delante no importa: 7 300 ya es múltiplo de 4.</p>
                  <Note tone="green">También si acaba en 00.</Note>
                </>
              }
            >
              <Digits x={140} y={120} digits="7316" mark={(i) => (i >= 2 ? C.secant : null)} />
              <text x={315} y={210} textAnchor="middle" fontSize={16} fill={C.secant}>
                16 = 4 · 4
              </text>
            </Page>
          );
        if (page === 3)
          return (
            <Page
              eyebrow="Explicar · dos criterios a la vez"
              title="Se combinan: 6 y 12"
              left={
                <>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Entre <strong>6</strong>: entre 2 y entre 3. 4 512 acaba en par y suma 12: sí.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Entre <strong>12</strong>: entre 3 y entre 4. 4 512: suma 12 y 12 es múltiplo de 4: sí.
                    </p>
                  </Reveal>
                </>
              }
            >
              <Digits x={140} y={60} digits="4512" mark={(i) => (beat >= 1 && i >= 2 ? C.secant : i === 3 ? C.curve : null)} />
              <text x={240} y={160} textAnchor="middle" fontSize={15} fill={C.ink}>
                2 ✓ · 3 ✓ → 6 ✓
              </text>
              {beat >= 1 && (
                <text x={240} y={200} textAnchor="middle" fontSize={15} fill={C.ink}>
                  3 ✓ · 4 ✓ → 12 ✓
                </text>
              )}
            </Page>
          );
        if (page === 4)
          return (
            <Page
              eyebrow="Explicar · cifras alternas"
              title="Entre 11"
              left={
                <>
                  <Reveal at={0} beat={beat}>
                    <p>8 371: se suman las cifras de los lugares 1.º y 3.º, y las de los lugares 2.º y 4.º.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si la diferencia es 0 o múltiplo de 11, el número es divisible entre 11.</p>
                    <Formula tex="(8 + 7) - (3 + 1) = 11" />
                  </Reveal>
                </>
              }
            >
              <Digits x={140} y={110} digits="8371" mark={(i) => (i % 2 ? C.secant : C.curve)} />
              {beat >= 1 && (
                <>
                  <text x={190} y={210} textAnchor="middle" fontSize={16} fill={C.curve}>
                    8 + 7 = 15
                  </text>
                  <text x={290} y={210} textAnchor="middle" fontSize={16} fill={C.secant}>
                    3 + 1 = 4
                  </text>
                </>
              )}
            </Page>
          );
        const solved = result?.ok === true;
        const spin = (key: "a" | "b", d: number) => setState((s) => ({ ...s, [key]: (s[key] + d + 10) % 10, checked: false }));
        const cards: { d: string; key?: "a" | "b" }[] = [{ d: "2" }, { d: String(state.a), key: "a" }, { d: "3" }, { d: String(state.b), key: "b" }];
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: 2a3b entre 6 y entre 11</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Gira las cifras a y b para que el número sea divisible entre 6 y entre 11.</p>
                <p className="nb-caption">Las flechas suben o bajan cada cifra.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: número de cuatro cifras con dos cifras que giran">
                  {cards.map((c, i) => {
                    const x = 80 + i * 84;
                    const color = c.key ? (solved ? C.tangent : C.point) : C.muted;
                    return (
                      <g key={i}>
                        <rect x={x} y={110} width={70} height={90} rx={8} fill={c.key ? `${color}22` : "#fffef7"} stroke={color} strokeWidth={c.key ? 2.4 : 1.4} />
                        <text x={x + 35} y={170} textAnchor="middle" fontSize={44} fill={C.ink}>
                          {c.d}
                        </text>
                        {c.key && (
                          <g data-notebook-interactive>
                            {([1, -1] as const).map((d) => (
                              <path
                                key={d}
                                role="button"
                                tabIndex={0}
                                aria-label={`${d > 0 ? "Subir" : "Bajar"} la cifra ${c.key}`}
                                d={d > 0 ? `M${x + 35},${66} l24,30 l-48,0 Z` : `M${x + 35},${244} l24,-30 l-48,0 Z`}
                                fill={`${color}55`}
                                stroke={color}
                                strokeWidth={1.6}
                                style={{ cursor: "pointer" }}
                                onClick={() => spin(c.key!, d)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter" || e.key === " ") {
                                    e.preventDefault();
                                    spin(c.key!, d);
                                  }
                                }}
                              />
                            ))}
                            <text x={x + 35} y={276} textAnchor="middle" fontSize={15} fill={color}>
                              {c.key}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
