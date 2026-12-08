"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { RuffiniTable } from "./RuffiniTable";
import { checkFactores, es, evalPoly, P07 } from "./polinomios";

export { checkFactores };

type State = { r: number[]; checked: boolean };
const INITIAL: State = { r: [-1, 0, 4], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = Array.isArray(s.r) && s.r.length === 3 ? s.r.map((v) => Math.round(num(v, 0, -3, 5))) : INITIAL.r;
  return { r, checked: s.checked === true };
};

const factor = (r: number) => (r === 0 ? "x" : `(x ${r > 0 ? "−" : "+"} ${es(Math.abs(r))})`);

export default function B07Factorizacion() {
  const [state, setState] = useNotebookState("n4b-07", INITIAL, validate);
  const result = state.checked ? checkFactores(state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cómo se factoriza",
      beats: 3,
      tutor: {
        say: ["Factorizar es escribir el polinomio como producto de polinomios del menor grado posible."],
        doubts: [{ id: "orden", label: "¿Por dónde empiezo?", message: "Factor común, después identidades notables y, si no basta, Ruffini." }],
      },
    },
    {
      title: "Factorizar con Ruffini",
      beats: 3,
      tutor: {
        say: ["Cada raíz a da un factor x − a. Se divide y se sigue buscando raíces en el cociente."],
        doubts: [{ id: "parar", label: "¿Cuándo paro?", message: "Cuando el cociente es de grado 1, o de grado 2 sin raíces reales." }],
      },
    },
    {
      title: "Con coeficiente principal",
      beats: 3,
      tutor: {
        say: ["Si el primer coeficiente no es 1, hay que conservarlo: 2x² − x − 1 = 2(x − 1)(x + 1/2)."],
        doubts: [{ id: "fracciones", label: "¿Puedo quitar la fracción?", message: "Sí: 2(x + 1/2) = 2x + 1, así que 2x² − x − 1 = (x − 1)(2x + 1)." }],
      },
    },
    {
      title: "Reto: factoriza con las raíces",
      done: solved,
      tutor: {
        say: ["Arrastra las tres raíces por el eje X hasta que (x − r₁)(x − r₂)(x − r₃) sea el polinomio azul."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Las raíces enteras son divisores de 6. La curva morada coincide con la azul cuando aciertas las tres." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-07" title="Factorización de polinomios" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · el orden">Cómo se factoriza</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2x³ − 8x</p>
                  <Reveal at={0} beat={beat}>
                    <p>1. Factor común: 2x.</p>
                    <Formula tex="2x^3 - 8x = 2x(x^2 - 4)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>2. Identidad notable: x² − 4 es suma por diferencia.</p>
                    <Formula tex="2x(x + 2)(x - 2)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Cada factor de grado 1 es una raíz: 0, −2 y 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de 2x³ − 8x con sus raíces" xMin={-3} xMax={3} yMin={-8} yMax={8}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 2 * x ** 3 - 8 * x} color={C.curve} />
                        {beat >= 2 &&
                          [-2, 0, 2].map((r) => <circle key={r} cx={plot.x(r)} cy={plot.y(0)} r={6} fill={C.tangent} />)}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · Ruffini repetido">Factorizar con Ruffini</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x³ − x² − 4x + 4</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se prueban divisores de 4: con a = 1 el resto es 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x^3 - x^2 - 4x + 4 = (x - 1)(x^2 - 4)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= (x - 1)(x + 2)(x - 2)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ruffini de x³ − x² − 4x + 4 con a = 1">
                    <RuffiniTable c={[1, -1, -4, 4]} a={1} y={90} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · coeficiente principal">Con coeficiente principal</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2x² − x − 1</p>
                  <Reveal at={0} beat={beat}>
                    <p>Sus raíces son 1 y −1/2 (fórmula de segundo grado).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="2x^2 - x - 1 = 2(x - 1)\left(x + \tfrac{1}{2}\right)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= (x - 1)(2x + 1)" />
                    <Note tone="red">Error frecuente: escribir (x − 1)(x + 1/2) y olvidar el 2. Esa expresión vale la mitad.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="2x² − x − 1 frente a (x − 1)(x + 1/2)" xMin={-2} xMax={2.5} yMin={-2} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => 2 * x * x - x - 1} color={C.curve} />
                        {beat >= 2 && <Curve plot={plot} f={(x) => (x - 1) * (x + 0.5)} color={C.derivative} />}
                        {[1, -0.5].map((r) => (
                          <circle key={r} cx={plot.x(r)} cy={plot.y(0)} r={5} fill={C.tangent} />
                        ))}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const prod = (x: number) => state.r.reduce((acc, r) => acc * (x - r), 1);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Factoriza con las raíces</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La curva azul es P(x) = x³ − 6x² + 11x − 6. Arrastra r₁, r₂ y r₃ por el eje hasta que la curva morada {state.r.map(factor).join("")} coincida con ella.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: P(x) como producto de tres factores" xMin={-3} xMax={5} yMin={-6} yMax={6}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => evalPoly(P07, x)} color={C.curve} width={4} />
                        <Curve plot={plot} f={prod} color={ink} width={2.2} />
                      </g>
                      {state.r.map((r, i) => (
                        <g key={i}>
                          <text x={plot.x(r)} y={plot.y(0) + 26 + i * 14} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink} pointerEvents="none">
                            r{["₁", "₂", "₃"][i]}
                          </text>
                          <DraggablePoint
                            x={plot.x(r)}
                            y={plot.y(0)}
                            label={`Raíz r${i + 1}`}
                            color={ink}
                            step={Math.abs(plot.x(1) - plot.x(0))}
                            onMove={(mx) => setState((s) => ({ r: s.r.map((v, k) => (k === i ? Math.max(-3, Math.min(5, Math.round(plot.unx(mx)))) : v)), checked: false }))}
                          />
                        </g>
                      ))}
                    </>
                  )}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
