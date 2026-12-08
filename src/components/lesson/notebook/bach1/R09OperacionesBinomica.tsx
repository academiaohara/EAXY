"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { ComplexPlane, ZHandle, ZPoint } from "./complejos-dibujo";
import { Z09, bin, checkCociente, mul, type Z } from "./complejos";

export { checkCociente };

type State = { w: Z; checked: boolean };
const INITIAL: State = { w: [1, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const w: Z = Array.isArray(s.w) && s.w.length === 2 ? [Math.round(num(s.w[0], 1, -5, 5)), Math.round(num(s.w[1], 0, -5, 5))] : INITIAL.w;
  return { w, checked: s.checked === true };
};

export default function R09OperacionesBinomica() {
  const [state, setState] = useNotebookState("n1b-09", INITIAL, validate);
  const result = state.checked ? checkCociente(state.w) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Suma y resta: parte a parte",
      beats: 3,
      tutor: {
        say: ["Se suman las partes reales por un lado y las imaginarias por otro, como con polinomios en i."],
        doubts: [{ id: "resta", label: "¿Y al restar?", message: "Igual, restando cada parte: (4 + i) − (1 + 3i) = 3 − 2i." }],
      },
    },
    {
      title: "Producto: distributiva e i² = −1",
      beats: 3,
      tutor: {
        say: ["Se multiplica término a término y, al final, se sustituye i² por −1."],
        doubts: [{ id: "olvido", label: "¿Qué error es el más común?", message: "Olvidar que i² = −1 cambia de signo ese término y pasa a la parte real." }],
      },
    },
    {
      title: "Conjugado y división",
      beats: 3,
      tutor: {
        say: ["Para dividir, se multiplican numerador y denominador por el conjugado del denominador: abajo queda un número real."],
        doubts: [{ id: "por-que", label: "¿Por qué el conjugado?", message: "(a + bi)(a − bi) = a² + b², que es real y positivo." }],
      },
    },
    {
      title: "Reto: (1 + i) · w = 4",
      done: solved,
      tutor: {
        say: ["Mueve w por el plano. El punto verde es (1 + i) · w. Déjalo en 4."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "w = 4 / (1 + i): multiplica arriba y abajo por 1 − i." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-09" title="Operaciones en forma binómica" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · sumar">Suma y resta: parte a parte</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(3 + 2i) + (1 - 5i)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= (3 + 1) + (2 - 5)\,i = 4 - 3i" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">En el plano, sumar es encadenar las dos flechas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de 3 + 2i y 1 − 5i">
                    <ComplexPlane>
                      <ZPoint z={[3, 2]} name="3 + 2i" color={C.curve} vector />
                      <ZPoint z={[1, -5]} name="1 − 5i" color={C.secant} vector />
                      {beat >= 1 && <ZPoint z={[4, -3]} name="4 − 3i" color={C.point} vector />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · multiplicar">Producto: distributiva e i² = −1</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(2 − i)(1 + 2i)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="= 2 + 4i - i - 2i^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= 2 + 3i - 2(-1) = 4 + 3i" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">El −2i² se convierte en +2 y se suma a la parte real.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Producto de 2 − i por 1 + 2i">
                    <ComplexPlane>
                      <ZPoint z={[2, -1]} name="2 − i" color={C.curve} vector />
                      <ZPoint z={[1, 2]} name="1 + 2i" color={C.secant} vector dx={-8} />
                      {beat >= 1 && <ZPoint z={[4, 3]} name="4 + 3i" color={C.point} vector />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir">Conjugado y división</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(3 + i) / (1 − i)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="= \dfrac{(3 + i)(1 + i)}{(1 - i)(1 + i)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= \dfrac{3 + 3i + i + i^2}{1 + 1} = \dfrac{2 + 4i}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= 1 + 2i" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un complejo y su conjugado">
                    <ComplexPlane>
                      <ZPoint z={[1, -1]} name="1 − i" color={C.curve} vector />
                      {beat >= 0 && <ZPoint z={[1, 1]} name="1 + i (conjugado)" color={C.secant} vector />}
                      {beat >= 2 && <ZPoint z={[1, 2]} name="1 + 2i" color={C.point} dx={-8} />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const prod = mul(Z09, state.w);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">(1 + i) · w = 4</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra <strong>w</strong>. El punto verde es el producto <strong>(1 + i) · w</strong>: llévalo hasta el <strong>4</strong> del eje real.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: w con producto 4" data-notebook-interactive="true">
                  <ComplexPlane>
                    <ZPoint z={[4, 0]} color={C.muted} />
                    <ZPoint z={Z09} name="1 + i" color={C.curve} vector />
                    {Math.abs(prod[0]) <= 5 && Math.abs(prod[1]) <= 5 && <ZPoint z={prod} name={bin(prod)} color={C.tangent} dx={-8} dy={18} />}
                    <ZPoint z={state.w} name={`w = ${bin(state.w)}`} color={ink} vector />
                    <ZHandle z={state.w} label="Punto w" color={ink} onChange={(w) => setState(() => ({ w, checked: false }))} />
                  </ComplexPlane>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
