"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, GridPoint, LineEq, VecPlane } from "./vec-dibujo";
import { U56, U57, checkOrtogonal, checkProductoEscalar, type V } from "./geo1b";

export { checkOrtogonal, checkProductoEscalar };

type State = { v: V; checked: boolean };
const vOf = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const v: V = Array.isArray(s.v) ? [Math.round(num(s.v[0], 1, -5, 5)), Math.round(num(s.v[1], 1, -5, 5))] : [1, 1];
  return { v, checked: s.checked === true };
};

/** Estado de un reto con un vector v arrastrable (coordenadas enteras). */
function useVectorReto(id: string, check: (v: V) => { ok: boolean; message: string }) {
  const [state, setState] = useNotebookState(id, { v: [1, 1] as V, checked: false }, vOf);
  const result = state.checked ? check(state.v) : null;
  const solved = result?.ok === true;
  return { solved, state, setState, result, ink: solved ? C.tangent : C.point };
}

export default function V56Escalar() {
  const { solved, state, setState, result, ink } = useVectorReto("n1b-56", checkProductoEscalar);

  const pages: NotebookPage[] = [
    {
      title: "Dos fórmulas para el mismo número",
      beats: 3,
      tutor: {
        say: ["El producto escalar de dos vectores es un número: u · v = u₁v₁ + u₂v₂ = |u| |v| cos α."],
        doubts: [{ id: "vector", label: "¿Da un vector?", message: "No: da un número. Por eso se llama escalar." }],
      },
    },
    {
      title: "El signo dice el ángulo",
      beats: 3,
      tutor: {
        say: ["Si u · v > 0, el ángulo es agudo; si es negativo, obtuso; si es 0, los vectores son perpendiculares."],
        doubts: [{ id: "por-que", label: "¿Por qué?", message: "Los módulos son positivos: el signo lo pone cos α." }],
      },
    },
    {
      title: "Calcular un ángulo",
      beats: 3,
      tutor: {
        say: ["Despejando: cos α = u · v / (|u| |v|)."],
        doubts: [{ id: "proyeccion", label: "¿Qué es la proyección?", message: "u · v / |u| es la longitud de la sombra de v sobre la dirección de u." }],
      },
    },
    {
      title: "Reto: u · v = 10",
      done: solved,
      tutor: {
        say: ["u = (2, 1). Arrastra v (coordenadas enteras) hasta que u · v = 10."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "2x + y = 10: por ejemplo, x = 4." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-56" title="El producto escalar" level="1.º de Bachillerato" pages={pages} onReset={() => setState({ v: [1, 1], checked: false })}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · definición", "Explicar · signo", "Explicar · ángulo"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">u = (2, 3), v = (−1, 4)</p>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\vec u \cdot \vec v = 2 \cdot (-1) + 3 \cdot 4 = 10" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\vec u \cdot \vec v = |\vec u|\,|\vec v| \cos\alpha" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Las dos fórmulas dan el mismo número.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>u · v = 10 &gt; 0: ángulo agudo.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>(2, 3) · (3, −2) = 0: perpendiculares.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p>(2, 3) · (−2, −1) = −7 &lt; 0: ángulo obtuso.</p>
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\cos\alpha = \dfrac{10}{\sqrt{13}\,\sqrt{17}}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\cos\alpha \approx 0{,}673" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\alpha \approx 47{,}7^\circ" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos vectores y el ángulo entre ellos">
                    <VecPlane xy>
                      <Arrow from={[0, 0]} to={[2, 3]} color={C.curve} name="u" />
                      <Arrow from={[0, 0]} to={page === 1 && beat === 1 ? [3, -2] : page === 1 && beat === 2 ? [-2, -1] : [-1, 4]} color={C.secant} name="v" />
                    </VecPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">u · v = 10</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  u = (2, 1). Arrastra <strong>v</strong> (coordenadas enteras) hasta que <strong>u · v = 10</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: producto escalar 10" data-notebook-interactive="true">
                  <VecPlane xy>
                    {solved && <LineEq a={2} b={1} c={10} color={C.tangent} dashed name="u·v = 10" />}
                    <Arrow from={[0, 0]} to={U56} color={C.curve} name="u" />
                    <Arrow from={[0, 0]} to={state.v} color={ink} name="v" />
                    <GridPoint z={state.v} label="Extremo de v" color={ink} onChange={(v) => setState(() => ({ v, checked: false }))} />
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

/** n1b-57 · Base ortogonal: v ⟂ u y con el mismo módulo. */
export function V57Bases() {
  const { solved, state, setState, result, ink } = useVectorReto("n1b-57", checkOrtogonal);

  const pages: NotebookPage[] = [
    {
      title: "Vectores unitarios",
      beats: 3,
      tutor: {
        say: ["Un vector unitario tiene módulo 1. Se obtiene dividiendo un vector entre su módulo."],
        doubts: [{ id: "direccion", label: "¿Cambia la dirección?", message: "No: dividir por un número positivo solo cambia la longitud." }],
      },
    },
    {
      title: "Perpendicular a (a, b)",
      beats: 3,
      tutor: {
        say: ["Los vectores (−b, a) y (b, −a) son perpendiculares a (a, b) y tienen su mismo módulo."],
        doubts: [{ id: "comprobar", label: "¿Cómo se comprueba?", message: "(a, b) · (−b, a) = −ab + ba = 0." }],
      },
    },
    {
      title: "Bases ortogonales y ortonormales",
      beats: 3,
      tutor: {
        say: ["Una base es ortogonal si sus vectores son perpendiculares, y ortonormal si además son unitarios."],
        doubts: [{ id: "canonica", label: "¿Cuál es la más usada?", message: "La canónica: (1, 0) y (0, 1)." }],
      },
    },
    {
      title: "Reto: una base ortogonal",
      done: solved,
      tutor: {
        say: ["u = (2, 1). Arrastra v hasta que sea perpendicular a u y mida lo mismo que u."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Gira u un cuarto de vuelta: (a, b) → (b, −a) o (−b, a)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-57" title="Bases ortogonales y ortonormales" level="1.º de Bachillerato" pages={pages} onReset={() => setState({ v: [1, 1], checked: false })}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · unitario", "Explicar · perpendicular", "Explicar · bases"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <p className="nb-lead">u = (3, 4)</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="|\vec u| = 5" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\dfrac{\vec u}{|\vec u|} = \left(\tfrac35, \tfrac45\right) = (0{,}6;\; 0{,}8)" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">(6, 8) da el mismo unitario: (0,6; 0,8).</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <p className="nb-lead">u = (3, 1)</p>
                      <Reveal at={0} beat={beat}>
                        <p>Perpendiculares: (−1, 3) y (1, −3).</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="(3, 1) \cdot (-1, 3) = -3 + 3 = 0" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">También (−2, 6), pero ese ya no mide lo mismo.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>{"{(3, 1), (−1, 3)}"}: ortogonal.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Dividiendo entre √10, ortonormal.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\left\{\left(\tfrac{3}{\sqrt{10}}, \tfrac{1}{\sqrt{10}}\right), \left(\tfrac{-1}{\sqrt{10}}, \tfrac{3}{\sqrt{10}}\right)\right\}" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Vectores perpendiculares">
                    <VecPlane xy>
                      {page === 0 ? (
                        <>
                          <Arrow from={[0, 0]} to={[3, 4]} color={C.curve} name="u" />
                          {beat >= 1 && <Arrow from={[0, 0]} to={[0.6, 0.8]} color={C.point} width={4} />}
                        </>
                      ) : (
                        <>
                          <Arrow from={[0, 0]} to={[3, 1]} color={C.curve} name="u" />
                          {beat >= 0 && <Arrow from={[0, 0]} to={[-1, 3]} color={C.point} name="(−1, 3)" />}
                          {page === 1 && beat >= 0 && <Arrow from={[0, 0]} to={[1, -3]} color={C.secant} name="(1, −3)" />}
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
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Una base ortogonal</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  u = (2, 1). Arrastra <strong>v</strong> hasta que sea <strong>perpendicular</strong> a u y tenga el <strong>mismo módulo</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: base ortogonal" data-notebook-interactive="true">
                  <VecPlane xy>
                    <Arrow from={[0, 0]} to={U57} color={C.curve} name="u" />
                    <Arrow from={[0, 0]} to={state.v} color={ink} name="v" />
                    <GridPoint z={state.v} label="Extremo de v" color={ink} onChange={(v) => setState(() => ({ v, checked: false }))} />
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
