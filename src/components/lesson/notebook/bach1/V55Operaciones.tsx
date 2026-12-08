"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, StepHandle, VecPlane } from "./vec-dibujo";
import { U55, V55, W55, checkCombinacion, es, type V } from "./geo1b";

export { checkCombinacion };

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 2, b: -1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: Math.round(num(s.a, 2, -2, 2)), b: Math.round(num(s.b, -1, -2, 2)), checked: s.checked === true };
};

export default function V55Operaciones() {
  const [state, setState] = useNotebookState("n1b-55", INITIAL, validate);
  const result = state.checked ? checkCombinacion(state.a, state.b) : null;
  const solved = result?.ok === true;
  const au: V = [state.a * U55[0], state.a * U55[1]];
  const end: V = [au[0] + state.b * V55[0], au[1] + state.b * V55[1]];

  const pages: NotebookPage[] = [
    {
      title: "Suma y producto por un número",
      beats: 3,
      tutor: {
        say: ["Para sumar dos vectores se pone uno a continuación del otro. Multiplicar por k estira (o encoge) el vector, y si k < 0 le da la vuelta."],
        doubts: [{ id: "paralelogramo", label: "¿Y la regla del paralelogramo?", message: "Es lo mismo: la suma es la diagonal del paralelogramo que forman los dos vectores." }],
      },
    },
    {
      title: "Con coordenadas",
      beats: 3,
      tutor: {
        say: ["Con coordenadas, se opera componente a componente."],
        doubts: [{ id: "resta", label: "¿Y restar?", message: "u − v = u + (−1)v." }],
      },
    },
    {
      title: "Combinación lineal y base",
      beats: 3,
      tutor: {
        say: ["Si u y v no son paralelos, todo vector del plano se escribe de una sola forma como a·u + b·v: {u, v} es una base."],
        doubts: [{ id: "paralelos", label: "¿Y si son paralelos?", message: "Solo se llega a los vectores de esa dirección: no forman base." }],
      },
    },
    {
      title: "Reto: llegar a w = (4, 1)",
      done: solved,
      tutor: {
        say: ["Desliza el primer punto por múltiplos de u y el segundo por múltiplos de v hasta llegar a w = (4, 1)."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "a + 3b = 4 y 2a − b = 1." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-55" title="Operaciones con vectores" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · geometría", "Explicar · coordenadas", "Explicar · bases"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">u = (1, 2), v = (3, −1)</p>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>u + v: v a continuación de u.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\vec u + \vec v = (4, 1)" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p>2u = (2, 4): misma dirección, doble de largo.</p>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="3\vec u = (3, 6) \qquad 2\vec v = (6, -2)" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="3\vec u - 2\vec v = (3 - 6,\; 6 + 2) = (-3, 8)" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Cada coordenada por separado.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>u y v no son paralelos: forman una base.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="(5, 3) = 2\vec u + 1\vec v" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">(2, 1) son las coordenadas de (5, 3) en la base {"{u, v}"}.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de vectores">
                    <VecPlane xy>
                      {page === 2 ? (
                        <>
                          <Arrow from={[0, 0]} to={[2, 4]} color={C.curve} name="2u" />
                          <Arrow from={[2, 4]} to={[5, 3]} color={C.secant} name="v" />
                          {beat >= 1 && <Arrow from={[0, 0]} to={[5, 3]} color={C.point} />}
                        </>
                      ) : (
                        <>
                          <Arrow from={[0, 0]} to={U55} color={C.curve} name="u" />
                          <Arrow from={U55} to={W55} color={C.secant} name="v" />
                          {beat >= 1 && <Arrow from={[0, 0]} to={W55} color={C.point} name="u + v" />}
                        </>
                      )}
                    </VecPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Llegar a w = (4, 1)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  u = (1, 2), v = (3, −1). Desliza el punto azul por múltiplos de <strong>u</strong> y el naranja por múltiplos de <strong>v</strong> hasta llegar a <strong>w</strong>.
                </p>
                <p>
                  {es(state.a)}·u + {es(state.b)}·v
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: combinación lineal" data-notebook-interactive="true">
                  <VecPlane xy>
                    <Arrow from={[0, 0]} to={U55} color={C.curve} width={1.4} dashed name="u" />
                    <Arrow from={[0, 0]} to={V55} color={C.secant} width={1.4} dashed name="v" />
                    <Dot z={W55} name="w" color={C.ink} />
                    <Arrow from={[0, 0]} to={au} color={C.curve} />
                    <Arrow from={au} to={end} color={C.secant} />
                    <StepHandle base={[0, 0]} dir={U55} k={state.a} min={-2} max={2} label="Múltiplo de u" color={solved ? ink : C.curve} onChange={(a) => setState((s) => ({ ...s, a, checked: false }))} />
                    <StepHandle base={au} dir={V55} k={state.b} min={-2} max={2} label="Múltiplo de v" color={solved ? ink : C.secant} onChange={(b) => setState((s) => ({ ...s, b, checked: false }))} />
                  </VecPlane>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
