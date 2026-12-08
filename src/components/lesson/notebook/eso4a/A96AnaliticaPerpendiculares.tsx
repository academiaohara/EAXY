"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, type Plot } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Arrow, Dot, GridHandle, LineThrough, Plane, PText } from "./analitica-dibujo";
import { checkPerpendicular, D96, sub, T96, type V } from "./analitica";

export { checkPerpendicular };

type State = { q: V; checked: boolean };
const INITIAL: State = { q: [7, 3], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const q = Array.isArray(s.q) ? s.q : INITIAL.q;
  return { q: [Math.round(num(q[0], 7, -3, 10)), Math.round(num(q[1], 3, -1, 6))], checked: s.checked === true };
};

/** Marca de ángulo recto en `p` entre las direcciones `d1` y `d2`. */
function RightAngle({ plot, p, d1, d2, color = C.tangent }: { plot: Plot; p: V; d1: V; d2: V; color?: string }) {
  const unit = (d: V): V => {
    const l = Math.hypot(d[0], d[1]);
    return [(d[0] / l) * 0.45, (d[1] / l) * 0.45];
  };
  const a = unit(d1);
  const b = unit(d2);
  const pts: V[] = [
    [p[0] + a[0], p[1] + a[1]],
    [p[0] + a[0] + b[0], p[1] + a[1] + b[1]],
    [p[0] + b[0], p[1] + b[1]],
  ];
  return <polyline points={pts.map(([x, y]) => `${plot.x(x)},${plot.y(y)}`).join(" ")} fill="none" stroke={color} strokeWidth={2} pointerEvents="none" />;
}

export default function A96AnaliticaPerpendiculares() {
  const [state, setState] = useNotebookState("n4a-96", INITIAL, validate);
  const result = state.checked ? checkPerpendicular(state.q) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Un vector perpendicular",
      beats: 3,
      tutor: {
        say: ["Para girar un vector un ángulo recto se intercambian sus coordenadas y se cambia el signo de una."],
        doubts: [{ id: "otro", label: "¿Vale (b, −a)?", message: "Sí: (b, −a) es el giro en el otro sentido. También es perpendicular." }],
      },
    },
    {
      title: "Pendientes de rectas perpendiculares",
      beats: 3,
      tutor: {
        say: ["Si dos rectas son perpendiculares, el producto de sus pendientes es −1."],
        doubts: [{ id: "horizontal", label: "¿Y una recta horizontal?", message: "Tiene pendiente 0. Su perpendicular es vertical y no tiene pendiente: la regla no se aplica." }],
      },
    },
    {
      title: "La perpendicular por un punto",
      beats: 3,
      tutor: {
        say: ["Se calcula la pendiente perpendicular y se usa la ecuación punto-pendiente con el punto dado."],
        doubts: [{ id: "inversa", label: "¿Cómo invierto −5/3?", message: "Se da la vuelta a la fracción y se cambia el signo: −1/(−5/3) = 3/5." }],
      },
    },
    {
      title: "Reto: la perpendicular por T",
      done: solved,
      tutor: {
        say: ["Arrastra Q para que la recta TQ sea perpendicular a r."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "r tiene dirección (3, 1). Un vector perpendicular es (−1, 3): desde T, uno a la izquierda y tres arriba." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4a-96" title="Rectas perpendiculares" level="4.º de ESO A" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const O: V = [3, 1];
          return (
            <>
              <PageHeading eyebrow="Explicar · giro de 90°">Un vector perpendicular</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Partimos de u = (3, 1).</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se intercambian las coordenadas y se cambia el signo de la primera:</p>
                    <Formula tex="(a, b) \;\to\; (-b, a) \qquad (3, 1) \;\to\; (-1, 3)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los dos vectores forman un ángulo recto.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Comprobación: 3 · (−1) + 1 · 3 = 0. Dos vectores son perpendiculares si esta suma de productos vale 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Vectores (3, 1) y (−1, 3)">
                    {(plot) => (
                      <>
                        <Arrow plot={plot} from={O} to={[6, 2]} color={C.curve} />
                        <PText plot={plot} at={[4.5, 1.5]} dy={18} text="(3, 1)" color={C.curve} />
                        {beat >= 0 && (
                          <>
                            <Arrow plot={plot} from={O} to={[2, 4]} color={C.point} />
                            <PText plot={plot} at={[2.5, 2.5]} dx={-10} anchor="end" text="(−1, 3)" color={C.point} />
                          </>
                        )}
                        {beat >= 1 && <RightAngle plot={plot} p={O} d1={[3, 1]} d2={[-1, 3]} />}
                        <Dot plot={plot} p={O} />
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );
        }

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · m₁ · m₂ = −1">Pendientes de rectas perpendiculares</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">La recta de dirección (3, 1) tiene pendiente 1/3; la de dirección (−1, 3), pendiente −3.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\tfrac{1}{3} \cdot (-3) = -1" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="m_2 = -\dfrac{1}{m_1}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si m₁ = 5/3, la perpendicular tiene m₂ = −3/5: se da la vuelta y se cambia el signo.</p>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Rectas de pendientes 1/3 y −3">
                    {(plot) => (
                      <>
                        <LineThrough plot={plot} p={[3, 2]} d={[3, 1]} color={C.curve} width={2.4} />
                        <LineThrough plot={plot} p={[3, 2]} d={[-1, 3]} color={C.point} width={2.4} />
                        <RightAngle plot={plot} p={[3, 2]} d1={[3, 1]} d2={[-1, 3]} />
                        <PText plot={plot} at={[8, 3.6]} dy={-8} text="m = 1/3" color={C.curve} />
                        <PText plot={plot} at={[2, 5]} dx={10} anchor="start" text="m = −3" color={C.point} />
                      </>
                    )}
                  </Plane>
                </div>
              </div>
            </>
          );

        if (page === 2) {
          const T: V = [4, 1];
          return (
            <>
              <PageHeading eyebrow="Explicar · perpendicular por un punto">La perpendicular por un punto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Perpendicular a r: y = 2x − 3 que pasa por T(4, 1).</p>
                  <Reveal at={0} beat={beat}>
                    <p>r tiene m = 2, así que la perpendicular tiene m = −1/2.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="y = 1 - \tfrac{1}{2}(x - 4) = -\tfrac{1}{2}x + 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Las dos rectas se cortan en ángulo recto, en (2,4; 1,8).</Note>
                  </Reveal>
                </div>
                <div>
                  <Plane label="Perpendicular a y = 2x − 3 por T(4, 1)">
                    {(plot) => (
                      <>
                        <LineThrough plot={plot} p={[2, 1]} d={[1, 2]} color={C.curve} width={2.4} />
                        <PText plot={plot} at={[4.5, 6]} dx={10} anchor="start" text="r" color={C.curve} size={16} />
                        {beat >= 1 && (
                          <>
                            <LineThrough plot={plot} p={T} d={[2, -1]} color={C.point} width={2.4} />
                            <RightAngle plot={plot} p={[2.4, 1.8]} d1={[1, 2]} d2={[2, -1]} />
                          </>
                        )}
                        <Dot plot={plot} p={T} name="T" dy={18} />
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
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La perpendicular por T</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La recta r tiene vector dirección (3, 1). Arrastra Q para que la recta <strong>TQ</strong> sea <strong>perpendicular a r</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <Plane label="Reto: perpendicular a r por T">
                  {(plot) => (
                    <>
                      <LineThrough plot={plot} p={[-2, 0]} d={D96} color={C.curve} width={2.4} />
                      <PText plot={plot} at={[9, 3.67]} dy={-10} text="r" color={C.curve} size={16} />
                      <LineThrough plot={plot} p={T96} d={sub(state.q, T96)} color={ink} width={2.2} />
                      <Dot plot={plot} p={T96} name="T" dy={18} />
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
