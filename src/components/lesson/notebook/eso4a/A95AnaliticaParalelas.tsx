"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Dot, GridHandle, LineThrough, Plane, PText } from "./analitica-dibujo";
import { checkParalela, D95, sub, T95, type V } from "./analitica";

export { checkParalela };

type State = { q: V; checked: boolean };
const INITIAL: State = { q: [7, 3], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const q = Array.isArray(s.q) ? s.q : INITIAL.q;
  return { q: [Math.round(num(q[0], 7, -3, 10)), Math.round(num(q[1], 3, -1, 6))], checked: s.checked === true };
};

/** Escalón de pendiente: avanza `a` y sube `b` desde `p`. */
function Step({ plot, p, a, b, color = C.secant }: { plot: Parameters<typeof Dot>[0]["plot"]; p: V; a: number; b: number; color?: string }) {
  return (
    <g pointerEvents="none">
      <line x1={plot.x(p[0])} x2={plot.x(p[0] + a)} y1={plot.y(p[1])} y2={plot.y(p[1])} stroke={color} strokeWidth={2} />
      <line x1={plot.x(p[0] + a)} x2={plot.x(p[0] + a)} y1={plot.y(p[1])} y2={plot.y(p[1] + b)} stroke={color} strokeWidth={2} />
    </g>
  );
}

export default function A95AnaliticaParalelas() {
  const [state, setState] = useNotebookState("n4a-95", INITIAL, validate);
  const result = state.checked ? checkParalela(state.q) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Misma pendiente",
      beats: 3,
      tutor: {
        say: ["Dos rectas son paralelas si tienen la misma dirección: el mismo vector dirección o la misma pendiente."],
        doubts: [{ id: "n", label: "¿Y la ordenada en el origen?", message: "Tiene que ser distinta. Si también coincide, no son dos rectas paralelas: es la misma recta." }],
      },
    },
    {
      title: "Pendiente de Ax + By + C = 0",
      beats: 3,
      tutor: {
        say: ["Para leer la pendiente de una recta en forma general, se despeja y."],
        doubts: [{ id: "atajo", label: "¿Hay un atajo?", message: "Sí: m = −A/B. Para 2x + 5y − 4 = 0, m = −2/5." }],
      },
    },
    {
      title: "La paralela por un punto",
      beats: 3,
      tutor: {
        say: ["La paralela por un punto T tiene la misma pendiente y pasa por T: se usa la ecuación punto-pendiente."],
        doubts: [{ id: "comprobar", label: "¿Cómo lo compruebo?", message: "Sustituye T en la ecuación y comprueba que la pendiente es la de r." }],
      },
    },
    {
      title: "Reto: la paralela por T",
      done: solved,
      tutor: {
        say: ["Arrastra Q para que la recta TQ sea paralela a r."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "r sube 1 por cada 2 hacia la derecha. Haz lo mismo desde T." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-95" title="Rectas paralelas" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · paralelas">Misma pendiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">r: y = ½x + 2 y s: y = ½x − 1.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Las dos suben 1 por cada 2 hacia la derecha: tienen pendiente 1/2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Comparten el vector dirección (2, 1): nunca se cortan.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="r \parallel s \iff m_r = m_s \ \text{y}\ n_r \ne n_s" />
                  </Reveal>
                </div>
                <div>
                  <Plane label="Dos rectas paralelas de pendiente 1/2">
                    {(plot) => (
                      <>
                        <LineThrough plot={plot} p={[0, 2]} d={[2, 1]} color={C.curve} width={2.4} />
                        <LineThrough plot={plot} p={[0, -1]} d={[2, 1]} color={C.point} width={2.4} />
                        <PText plot={plot} at={[-2, 1]} dy={-10} text="r" color={C.curve} size={16} />
                        <PText plot={plot} at={[8, 3]} dy={18} text="s" color={C.point} size={16} />
                        {beat >= 0 && (
                          <>
                            <Step plot={plot} p={[2, 3]} a={2} b={1} />
                            <Step plot={plot} p={[4, 1]} a={2} b={1} />
                          </>
                        )}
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
              <PageHeading eyebrow="Explicar · forma general">Pendiente de Ax + By + C = 0</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">r: 2x + 5y − 4 = 0.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se despeja y:</p>
                    <Formula tex="5y = -2x + 4 \;\Rightarrow\; y = -\tfrac{2}{5}x + \tfrac{4}{5}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="m = -\tfrac{2}{5}" />
                    <p>Por cada 5 hacia la derecha, la recta baja 2.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En Ax + By + C = 0, la pendiente es m = −A/B y un vector dirección es (B, −A) = (5, −2).</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Recta 2x + 5y − 4 = 0">
                    {(plot) => (
                      <>
                        <LineThrough plot={plot} p={[2, 0]} d={[5, -2]} color={C.curve} width={2.4} />
                        {beat >= 1 && <Step plot={plot} p={[-3, 2]} a={5} b={-2} />}
                        {beat >= 1 && <PText plot={plot} at={[-0.5, 2]} dy={-10} text="5" color={C.secant} />}
                        {beat >= 1 && <PText plot={plot} at={[2, 1]} dx={10} anchor="start" text="−2" color={C.secant} />}
                        <Dot plot={plot} p={[2, 0]} name="(2, 0)" dy={18} />
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 2) {
          const T: V = [-1, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · paralela por un punto">La paralela por un punto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Paralela a r: 2x + 5y − 4 = 0 que pasa por T(−1, 4).</p>
                  <Reveal at={0} beat={beat}>
                    <p>Misma pendiente que r: m = −2/5.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = 4 - \tfrac{2}{5}(x + 1)" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="y = -\tfrac{2}{5}x + \tfrac{18}{5}" />
                    <Note tone="blue">En forma general: 2x + 5y − 18 = 0. Solo cambia el término independiente.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Paralela a r por T(−1, 4)">
                    {(plot) => (
                      <>
                        <LineThrough plot={plot} p={[2, 0]} d={[5, -2]} color={C.curve} width={2.4} />
                        <PText plot={plot} at={[7, -2]} dx={10} dy={-30} anchor="start" text="r" color={C.curve} size={16} />
                        {beat >= 1 && <LineThrough plot={plot} p={T} d={[5, -2]} color={C.point} width={2.4} />}
                        <Dot plot={plot} p={T} name="T" />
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
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La paralela por T</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La recta r es y = ½x + 1. Arrastra Q para que la recta <strong>TQ</strong> sea <strong>paralela a r</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Plane label="Reto: paralela a r por T">
                  {(plot) => (
                    <>
                      <LineThrough plot={plot} p={[0, 1]} d={D95} color={C.curve} width={2.4} />
                      <PText plot={plot} at={[-2, 0]} dy={-10} text="r" color={C.curve} size={16} />
                      <LineThrough plot={plot} p={T95} d={sub(state.q, T95)} color={ink} width={2.2} />
                      <Dot plot={plot} p={T95} name="T" dy={18} />
                      <PText plot={plot} at={state.q} dx={12} dy={-8} anchor="start" text="Q" color={ink} />
                      <GridHandle plot={plot} p={state.q} label="Punto Q" color={ink} onChange={(q) => setState((s) => ({ ...s, q, checked: false }))} />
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
