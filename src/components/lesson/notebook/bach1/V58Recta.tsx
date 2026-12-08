"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, GridPoint, LineEq, VecPlane } from "./vec-dibujo";
import { checkCorte, checkDosPuntos, type V } from "./geo1b";

export { checkCorte, checkDosPuntos };

const vec = (v: unknown, fb: V): V => (Array.isArray(v) ? [Math.round(num(v[0], fb[0], -5, 5)), Math.round(num(v[1], fb[1], -5, 5))] : fb);

/** Recta que pasa por dos puntos distintos, como a·x + b·y = c. */
const through = (p: V, q: V) => {
  const a = q[1] - p[1];
  const b = p[0] - q[0];
  return { a, b, c: a * p[0] + b * p[1] };
};

type State58 = { P: V; Q: V; checked: boolean };
const INITIAL58: State58 = { P: [0, 0], Q: [2, 0], checked: false };
const validate58 = (raw: unknown): State58 => {
  const s = (raw ?? {}) as Partial<State58>;
  return { P: vec(s.P, INITIAL58.P), Q: vec(s.Q, INITIAL58.Q), checked: s.checked === true };
};

export default function V58Recta() {
  const [state, setState] = useNotebookState("n1b-58", INITIAL58, validate58);
  const result = state.checked ? checkDosPuntos(state.P, state.Q) : null;
  const solved = result?.ok === true;
  const ink = solved ? C.tangent : C.point;
  const same = state.P[0] === state.Q[0] && state.P[1] === state.Q[1];
  const l = through(state.P, state.Q);

  const pages: NotebookPage[] = [
    {
      title: "Un punto y una dirección",
      beats: 3,
      tutor: {
        say: ["Una recta queda fijada por un punto P y un vector director d: sus puntos son X = P + t·d."],
        doubts: [{ id: "t", label: "¿Qué es t?", message: "El parámetro: cada número real t da un punto de la recta." }],
      },
    },
    {
      title: "De la paramétrica a la general",
      beats: 3,
      tutor: {
        say: ["Despejando t de las dos paramétricas e igualando se llega a la ecuación general Ax + By + C = 0."],
        doubts: [{ id: "normal", label: "¿Qué es (A, B)?", message: "Un vector perpendicular a la recta: el vector normal." }],
      },
    },
    {
      title: "Recta por dos puntos",
      beats: 3,
      tutor: {
        say: ["Con dos puntos A y B, el vector AB es un vector director."],
        doubts: [{ id: "pendiente", label: "¿Y la pendiente?", message: "m = d₂/d₁, si d₁ ≠ 0." }],
      },
    },
    {
      title: "Reto: dos puntos de 3x − 2y = 1",
      done: solved,
      tutor: {
        say: ["Coloca dos puntos distintos, con coordenadas enteras, que cumplan 3x − 2y = 1. La recta discontinua pasa por los dos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba x = 1: 3 − 2y = 1 da y = 1." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-58" title="Ecuaciones de la recta" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL58)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · vectorial", "Explicar · general", "Explicar · dos puntos"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page < 2 ? <p className="nb-lead">P(1, 2), d = (2, 3)</p> : <p className="nb-lead">A(1, 1), B(3, 5)</p>}
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="(x, y) = (1, 2) + t\,(2, 3)" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\begin{cases} x = 1 + 2t \\ y = 2 + 3t \end{cases}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">t = 1 da (3, 5); t = −1 da (−1, −1).</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\dfrac{x - 1}{2} = \dfrac{y - 2}{3}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="3x - 3 = 2y - 4" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="3x - 2y + 1 = 0" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\overrightarrow{AB} = (2, 4)" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\dfrac{x - 1}{2} = \dfrac{y - 1}{4}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="2x - y - 1 = 0" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta por un punto con un vector director">
                    <VecPlane xy>
                      {page < 2 ? (
                        <>
                          <LineEq a={3} b={-2} c={-1} color={C.curve} />
                          <Arrow from={[1, 2]} to={[3, 5]} color={C.point} name="d" />
                          <Dot z={[1, 2]} name="P" color={C.ink} />
                          {page === 0 && beat >= 2 && <Dot z={[-1, -1]} name="t = −1" color={C.secant} />}
                        </>
                      ) : (
                        <>
                          {beat >= 2 && <LineEq a={2} b={-1} c={1} color={C.curve} />}
                          <Arrow from={[1, 1]} to={[3, 5]} color={C.point} name="AB" />
                          <Dot z={[1, 1]} name="A" color={C.ink} />
                          <Dot z={[3, 5]} name="B" color={C.ink} dx={-8} />
                        </>
                      )}
                    </VecPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Dos puntos de 3x − 2y = 1</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra <strong>P</strong> y <strong>Q</strong> a dos puntos distintos, con coordenadas enteras, de la recta <strong>3x − 2y = 1</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: dos puntos de una recta" data-notebook-interactive="true">
                  <VecPlane xy>
                    {!same && <LineEq a={l.a} b={l.b} c={l.c} color={ink} dashed />}
                    <Dot z={state.P} name="P" color={C.curve} />
                    <Dot z={state.Q} name="Q" color={C.secant} />
                    <GridPoint z={state.P} label="Punto P" color={C.curve} onChange={(P) => setState((s) => ({ ...s, P, checked: false }))} />
                    <GridPoint z={state.Q} label="Punto Q" color={C.secant} onChange={(Q) => setState((s) => ({ ...s, Q, checked: false }))} />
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

type State59 = { P: V; checked: boolean };
const INITIAL59: State59 = { P: [0, 0], checked: false };
const validate59 = (raw: unknown): State59 => {
  const s = (raw ?? {}) as Partial<State59>;
  return { P: vec(s.P, INITIAL59.P), checked: s.checked === true };
};

/** n1b-59 · Posiciones relativas de dos rectas. */
export function V59Posiciones() {
  const [state, setState] = useNotebookState("n1b-59", INITIAL59, validate59);
  const result = state.checked ? checkCorte(state.P) : null;
  const solved = result?.ok === true;
  const ink = solved ? C.tangent : C.point;

  const pages: NotebookPage[] = [
    {
      title: "Secantes, paralelas o coincidentes",
      beats: 3,
      tutor: {
        say: ["Dos rectas del plano se cortan en un punto, son paralelas o son la misma."],
        doubts: [{ id: "perpendiculares", label: "¿Y perpendiculares?", message: "Es un caso de secantes: se cortan formando 90°." }],
      },
    },
    {
      title: "Con las ecuaciones generales",
      beats: 3,
      tutor: {
        say: ["Si A y B no son proporcionales, se cortan. Si A, B son proporcionales pero C no, paralelas. Si todo es proporcional, coincidentes."],
        doubts: [{ id: "sistema", label: "¿Tiene que ver con los sistemas?", message: "Sí: secantes = sistema compatible determinado; paralelas = incompatible; coincidentes = indeterminado." }],
      },
    },
    {
      title: "El punto de corte",
      beats: 3,
      tutor: {
        say: ["El punto de corte de dos secantes es la solución del sistema formado por sus ecuaciones."],
        doubts: [{ id: "metodo", label: "¿Qué método uso?", message: "El que prefieras: reducción suele ser el más rápido." }],
      },
    },
    {
      title: "Reto: el punto de corte",
      done: solved,
      tutor: {
        say: ["Arrastra P al punto donde se cortan x + y = 4 y 2x − y = −1."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Suma las dos ecuaciones: 3x = 3." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-59" title="Posiciones relativas de dos rectas" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL59)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · tres casos", "Explicar · coeficientes", "Explicar · corte"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>x − y = 0 y x + y = 2: secantes.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>x − y = 0 y 2x − 2y = 4: paralelas.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p>x − y = 0 y 3x − 3y = 0: coincidentes.</p>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\dfrac{A_1}{A_2} \neq \dfrac{B_1}{B_2}: \text{ secantes}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\dfrac{A_1}{A_2} = \dfrac{B_1}{B_2} \neq \dfrac{C_1}{C_2}: \text{ paralelas}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\dfrac{A_1}{A_2} = \dfrac{B_1}{B_2} = \dfrac{C_1}{C_2}: \text{ coincidentes}" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <p className="nb-lead">x + 2y = 4 y x − y = 1</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="3y = 3 \;\Rightarrow\; y = 1" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="x = 2" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Se cortan en (2, 1).</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos rectas del plano">
                    <VecPlane xy>
                      {page === 0 && (
                        <>
                          <LineEq a={1} b={-1} c={0} color={C.curve} />
                          {beat === 0 && <LineEq a={1} b={1} c={2} color={C.secant} />}
                          {beat === 1 && <LineEq a={2} b={-2} c={4} color={C.secant} />}
                          {beat === 2 && <LineEq a={3} b={-3} c={0} color={C.secant} dashed width={4} />}
                        </>
                      )}
                      {page === 1 && (
                        <>
                          <LineEq a={1} b={-1} c={0} color={C.curve} />
                          <LineEq a={2} b={-2} c={4} color={C.secant} />
                        </>
                      )}
                      {page === 2 && (
                        <>
                          <LineEq a={1} b={2} c={4} color={C.curve} />
                          <LineEq a={1} b={-1} c={1} color={C.secant} />
                          {beat >= 2 && <Dot z={[2, 1]} name="(2, 1)" color={C.point} />}
                        </>
                      )}
                    </VecPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El punto de corte</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra <strong>P</strong> al punto donde se cortan <strong>x + y = 4</strong> y <strong>2x − y = −1</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: punto de corte de dos rectas" data-notebook-interactive="true">
                  <VecPlane xy>
                    <LineEq a={1} b={1} c={4} color={C.curve} name="x + y = 4" />
                    <LineEq a={2} b={-1} c={-1} color={C.secant} />
                    <Dot z={state.P} name="P" color={ink} />
                    <GridPoint z={state.P} label="Punto P" color={ink} onChange={(P) => setState(() => ({ P, checked: false }))} />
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
