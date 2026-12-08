"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Dot, GridHandle, Plane, PText } from "./analitica-dibujo";
import { A93, checkDistanciaEje, type V } from "./analitica";

export { checkDistanciaEje };

type State = { px: number; checked: boolean };
const INITIAL: State = { px: 8, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { px: Math.round(num(s.px, INITIAL.px, -3, 10)), checked: s.checked === true };
};

/** Segmento entre dos puntos con su triángulo de catetos. */
function Distance({ plot, A, B, color = C.point, legs = true }: { plot: Parameters<typeof Dot>[0]["plot"]; A: V; B: V; color?: string; legs?: boolean }) {
  const K: V = [B[0], A[1]];
  return (
    <g pointerEvents="none">
      {legs && A[0] !== B[0] && A[1] !== B[1] && (
        <>
          <line x1={plot.x(A[0])} x2={plot.x(K[0])} y1={plot.y(A[1])} y2={plot.y(K[1])} stroke={C.secant} strokeWidth={2} strokeDasharray="5 4" />
          <line x1={plot.x(K[0])} x2={plot.x(B[0])} y1={plot.y(K[1])} y2={plot.y(B[1])} stroke={C.tangent} strokeWidth={2} strokeDasharray="5 4" />
          <PText plot={plot} at={[(A[0] + K[0]) / 2, A[1]]} dy={A[1] < B[1] ? 18 : -8} text={String(Math.abs(B[0] - A[0]))} color={C.secant} />
          <PText plot={plot} at={[K[0], (K[1] + B[1]) / 2]} dx={A[0] < B[0] ? 10 : -10} dy={5} anchor={A[0] < B[0] ? "start" : "end"} text={String(Math.abs(B[1] - A[1]))} color={C.tangent} />
        </>
      )}
      <line x1={plot.x(A[0])} y1={plot.y(A[1])} x2={plot.x(B[0])} y2={plot.y(B[1])} stroke={color} strokeWidth={3} />
    </g>
  );
}

export default function A93AnaliticaDistancia() {
  const [state, setState] = useNotebookState("n4a-93", INITIAL, validate);
  const result = state.checked ? checkDistanciaEje(state.px) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El módulo del vector AB",
      beats: 3,
      tutor: {
        say: ["La distancia entre A y B es el módulo del vector AB: Pitágoras con las diferencias de coordenadas."],
        doubts: [{ id: "orden", label: "¿Importa restar A − B o B − A?", message: "No: las diferencias se elevan al cuadrado y el signo desaparece." }],
      },
    },
    {
      title: "Misma ordenada o misma abscisa",
      beats: 3,
      tutor: {
        say: ["Si los dos puntos están a la misma altura, la distancia es la diferencia de las x. No hace falta Pitágoras."],
        doubts: [{ id: "vertical", label: "¿Y si están en la misma vertical?", message: "Entonces la distancia es la diferencia de las y." }],
      },
    },
    {
      title: "Distancias que no son exactas",
      beats: 3,
      tutor: {
        say: ["Si la suma de cuadrados no es un cuadrado perfecto, se deja la raíz simplificada o se redondea con ≈."],
        doubts: [{ id: "decimales", label: "¿Cuántos decimales?", message: "Los que pida el problema. Al redondear se escribe ≈, no =." }],
      },
    },
    {
      title: "Reto: a 5 de A sobre el eje X",
      done: solved,
      tutor: {
        say: ["Arrastra P por el eje X hasta que esté a distancia 5 de A."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "A está a 4 de altura. Con un cateto de 4 y una hipotenusa de 5, ¿cuánto mide el otro cateto?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-93" title="Distancia entre dos puntos" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const A: V = [-2, 2];
          const B: V = [1, 6];
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia">El módulo del vector AB</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Distancia entre A(−2, 2) y B(1, 6):</p>
                  <Reveal at={0} beat={beat}>
                    <p>AB = (1 − (−2), 6 − 2) = (3, 4): los catetos miden 3 y 4.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="d(A, B) = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="d = \sqrt{3^2 + 4^2} = \sqrt{25} = 5" />
                  </Reveal>
                </div>
                <div>
                  <Plane label="Distancia de A(−2, 2) a B(1, 6)">
                    {(plot) => (
                      <>
                        <Distance plot={plot} A={A} B={B} legs={beat >= 0} />
                        <Dot plot={plot} p={A} name="A" dx={-10} dy={14} />
                        <Dot plot={plot} p={B} name="B" dx={-10} />
                        {beat >= 2 && <PText plot={plot} at={[-0.5, 4]} dx={-10} anchor="end" text="5" color={C.point} size={16} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        if (page === 1) {
          const A: V = [-2, 5];
          const B: V = [8, 5];
          return (
            <>
              <PageHeading eyebrow="Explicar · casos sencillos">Misma ordenada o misma abscisa</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">A(−2, 5) y B(8, 5) están a la misma altura.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="d = \sqrt{10^2 + 0^2} = 10" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es la diferencia de las abscisas: 8 − (−2) = 10.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con C(3, 0) y D(3, 4), en la misma vertical: d = 4 − 0 = 4.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Puntos a la misma altura y en la misma vertical">
                    {(plot) => (
                      <>
                        <Distance plot={plot} A={A} B={B} />
                        <Dot plot={plot} p={A} name="A" dy={-10} />
                        <Dot plot={plot} p={B} name="B" dy={-10} />
                        <PText plot={plot} at={[3, 5]} dy={-10} text="10" color={C.point} />
                        {beat >= 2 && (
                          <>
                            <Distance plot={plot} A={[3, 0]} B={[3, 4]} color={C.curve} />
                            <Dot plot={plot} p={[3, 0]} name="C" dy={16} />
                            <Dot plot={plot} p={[3, 4]} name="D" />
                            <PText plot={plot} at={[3, 2]} dx={10} anchor="start" text="4" color={C.curve} />
                          </>
                        )}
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
          const B: V = [2, 6];
          return (
            <>
              <PageHeading eyebrow="Explicar · raíces">Distancias que no son exactas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Distancia entre A(−1, 0) y B(2, 6):</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="d = \sqrt{3^2 + 6^2} = \sqrt{45}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\sqrt{45} = \sqrt{9 \cdot 5} = 3\sqrt{5}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="d = 3\sqrt{5} \approx 6{,}71" />
                    <Note tone="red">3√5 es el valor exacto; 6,71 es una aproximación.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Distancia de A(−1, 0) a B(2, 6)">
                    {(plot) => (
                      <>
                        <Distance plot={plot} A={A} B={B} />
                        <Dot plot={plot} p={A} name="A" dx={-10} dy={-8} />
                        <Dot plot={plot} p={B} name="B" dx={-10} />
                        {beat >= 1 && <PText plot={plot} at={[0.5, 3]} dx={-10} anchor="end" text="3√5" color={C.point} size={16} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        const ink = solved ? C.tangent : C.point;
        const P: V = [state.px, 0];
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">A 5 de A sobre el eje X</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra P por el <strong>eje X</strong> hasta que esté a <strong>distancia 5</strong> de A(2, 4).
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Plane label="Reto: punto del eje X a distancia 5 de A">
                  {(plot) => (
                    <>
                      <Distance plot={plot} A={P} B={A93} color={ink} legs={false} />
                      <Dot plot={plot} p={A93} name="A" />
                      <PText plot={plot} at={P} dy={-12} text="P" color={ink} />
                      <GridHandle plot={plot} p={P} label="Punto P del eje X" color={ink} onlyX onChange={([x]) => setState((s) => ({ ...s, px: x, checked: false }))} />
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
