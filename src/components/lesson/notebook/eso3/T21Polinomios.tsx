"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { CartesianPlane, DraggablePoint, Formula, INK, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { es, Feedback, num } from "../derivadas-1bach/shared";

import { hsub } from "../svg-sub";
/** Polinomio del reto: P(x) = x² − x − 6, con raíces en x = −2 y x = 3. */
export const evalPoly3 = (x: number) => x * x - x - 6;

const MIN_R = -4;
const MAX_R = 5;

type State = { r1: number; r2: number; checked: boolean };
const INITIAL: State = { r1: -1, r2: 1, checked: false };

const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    r1: Math.round(num(s.r1, INITIAL.r1, MIN_R, MAX_R)),
    r2: Math.round(num(s.r2, INITIAL.r2, MIN_R, MAX_R)),
    checked: s.checked === true,
  };
};

/** Reto: situar las dos raíces distintas de P(x) = x² − x − 6 sobre el eje x. */
export function checkPolynomialRoots3(r1: number, r2: number) {
  const v1 = evalPoly3(r1);
  const v2 = evalPoly3(r2);
  if (v1 !== 0) {
    return {
      ok: false,
      message: `En x = ${es(r1)}, P(${es(r1)}) = ${es(v1)} ≠ 0. Desliza el punto A hasta que corte el eje x (altura 0).`,
    };
  }
  if (v2 !== 0) {
    return {
      ok: false,
      message: `En x = ${es(r2)}, P(${es(r2)}) = ${es(v2)} ≠ 0. Desliza el punto B hasta que corte el eje x (altura 0).`,
    };
  }
  if (r1 === r2) {
    return {
      ok: false,
      message: `A y B están los dos en la raíz x = ${es(r1)}. Mueve B a la otra raíz del polinomio.`,
    };
  }
  return {
    ok: true,
    message: "Conseguido: P(−2) = 4 + 2 − 6 = 0 y P(3) = 9 − 3 − 6 = 0. Las dos raíces son x = −2 y x = 3.",
  };
}

export default function T21Polinomios() {
  const [state, setState] = useNotebookState("n3e-21", INITIAL, validate);
  const result = state.checked ? checkPolynomialRoots3(state.r1, state.r2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Términos y grado reducido",
      beats: 3,
      tutor: {
        say: ["Antes de indicar el grado de un polinomio, suma o resta sus términos semejantes."],
        doubts: [
          {
            id: "cancelar",
            label: "¿Por qué cambia el grado al reducir?",
            message: "Porque los términos de mayor exponente pueden anularse entre sí: 7x³ + 3x³ − 10x³ = 0, así que el grado baja a 2.",
          },
        ],
      },
    },
    {
      title: "Valor numérico",
      beats: 3,
      tutor: {
        say: ["Sustituye la x entre paréntesis para no fallar con potencias y signos negativos."],
        doubts: [
          {
            id: "negativos",
            label: "¿Qué diferencia hay entre (−1)² y (−1)³?",
            message: "Exponente par da positivo ((−1)² = +1) y exponente impar conserva el signo ((−1)³ = −1).",
          },
        ],
      },
    },
    {
      title: "Raíces de un polinomio",
      beats: 3,
      tutor: {
        say: ["Un número a es raíz de P(x) cuando al sustituirlo resulta P(a) = 0."],
        doubts: [
          {
            id: "grafica",
            label: "¿Cómo se ve una raíz en la gráfica?",
            message: "Como un punto donde P(x) vale 0, es decir, donde la curva corta al eje horizontal.",
          },
        ],
      },
    },
    {
      title: "Reto: busca las raíces de x² − x − 6",
      done: solved,
      tutor: {
        say: ["Desliza los puntos A y B sobre la gráfica hasta los dos lugares donde P(x) = 0."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Prueba divisores de −6: calcula P(−2) y P(3) para ver dónde la altura pasa por 0.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n3e-21"
      title="Polinomios"
      level="3.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          return (
            <>
              <PageHeading eyebrow="Explicar; reducir antes de clasificar">Qué es un polinomio y su grado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un <strong>polinomio</strong> es suma o resta de monomios no semejantes (<strong>términos</strong>). El que no lleva letra es el <strong>término independiente</strong>.
                  </p>
                  <Formula tex="3x^3 + 5x - 4 \qquad -3ab + 4b" />
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>grado</strong> se mira <strong>después de reducir</strong> términos semejantes:</p>
                    <Formula tex="7x^3 + 5x^2 + 3x^3 - 2x - 10x^3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= 5x^2 - 2x \;\Rightarrow\; \text{grado } 2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reducción de términos de grado 3 dejando un polinomio de grado 2">
                    <text x={52} y={44} fontSize={14} fill={C.muted}>
                      Agrupación por grados:
                    </text>
                    <rect x={52} y={58} width={118} height={44} rx={8} fill={`${C.curve}1e`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={111} y={85} textAnchor="middle" fontSize={17} fill={C.curve}>
                      {hsub("+7x³")}
                    </text>
                    <rect x={182} y={58} width={118} height={44} rx={8} fill={`${C.curve}1e`} stroke={C.curve} strokeWidth={1.6} />
                    <text x={241} y={85} textAnchor="middle" fontSize={17} fill={C.curve}>
                      {hsub("+3x³")}
                    </text>
                    <rect x={312} y={58} width={118} height={44} rx={8} fill={`${INK.red}1c`} stroke={INK.red} strokeWidth={1.6} />
                    <text x={371} y={85} textAnchor="middle" fontSize={17} fill={INK.red}>
                      {hsub("−10x³")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        <rect x={92} y={128} width={296} height={46} rx={9} fill={beat >= 2 ? `${INK.red}14` : `${C.point}14`} stroke={beat >= 2 ? INK.red : C.point} strokeWidth={1.8} />
                        <text x={240} y={156} textAnchor="middle" fontSize={16} fontWeight={600} fill={beat >= 2 ? INK.red : C.point}>
                          {hsub("(7 + 3 − 10)x³ = 0x³ → ¡se anula!")}
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={112} y={206} width={256} height={64} rx={10} fill={`${C.tangent}20`} stroke={C.tangent} strokeWidth={2} />
                        <text x={240} y={234} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.tangent}>
                          {hsub("Queda: 5x² − 2x")}
                        </text>
                        <text x={240} y={258} textAnchor="middle" fontSize={14} fill={C.tangent}>
                          Grado 2 · término independiente 0
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          return (
            <>
              <PageHeading eyebrow="Explicar; sustituir con jerarquía">Valor numérico</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    El <strong>valor numérico</strong> de P(x) en x = a se obtiene sustituyendo la letra por a y respetando la jerarquía de operaciones:
                  </p>
                  <Formula tex="P(x) = 2x^3 - 5x^2 + 7" />
                  <Reveal at={1} beat={beat}>
                    <p>Para x = 2, primero potencias y luego productos:</p>
                    <Formula tex="P(2) = 2 \cdot 8 - 5 \cdot 4 + 7 = 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Con valor negativo x = −1 en Q(x) = x³ − 2x² + 3x + 1:</p>
                    <Formula tex="Q(-1) = -1 - 2 - 3 + 1 = -5" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Evaluación paso a paso de P(2) y Q(−1)">
                    <rect x={54} y={42} width={372} height={48} rx={9} fill={`${C.curve}16`} stroke={C.curve} strokeWidth={1.8} />
                    <text x={240} y={72} textAnchor="middle" fontSize={18} fontWeight={600} fill={C.curve}>
                      {hsub("P(2) = 2 · 2³ − 5 · 2² + 7")}
                    </text>

                    {beat >= 1 && (
                      <g>
                        {[
                          { label: "2·8 = 16", x: 64, col: C.point },
                          { label: "−5·4 = −20", x: 188, col: INK.red },
                          { label: "+7", x: 312, col: C.secant },
                        ].map((b) => (
                          <g key={b.label}>
                            <rect x={b.x} y={114} width={110} height={40} rx={7} fill={`${b.col}1e`} stroke={b.col} strokeWidth={1.6} />
                            <text x={b.x + 55} y={139} textAnchor="middle" fontSize={15} fontWeight={600} fill={b.col}>
                              {b.label}
                            </text>
                          </g>
                        ))}
                        <text x={240} y={180} textAnchor="middle" fontSize={17} fontWeight={700} fill={C.tangent}>
                          16 − 20 + 7 = 3
                        </text>
                      </g>
                    )}

                    {beat >= 2 && (
                      <g>
                        <rect x={54} y={208} width={372} height={74} rx={10} fill={`${C.point}16`} stroke={C.point} strokeWidth={1.8} />
                        <text x={240} y={236} textAnchor="middle" fontSize={15} fill={C.point}>
                          {hsub("Cuidado con signos: (−1)³ = −1, pero (−1)² = +1")}
                        </text>
                        <text x={240} y={264} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.ink}>
                          Q(−1) = (−1) − 2(1) + 3(−1) + 1 = −5
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando P(a) = 0">Raíces de un polinomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p>
                    Un número <strong>a</strong> es una <strong>raíz</strong> del polinomio P(x) si su valor numérico es cero:
                  </p>
                  <Formula tex="P(a) = 0" />
                  <Reveal at={1} beat={beat}>
                    <p>Probamos en Q(x) = x² − 5x + 6:</p>
                    <Formula tex="Q(1) = 1 - 5 + 6 = 2 \neq 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="Q(2) = 0 \qquad Q(3) = 0" />
                    <Note tone="green">Tanto x = 2 como x = 3 son raíces de Q(x).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tabla visual de valores de Q(x) = x² − 5x + 6 mostrando las raíces en 2 y 3">
                    <line x1={54} y1={174} x2={426} y2={174} stroke={C.ink} strokeWidth={1.8} />
                    <text x={426} y={194} textAnchor="end" fontSize={13} fill={C.muted}>
                      altura Q(x) = 0
                    </text>

                    {[
                      { x: 1, val: 2, isRoot: false, px: 100 },
                      { x: 2, val: 0, isRoot: true, px: 192 },
                      { x: 3, val: 0, isRoot: true, px: 284 },
                      { x: 4, val: 2, isRoot: false, px: 376 },
                    ].map((pt) => {
                      const py = 174 - pt.val * 34;
                      const show = pt.x === 1 ? beat >= 1 : pt.isRoot ? beat >= 2 : beat >= 1;
                      const col = pt.isRoot ? C.tangent : C.curve;
                      if (!show) return null;
                      return (
                        <g key={pt.x}>
                          <line x1={pt.px} y1={174} x2={pt.px} y2={py} stroke={col} strokeWidth={2} strokeDasharray="4 3" />
                          <circle cx={pt.px} cy={py} r={7} fill={col} />
                          <text x={pt.px} y={py - 14} textAnchor="middle" fontSize={15} fontWeight={700} fill={col}>
                            Q({pt.x}) = {pt.val}
                          </text>
                          <text x={pt.px} y={214} textAnchor="middle" fontSize={14} fill={pt.isRoot ? C.tangent : C.muted}>
                            {pt.isRoot ? `x = ${pt.x} raíz` : `x = ${pt.x}`}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const v1 = evalPoly3(state.r1);
        const v2 = evalPoly3(state.r2);

        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Busca las raíces de x² − x − 6</PageHeading>
            <div className="nb-columns">
              <div>
                <p>
                  Arrastra los puntos <strong>A</strong> y <strong>B</strong> sobre la parábola <strong>P(x) = x² − x − 6</strong> hasta situarlos en sus dos raíces distintas (donde P(x) = 0).
                </p>
                <Note tone="blue">
                  A: x = {es(state.r1)} → P({es(state.r1)}) = {es(v1)} · B: x = {es(state.r2)} → P({es(state.r2)}) = {es(v2)}
                </Note>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <CartesianPlane label="Reto: raíces de P(x) = x² − x − 6" xMin={-4} xMax={5} yMin={-8} yMax={8}>
                  {(plot) => (
                    <>
                      <Curve plot={plot} f={evalPoly3} color={C.curve} />
                      <text
                        x={plot.x(state.r1)}
                        y={plot.y(v1) - 14}
                        textAnchor="middle"
                        fontSize={13}
                        fontWeight={700}
                        fill={v1 === 0 ? C.tangent : C.point}
                        pointerEvents="none"
                      >
                        A ({es(state.r1)}, {es(v1)})
                      </text>
                      <text
                        x={plot.x(state.r2)}
                        y={plot.y(v2) + 22}
                        textAnchor="middle"
                        fontSize={13}
                        fontWeight={700}
                        fill={v2 === 0 && state.r1 !== state.r2 ? C.tangent : INK.red}
                        pointerEvents="none"
                      >
                        B ({es(state.r2)}, {es(v2)})
                      </text>
                      <DraggablePoint
                        x={plot.x(state.r1)}
                        y={plot.y(v1)}
                        label="Punto A sobre P(x)"
                        color={v1 === 0 ? C.tangent : C.point}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx) => {
                          const rx = Math.max(MIN_R, Math.min(MAX_R, Math.round(plot.unx(mx))));
                          setState((s) => ({ ...s, r1: rx, checked: false }));
                        }}
                      />
                      <DraggablePoint
                        x={plot.x(state.r2)}
                        y={plot.y(v2)}
                        label="Punto B sobre P(x)"
                        color={v2 === 0 && state.r1 !== state.r2 ? C.tangent : INK.red}
                        step={Math.abs(plot.x(1) - plot.x(0))}
                        onMove={(mx) => {
                          const rx = Math.max(MIN_R, Math.min(MAX_R, Math.round(plot.unx(mx))));
                          setState((s) => ({ ...s, r2: rx, checked: false }));
                        }}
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
