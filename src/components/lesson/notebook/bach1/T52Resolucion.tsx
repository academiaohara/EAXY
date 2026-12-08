"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { AngleHandle } from "../eso4b/trig-dibujo";
import { SasTriangle } from "./T50Coseno";
import { checkArea12 } from "./trig1b";

export { checkArea12 };

type State = { A: number; checked: boolean };
const INITIAL: State = { A: 90, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { A: Math.round(num(s.A, 90, 5, 175)), checked: s.checked === true };
};

const S = 24;

export default function T52Resolucion() {
  const [state, setState] = useNotebookState("n1b-52", INITIAL, validate);
  const result = state.checked ? checkArea12(state.A) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuatro casos según los datos",
      beats: 3,
      tutor: {
        say: ["Según los datos se empieza por un teorema u otro: con los tres lados o dos lados y el ángulo entre ellos, el del coseno; con dos ángulos y un lado, el del seno."],
        doubts: [{ id: "ambiguo", label: "¿Y con dos lados y el ángulo opuesto?", message: "Seno, con cuidado: es el caso ambiguo." }],
      },
    },
    {
      title: "Área con dos lados y el ángulo",
      beats: 3,
      tutor: {
        say: ["La altura sobre el lado c es b · sen A, así que el área es ½ · b · c · sen A."],
        doubts: [{ id: "obtuso", label: "¿Vale con un ángulo obtuso?", message: "Sí: sen A es positivo también entre 90° y 180°." }],
      },
    },
    {
      title: "Un ejemplo de área",
      beats: 3,
      tutor: {
        say: ["Con b = 5, c = 7 y A = 60°, el área sale directamente sin calcular la altura."],
        doubts: [{ id: "heron", label: "¿Y con los tres lados?", message: "Se calcula un ángulo con el teorema del coseno y después se aplica esta fórmula." }],
      },
    },
    {
      title: "Reto: área 12",
      done: solved,
      tutor: {
        say: ["b = 6 y c = 8 son fijos. Abre o cierra el ángulo A hasta que el área del triángulo sea 12."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "½ · 6 · 8 · sen A = 24 sen A = 12." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-52" title="Resolución general de triángulos" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page < 3)
          return (
            <>
              <PageHeading eyebrow={["Explicar · casos", "Explicar · área", "Explicar · ejemplo"][page]}>{(pages[page] as { title: string }).title}</PageHeading>
              <div className="nb-columns">
                <div>
                  {page === 0 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Tres lados, o dos lados y el ángulo que forman: coseno.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Dos ángulos y un lado: seno (el tercer ángulo, por la suma 180°).</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <p>Dos lados y el ángulo opuesto a uno: seno, caso ambiguo.</p>
                      </Reveal>
                    </>
                  )}
                  {page === 1 && (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Altura sobre c: h = b · sen A.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="\text{Área} = \tfrac12 \, c \cdot h = \tfrac12 \, b \, c \operatorname{sen} A" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="green">Dos lados y el ángulo que forman bastan para el área.</Note>
                      </Reveal>
                    </>
                  )}
                  {page === 2 && (
                    <>
                      <p className="nb-lead">b = 5, c = 7, A = 60°</p>
                      <Reveal at={0} beat={beat}>
                        <Formula tex="\text{Área} = \tfrac12 \cdot 5 \cdot 7 \cdot \operatorname{sen} 60^\circ" />
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <Formula tex="= \tfrac{35}{2} \cdot \tfrac{\sqrt3}{2} = \tfrac{35\sqrt3}{4}" />
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\approx 15{,}16" />
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Triángulo y su altura">
                    <SasTriangle A={60} b={5} c={7} S={30} />
                    {page >= 1 && beat >= 0 && (
                      <line x1={80 + 5 * 30 * 0.5} y1={260 - 5 * 30 * Math.sin(Math.PI / 3)} x2={80 + 5 * 30 * 0.5} y2={260} stroke={C.secant} strokeDasharray="5 4" strokeWidth={2} pointerEvents="none" />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const x0 = 70,
          y0 = 270;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Área 12</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  b = 6 y c = 8 son fijos. Mueve el vértice C (de grado en grado) hasta que el <strong>área</strong> del triángulo sea <strong>12</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: triángulo de área 12" data-notebook-interactive="true">
                  <SasTriangle A={state.A} b={6} c={8} S={S} x0={x0} y0={y0} color={ink} />
                  <text x={x0 + 36} y={y0 - 8} fontSize={12} fontWeight={700} fill={C.secant} pointerEvents="none">
                    {`${state.A}°`}
                  </text>
                  <AngleHandle origin={{ x: x0, y: y0 }} r={6 * S} angle={state.A} min={5} max={175} label="Vértice C" color={ink} onChange={(A) => setState(() => ({ A, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
