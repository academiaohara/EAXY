"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkAgujero } from "./polinomios";

export { checkAgujero };

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 4, -4, 5)), checked: s.checked === true };
};

const f = (x: number) => (x + 2) / x;

export default function B08FraccionesSimplificar() {
  const [state, setState] = useNotebookState("n4b-08", INITIAL, validate);
  const result = state.checked ? checkAgujero(state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cociente de polinomios",
      beats: 3,
      tutor: {
        say: ["Una fracción algebraica es un polinomio entre otro. Se simplifica dividiendo arriba y abajo por un factor común."],
        doubts: [{ id: "factor", label: "¿Qué es un factor?", message: "Algo que multiplica a todo lo demás: en 5x²(x − 3), los factores son 5, x² y (x − 3)." }],
      },
    },
    {
      title: "Primero, factorizar",
      beats: 3,
      tutor: {
        say: ["Si arriba o abajo hay sumas, se factoriza antes de tachar: solo se tachan factores, nunca sumandos."],
        doubts: [{ id: "herramientas", label: "¿Con qué factorizo?", message: "Factor común, identidades notables y Ruffini, como en los polinomios." }],
      },
    },
    {
      title: "Lo que se pierde al simplificar",
      beats: 3,
      tutor: {
        say: ["La fracción simplificada vale lo mismo, salvo donde se anulaba el factor tachado: allí la original no existe."],
        doubts: [{ id: "agujero", label: "¿Qué es el agujero?", message: "Un punto que le falta a la gráfica de la original: x = 2 da 0/0." }],
      },
    },
    {
      title: "Reto: encuentra el agujero",
      done: solved,
      tutor: {
        say: ["La curva es (x + 2)/x, la versión simplificada de (x² − 4)/(x² − 2x). Lleva el punto vacío al agujero de la original."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "¿Qué factor se ha tachado? Donde ese factor vale 0, la original es 0/0." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-08" title="Fracciones algebraicas: simplificar" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · fracciones algebraicas">Cociente de polinomios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Simplificar 15x² / [5x²(x − 3)].</p>
                  <Reveal at={0} beat={beat}>
                    <p>15 = 3 · 5. Arriba y abajo están los factores 5 y x².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{3 \cdot \cancel{5} \cdot \cancel{x^2}}{\cancel{5} \cdot \cancel{x^2} (x - 3)}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= \dfrac{3}{x - 3}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Factores comunes tachados">
                    {[
                      ["3", 140, 110, false],
                      ["5", 200, 110, true],
                      ["x²", 260, 110, true],
                      ["5", 140, 200, true],
                      ["x²", 200, 200, true],
                      ["(x − 3)", 290, 200, false],
                    ].map(([t, x, y, cross], i) => (
                      <g key={i}>
                        <text x={x as number} y={y as number} textAnchor="middle" fontSize={24} fontFamily="Georgia, serif" fill={C.ink}>
                          {t as string}
                        </text>
                        {cross && beat >= 1 && <line x1={(x as number) - 16} x2={(x as number) + 16} y1={(y as number) + 4} y2={(y as number) - 18} stroke={C.derivative} strokeWidth={3} />}
                      </g>
                    ))}
                    <line x1={110} x2={350} y1={150} y2={150} stroke={C.ink} strokeWidth={2} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · factorizar antes">Primero, factorizar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x² − 4) / (x² − 2x)</p>
                  <Reveal at={0} beat={beat}>
                    <p>Arriba, suma por diferencia; abajo, factor común:</p>
                    <Formula tex="\dfrac{(x + 2)(x - 2)}{x(x - 2)}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="= \dfrac{x + 2}{x}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">(x + 2)/x no es 2: la x de arriba es un sumando, no un factor, y no se tacha.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fracción factorizada con el factor común tachado">
                    <text x={240} y={120} textAnchor="middle" fontSize={26} fontFamily="Georgia, serif" fill={C.ink}>
                      (x + 2)<tspan fill={beat >= 1 ? C.derivative : C.ink}>(x − 2)</tspan>
                    </text>
                    <line x1={140} x2={340} y1={140} y2={140} stroke={C.ink} strokeWidth={2} />
                    <text x={240} y={180} textAnchor="middle" fontSize={26} fontFamily="Georgia, serif" fill={C.ink}>
                      x<tspan fill={beat >= 1 ? C.derivative : C.ink}>(x − 2)</tspan>
                    </text>
                    {beat >= 1 && (
                      <>
                        <line x1={262} x2={330} y1={112} y2={96} stroke={C.derivative} strokeWidth={3} />
                        <line x1={240} x2={308} y1={172} y2={156} stroke={C.derivative} strokeWidth={3} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · el dominio">Lo que se pierde al simplificar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x² − 1) / (x − 1) = x + 1, pero no en todos los puntos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Para x ≠ 1, las dos expresiones valen lo mismo: sus gráficas coinciden.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En x = 1, la original es 0/0: no existe. La simplificada vale 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">La gráfica de la original es la recta y = x + 1 con un agujero en (1, 2).</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de (x² − 1)/(x − 1) con un agujero en (1, 2)" xMin={-3} xMax={4} yMin={-2} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x + 1} color={C.curve} />
                        {beat >= 1 && <circle cx={plot.x(1)} cy={plot.y(2)} r={7} fill="#fffef7" stroke={C.derivative} strokeWidth={2.6} />}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Encuentra el agujero</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  (x² − 4)/(x² − 2x) se simplifica a (x + 2)/x, la curva dibujada. Arrastra el <strong>punto vacío</strong> por la curva hasta el punto que le falta a la fracción original.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: el agujero de la fracción original" xMin={-4} xMax={5} yMin={-4} yMax={6}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (Math.abs(x) < 0.05 ? NaN : f(x))} color={C.curve} />
                        {state.x === 0 && (
                          <text x={plot.x(0) + 10} y={plot.top + 16} fontSize={12} fill={C.derivative}>
                            en x = 0 no hay curva
                          </text>
                        )}
                        <circle cx={plot.x(state.x)} cy={plot.y(state.x === 0 ? 0 : f(state.x))} r={8} fill="#fffef7" stroke={ink} strokeWidth={2.6} />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.x)}
                        y={plot.y(state.x === 0 ? 0 : f(state.x))}
                        label="Punto vacío sobre la curva"
                        color={ink}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx) => setState(() => ({ x: Math.max(-4, Math.min(5, Math.round(plot.unx(mx)))), checked: false }))}
                      />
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
