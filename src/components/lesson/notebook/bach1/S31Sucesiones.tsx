"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { SEQ31, checkTerminoGeneral, es } from "./sucesiones";

export { checkTerminoGeneral };

type State = { b: number; v5: number; checked: boolean };
const INITIAL: State = { b: 0, v5: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { b: Math.round(num(s.b, 0, -4, 15)), v5: Math.round(num(s.v5, 5, -4, 15)), checked: s.checked === true };
};

const FIB = [1, 1, 2, 3, 5, 8];

export default function S31Sucesiones() {
  const [state, setState] = useNotebookState("n1b-31", INITIAL, validate);
  const m = (state.v5 - state.b) / 5;
  const result = state.checked ? checkTerminoGeneral(m, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Una lista ordenada de números",
      beats: 3,
      tutor: {
        say: ["Una sucesión asigna a cada número natural n un término aₙ. Lo importante es el orden."],
        doubts: [{ id: "grafica", label: "¿Se puede dibujar?", message: "Sí: como puntos sueltos (n, aₙ). No se unen, porque entre n = 1 y n = 2 no hay términos." }],
      },
    },
    {
      title: "Tres formas de darla",
      beats: 3,
      tutor: {
        say: ["Se puede dar enumerando sus primeros términos, con un término general aₙ o con una ley de recurrencia."],
        doubts: [{ id: "lejano", label: "¿Cuál conviene para a₁₀₀?", message: "El término general: se sustituye n = 100 sin calcular los 99 anteriores." }],
      },
    },
    {
      title: "Una recurrencia",
      beats: 3,
      tutor: {
        say: ["En una recurrencia cada término se calcula a partir de los anteriores."],
        doubts: [{ id: "fibonacci", label: "¿Qué es la de Fibonacci?", message: "a₁ = a₂ = 1 y cada término es la suma de los dos anteriores." }],
      },
    },
    {
      title: "Reto: el término general",
      done: solved,
      tutor: {
        say: ["Los puntos son 3, 5, 7, 9. Mueve la recta aₙ = m·n + b hasta que pase por todos: esa es la fórmula del término general."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cada término sube 2: esa es la pendiente. ¿Dónde tendría que estar a₀?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-31" title="Sucesiones: definición y formas de darlas" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page <= 1)
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · qué es" : "Explicar · cómo se da"}>{page === 0 ? "Una lista ordenada de números" : "Tres formas de darla"}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 ? (
                    <>
                      <p className="nb-lead">1, 4, 7, 10, 13, …</p>
                      <Reveal at={0} beat={beat}>
                        <p>a₁ = 1, a₂ = 4, a₃ = 7…</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Se dibuja como puntos (n, aₙ).</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Los puntos no se unen: n solo toma valores naturales.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Enumerando: 1, 4, 7, 10, …</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="a_n = 3n - 2 \;\Rightarrow\; a_{100} = 298" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="a_1 = 1,\quad a_{n+1} = a_n + 3" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <CartesianPlane label="Puntos de la sucesión 3n − 2" xMin={0} xMax={7} yMin={0} yMax={16}>
                    {(plot) => (
                      <g pointerEvents="none">
                        {[1, 2, 3, 4, 5].map((n) => (page === 1 || beat >= 1 || n <= 2 ? <circle key={n} cx={plot.x(n)} cy={plot.y(3 * n - 2)} r={6} fill={C.point} /> : null))}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · recurrencia">Una recurrencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="a_1 = a_2 = 1,\quad a_{n+2} = a_{n+1} + a_n" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1, 1, 2, 3, 5, 8, 13, …</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Para saber a₂₀ hay que calcular todos los anteriores.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Términos de Fibonacci como barras">
                    {FIB.map((v, i) => (
                      <g key={i} opacity={beat >= 1 || i < 2 ? 1 : 0.2}>
                        <rect x={60 + i * 62} y={270 - v * 26} width={44} height={v * 26} rx={4} fill={`${C.curve}33`} stroke={C.curve} />
                        <text x={82 + i * 62} y={262 - v * 26} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.curve}>
                          {v}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.secant;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El término general</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Los puntos son la sucesión 3, 5, 7, 9, … Arrastra los dos puntos de la recta hasta que pase por <strong>todos</strong>.
                </p>
                <p>
                  aₙ = {es(m)}n {state.b < 0 ? "−" : "+"} {es(Math.abs(state.b))}
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div data-notebook-interactive="true">
                <CartesianPlane label="Reto: recta por los términos 3, 5, 7, 9" xMin={0} xMax={7} yMin={-4} yMax={16}>
                  {(plot) => {
                    const unit = Math.abs(plot.y(1) - plot.y(0));
                    return (
                      <>
                        <g pointerEvents="none">
                          <Curve plot={plot} f={(n) => m * n + state.b} color={ink} width={2} />
                          {SEQ31.map((v, i) => (
                            <circle key={i} cx={plot.x(i + 1)} cy={plot.y(v)} r={6} fill={C.point} />
                          ))}
                        </g>
                        <DraggablePoint
                          x={plot.x(0)}
                          y={plot.y(state.b)}
                          label="Recta en n = 0"
                          color={ink}
                          step={unit}
                          onMove={(_, my) => setState((s) => ({ ...s, b: Math.max(-4, Math.min(15, Math.round(plot.uny(my)))), checked: false }))}
                        />
                        <DraggablePoint
                          x={plot.x(5)}
                          y={plot.y(state.v5)}
                          label="Recta en n = 5"
                          color={ink}
                          step={unit}
                          onMove={(_, my) => setState((s) => ({ ...s, v5: Math.max(-4, Math.min(15, Math.round(plot.uny(my)))), checked: false }))}
                        />
                      </>
                    );
                  }}
                </CartesianPlane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
