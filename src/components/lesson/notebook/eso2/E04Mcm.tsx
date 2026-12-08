"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { nat, PrimeChips } from "../naturales-1eso/shared";

const PRIMES = [2, 3, 5, 7];
/** Exponentes de 2, 3, 5 y 7 de cada número del reto. */
export const NUMBERS = [
  { n: 12, e: [2, 1, 0, 0] },
  { n: 18, e: [1, 2, 0, 0] },
  { n: 40, e: [3, 0, 1, 0] },
];
export const chipsOf = (e: number[]) => e.flatMap((k, i) => Array.from({ length: k }, () => PRIMES[i]!));
export const valueOf = (e: number[]) => e.reduce((acc, k, i) => acc * PRIMES[i]! ** k, 1);

type State = { e: number[]; checked: boolean };
const INITIAL: State = { e: [0, 0, 0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const e = Array.isArray(s.e) && s.e.length === 4 ? s.e.map((v) => Math.round(num(v, 0, 0, 3))) : INITIAL.e;
  return { e, checked: s.checked === true };
};

const NAMES = ["doses", "treses", "cincos", "sietes"];

/** Reto: construir m.c.m.(12, 18, 40) = 2³ · 3² · 5 con fichas de primos. */
export function checkLcm(e: number[]) {
  for (const { n, e: need } of NUMBERS) {
    const i = need.findIndex((k, j) => e[j]! < k);
    if (i >= 0) return { ok: false, message: `${nat(valueOf(e))} no es múltiplo de ${n}: le faltan ${NAMES[i]}.` };
  }
  const extra = e.findIndex((k, j) => k > Math.max(...NUMBERS.map((x) => x.e[j]!)));
  if (extra >= 0) return { ok: false, message: `${nat(valueOf(e))} es múltiplo de los tres, pero no el menor: sobran ${NAMES[extra]}.` };
  return { ok: true, message: "Conseguido: m.c.m.(12, 18, 40) = 2³ · 3² · 5 = 360. Cada primo, con el mayor exponente con que aparece." };
}

export default function E04Mcm() {
  const [state, setState] = useNotebookState("n2e-04", INITIAL, validate);
  const result = state.checked ? checkLcm(state.e) : null;

  const pages: NotebookPage[] = [
    {
      title: "Múltiplos comunes",
      beats: 2,
      tutor: { say: ["Una píldora cada 4 días y una cápsula cada 6: coinciden en los múltiplos comunes de 4 y 6."], doubts: [{ id: "cero", label: "¿Y el 0?", message: "Es múltiplo común de todos, por eso el m.c.m. es el menor distinto de 0." }] },
    },
    {
      title: "Con factores primos",
      beats: 2,
      tutor: { say: ["El m.c.m. lleva todos los primos que aparecen, cada uno con su mayor exponente."], doubts: [{ id: "por", label: "¿Por qué el mayor?", message: "Para que contenga las fichas de cada número: si uno tiene 2² y otro 2³, hace falta 2³." }] },
    },
    {
      title: "Cuando uno es múltiplo del otro",
      beats: 1,
      tutor: { say: ["Si un número es múltiplo del otro, el m.c.m. es el mayor."], doubts: [{ id: "ej", label: "¿Un ejemplo?", message: "m.c.m.(6, 18) = 18, porque 18 ya es múltiplo de 6." }] },
    },
    {
      title: "Reto: m.c.m.(12, 18, 40)",
      done: result?.ok === true,
      tutor: { say: ["Mete y saca fichas de primos hasta tener el mínimo común múltiplo de 12, 18 y 40."], doubts: [{ id: "pista", label: "Dame una pista", message: "Mira cuántos doses tiene el que más tiene, cuántos treses el que más tiene… y no pongas más." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-04" title="Mínimo común múltiplo" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const x0 = 40,
            k = 16;
          return (
            <>
              <PageHeading eyebrow="Explicar · cuándo coinciden">Múltiplos comunes</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Píldora cada 4 días (azul) y cápsula cada 6 (naranja), empezando el día 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Coinciden los días 12, 24… El primero es el <strong>mínimo común múltiplo</strong>:</p>
                    <Formula tex="\text{m.c.m.}(4, 6) = 12" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Días de la píldora y de la cápsula">
                    <line x1={x0} x2={x0 + 24 * k + 10} y1={180} y2={180} stroke={C.ink} strokeWidth={1.8} />
                    {Array.from({ length: 25 }, (_, d) => (
                      <g key={d}>
                        <line x1={x0 + d * k} x2={x0 + d * k} y1={175} y2={185} stroke={C.ink} />
                        {d % 4 === 0 && <circle cx={x0 + d * k} cy={150} r={7} fill={C.curve} />}
                        {d % 6 === 0 && <circle cx={x0 + d * k} cy={124} r={7} fill={C.secant} />}
                        {d % 6 === 0 && (
                          <text x={x0 + d * k} y={206} textAnchor="middle" fontSize={12} fill={C.ink}>
                            {d}
                          </text>
                        )}
                        {beat >= 1 && d > 0 && d % 12 === 0 && <rect x={x0 + d * k - 12} y={108} width={24} height={60} rx={6} fill="none" stroke={C.tangent} strokeWidth={2.4} />}
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · el mayor exponente">Con factores primos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="12 = 2^2 \cdot 3 \qquad 18 = 2 \cdot 3^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El m.c.m. tiene que contener las fichas de los dos: dos doses (de 12) y dos treses (de 18).</p>
                    <Formula tex="\text{m.c.m.}(12, 18) = 2^2 \cdot 3^2 = 36" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de 12, de 18 y de su mínimo común múltiplo">
                    <PrimeChips x={140} y={70} primes={[2, 2, 3]} label="12" />
                    <PrimeChips x={140} y={140} primes={[2, 3, 3]} label="18" />
                    {beat >= 1 && <PrimeChips x={140} y={230} primes={[2, 2, 3, 3]} label="m.c.m." />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un atajo">Cuando uno es múltiplo del otro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>18 = 2 · 3² ya contiene todas las fichas de 6 = 2 · 3.</p>
                  <Formula tex="\text{m.c.m.}(6, 18) = 18" />
                  <Note tone="green">Si un número es múltiplo del otro, el m.c.m. es el mayor de los dos.</Note>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fichas de 6 y de 18">
                    <PrimeChips x={140} y={100} primes={[2, 3]} label="6" />
                    <PrimeChips x={140} y={180} primes={[2, 3, 3]} label="18" />
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        const change = (i: number, d: number) => setState((s) => ({ e: s.e.map((v, j) => (j === i ? Math.max(0, Math.min(3, v + d)) : v)), checked: false }));
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: m.c.m.(12, 18, 40)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Construye con fichas de primos el mínimo común múltiplo de 12, 18 y 40.</p>
                {PRIMES.map((p, i) => (
                  <div key={p} className="nb-controls" data-notebook-interactive>
                    <button type="button" disabled={state.e[i]! <= 0} onClick={() => change(i, -1)}>
                      Quitar un {p}
                    </button>
                    <button type="button" disabled={state.e[i]! >= 3} onClick={() => change(i, 1)}>
                      Poner un {p}
                    </button>
                  </div>
                ))}
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fichas de 12, 18, 40 y del múltiplo que construyes">
                  {NUMBERS.map((x, i) => (
                    <PrimeChips key={x.n} x={120} y={40 + i * 60} primes={chipsOf(x.e)} label={String(x.n)} />
                  ))}
                  <line x1={40} x2={440} y1={210} y2={210} stroke={C.muted} strokeDasharray="5 4" />
                  {chipsOf(state.e).length > 0 ? (
                    <PrimeChips x={62} y={262} primes={chipsOf(state.e)} label="tuyo" r={13} />
                  ) : (
                    <text x={240} y={266} textAnchor="middle" fontSize={14} fill={C.muted}>
                      todavía sin fichas
                    </text>
                  )}
                  {solved && (
                    <text x={440} y={300} textAnchor="end" fontSize={15} fill={C.tangent}>
                      = 360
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
