"use client";

import { useState } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { FractionBar, gcd } from "../naturales-1eso/shared";
import { FracText } from "./frac";

const START: [number, number] = [36, 60];
const PRIMES = [2, 3, 5];

type State = { n: number; d: number; checked: boolean };
const INITIAL: State = { n: START[0], d: START[1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const n = Math.round(num(s.n, 36, 1, 36)),
    d = Math.round(num(s.d, 60, 1, 60));
  return n * START[1] === d * START[0] ? { n, d, checked: s.checked === true } : INITIAL;
};

/** Reto: simplificar 36/60 hasta la fracción irreducible. */
export function checkIrreducible(n: number, d: number) {
  const g = gcd(n, d);
  if (g === 1) return { ok: true, message: `Conseguido: ${n}/${d}, irreducible. Se ha dividido entre 12 = m.c.d.(36, 60).` };
  const p = PRIMES.find((q) => n % q === 0 && d % q === 0);
  return { ok: false, message: `${n}/${d} todavía se puede simplificar: los dos son divisibles entre ${p ?? g}.` };
}

export default function E17Equivalentes() {
  const [state, setState] = useNotebookState("n2e-17", INITIAL, validate);
  const [warn, setWarn] = useState<string | null>(null);
  const result = state.checked ? checkIrreducible(state.n, state.d) : null;

  const pages: NotebookPage[] = [
    {
      title: "La misma porción",
      beats: 2,
      tutor: { say: ["Dos fracciones son equivalentes si representan la misma parte de la unidad."], doubts: [{ id: "valor", label: "¿Tienen el mismo valor?", message: "Sí: 1/2 = 2/4 = 0,5. Son distintas formas de escribir el mismo número." }] },
    },
    {
      title: "Productos cruzados",
      beats: 3,
      tutor: { say: ["a/b y c/d son equivalentes si a · d = b · c."], doubts: [{ id: "por", label: "¿Por qué funciona?", message: "Es pasar las dos al denominador b · d: a/b = (a · d)/(b · d) y c/d = (b · c)/(b · d). Solo hay que comparar numeradores." }] },
    },
    {
      title: "Amplificar y simplificar",
      beats: 3,
      tutor: { say: ["Multiplicar o dividir arriba y abajo por lo mismo da una fracción equivalente."], doubts: [{ id: "rapido", label: "¿Hay un atajo?", message: "Dividir directamente entre el m.c.d. de los dos términos: sale la irreducible de una vez." }] },
    },
    {
      title: "Reto: 36/60 irreducible",
      done: result?.ok === true,
      tutor: { say: ["Simplifica 36/60 dividiendo arriba y abajo hasta que no se pueda más."], doubts: [{ id: "pista", label: "Dame una pista", message: "36 y 60 son pares. Y sus cifras suman múltiplos de 3." }] },
    },
  ];

  return (
    <Notebook lessonId="n2e-17" title="Fracciones equivalentes" level="2.º de ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · misma parte, otros trozos">La misma porción</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>1/2, 2/4 y 4/8 colorean el mismo trozo de barra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{1}{2} = \dfrac{2}{4} = \dfrac{4}{8}" />
                    <Note tone="green">Son equivalentes: el mismo número escrito de varias formas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Barras de un medio, dos cuartos y cuatro octavos">
                    {[
                      [1, 2],
                      [2, 4],
                      [4, 8],
                    ].map(([n, d], i) => (
                      <g key={d}>
                        <FractionBar x={70} y={50 + i * 80} w={360} h={40} d={d!} n={n!} color={[C.curve, C.secant, C.point][i]} />
                        <text x={58} y={76 + i * 80} textAnchor="end" fontSize={16} fill={C.ink}>
                          {n}/{d}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && <line x1={250} x2={250} y1={36} y2={250} stroke={C.ink} strokeWidth={2} strokeDasharray="6 4" />}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          // Rectángulo de 5 columnas × 15 filas: 75 casillas = 5 · 15.
          const gx = 150,
            gy = 30,
            gw = 200,
            gh = 255;
          const cw = gw / 5,
            rh = gh / 15;
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar en cruz">Productos cruzados</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>¿Son equivalentes 2/5 y 6/15? Se dibujan las dos en el mismo rectángulo de 5 columnas y 15 filas: 5 · 15 = 75 casillas.</p>
                  <Reveal at={0} beat={beat}>
                    <p>
                      2/5 son 2 columnas de 15 casillas: <strong>2 · 15 = 30</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      6/15 son 6 filas de 5 casillas: <strong>5 · 6 = 30</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="2 \cdot 15 = 5 \cdot 6 \;\Rightarrow\; \dfrac{2}{5} = \dfrac{6}{15}" />
                    <Note tone="green">a/b y c/d son equivalentes si a · d = b · c.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de 75 casillas con dos quintos en columnas y seis quinceavos en filas">
                    {beat >= 0 && <rect x={gx} y={gy} width={2 * cw} height={gh} fill={`${C.curve}44`} />}
                    {beat >= 1 && <rect x={gx} y={gy + gh - 6 * rh} width={gw} height={6 * rh} fill={`${C.secant}44`} />}
                    {Array.from({ length: 4 }, (_, i) => (
                      <line key={`v${i}`} x1={gx + (i + 1) * cw} x2={gx + (i + 1) * cw} y1={gy} y2={gy + gh} stroke={C.ink} strokeOpacity={0.45} />
                    ))}
                    {Array.from({ length: 14 }, (_, i) => (
                      <line key={`h${i}`} x1={gx} x2={gx + gw} y1={gy + (i + 1) * rh} y2={gy + (i + 1) * rh} stroke={C.ink} strokeOpacity={0.2} />
                    ))}
                    <rect x={gx} y={gy} width={gw} height={gh} fill="none" stroke={C.ink} strokeWidth={2} />
                    <text x={gx + cw} y={gy + gh + 22} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.curve}>
                      2/5 = 30 casillas
                    </text>
                    {beat >= 1 && (
                      <text x={gx + gw + 12} y={gy + gh - 3 * rh + 5} fontSize={15} fontWeight={700} fill={C.secant}>
                        6/15 = 30
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 2) {
          const rows: [number, number][] = [
            [18, 24],
            [9, 12],
            [3, 4],
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · por lo mismo arriba y abajo">Amplificar y simplificar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Simplificar 18/24 es juntar trozos: dividir arriba y abajo por un divisor común.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{18}{24} = \dfrac{18 : 2}{24 : 2} = \dfrac{9}{12}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\dfrac{9}{12} = \dfrac{9 : 3}{12 : 3} = \dfrac{3}{4}" />
                    <p>3/4 ya no se puede simplificar: es la <strong>irreducible</strong>. Se llega de una vez dividiendo entre m.c.d.(18, 24) = 6.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="La misma parte en 24, 12 y 4 trozos">
                    {rows.map(([n, d], i) =>
                      i <= beat ? (
                        <g key={d}>
                          <FractionBar x={90} y={50 + i * 80} w={340} h={40} d={d} n={n} color={i === 2 ? C.tangent : C.curve} />
                          <text x={76} y={76 + i * 80} textAnchor="end" fontSize={16} fill={C.ink}>
                            {n}/{d}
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
        const { n, d } = state;
        const solved = result?.ok === true;
        const divide = (p: number) => {
          if (n % p || d % p) {
            setWarn(`${n} y ${d} no son los dos divisibles entre ${p}.`);
            return;
          }
          setWarn(null);
          setState({ n: n / p, d: d / p, checked: false });
        };
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">Reto: 36/60 irreducible</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Simplifica 36/60: divide arriba y abajo hasta llegar a la fracción irreducible.</p>
                <div className="nb-controls" data-notebook-interactive>
                  {PRIMES.map((p) => (
                    <button key={p} type="button" onClick={() => divide(p)}>
                      Dividir entre {p}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setWarn(null);
                      setState(INITIAL);
                    }}
                  >
                    Volver a 36/60
                  </button>
                </div>
                {warn && <Note tone="purple">{warn}</Note>}
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: fracción que se simplifica">
                  <FracText x={240} y={110} n={n} d={d} size={48} color={solved ? C.tangent : C.ink} />
                  <FractionBar x={40} y={220} w={400} h={44} d={d} n={n} color={solved ? C.tangent : C.curve} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
