"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, GridHandle, Plane, PText } from "./analitica-dibujo";
import { checkCombinacion, V91, type V } from "./analitica";

export { checkCombinacion };

type State = { w: V; checked: boolean };
const INITIAL: State = { w: [2, 1], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const w = Array.isArray(s.w) ? s.w : INITIAL.w;
  return { w: [Math.round(num(w[0], 2, -3, 10)), Math.round(num(w[1], 1, -1, 6))], checked: s.checked === true };
};

const add = (p: V, q: V): V => [p[0] + q[0], p[1] + q[1]];

export default function A91AnaliticaOperaciones() {
  const [state, setState] = useNotebookState("n4a-91", INITIAL, validate);
  const result = state.checked ? checkCombinacion(state.w) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Producto por un número",
      beats: 3,
      tutor: {
        say: ["Multiplicar un vector por k multiplica sus dos coordenadas por k: se estira, se encoge o se da la vuelta."],
        doubts: [{ id: "negativo", label: "¿Qué hace un k negativo?", message: "Cambia el sentido. (−1) · v es el opuesto de v." }],
      },
    },
    {
      title: "Suma: uno a continuación del otro",
      beats: 3,
      tutor: {
        say: ["Para sumar, se pone v donde acaba u. La suma va del principio de u al final de v."],
        doubts: [{ id: "orden", label: "¿Importa el orden?", message: "No: u + v = v + u. Los dos caminos forman un paralelogramo y llegan al mismo punto." }],
      },
    },
    {
      title: "Resta",
      beats: 3,
      tutor: {
        say: ["Restar v es sumar su opuesto: u − v = u + (−v)."],
        doubts: [{ id: "coord", label: "¿Y con coordenadas?", message: "Se resta coordenada a coordenada: (4, 1) − (1, 3) = (3, −2)." }],
      },
    },
    {
      title: "Reto: u + 2v",
      done: solved,
      tutor: {
        say: ["Arrastra el extremo W para que el vector que sale de P sea u + 2v."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Dibuja u desde P y, a continuación, v dos veces." }],
      },
    },
  ];

  const u: V = [3, 1];
  const v: V = [1, 2];

  return (
    <Notebook lessonId="n4a-91" title="Operaciones con vectores" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · k · v">Producto por un número</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con v = (2, 1):</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="2\vec{v} = (4, 2)" />
                    <p>El doble de largo, misma dirección y sentido.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="-\vec{v} = (-2, -1)" />
                    <p>Misma longitud y sentido contrario.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">|k · v| = |k| · |v|. El vector k · v siempre es paralelo a v.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="El vector v, 2v y −v">
                    {(plot) => (
                      <>
                        <Arrow plot={plot} from={[0, 3]} to={[2, 4]} color={C.curve} />
                        <PText plot={plot} at={[1, 3.5]} dy={-12} text="v" color={C.curve} size={16} />
                        {beat >= 0 && (
                          <>
                            <Arrow plot={plot} from={[3, 1]} to={[7, 3]} color={C.point} />
                            <PText plot={plot} at={[5, 2]} dy={-12} text="2v" color={C.point} size={16} />
                          </>
                        )}
                        {beat >= 1 && (
                          <>
                            <Arrow plot={plot} from={[0, 1]} to={[-2, 0]} color={C.derivative} />
                            <PText plot={plot} at={[-1, 0.5]} dy={-12} text="−v" color={C.derivative} size={16} />
                          </>
                        )}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 1) {
          const O: V = [0, 0];
          return (
            <>
              <PageHeading eyebrow="Explicar · u + v">Suma: uno a continuación del otro</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con u = (3, 1) y v = (1, 2):</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se dibuja v empezando donde acaba u.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La suma va del origen de u al extremo de v:</p>
                    <Formula tex="\vec{u} + \vec{v} = (3 + 1,\ 1 + 2) = (4, 3)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Por el otro camino (primero v, luego u) se llega al mismo punto: se forma un paralelogramo.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Suma de u y v">
                    {(plot) => (
                      <>
                        <Arrow plot={plot} from={O} to={u} color={C.curve} />
                        <PText plot={plot} at={[1.5, 0.5]} dy={18} text="u" color={C.curve} size={16} />
                        {beat >= 0 && (
                          <>
                            <Arrow plot={plot} from={u} to={add(u, v)} color={C.secant} />
                            <PText plot={plot} at={[3.5, 2]} dx={10} anchor="start" text="v" color={C.secant} size={16} />
                          </>
                        )}
                        {beat >= 1 && (
                          <>
                            <Arrow plot={plot} from={O} to={add(u, v)} color={C.point} width={3} />
                            <PText plot={plot} at={[2, 1.5]} dx={-10} dy={-6} anchor="end" text="u + v" color={C.point} size={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Arrow plot={plot} from={O} to={v} color={C.secant} dashed />
                            <Arrow plot={plot} from={v} to={add(u, v)} color={C.curve} dashed />
                          </>
                        )}
                        <Dot plot={plot} p={O} />
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const O: V = [2, 2];
          const a: V = [4, 1];
          const b: V = [1, 3];
          return (
            <>
              <PageHeading eyebrow="Explicar · u − v">Resta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con u = (4, 1) y v = (1, 3), restar v es sumar −v:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="-\vec{v} = (-1, -3)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\vec{u} - \vec{v} = (4 - 1,\ 1 - 3) = (3, -2)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">u − v es la flecha que va del extremo de v al extremo de u, si los dos salen del mismo punto.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Resta de u y v">
                    {(plot) => (
                      <>
                        <Arrow plot={plot} from={O} to={add(O, a)} color={C.curve} />
                        <PText plot={plot} at={[4, 2.5]} dy={18} text="u" color={C.curve} size={16} />
                        <Arrow plot={plot} from={O} to={add(O, b)} color={C.secant} />
                        <PText plot={plot} at={[2.5, 3.5]} dx={-8} anchor="end" text="v" color={C.secant} size={16} />
                        {beat >= 0 && (
                          <>
                            <Arrow plot={plot} from={add(O, a)} to={add(add(O, a), [-1, -3])} color={C.derivative} dashed />
                            <PText plot={plot} at={[5.5, 1.5]} dx={10} anchor="start" text="−v" color={C.derivative} />
                          </>
                        )}
                        {beat >= 1 && <Arrow plot={plot} from={O} to={add(O, [3, -2])} color={C.point} width={3} />}
                        {beat >= 1 && <PText plot={plot} at={[3.5, 1]} dx={-10} dy={10} anchor="end" text="u − v" color={C.point} size={15} />}
                        {beat >= 2 && <Arrow plot={plot} from={add(O, b)} to={add(O, a)} color={C.point} dashed />}
                        <Dot plot={plot} p={O} />
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        const ink = solved ? C.tangent : C.point;
        const P = V91.P;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">u + 2v</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Con u = (3, 1) y v = (1, 2), arrastra W para que el vector <strong>PW</strong> sea <strong>u + 2v</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Plane label="Reto: construir u + 2v desde P">
                  {(plot) => (
                    <>
                      <Arrow plot={plot} from={[6, 4]} to={add([6, 4], V91.u)} color={C.curve} />
                      <PText plot={plot} at={[7.5, 4.5]} dy={-10} text="u" color={C.curve} size={16} />
                      <Arrow plot={plot} from={[7, 0]} to={add([7, 0], V91.v)} color={C.secant} />
                      <PText plot={plot} at={[7.5, 1]} dx={10} anchor="start" text="v" color={C.secant} size={16} />
                      <Arrow plot={plot} from={P} to={state.w} color={ink} width={3} />
                      <Dot plot={plot} p={P} name="P" dx={-10} dy={-6} />
                      <PText plot={plot} at={state.w} dx={12} dy={-8} anchor="start" text="W" color={ink} />
                      <GridHandle plot={plot} p={state.w} label="Extremo W" color={ink} onChange={(w) => setState((s) => ({ ...s, w, checked: false }))} />
                    </>
                  )}
                </Plane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
