"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { ComplexPlane, ZHandle, ZPoint, zx, zy } from "./complejos-dibujo";
import { Z10, bin, checkConjugadoOpuesto, type Z } from "./complejos";

export { checkConjugadoOpuesto };

type State = { c: Z; o: Z; checked: boolean };
const INITIAL: State = { c: [1, 1], o: [-1, -1], checked: false };
const zOf = (v: unknown, fb: Z): Z =>
  Array.isArray(v) && v.length === 2 ? [Math.round(num(v[0], fb[0], -5, 5)), Math.round(num(v[1], fb[1], -5, 5))] : fb;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { c: zOf(s.c, INITIAL.c), o: zOf(s.o, INITIAL.o), checked: s.checked === true };
};

export default function R10PlanoComplejo() {
  const [state, setState] = useNotebookState("n1b-10", INITIAL, validate);
  const result = state.checked ? checkConjugadoOpuesto(state.c, state.o) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cada complejo es un punto del plano",
      beats: 3,
      tutor: {
        say: ["a + bi es el punto (a, b), o la flecha que va del origen a ese punto. El eje horizontal es el real y el vertical, el imaginario."],
        doubts: [{ id: "afijo", label: "¿Qué es el afijo?", message: "El nombre del punto que representa al complejo." }],
      },
    },
    {
      title: "Conjugado y opuesto",
      beats: 3,
      tutor: {
        say: ["El conjugado cambia el signo de la parte imaginaria: simetría respecto al eje real. El opuesto cambia los dos signos: simetría respecto al origen."],
        doubts: [{ id: "nombre", label: "¿Cómo se escribe el conjugado?", message: "Con una raya encima: el conjugado de z es z̄." }],
      },
    },
    {
      title: "La suma es la suma de vectores",
      beats: 3,
      tutor: {
        say: ["Sumar dos complejos es poner una flecha a continuación de la otra: la suma es la diagonal del paralelogramo."],
        doubts: [{ id: "resta", label: "¿Y la resta?", message: "z − w = z + (−w): se suma el opuesto." }],
      },
    },
    {
      title: "Reto: conjugado y opuesto",
      done: solved,
      tutor: {
        say: ["Coloca el conjugado y el opuesto de −3 + 4i."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Conjugado: refleja en el eje horizontal. Opuesto: gira media vuelta alrededor del origen." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-10" title="El plano complejo" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · representar">Cada complejo es un punto del plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>2 + 3i es el punto (2, 3).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>−4 es real: está en el eje horizontal.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>−2i es imaginario puro: está en el eje vertical.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres complejos en el plano">
                    <ComplexPlane>
                      <ZPoint z={[2, 3]} name="2 + 3i" color={C.point} vector />
                      {beat >= 1 && <ZPoint z={[-4, 0]} name="−4" color={C.curve} />}
                      {beat >= 2 && <ZPoint z={[0, -2]} name="−2i" color={C.tangent} />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · simetrías">Conjugado y opuesto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">z = 2 + i</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\bar z = 2 - i" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="-z = -2 - i" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Conjugado: espejo en el eje real. Opuesto: media vuelta alrededor del origen.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="2 + i, su conjugado y su opuesto">
                    <ComplexPlane>
                      <ZPoint z={[2, 1]} name="z" color={C.point} vector />
                      {beat >= 0 && <ZPoint z={[2, -1]} name="z̄" color={C.secant} vector />}
                      {beat >= 1 && <ZPoint z={[-2, -1]} name="−z" color={C.curve} vector dx={-8} />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · paralelogramo">La suma es la suma de vectores</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(1 + 3i) + (3 − i)</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se dibuja la segunda flecha a continuación de la primera.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(1 + 3i) + (3 - i) = 4 + 2i" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">La suma es la diagonal del paralelogramo que forman las dos flechas.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de vectores en el plano complejo">
                    <ComplexPlane>
                      <ZPoint z={[1, 3]} name="1 + 3i" color={C.curve} vector dx={-8} />
                      <ZPoint z={[3, -1]} name="3 − i" color={C.secant} vector />
                      {beat >= 0 && (
                        <g pointerEvents="none">
                          <line x1={zx(1)} y1={zy(3)} x2={zx(4)} y2={zy(2)} stroke={C.secant} strokeDasharray="5 4" strokeWidth={1.6} />
                          <line x1={zx(3)} y1={zy(-1)} x2={zx(4)} y2={zy(2)} stroke={C.curve} strokeDasharray="5 4" strokeWidth={1.6} />
                        </g>
                      )}
                      {beat >= 1 && <ZPoint z={[4, 2]} name="4 + 2i" color={C.point} vector />}
                    </ComplexPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Conjugado y opuesto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  z = −3 + 4i. Arrastra los puntos hasta su <strong>conjugado</strong> (azul) y su <strong>opuesto</strong> (verde).
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: conjugado y opuesto de −3 + 4i" data-notebook-interactive="true">
                  <ComplexPlane>
                    <ZPoint z={Z10} name="z = −3 + 4i" color={ink} vector />
                    <ZPoint z={state.c} name={bin(state.c)} color={C.curve} dy={18} />
                    <ZPoint z={state.o} name={bin(state.o)} color={C.tangent} dy={18} />
                    <ZHandle z={state.c} label="Conjugado" color={C.curve} onChange={(c) => setState((s) => ({ ...s, c, checked: false }))} />
                    <ZHandle z={state.o} label="Opuesto" color={C.tangent} onChange={(o) => setState((s) => ({ ...s, o, checked: false }))} />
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
