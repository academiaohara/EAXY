"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, GridHandle, Plane, PText } from "./analitica-dibujo";
import { checkSimetrico, V92, type V } from "./analitica";

export { checkSimetrico };

type State = { b: V; checked: boolean };
const INITIAL: State = { b: [6, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = Array.isArray(s.b) ? s.b : INITIAL.b;
  return { b: [Math.round(num(b[0], 6, -3, 10)), Math.round(num(b[1], 2, -1, 6))], checked: s.checked === true };
};

/** Segmento AB con sus «escalones» desde A hasta M y desde M hasta B. */
function Steps({ plot, A, B, show }: { plot: Parameters<typeof Arrow>[0]["plot"]; A: V; B: V; show: boolean }) {
  if (!show) return null;
  const M: V = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  const seg = (p: V, q: V, color: string) => (
    <g>
      <line x1={plot.x(p[0])} x2={plot.x(q[0])} y1={plot.y(p[1])} y2={plot.y(p[1])} stroke={color} strokeWidth={2} strokeDasharray="5 4" />
      <line x1={plot.x(q[0])} x2={plot.x(q[0])} y1={plot.y(p[1])} y2={plot.y(q[1])} stroke={color} strokeWidth={2} strokeDasharray="5 4" />
    </g>
  );
  return (
    <g pointerEvents="none">
      {seg(A, M, C.secant)}
      {seg(M, B, C.tangent)}
    </g>
  );
}

export default function A92AnaliticaPuntoMedio() {
  const [state, setState] = useNotebookState("n4a-92", INITIAL, validate);
  const result = state.checked ? checkSimetrico(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La semisuma de las coordenadas",
      beats: 3,
      tutor: {
        say: ["El punto medio está a mitad de camino en horizontal y a mitad de camino en vertical."],
        doubts: [{ id: "media", label: "¿Es una media?", message: "Sí: cada coordenada de M es la media de las de A y B." }],
      },
    },
    {
      title: "Puntos medios fraccionarios",
      beats: 3,
      tutor: {
        say: ["Si la suma de las coordenadas es impar, el punto medio no cae en un cruce de la cuadrícula."],
        doubts: [{ id: "fraccion", label: "¿Lo escribo con fracción o con decimal?", message: "Las dos valen y son exactas: 1/2 = 0,5." }],
      },
    },
    {
      title: "Del punto medio al extremo",
      beats: 3,
      tutor: {
        say: ["Si conoces A y el punto medio M, el otro extremo está igual de lejos de M que A, pero al otro lado."],
        doubts: [{ id: "formula", label: "¿Hay una fórmula?", message: "B = 2M − A: el doble del punto medio menos el extremo conocido." }],
      },
    },
    {
      title: "Reto: el otro extremo",
      done: solved,
      tutor: {
        say: ["Arrastra B para que M sea el punto medio del segmento AB."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "De A a M se avanzan 3 y se suben 2. De M a B, lo mismo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-92" title="Punto medio de un segmento" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const A: V = [-2, 1];
          const B: V = [4, 3];
          return (
            <>
              <PageHeading eyebrow="Explicar · punto medio">La semisuma de las coordenadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El punto medio M de A(−2, 1) y B(4, 3):</p>
                  <Reveal at={0} beat={beat}>
                    <p>En horizontal, de −2 a 4 hay 6: la mitad es 3, y −2 + 3 = 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En vertical, de 1 a 3 hay 2: la mitad es 1, y 1 + 1 = 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="M = \left(\dfrac{x_1 + x_2}{2},\ \dfrac{y_1 + y_2}{2}\right) = \left(\dfrac{-2 + 4}{2},\ \dfrac{1 + 3}{2}\right) = (1, 2)" />
                  </Reveal>
                </div>
                <div>
                  <Plane label="Punto medio de A(−2, 1) y B(4, 3)">
                    {(plot) => (
                      <>
                        <line x1={plot.x(A[0])} y1={plot.y(A[1])} x2={plot.x(B[0])} y2={plot.y(B[1])} stroke={C.curve} strokeWidth={2.6} pointerEvents="none" />
                        <Steps plot={plot} A={A} B={B} show={beat >= 0} />
                        <Dot plot={plot} p={A} name="A" dx={-10} dy={-8} color={C.curve} />
                        <Dot plot={plot} p={B} name="B" color={C.curve} />
                        {beat >= 2 && <Dot plot={plot} p={[1, 2]} name="M(1, 2)" color={C.point} dx={-10} dy={-10} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const A: V = [-3, 5];
          const B: V = [4, 0];
          return (
            <>
              <PageHeading eyebrow="Explicar · fracciones">Puntos medios fraccionarios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Punto medio de A(−3, 5) y B(4, 0):</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x = \dfrac{-3 + 4}{2} = \dfrac{1}{2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = \dfrac{5 + 0}{2} = \dfrac{5}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="M = \left(\dfrac{1}{2},\ \dfrac{5}{2}\right) = (0{,}5;\ 2{,}5)" />
                    <Note tone="blue">M cae en el centro de una casilla, no en un cruce: pasa siempre que las dos sumas son impares.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Punto medio de A(−3, 5) y B(4, 0)">
                    {(plot) => (
                      <>
                        <line x1={plot.x(A[0])} y1={plot.y(A[1])} x2={plot.x(B[0])} y2={plot.y(B[1])} stroke={C.curve} strokeWidth={2.6} pointerEvents="none" />
                        <Dot plot={plot} p={A} name="A" color={C.curve} />
                        <Dot plot={plot} p={B} name="B" color={C.curve} />
                        {beat >= 2 && <Dot plot={plot} p={[0.5, 2.5]} name="M" color={C.point} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        if (page === 2) {
          const A: V = [-1, 0];
          const M: V = [2, 2];
          const B: V = [5, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · simétrico">Del punto medio al extremo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">M(2, 2) es el punto medio de A(−1, 0) y de un punto B que no conocemos.</p>
                  <Reveal at={0} beat={beat}>
                    <p>De A a M: AM = (3, 2).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De M a B hay el mismo vector:</p>
                    <Formula tex="B = M + \overrightarrow{AM} = (2 + 3,\ 2 + 2) = (5, 4)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">B es el simétrico de A respecto de M: B = 2M − A.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Simétrico de A respecto de M">
                    {(plot) => (
                      <>
                        <Arrow plot={plot} from={A} to={M} color={C.secant} />
                        {beat >= 1 && <Arrow plot={plot} from={M} to={B} color={C.secant} />}
                        <PText plot={plot} at={[0.5, 1]} dx={-8} dy={-8} anchor="end" text="(3, 2)" color={C.secant} />
                        {beat >= 1 && <PText plot={plot} at={[3.5, 3]} dx={-8} dy={-8} anchor="end" text="(3, 2)" color={C.secant} />}
                        <Dot plot={plot} p={A} name="A" dy={16} />
                        <Dot plot={plot} p={M} name="M" color={C.point} dy={16} />
                        {beat >= 1 && <Dot plot={plot} p={B} name="B" color={C.tangent} dy={16} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El otro extremo</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra B para que <strong>M</strong> sea el punto medio del segmento <strong>AB</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Plane label="Reto: situar B para que M sea el punto medio">
                  {(plot) => (
                    <>
                      <line x1={plot.x(V92.A[0])} y1={plot.y(V92.A[1])} x2={plot.x(state.b[0])} y2={plot.y(state.b[1])} stroke={ink} strokeWidth={2.6} pointerEvents="none" />
                      <Dot plot={plot} p={V92.A} name="A" dx={-10} dy={-8} />
                      <Dot plot={plot} p={V92.M} name="M" color={C.curve} dx={-12} dy={-8} />
                      <PText plot={plot} at={state.b} dx={12} dy={-8} anchor="start" text="B" color={ink} />
                      <GridHandle plot={plot} p={state.b} label="Extremo B" color={ink} onChange={(b) => setState((s) => ({ ...s, b, checked: false }))} />
                    </>
                  )}
                </Plane>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
