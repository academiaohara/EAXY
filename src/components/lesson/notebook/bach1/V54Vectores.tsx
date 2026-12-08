"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, GridPoint, VecPlane } from "./vec-dibujo";
import { PAR54, checkParalelogramo, pt, type V } from "./geo1b";

export { checkParalelogramo };

type State = { D: V; checked: boolean };
const INITIAL: State = { D: [0, 0], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const D: V = Array.isArray(s.D) ? [Math.round(num(s.D[0], 0, -5, 5)), Math.round(num(s.D[1], 0, -5, 5))] : INITIAL.D;
  return { D, checked: s.checked === true };
};

export default function V54Vectores() {
  const [state, setState] = useNotebookState("n1b-54", INITIAL, validate);
  const result = state.checked ? checkParalelogramo(state.D) : null;
  const solved = result?.ok === true;
  const { A, B, C: Cv } = PAR54;

  const pages: NotebookPage[] = [
    {
      title: "Un vector une dos puntos",
      beats: 3,
      tutor: {
        say: ["El vector AB va de A a B. Sus coordenadas son las de B menos las de A."],
        doubts: [{ id: "iguales", label: "¿Cuándo son iguales dos vectores?", message: "Cuando tienen las mismas coordenadas: mismo módulo, dirección y sentido, estén donde estén." }],
      },
    },
    {
      title: "Módulo y distancia",
      beats: 3,
      tutor: {
        say: ["El módulo de un vector es su longitud, por Pitágoras. La distancia entre A y B es el módulo de AB."],
        doubts: [{ id: "signo", label: "¿Y si una coordenada es negativa?", message: "Se eleva al cuadrado: el signo no importa." }],
      },
    },
    {
      title: "Punto medio y simétrico",
      beats: 3,
      tutor: {
        say: ["El punto medio de AB es la media de sus coordenadas. El simétrico de A respecto a M es A' = 2M − A."],
        doubts: [{ id: "por-que", label: "¿Por qué 2M − A?", message: "M es el punto medio de A y A': M = (A + A')/2." }],
      },
    },
    {
      title: "Reto: el cuarto vértice",
      done: solved,
      tutor: {
        say: ["Coloca D para que ABCD sea un paralelogramo: el vector AB tiene que ser igual al vector DC."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Desde C, recorre AB hacia atrás." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-54" title="Puntos y vectores en el plano" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · vector", "Explicar · módulo", "Explicar · punto medio"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">A(−2, −3) y B(1, 1)</p>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\overrightarrow{AB} = (1 - (-2),\; 1 - (-3)) = (3, 4)" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Se avanza 3 en horizontal y 4 en vertical.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">BA = (−3, −4): mismo módulo y dirección, sentido contrario.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="|\overrightarrow{AB}| = \sqrt{3^2 + 4^2} = 5" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="d(A, B) = 5" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" />
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="M = \left(\tfrac{-2 + 1}{2}, \tfrac{-3 + 1}{2}\right) = (-0{,}5;\; -1)" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Simétrico de A respecto a B:</p>
                        <Formula tex="A' = 2B - A = (4, 5)" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">B queda en medio de A y A&apos;.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Vector de A a B">
                    <VecPlane xy>
                      <Arrow from={[-2, -3]} to={[1, 1]} color={C.point} name="AB" />
                      <Dot z={[-2, -3]} name="A" color={C.ink} />
                      <Dot z={[1, 1]} name="B" color={C.ink} />
                      {page === 2 && <Dot z={[-0.5, -1]} name="M" color={C.secant} />}
                      {page === 2 && beat >= 1 && <Dot z={[4, 5]} name="A'" color={C.secant} />}
                    </VecPlane>
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El cuarto vértice</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  A{pt(A)}, B{pt(B)} y C{pt(Cv)}. Arrastra <strong>D</strong> para que ABCD sea un <strong>paralelogramo</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cuarto vértice del paralelogramo" data-notebook-interactive="true">
                  <VecPlane xy>
                    <Arrow from={A} to={B} color={C.curve} name="AB" />
                    <Arrow from={state.D} to={Cv} color={ink} name="DC" dashed />
                    <Dot z={A} name="A" color={C.ink} />
                    <Dot z={B} name="B" color={C.ink} />
                    <Dot z={Cv} name="C" color={C.ink} />
                    <Dot z={state.D} name="D" color={ink} dx={-8} />
                    <GridPoint z={state.D} label="Vértice D" color={ink} onChange={(D) => setState(() => ({ D, checked: false }))} />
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
