"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, GridHandle, LineThrough, Plane, PText } from "./analitica-dibujo";
import { A94, checkDireccion, D94, sub, type V } from "./analitica";

export { checkDireccion };

type State = { b: V; checked: boolean };
const INITIAL: State = { b: [4, 2], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = Array.isArray(s.b) ? s.b : INITIAL.b;
  return { b: [Math.round(num(b[0], 4, -3, 10)), Math.round(num(b[1], 2, -1, 6))], checked: s.checked === true };
};

export default function A94AnaliticaRectaVector() {
  const [state, setState] = useNotebookState("n4a-94", INITIAL, validate);
  const result = state.checked ? checkDireccion(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El vector dirección",
      beats: 3,
      tutor: {
        say: ["Un vector dirección de una recta es cualquier vector paralelo a ella: dice hacia dónde va."],
        doubts: [{ id: "varios", label: "¿Una recta tiene uno solo?", message: "Tiene infinitos: todos los múltiplos de uno de ellos, como (8, 4), (2, 1) o (−2, −1)." }],
      },
    },
    {
      title: "De la dirección a la pendiente",
      beats: 3,
      tutor: {
        say: ["Si el vector dirección es (a, b), la recta sube b por cada a hacia la derecha: su pendiente es b/a."],
        doubts: [{ id: "vertical", label: "¿Y si a = 0?", message: "La recta es vertical: no tiene pendiente y su ecuación es x = constante." }],
      },
    },
    {
      title: "La ecuación de la recta",
      beats: 3,
      tutor: {
        say: ["Con un punto (x₀, y₀) y la pendiente m: y = y₀ + m(x − x₀)."],
        doubts: [{ id: "comprobar", label: "¿Cómo compruebo la ecuación?", message: "Sustituye las coordenadas de los dos puntos: los dos tienen que cumplirla." }],
      },
    },
    {
      title: "Reto: una recta con dirección (3, 2)",
      done: solved,
      tutor: {
        say: ["Arrastra B para que la recta AB tenga vector dirección (3, 2)."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Desde A, avanza 3 a la derecha y sube 2. También vale el doble: 6 y 4." }],
      },
    },
  ];

  const A: V = [-2, 1];
  const B: V = [6, 5];

  return (
    <Notebook lessonId="n4a-94" title="Ecuación de una recta y vector dirección" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · vector dirección">El vector dirección</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">La recta pasa por A(−2, 1) y B(6, 5).</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\overrightarrow{AB} = (8, 4)" />
                    <p>es un vector dirección de la recta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cualquier múltiplo suyo también lo es. El más sencillo:</p>
                    <Formula tex="\vec{d} = \tfrac{1}{4}(8, 4) = (2, 1)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Cada flecha (2, 1) colocada sobre la recta lleva de un punto de la recta a otro.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Recta por A y B con su vector dirección">
                    {(plot) => (
                      <>
                        <LineThrough plot={plot} p={A} d={[2, 1]} />
                        <Arrow plot={plot} from={A} to={B} color={C.curve} />
                        {beat >= 1 &&
                          [0, 1, 2, 3].map((k) => (
                            <Arrow key={k} plot={plot} from={[A[0] + 2 * k, A[1] + k - 0.6]} to={[A[0] + 2 * k + 2, A[1] + k + 0.4]} color={C.point} width={2.2} />
                          ))}
                        <Dot plot={plot} p={A} name="A" dx={-10} dy={-8} />
                        <Dot plot={plot} p={B} name="B" dx={-10} />
                        {beat >= 1 && <PText plot={plot} at={[3, 1.9]} dy={20} text="(2, 1)" color={C.point} />}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · pendiente">De la dirección a la pendiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Con vector dirección d = (2, 1):</p>
                  <Reveal at={0} beat={beat}>
                    <p>Por cada 2 que se avanza a la derecha, la recta sube 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\vec{d} = (a, b) \;\Rightarrow\; m = \dfrac{b}{a} = \dfrac{1}{2}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Con d = (3, 2), m = 2/3. Con d = (4, −2), m = −2/4 = −1/2: la recta baja.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Pendiente a partir del vector dirección">
                    {(plot) => (
                      <>
                        <LineThrough plot={plot} p={A} d={[2, 1]} />
                        <line x1={plot.x(0)} x2={plot.x(2)} y1={plot.y(2)} y2={plot.y(2)} stroke={C.secant} strokeWidth={2.4} pointerEvents="none" />
                        <line x1={plot.x(2)} x2={plot.x(2)} y1={plot.y(2)} y2={plot.y(3)} stroke={C.tangent} strokeWidth={2.4} pointerEvents="none" />
                        <PText plot={plot} at={[1, 2]} dy={18} text="2" color={C.secant} />
                        <PText plot={plot} at={[2, 2.5]} dx={10} dy={5} anchor="start" text="1" color={C.tangent} />
                        {beat >= 2 && (
                          <>
                            <LineThrough plot={plot} p={[4, 4]} d={[4, -2]} color={C.derivative} dashed />
                            <PText plot={plot} at={[8, 2]} dy={-10} text="m = −1/2" color={C.derivative} />
                          </>
                        )}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · ecuación punto-pendiente">La ecuación de la recta</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Recta por A(−2, 1) con pendiente 1/2:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="y = y_0 + m(x - x_0) = 1 + \tfrac{1}{2}(x + 2)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = \tfrac{1}{2}x + 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Comprobación con B(6, 5): ½ · 6 + 2 = 5.</p>
                    <Note tone="green">n = 2 es donde la recta corta al eje Y.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Recta y = x/2 + 2">
                    {(plot) => (
                      <>
                        <LineThrough plot={plot} p={A} d={[2, 1]} color={beat >= 1 ? C.point : C.muted} width={2.4} />
                        <Dot plot={plot} p={A} name="A" dx={-10} dy={-8} />
                        {beat >= 2 && (
                          <>
                            <Dot plot={plot} p={B} name="B(6, 5)" dx={-14} dy={-10} />
                            <Dot plot={plot} p={[0, 2]} name="(0, 2)" color={C.tangent} dx={10} dy={16} />
                          </>
                        )}
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const d = sub(state.b, A94);
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Una recta con dirección (3, 2)</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra B para que la recta AB tenga como vector dirección <strong>d = (3, 2)</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Plane label="Reto: recta por A con vector dirección (3, 2)">
                  {(plot) => (
                    <>
                      <Arrow plot={plot} from={[6, 0]} to={[6 + D94[0], D94[1]]} color={C.curve} />
                      <PText plot={plot} at={[7.5, 1]} dx={10} dy={14} anchor="start" text="d" color={C.curve} size={16} />
                      <LineThrough plot={plot} p={A94} d={d} color={ink} width={2.4} />
                      <Dot plot={plot} p={A94} name="A" dx={-10} dy={-8} />
                      <PText plot={plot} at={state.b} dx={12} dy={-8} anchor="start" text="B" color={ink} />
                      <GridHandle plot={plot} p={state.b} label="Punto B de la recta" color={ink} onChange={(b) => setState((s) => ({ ...s, b, checked: false }))} />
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
