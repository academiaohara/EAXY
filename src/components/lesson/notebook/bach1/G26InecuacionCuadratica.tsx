"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IntervalLine } from "../eso4b/IntervalLine";
import type { Interval } from "../eso4b/intervalos";
import { GraphStrip, gx } from "./ecuaciones-dibujo";
import { checkIneqCuadratica, validateIv } from "./ecuaciones";

export { checkIneqCuadratica };

type State = { iv: Interval; checked: boolean };
const INITIAL: State = { iv: { a: 0, b: 1, ca: true, cb: true }, checked: false };

export default function G26InecuacionCuadratica() {
  const [state, setState] = useNotebookState("n1b-26", INITIAL, (raw) => validateIv(raw));
  const result = state.checked ? checkIneqCuadratica(state.iv) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "El signo de la parábola",
      beats: 3,
      tutor: {
        say: ["Para ax² + bx + c < 0 se buscan las raíces y se mira dónde la parábola queda por debajo del eje."],
        doubts: [{ id: "a", label: "¿Importa el signo de a?", message: "Sí: con a > 0 la parábola abre hacia arriba y es negativa entre las raíces; con a < 0, al revés." }],
      },
    },
    {
      title: "Entre las raíces o fuera",
      beats: 3,
      tutor: {
        say: ["Con a > 0: menor que 0 entre las raíces; mayor que 0 fuera de ellas, en dos semirrectas."],
        doubts: [{ id: "union", label: "¿Cómo se escribe «fuera»?", message: "Como unión de dos intervalos: (−∞, r₁) ∪ (r₂, +∞)." }],
      },
    },
    {
      title: "Sin raíces",
      beats: 3,
      tutor: {
        say: ["Si Δ < 0, la parábola no corta el eje: tiene siempre el mismo signo."],
        doubts: [{ id: "solucion", label: "¿Entonces?", message: "La inecuación se cumple para todo x o no se cumple nunca, según ese signo." }],
      },
    },
    {
      title: "Reto: x² − x − 6 < 0",
      done: solved,
      tutor: {
        say: ["La parábola es y = x² − x − 6. Construye abajo la solución de x² − x − 6 < 0."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Las raíces son las de x² − x − 6 = 0. ¿Entre ellas la parábola está por encima o por debajo?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-26" title="Inecuaciones de segundo grado" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · signo">El signo de la parábola</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x² − 5x + 6 ≤ 0</p>
                  <Reveal at={0} beat={beat}>
                    <p>Raíces: x = 2 y x = 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Entre 2 y 3 la parábola está por debajo del eje.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="[2, 3]" />
                    <Note tone="blue">≤ incluye las raíces: corchetes.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parábola x² − 5x + 6 y su parte negativa">
                    <GraphStrip axisY={150} unit={14} bottom={225} shade={beat >= 1 ? "below" : undefined} fns={[{ f: (x) => x * x - 5 * x + 6, color: C.curve }]}>
                      {[2, 3].map((r) => <circle key={r} cx={gx(r)} cy={150} r={5} fill={C.point} />)}
                    </GraphStrip>
                    {beat >= 2 && <IntervalLine iv={{ a: 2, b: 3, ca: true, cb: true }} y={270} color={C.point} showNotation={false} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · fuera de las raíces">Entre las raíces o fuera</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x² − 2x − 3 &gt; 0</p>
                  <Reveal at={0} beat={beat}>
                    <p>Raíces: x = −1 y x = 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por encima del eje: a la izquierda de −1 y a la derecha de 3.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="(-\infty, -1) \cup (3, +\infty)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parábola x² − 2x − 3 y sus partes positivas">
                    <GraphStrip axisY={160} unit={10} bottom={230} shade={beat >= 1 ? "above" : undefined} fns={[{ f: (x) => x * x - 2 * x - 3, color: C.curve }]}>
                      {[-1, 3].map((r) => <circle key={r} cx={gx(r)} cy={160} r={5} fill={C.point} />)}
                    </GraphStrip>
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · Δ negativo">Sin raíces</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x² + 2x + 5</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\Delta = 4 - 20 = -16 < 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La parábola está siempre por encima del eje.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>x² + 2x + 5 &gt; 0: todo ℝ. x² + 2x + 5 &lt; 0: ninguna solución.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parábola sin cortes con el eje">
                    <GraphStrip axisY={250} unit={10} bottom={300} shade={beat >= 1 ? "above" : undefined} fns={[{ f: (x) => x * x + 2 * x + 5, color: C.curve }]} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">x² − x − 6 &lt; 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Construye en la recta de abajo la solución de <strong>x² − x − 6 &lt; 0</strong>: mueve los extremos y toca cada uno para abrirlo o cerrarlo.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: solución de x² − x − 6 < 0" data-notebook-interactive="true">
                  <GraphStrip axisY={130} unit={9} bottom={210} fns={[{ f: (x) => x * x - x - 6, color: C.curve }]} />
                  <IntervalLine iv={state.iv} y={265} color={ink} showNotation={false} onChange={(iv) => setState(() => ({ iv, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
