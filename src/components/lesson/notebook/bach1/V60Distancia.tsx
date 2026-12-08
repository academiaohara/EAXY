"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Dot, LineEq, StepHandle, VecPlane } from "./vec-dibujo";
import { zx, zy } from "./complejos-dibujo";
import { P60, checkPie, type V } from "./geo1b";

export { checkPie };

type State = { t: number; checked: boolean };
const INITIAL: State = { t: -2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { t: Math.round(num(s.t, -2, -4, 4)), checked: s.checked === true };
};

export default function V60Distancia() {
  const [state, setState] = useNotebookState("n1b-60", INITIAL, validate);
  const result = state.checked ? checkPie(state.t) : null;
  const solved = result?.ok === true;
  const ink = solved ? C.tangent : C.point;
  const H: V = [state.t, 1 - state.t];

  const pages: NotebookPage[] = [
    {
      title: "Ángulo entre dos rectas",
      beats: 3,
      tutor: {
        say: ["El ángulo entre dos rectas es el de sus vectores directores. Se toma el agudo, con valor absoluto en el producto escalar."],
        doubts: [{ id: "agudo", label: "¿Por qué el agudo?", message: "Dos rectas forman dos ángulos suplementarios; por convenio se da el menor." }],
      },
    },
    {
      title: "Distancia de un punto a una recta",
      beats: 3,
      tutor: {
        say: ["La distancia de P a la recta es la longitud del segmento perpendicular desde P: es el camino más corto."],
        doubts: [{ id: "por-que", label: "¿Por qué la perpendicular?", message: "Cualquier otro segmento es la hipotenusa de un triángulo rectángulo: más largo." }],
      },
    },
    {
      title: "La fórmula",
      beats: 3,
      tutor: {
        say: ["d(P, r) = |Ax₀ + By₀ + C| / √(A² + B²), con r: Ax + By + C = 0 y P(x₀, y₀)."],
        doubts: [{ id: "valor", label: "¿Por qué valor absoluto?", message: "Una distancia no puede ser negativa." }],
      },
    },
    {
      title: "Reto: el punto más cercano",
      done: solved,
      tutor: {
        say: ["Desliza H por la recta x + y = 1 hasta el punto más cercano a P(3, 2)."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "PH tiene que ser perpendicular a la recta: paralelo a su vector normal (1, 1)." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-60" title="Ángulos y distancias" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · ángulo", "Explicar · distancia", "Explicar · fórmula"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <p className="nb-lead">y = 0 e y = x</p>
                      <Reveal at={0} beat={beat}>
                        <p>Directores: (1, 0) y (1, 1).</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\cos\alpha = \dfrac{|1|}{1 \cdot \sqrt2} = \dfrac{\sqrt2}{2}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\alpha = 45^\circ" />
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <p className="nb-lead">P(0, 4) y la recta y = 1</p>
                      <Reveal at={0} beat={beat}>
                        <p>La perpendicular desde P cae en (0, 1).</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>d = 3. Cualquier otro punto de la recta está más lejos.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Ese punto se llama pie de la perpendicular.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <p className="nb-lead">P(4, 3) y 3x + 4y − 4 = 0</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="d = \dfrac{|3 \cdot 4 + 4 \cdot 3 - 4|}{\sqrt{9 + 16}}" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="d = \dfrac{20}{5} = 4" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Si d = 0, el punto está en la recta.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ángulo y distancia en el plano">
                    <VecPlane xy>
                      {page === 0 && (
                        <>
                          <LineEq a={0} b={1} c={0} color={C.curve} width={3} />
                          <LineEq a={1} b={-1} c={0} color={C.secant} />
                        </>
                      )}
                      {page === 1 && (
                        <>
                          <LineEq a={0} b={1} c={1} color={C.curve} />
                          <Dot z={[0, 4]} name="P" color={C.ink} />
                          {beat >= 0 && <line x1={zx(0)} y1={zy(4)} x2={zx(0)} y2={zy(1)} stroke={C.point} strokeWidth={3} pointerEvents="none" />}
                          {beat >= 1 && <line x1={zx(0)} y1={zy(4)} x2={zx(3)} y2={zy(1)} stroke={C.muted} strokeDasharray="5 4" pointerEvents="none" />}
                        </>
                      )}
                      {page === 2 && (
                        <>
                          <LineEq a={3} b={4} c={4} color={C.curve} />
                          <Dot z={[4, 3]} name="P" color={C.ink} />
                          {beat >= 1 && <line x1={zx(4)} y1={zy(3)} x2={zx(1.6)} y2={zy(-0.2)} stroke={C.point} strokeWidth={3} pointerEvents="none" />}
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
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El punto más cercano</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Desliza <strong>H</strong> por la recta x + y = 1 hasta el punto <strong>más cercano</strong> a P(3, 2).
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: pie de la perpendicular" data-notebook-interactive="true">
                  <VecPlane xy>
                    <LineEq a={1} b={1} c={1} color={C.curve} name="x + y = 1" />
                    <line x1={zx(P60[0])} y1={zy(P60[1])} x2={zx(H[0])} y2={zy(H[1])} stroke={ink} strokeWidth={2.4} pointerEvents="none" />
                    <Dot z={P60} name="P" color={C.ink} />
                    <Dot z={H} name="H" color={ink} dx={-8} />
                    <StepHandle base={[0, 1]} dir={[1, -1]} k={state.t} min={-4} max={4} label="Punto H de la recta" color={ink} onChange={(t) => setState(() => ({ t, checked: false }))} />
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
