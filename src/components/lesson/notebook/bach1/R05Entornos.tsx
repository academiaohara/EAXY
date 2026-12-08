"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { IntervalLine } from "../eso4b/IntervalLine";
import { checkEntorno, es } from "./reales";

export { checkEntorno };

type State = { c: number; r: number; checked: boolean };
const INITIAL: State = { c: 0, r: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: Math.round(num(s.c, 0, -4, 4)), r: Math.round(num(s.r, 1, 1, 5)), checked: s.checked === true };
};

// Misma escala que IntervalLine: de −6 a 6 entre x = 50 y x = 430.
const X0 = 50,
  X1 = 430,
  MIN = -6,
  MAX = 6,
  Y = 160;
const UNIT = (X1 - X0) / (MAX - MIN);
const px = (v: number) => X0 + (v - MIN) * UNIT;

export default function R05Entornos() {
  const [state, setState] = useNotebookState("n1b-05", INITIAL, validate);
  const result = state.checked ? checkEntorno(state.c, state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Intervalos y semirrectas",
      beats: 3,
      tutor: {
        say: ["Un intervalo es un tramo de la recta. El corchete dice que el extremo entra; el paréntesis, que no."],
        doubts: [{ id: "infinito", label: "¿Por qué ∞ va con paréntesis?", message: "Porque ∞ no es un número: el tramo no tiene extremo por ese lado." }],
      },
    },
    {
      title: "De la desigualdad al intervalo",
      beats: 3,
      tutor: {
        say: ["Cada desigualdad da un extremo: ≤ y ≥ lo cierran; < y >, lo abren."],
        doubts: [{ id: "orden", label: "¿Y si la desigualdad va al revés?", message: "Léela desde x: 5 > x es lo mismo que x < 5." }],
      },
    },
    {
      title: "Entornos: un intervalo con centro",
      beats: 3,
      tutor: {
        say: ["El entorno de centro a y radio r son los puntos a distancia menor que r de a: (a − r, a + r)."],
        doubts: [{ id: "abs", label: "¿Y con valor absoluto?", message: "E(a, r) = {x : |x − a| < r}, porque |x − a| es la distancia de x a a." }],
      },
    },
    {
      title: "Reto: |x − 1| < 3",
      done: solved,
      tutor: {
        say: ["Mueve el centro y el extremo del radio para construir {x : |x − 1| < 3}."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "|x − 1| es la distancia de x a 1: ese es el centro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-05" title="Intervalos y entornos" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · tramos de la recta">Intervalos y semirrectas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cerrado: [−2, 3], con los dos extremos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Abierto: (−2, 3), sin ellos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Semirrecta: [1, +∞), desde 1 en adelante.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Intervalo cerrado, abierto y semirrecta">
                    <IntervalLine iv={{ a: -2, b: 3, ca: true, cb: true }} y={60} color={C.curve} showNotation={false} />
                    {beat >= 1 && <IntervalLine iv={{ a: -2, b: 3, ca: false, cb: false }} y={160} color={C.point} showNotation={false} />}
                    {beat >= 2 && <IntervalLine iv={{ a: 1, b: null, ca: true, cb: false }} y={260} color={C.tangent} showNotation={false} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · traducir">De la desigualdad al intervalo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">{"{x : −3 ≤ x < 5}"}</p>
                  <Reveal at={0} beat={beat}>
                    <p>−3 ≤ x: el −3 entra, corchete.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>x &lt; 5: el 5 no entra, paréntesis.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="[-3, 5)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Intervalo de −3 cerrado a 5 abierto">
                    <IntervalLine iv={{ a: -3, b: 5, ca: true, cb: beat < 1 }} y={150} color={C.point} showNotation={beat >= 2} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · entornos">Entornos: un intervalo con centro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Entorno de centro −2 y radio 2:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E(-2, 2) = (-2 - 2, -2 + 2) = (-4, 0)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="E(-2, 2) = \{x : |x + 2| < 2\}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">|x + 2| = |x − (−2)|: la distancia de x a −2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Entorno de centro −2 y radio 2">
                    <IntervalLine iv={{ a: -4, b: 0, ca: false, cb: false }} y={150} color={C.point} showNotation={false} />
                    <circle cx={px(-2)} cy={150} r={5} fill={C.secant} />
                    <text x={(px(-2) + px(0)) / 2} y={124} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.secant}>
                      r = 2
                    </text>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const { c, r } = state;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">|x − 1| &lt; 3</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra el <strong>centro</strong> y el <strong>extremo del radio</strong> hasta construir {"{x : |x − 1| < 3}"}.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: entorno de centro y radio" data-notebook-interactive="true">
                  <IntervalLine iv={{ a: Math.max(MIN, c - r), b: Math.min(MAX, c + r), ca: false, cb: false }} y={Y} color={ink} showNotation={false} />
                  <line x1={px(c)} x2={px(c + r)} y1={Y - 46} y2={Y - 46} stroke={C.secant} strokeWidth={2} pointerEvents="none" />
                  <text x={(px(c) + px(c + r)) / 2} y={Y - 54} textAnchor="middle" fontSize={13} fontWeight={700} fill={C.secant} pointerEvents="none">
                    {`r = ${es(r)}`}
                  </text>
                  <text x={240} y={Y + 80} textAnchor="middle" fontSize={20} fontWeight={700} fill={ink} fontFamily="Georgia, serif" pointerEvents="none">
                    {`E(${es(c)}, ${es(r)})`}
                  </text>
                  <DraggablePoint
                    x={px(c)}
                    y={Y}
                    label="Centro del entorno"
                    color={C.secant}
                    step={UNIT}
                    onMove={(mx) => setState((s) => ({ ...s, c: Math.max(-4, Math.min(4, Math.round((mx - X0) / UNIT + MIN))), checked: false }))}
                  />
                  <DraggablePoint
                    x={px(c + r)}
                    y={Y - 46}
                    label="Extremo del radio"
                    color={C.secant}
                    step={UNIT}
                    onMove={(mx) => setState((s) => ({ ...s, r: Math.max(1, Math.min(5, Math.round((mx - X0) / UNIT + MIN) - s.c)), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
