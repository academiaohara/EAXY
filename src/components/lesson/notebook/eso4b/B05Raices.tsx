"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { RuffiniTable } from "./RuffiniTable";
import { checkRaices, es, P05 } from "./polinomios";

export { checkRaices };

const CANDIDATES = [-6, -3, -2, -1, 1, 2, 3, 6];
type State = { marked: number[]; last: number | null; checked: boolean };
const INITIAL: State = { marked: [], last: null, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = Array.isArray(s.marked) ? s.marked.filter((v): v is number => CANDIDATES.includes(v as number)) : [];
  return { marked: [...new Set(m)], last: CANDIDATES.includes(s.last as number) ? (s.last as number) : null, checked: s.checked === true };
};

export default function B05Raices() {
  const [state, setState] = useNotebookState("n4b-05", INITIAL, validate);
  const result = state.checked ? checkRaices(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Raíz de un polinomio",
      beats: 3,
      tutor: {
        say: ["a es raíz de P si P(a) = 0. En la gráfica, es donde la curva corta al eje X."],
        doubts: [{ id: "cuantas", label: "¿Cuántas raíces puede tener?", message: "Como mucho tantas como su grado: un polinomio de grado 3, hasta 3." }],
      },
    },
    {
      title: "El resto es P(a)",
      beats: 3,
      tutor: {
        say: ["Al dividir P entre x − a, el resto es P(a). Si el resto es 0, a es raíz."],
        doubts: [{ id: "factor", label: "¿Y qué gano?", message: "Que P(x) = (x − a) · cociente: el polinomio queda factorizado." }],
      },
    },
    {
      title: "Dónde buscar",
      beats: 3,
      tutor: {
        say: ["Si los coeficientes son enteros, las raíces enteras son divisores del término independiente."],
        doubts: [{ id: "por-que", label: "¿Por qué divisores?", message: "Si P(a) = 0, el término independiente es a por un entero: a lo divide." }],
      },
    },
    {
      title: "Reto: las raíces de P",
      done: solved,
      tutor: {
        say: ["Pulsa un candidato para probarlo con Ruffini. Deja marcados solo los que sean raíces de P."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los candidatos son los divisores de 6. Con el resto en verde (0), es raíz." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-05" title="Raíces de un polinomio" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · raíces">Raíz de un polinomio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">P(x) = x³ − 4x.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P(2) = 8 - 8 = 0" />
                    <p>2 es raíz.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>También P(0) = 0 y P(−2) = 0.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Las raíces son las soluciones de P(x) = 0: los cortes con el eje X.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de x³ − 4x" xMin={-3} xMax={3} yMin={-5} yMax={5}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x ** 3 - 4 * x} color={C.curve} />
                        {[2, ...(beat >= 1 ? [0, -2] : [])].map((r) => (
                          <circle key={r} cx={plot.x(r)} cy={plot.y(0)} r={6} fill={C.tangent} />
                        ))}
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
              <PageHeading eyebrow="Explicar · teorema del resto">El resto es P(a)</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">P(x) = x³ − 2x² − 5x + 6 entre x − 1:</p>
                  <Reveal at={0} beat={beat}>
                    <p>La tabla de Ruffini da resto 0.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P(1) = 1 - 2 - 5 + 6 = 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="P(x) = (x - 1)(x^2 - x - 6)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ruffini de P entre x − 1">
                    <RuffiniTable c={P05} a={1} y={100} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · candidatos">Dónde buscar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">En x³ − 4x² + x + 6, el término independiente es 6.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Las raíces enteras solo pueden ser ±1, ±2, ±3 y ±6.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se prueban con Ruffini o calculando P(a): P(−1) = −1 − 4 − 1 + 6 = 0.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Un candidato que no da 0 no es raíz. No hace falta probar números que no dividen a 6.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Divisores de 6 como candidatos">
                    {CANDIDATES.map((c, i) => (
                      <g key={c}>
                        <rect x={40 + i * 52} y={140} width={44} height={40} rx={8} fill={beat >= 1 && c === -1 ? `${C.tangent}44` : "#fffef7"} stroke={beat >= 1 && c === -1 ? C.tangent : C.ink} />
                        <text x={62 + i * 52} y={166} textAnchor="middle" fontSize={17} fontFamily="Georgia, serif" fill={C.ink}>
                          {es(c)}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Las raíces de P</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  P(x) = x³ − 2x² − 5x + 6. Pulsa un candidato para probarlo con Ruffini; queda marcado. Vuelve a pulsarlo para desmarcarlo. Deja marcadas <strong>todas las raíces</strong> y solo ellas.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: marcar las raíces de P" data-notebook-interactive="true">
                  {state.last !== null ? (
                    <RuffiniTable c={P05} a={state.last} y={30} x={70} />
                  ) : (
                    <text x={240} y={100} textAnchor="middle" fontSize={14} fill={C.muted}>
                      Pulsa un candidato para ver su tabla
                    </text>
                  )}
                  {CANDIDATES.map((c, i) => {
                    const on = state.marked.includes(c);
                    return (
                      <Tap
                        key={c}
                        label={`Candidato ${es(c)}`}
                        pressed={on}
                        onTap={() => setState((s) => ({ marked: toggle(s.marked, c), last: c, checked: false }))}
                      >
                        <rect x={40 + i * 52} y={220} width={44} height={40} rx={8} fill={on ? `${ink}44` : "#fffef7"} stroke={on ? ink : C.ink} strokeWidth={on ? 2.4 : 1} />
                        <text x={62 + i * 52} y={246} textAnchor="middle" fontSize={17} fontFamily="Georgia, serif" fill={C.ink}>
                          {es(c)}
                        </text>
                      </Tap>
                    );
                  })}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
