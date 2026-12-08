"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Line, Tag } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

const X_MIN = -1;
const X_MAX = 5;
const Y_MIN = -1;
const Y_MAX = 6;

type State = { x: number; y: number; checked: boolean };
const INITIAL: State = { x: 0, y: 0, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    x: Math.round(num(s.x, INITIAL.x, X_MIN, X_MAX)),
    y: Math.round(num(s.y, INITIAL.y, Y_MIN, Y_MAX)),
    checked: s.checked === true,
  };
};

/**
 * Validador puro del reto de A50:
 * Situar P(x, y) en la intersección de 2x + y = 5 y x + y = 4 → P(1, 3).
 */
export function checkSystemIntersection4Eso(x: number, y: number) {
  const eq1 = 2 * x + y;
  const eq2 = x + y;
  const ok1 = Math.abs(eq1 - 5) < 1e-9;
  const ok2 = Math.abs(eq2 - 4) < 1e-9;

  if (!ok1 && !ok2) {
    return {
      ok: false,
      message: `En P(${es(x)}, ${es(y)}), 2 · (${es(x)}) + (${es(y)}) = ${es(eq1)} ≠ 5 y (${es(x)}) + (${es(y)}) = ${es(eq2)} ≠ 4. Busca el cruce de ambas rectas.`,
    };
  }
  if (!ok1) {
    return {
      ok: false,
      message: `P(${es(x)}, ${es(y)}) cumple x + y = 4, pero 2 · (${es(x)}) + (${es(y)}) = ${es(eq1)} ≠ 5. Sigue la recta naranja hasta cortar a la azul.`,
    };
  }
  if (!ok2) {
    return {
      ok: false,
      message: `P(${es(x)}, ${es(y)}) cumple 2x + y = 5, pero (${es(x)}) + (${es(y)}) = ${es(eq2)} ≠ 4. Sigue la recta azul hasta cortar a la naranja.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: P(1, 3) verifica 2 · 1 + 3 = 5 y 1 + 3 = 4 a la vez.",
  };
}

export default function A50SistemasGrafica() {
  const [state, setState] = useNotebookState("n4a-50", INITIAL, validate);
  const result = state.checked ? checkSystemIntersection4Eso(state.x, state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Soluciones comunes y punto de corte",
      beats: 3,
      tutor: {
        say: ["Un sistema busca los pares (x, y) que verifican las dos ecuaciones a la vez: el punto de corte de sus rectas."],
        doubts: [
          {
            id: "dos",
            label: "¿Por qué no basta con cumplir una ecuación?",
            message: "Porque cada punto de una recta solo resuelve esa ecuación; únicamente el cruce pertenece a las dos.",
          },
        ],
      },
    },
    {
      title: "Sistemas incompatibles e indeterminados",
      beats: 3,
      tutor: {
        say: ["Dos rectas en el plano pueden cortarse, ser paralelas (0 soluciones) o coincidir (infinitas soluciones)."],
        doubts: [
          {
            id: "contradiccion",
            label: "¿Cómo sé si son paralelas sin dibujar?",
            message: "Si 2x + y = 5, su doble ha de valer 10. Si la segunda dice 4x + 2y = 8, se contradicen: son paralelas.",
          },
        ],
      },
    },
    {
      title: "Clasificar comparando coeficientes",
      beats: 3,
      tutor: {
        say: ["Comparando los cocientes entre los coeficientes de x, de y y el término independiente distingues los tres casos."],
        doubts: [
          {
            id: "ejemplo-corte",
            label: "¿Cómo se resuelve −x + y = 2 y 3x + y = 2?",
            message: "Restando ecuaciones se anula la y: 4x = 0 ⇒ x = 0, luego y = 2. Se cortan en (0, 2).",
          },
        ],
      },
    },
    {
      title: "Reto: el punto de corte",
      done: solved,
      tutor: {
        say: ["Arrastra el punto P hasta el corte de las rectas 2x + y = 5 y x + y = 4."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Si restas (2x + y) − (x + y) = 5 − 4 sale x = 1; con x + y = 4 queda y = 3.",
          },
        ],
      },
    },
  ];

  const pCol = solved ? C.tangent : C.point;

  return (
    <Notebook
      lessonId="n4a-50"
      title="Sistemas de ecuaciones lineales"
      level="4.º de ESO A"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar · interpretación gráfica">Soluciones comunes y punto de corte</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>sistema</strong> busca los pares <strong>(x, y)</strong> que verifican{" "}
                    <strong>las dos ecuaciones a la vez</strong>:
                  </p>
                  <Formula tex="\begin{cases} 2x + y = 5 \\ x + y = 4 \end{cases}" />
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <span style={{ color: INK.red }}>(2, 1)</span> está en 2x + y = 5, pero no en x + y = 4 (2 + 1 = 3 ≠ 4).
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">
                      Las rectas se cortan en <strong>(1, 3)</strong>: 2 · 1 + 3 = 5 ✓ y 1 + 3 = 4 ✓. Es la{" "}
                      <strong>única solución</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Punto de corte de 2x + y = 5 y x + y = 4" xMin={-1} xMax={5} yMin={-1} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 5]} slope={-2} color={C.curve} />
                        <Tag plot={plot} x={0.2} y={4.6} text="2x + y = 5" color={C.curve} side={1} dy={-8} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 4]} slope={-1} color={C.secant} />
                            <Tag plot={plot} x={3} y={1} text="x + y = 4" color={C.secant} side={1} dy={-8} />
                            <circle cx={plot.x(2)} cy={plot.y(1)} r={5} fill={INK.red} />
                            <Tag plot={plot} x={2} y={1} text="(2, 1) ✗" color={INK.red} side={-1} dy={16} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <line x1={plot.x(1)} y1={plot.y(3)} x2={plot.x(1)} y2={plot.y(0)} stroke={C.tangent} strokeDasharray="4 4" />
                            <line x1={plot.x(0)} y1={plot.y(3)} x2={plot.x(1)} y2={plot.y(3)} stroke={C.tangent} strokeDasharray="4 4" />
                            <circle cx={plot.x(1)} cy={plot.y(3)} r={6} fill={C.tangent} />
                            <Tag plot={plot} x={1} y={3} text="(1, 3) ✓" color={C.tangent} side={1} dy={-10} />
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar · paralelas y coincidentes">Sistemas incompatibles e indeterminados</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Partimos de la recta <strong>2x + y = 5</strong> y la comparamos con otras dos:</p>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong style={{ color: INK.red }}>Incompatible:</strong> 2x + y = 5 y 4x + 2y = 8 se contradicen (el
                      doble de 5 es 10, no 8). Son <strong>paralelas</strong>: <strong>0 soluciones</strong>.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      <strong>Indeterminado:</strong> 2x + y = 5 y 4x + 2y = 10 son la <strong>misma recta</strong>: la
                      segunda es el doble de la primera. Tiene <strong>infinitas soluciones</strong>.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Rectas paralelas y coincidentes desde 2x + y = 5" xMin={-1} xMax={4} yMin={-1} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 5]} slope={-2} color={C.curve} width={4} />
                        <Tag plot={plot} x={0.4} y={4.2} text="2x + y = 5" color={C.curve} side={1} dy={-10} />
                        {beat >= 1 && (
                          <>
                            <Line plot={plot} through={[0, 4]} slope={-2} color={INK.red} />
                            <Tag plot={plot} x={1.4} y={1.2} text="4x + 2y = 8 (paralela)" color={INK.red} side={1} dy={14} />
                          </>
                        )}
                        {beat >= 2 && (
                          <>
                            <Line plot={plot} through={[0, 5]} slope={-2} color={C.point} dashed width={2.5} />
                            <Tag plot={plot} x={1.9} y={1.2} text="4x + 2y = 10 (misma recta)" color={C.point} side={1} dy={-10} />
                          </>
                        )}
                      </g>
                    )}
                  </CartesianPlane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar · tres casos posibles">Clasificar comparando coeficientes</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>Compara si una ecuación es múltiplo de la otra:</p>
                  <Note tone="green">
                    <strong>Una solución (secantes):</strong> los coeficientes de x e y no son proporcionales. En −x + y = 2 y
                    3x + y = 2 se cortan en <strong>(0, 2)</strong>.
                  </Note>
                  <Reveal at={1} beat={beat}>
                    <Note tone="red">
                      <strong style={{ color: INK.red }}>Incompatible (paralelas):</strong> solo coinciden las razones de x e
                      y, pero falla el término independiente.
                    </Note>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="purple">
                      <strong>Indeterminado (coincidentes):</strong> una ecuación es múltiplo completo de la otra.
                    </Note>
                  </Reveal>
                </div>
                <div>
                  <svg
                    className="nb-graph"
                    viewBox="0 0 480 320"
                    role="img"
                    aria-label="Clasificación de sistemas por razones entre coeficientes"
                  >
                    <g>
                      <rect x={28} y={24} width={424} height={78} rx={8} fill={`${C.tangent}18`} stroke={C.tangent} strokeWidth={1.6} />
                      <line x1={52} y1={82} x2={98} y2={42} stroke={C.curve} strokeWidth={2.5} />
                      <line x1={52} y1={46} x2={98} y2={78} stroke={C.secant} strokeWidth={2.5} />
                      <circle cx={75} cy={62} r={4.5} fill={C.tangent} />
                      <text x={118} y={52} fontSize={14} fontWeight={700} fill={C.tangent}>
                        Secantes → Compatible determinado (1 solución)
                      </text>
                      <text x={118} y={78} fontSize={13} fill={C.ink}>
                        −x + y = 2 y 3x + y = 2  (−1/3 ≠ 1/1) → (0, 2)
                      </text>
                    </g>

                    {beat >= 1 && (
                      <g>
                        <rect x={28} y={120} width={424} height={78} rx={8} fill={`${INK.red}16`} stroke={INK.red} strokeWidth={1.6} />
                        <line x1={50} y1={170} x2={100} y2={138} stroke={C.curve} strokeWidth={2.5} />
                        <line x1={50} y1={184} x2={100} y2={152} stroke={INK.red} strokeWidth={2.5} />
                        <text x={118} y={148} fontSize={14} fontWeight={700} fill={INK.red}>
                          Paralelas → Incompatible (0 soluciones)
                        </text>
                        <text x={118} y={174} fontSize={13} fill={INK.red}>
                          2x + y = 5 y 4x + 2y = 8  (2/4 = 1/2 ≠ 5/8)
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={28} y={216} width={424} height={78} rx={8} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.6} />
                        <line x1={50} y1={272} x2={100} y2={236} stroke={C.curve} strokeWidth={4} />
                        <line x1={50} y1={272} x2={100} y2={236} stroke={C.point} strokeWidth={2} strokeDasharray="5 4" />
                        <text x={118} y={244} fontSize={14} fontWeight={700} fill={C.point}>
                          Coincidentes → Indeterminado (∞ soluciones)
                        </text>
                        <text x={118} y={270} fontSize={13} fill={C.ink}>
                          2x + y = 5 y 4x + 2y = 10  (2/4 = 1/2 = 5/10)
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba · sin respuestas escritas">El punto de corte</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra el punto <strong>P</strong> hasta la solución común del sistema:
                </p>
                <Formula tex="\begin{cases} 2x + y = 5 \\ x + y = 4 \end{cases}" />
                <Note tone="blue">
                  Posición actual: P({es(state.x)}, {es(state.y)})
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: sitúa P en la intersección de 2x + y = 5 y x + y = 4" xMin={X_MIN} xMax={X_MAX} yMin={Y_MIN} yMax={Y_MAX}>
                  {(plot) => (
                    <>
                      <g pointerEvents="none">
                        <Line plot={plot} through={[0, 5]} slope={-2} color={C.curve} />
                        <Tag plot={plot} x={0.2} y={4.6} text="2x + y = 5" color={C.curve} side={1} dy={-8} />
                        <Line plot={plot} through={[0, 4]} slope={-1} color={C.secant} />
                        <Tag plot={plot} x={3} y={1} text="x + y = 4" color={C.secant} side={1} dy={-8} />
                        <line
                          x1={plot.x(state.x)}
                          y1={plot.y(state.y)}
                          x2={plot.x(state.x)}
                          y2={plot.y(0)}
                          stroke={pCol}
                          strokeDasharray="4 4"
                          strokeOpacity={0.7}
                        />
                        <line
                          x1={plot.x(0)}
                          y1={plot.y(state.y)}
                          x2={plot.x(state.x)}
                          y2={plot.y(state.y)}
                          stroke={pCol}
                          strokeDasharray="4 4"
                          strokeOpacity={0.7}
                        />
                        <Tag
                          plot={plot}
                          x={state.x}
                          y={state.y}
                          text={`P(${es(state.x)}, ${es(state.y)})`}
                          color={pCol}
                          side={state.x >= 3.5 ? -1 : 1}
                        />
                      </g>
                      <DraggablePoint
                        x={plot.x(state.x)}
                        y={plot.y(state.y)}
                        label="Punto P solución del sistema"
                        color={pCol}
                        step={42}
                        onMove={(px, py) =>
                          setState({
                            x: Math.max(X_MIN, Math.min(X_MAX, Math.round(plot.unx(px)))),
                            y: Math.max(Y_MIN, Math.min(Y_MAX, Math.round(plot.uny(py)))),
                            checked: false,
                          })
                        }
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
