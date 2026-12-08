"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { CartesianPlane, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C, Curve } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { RuffiniTable } from "./RuffiniTable";
import { checkSoluciones } from "./ecuaciones";
import { es } from "./polinomios";

export { checkSoluciones };

const POINTS = Array.from({ length: 13 }, (_, i) => i - 6);
type State = { marked: number[]; checked: boolean };
const INITIAL: State = { marked: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = Array.isArray(s.marked) ? s.marked.filter((v): v is number => POINTS.includes(v as number)) : [];
  return { marked: [...new Set(m)], checked: s.checked === true };
};

const sx = (v: number) => 60 + ((v + 6) / 12) * 360;

export default function B12EcuacionesFactorizadas() {
  const [state, setState] = useNotebookState("n4b-12", INITIAL, validate);
  const result = state.checked ? checkSoluciones(state.marked) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un producto igualado a cero",
      beats: 3,
      tutor: {
        say: ["Si un producto vale 0, alguno de sus factores vale 0. Se iguala cada factor a 0."],
        doubts: [{ id: "otro", label: "¿Y si está igualado a otro número?", message: "No vale: (x − 4)(x − 6) = 3 no dice nada de cada factor. Primero hay que pasar todo a un lado e igualar a 0." }],
      },
    },
    {
      title: "Soluciones repetidas",
      beats: 3,
      tutor: {
        say: ["Un factor como x² da la solución x = 0 dos veces: se cuenta una sola vez entre las distintas."],
        doubts: [{ id: "doble", label: "¿Se nota en la gráfica?", message: "Sí: en una raíz doble, la curva toca el eje sin cruzarlo." }],
      },
    },
    {
      title: "Si no está factorizada, se factoriza",
      beats: 3,
      tutor: {
        say: ["Con un polinomio de grado 3 o más: se busca una raíz entre los divisores del término independiente y se divide con Ruffini."],
        doubts: [{ id: "grado-2", label: "¿Y después?", message: "El cociente de grado 2 se resuelve con la fórmula o se factoriza." }],
      },
    },
    {
      title: "Reto: las soluciones de x³ − 7x + 6 = 0",
      done: solved,
      tutor: {
        say: ["Pulsa en la recta los números que son solución de x³ − 7x + 6 = 0."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "1 es raíz: 1 − 7 + 6 = 0. Divide entre x − 1 y resuelve el cociente." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-12" title="Ecuaciones factorizadas y de grado superior" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · producto nulo">Un producto igualado a cero</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x − 4)(x − 6) = 0</p>
                  <Reveal at={0} beat={beat}>
                    <p>Para que el producto sea 0, uno de los dos factores tiene que valer 0:</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x - 4 = 0 \Rightarrow x = 4 \qquad x - 6 = 0 \Rightarrow x = 6" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En la gráfica de y = (x − 4)(x − 6), son los dos cortes con el eje X.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de (x − 4)(x − 6)" xMin={2} xMax={8} yMin={-2} yMax={4}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => (x - 4) * (x - 6)} color={C.curve} />
                        {beat >= 1 && [4, 6].map((r) => <circle key={r} cx={plot.x(r)} cy={plot.y(0)} r={6} fill={C.tangent} />)}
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
              <PageHeading eyebrow="Explicar · contar soluciones">Soluciones repetidas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x²(x + 1)(x − 3) = 0</p>
                  <Reveal at={0} beat={beat}>
                    <p>x² = 0 da x = 0 (doble); x + 1 = 0 da x = −1; x − 3 = 0 da x = 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Tiene 3 soluciones distintas: −1, 0 y 3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">En x = 0 la curva toca el eje y vuelve: es la señal de una raíz doble.</Note>
                  </Reveal>
                </div>
                <div>
                  <CartesianPlane label="Gráfica de x²(x + 1)(x − 3)" xMin={-2} xMax={4} yMin={-8} yMax={6}>
                    {(plot) => (
                      <g pointerEvents="none">
                        <Curve plot={plot} f={(x) => x * x * (x + 1) * (x - 3)} color={C.curve} />
                        {beat >= 1 && [-1, 0, 3].map((r) => <circle key={r} cx={plot.x(r)} cy={plot.y(0)} r={6} fill={r === 0 ? C.point : C.tangent} />)}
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
              <PageHeading eyebrow="Explicar · factorizar primero">Si no está factorizada, se factoriza</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x³ − 2x² − 5x + 6 = 0</p>
                  <Reveal at={0} beat={beat}>
                    <p>1 es raíz (1 − 2 − 5 + 6 = 0). Ruffini con a = 1:</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(x - 1)(x^2 - x - 6) = 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x^2 - x - 6 = 0 \Rightarrow x = 3,\ x = -2" />
                    <p>Soluciones: 1, 3 y −2.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Ruffini de x³ − 2x² − 5x + 6 con a = 1">
                    <RuffiniTable c={[1, -2, -5, 6]} a={1} y={90} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Las soluciones de x³ − 7x + 6 = 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Pulsa en la recta <strong>todas las soluciones</strong> de x³ − 7x + 6 = 0 (son enteras). Vuelve a pulsar para quitar una.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: marcar las soluciones en la recta" data-notebook-interactive="true">
                  <line x1={40} x2={440} y1={170} y2={170} stroke={C.ink} strokeWidth={1.6} pointerEvents="none" />
                  {POINTS.map((p) => {
                    const on = state.marked.includes(p);
                    return (
                      <Tap key={p} label={`Número ${es(p)}`} pressed={on} onTap={() => setState((s) => ({ marked: toggle(s.marked, p), checked: false }))}>
                        <rect x={sx(p) - 14} y={140} width={28} height={60} fill="transparent" />
                        <line x1={sx(p)} x2={sx(p)} y1={164} y2={176} stroke={C.ink} />
                        <circle cx={sx(p)} cy={170} r={on ? 9 : 4} fill={on ? ink : C.ink} />
                        <text x={sx(p)} y={196} textAnchor="middle" fontSize={13} fill={C.muted}>
                          {es(p)}
                        </text>
                      </Tap>
                    );
                  })}
                  <text x={240} y={90} textAnchor="middle" fontSize={22} fontFamily="Georgia, serif" fill={C.ink} pointerEvents="none">
                    x³ − 7x + 6 = 0
                  </text>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
