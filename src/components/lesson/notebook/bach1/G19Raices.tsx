"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { RuffiniTable } from "../eso4b/RuffiniTable";
import { CAND19, P19, checkRaicesBach, es, evalPoly, polyText } from "./algebra";

export { checkRaicesBach };

type State = { marked: number[]; last: number | null; checked: boolean };
const INITIAL: State = { marked: [], last: null, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const marked = Array.isArray(s.marked) ? [...new Set(s.marked.filter((v): v is number => CAND19.includes(v)))] : [];
  return { marked, last: CAND19.includes(s.last as number) ? (s.last as number) : null, checked: s.checked === true };
};

const P_EX = [1, -6, 11, -6];

export default function G19Raices() {
  const [state, setState] = useNotebookState("n1b-19", INITIAL, validate);
  const result = state.checked ? checkRaicesBach(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "¿Qué es una raíz?",
      beats: 3,
      tutor: {
        say: ["a es raíz de P si P(a) = 0: la gráfica de P corta al eje X en x = a."],
        doubts: [{ id: "cuantas", label: "¿Cuántas raíces puede tener?", message: "Como mucho tantas como su grado." }],
      },
    },
    {
      title: "Dónde buscar las raíces enteras",
      beats: 3,
      tutor: {
        say: ["Si los coeficientes son enteros, las raíces enteras dividen al término independiente."],
        doubts: [{ id: "por-que", label: "¿Por qué los divisores?", message: "Si P(a) = 0, al despejar el término independiente queda a multiplicado por un entero." }],
      },
    },
    {
      title: "Probar con Ruffini",
      beats: 3,
      tutor: {
        say: ["Se prueba cada candidato con Ruffini: si el resto es 0, es raíz y el cociente sirve para buscar las siguientes."],
        doubts: [{ id: "orden", label: "¿Por cuál empiezo?", message: "Por los más fáciles de calcular: 1 y −1." }],
      },
    },
    {
      title: "Reto: las raíces de P",
      done: solved,
      tutor: {
        say: ["Toca un candidato para probarlo con Ruffini y marcarlo. Deja marcadas solo las raíces de x³ + 2x² − 5x − 6."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Los candidatos son los divisores de 6. Fíjate en el resto de cada tabla." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-19" title="Raíces de un polinomio" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page <= 1)
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · raíz" : "Explicar · candidatos"}>{page === 0 ? "¿Qué es una raíz?" : "Dónde buscar las raíces enteras"}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">P(x) = x³ − 6x² + 11x − 6</p>
                  {page === 0 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="P(1) = 1 - 6 + 11 - 6 = 0" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>1 es raíz: la gráfica pasa por (1, 0).</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">También son raíces 2 y 3. Grado 3: no hay más.</Note>
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Término independiente: −6.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Candidatos: ±1, ±2, ±3, ±6.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Solo son candidatos: hay que comprobarlos uno a uno.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <CartesianPlane label="Gráfica de x³ − 6x² + 11x − 6" xMin={-1} xMax={5} yMin={-4} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => evalPoly(P_EX, x)} color={C.curve} />
                        {(page === 0 ? (beat >= 2 ? [1, 2, 3] : beat >= 1 ? [1] : []) : []).map((r) => (
                          <circle key={r} cx={plot.x(r)} cy={plot.y(0)} r={6} fill={C.point} />
                        ))}
                        {page === 1 &&
                          beat >= 1 &&
                          [-1, 1, 2, 3].map((v) => (
                            <circle key={v} cx={plot.x(v)} cy={plot.y(0)} r={5} fill="none" stroke={C.secant} strokeWidth={2} />
                          ))}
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
              <PageHeading eyebrow="Explicar · comprobar">Probar con Ruffini</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Probamos 1: resto 0, así que es raíz.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El cociente es x² − 5x + 6.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x^2 - 5x + 6 = 0 \;\Rightarrow\; x = 2,\; x = 3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ruffini de P entre x − 1">
                    <RuffiniTable c={P_EX} a={1} x={50} y={90} />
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
                  P(x) = {polyText(P19)}. Toca un candidato para probarlo con Ruffini (y marcarlo o desmarcarlo). Deja marcadas <strong>solo las raíces</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: raíces de x³ + 2x² − 5x − 6" data-notebook-interactive="true">
                  {state.last !== null ? (
                    <RuffiniTable c={P19} a={state.last} x={50} y={30} />
                  ) : (
                    <text x={240} y={100} textAnchor="middle" fontSize={14} fill={C.muted} pointerEvents="none">
                      Toca un candidato para ver su tabla
                    </text>
                  )}
                  {CAND19.map((v, i) => {
                    const on = state.marked.includes(v);
                    const x = 60 + i * 52;
                    return (
                      <Tap
                        key={v}
                        label={`Candidato ${es(v)}`}
                        pressed={on}
                        onTap={() => setState((s) => ({ marked: toggle(s.marked, v), last: v, checked: false }))}
                      >
                        <rect x={x - 22} y={230} width={44} height={44} rx={10} fill={on ? `${ink}44` : "#fff"} stroke={state.last === v ? C.secant : on ? ink : C.muted} strokeWidth={state.last === v ? 3 : 2} />
                        <text x={x} y={258} textAnchor="middle" fontSize={17} fontWeight={700} fill={on ? ink : C.ink}>
                          {es(v)}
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
