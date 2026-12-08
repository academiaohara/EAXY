"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IntervalLine } from "../eso4b/IntervalLine";
import type { Interval } from "../eso4b/intervalos";
import { GraphStrip } from "./ecuaciones-dibujo";
import { checkIneqLineal, validateIv } from "./ecuaciones";

export { checkIneqLineal };

type State = { iv: Interval; checked: boolean };
const INITIAL: State = { iv: { a: 0, b: 1, ca: true, cb: true }, checked: false };
export default function G25InecuacionLineal() {
  const [state, setState] = useNotebookState("n1b-25", INITIAL, (raw) => validateIv(raw));
  const result = state.checked ? checkIneqLineal(state.iv) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Resolver y escribir la solución",
      beats: 3,
      tutor: {
        say: ["Se resuelve como una ecuación, cambiando el sentido si se multiplica o divide por un negativo, y se escribe como intervalo."],
        doubts: [{ id: "corchete", label: "¿Corchete o paréntesis?", message: "≤ y ≥ incluyen el extremo: corchete. < y > no lo incluyen: paréntesis." }],
      },
    },
    {
      title: "Interpretación gráfica",
      beats: 3,
      tutor: {
        say: ["Pasando todo a un miembro queda ax + b > 0: es buscar dónde la recta y = ax + b está por encima del eje X."],
        doubts: [{ id: "corte", label: "¿Dónde cambia?", message: "En el punto de corte con el eje, la raíz de ax + b." }],
      },
    },
    {
      title: "Coeficiente negativo",
      beats: 3,
      tutor: {
        say: ["Si la pendiente es negativa, la recta baja: por encima del eje queda a la izquierda del corte."],
        doubts: [{ id: "regla", label: "¿Es la misma regla de cambiar el sentido?", message: "Sí: el cambio de sentido algebraico es este giro en la gráfica." }],
      },
    },
    {
      title: "Reto: −3x + 6 < 0",
      done: solved,
      tutor: {
        say: ["La recta es y = −3x + 6. Construye abajo la solución de −3x + 6 < 0: mueve los extremos y abre o cierra cada uno."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Busca dónde la recta queda por debajo del eje X." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-25" title="Inecuaciones de primer grado y su gráfica" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · resolver">Resolver y escribir la solución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">5x − 3 ≥ 2x + 9</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="3x \geq 12" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x \geq 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="[4, +\infty)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Solución [4, +∞)">
                    {beat >= 1 && <IntervalLine iv={{ a: 4, b: null, ca: true, cb: false }} y={150} color={C.point} showNotation={beat >= 2} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1 || page === 2) {
          const f = page === 1 ? (x: number) => 2 * x - 6 : (x: number) => -2 * x + 4;
          return (
            <>
              <PageHeading eyebrow={page === 1 ? "Explicar · gráfica" : "Explicar · pendiente negativa"}>{page === 1 ? "Interpretación gráfica" : "Coeficiente negativo"}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">{page === 1 ? "2x − 6 > 0" : "−2x + 4 ≥ 0"}</p>
                  <Reveal at={0} beat={beat}>
                    <p>{page === 1 ? "La recta y = 2x − 6 corta el eje en x = 3." : "La recta y = −2x + 4 corta el eje en x = 2."}</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>{page === 1 ? "Por encima del eje: a la derecha del 3." : "Por encima del eje: a la izquierda del 2, porque la recta baja."}</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={page === 1 ? "x > 3 \\;\\Rightarrow\\; (3, +\\infty)" : "x \\leq 2 \\;\\Rightarrow\\; (-\\infty, 2]"} />
                    {page === 2 && <Note tone="green">Al despejar: −2x ≥ −4 y, dividiendo entre −2, x ≤ 2.</Note>}
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta y solución en la recta real">
                    <GraphStrip axisY={130} unit={12} bottom={225} shade={beat >= 1 ? "above" : undefined} fns={[{ f, color: C.curve }]} />
                    {beat >= 2 && (
                      <IntervalLine
                        iv={page === 1 ? { a: 3, b: null, ca: false, cb: false } : { a: null, b: 2, ca: false, cb: true }}
                        y={270}
                        color={C.point}
                        showNotation={false}
                      />
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">−3x + 6 &lt; 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Construye en la recta de abajo la solución de <strong>−3x + 6 &lt; 0</strong>. Arrastra un extremo más allá del borde para llevarlo a ±∞ y toca su paréntesis para abrirlo o cerrarlo.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: solución de −3x + 6 < 0" data-notebook-interactive="true">
                  <GraphStrip axisY={130} unit={10} bottom={210} fns={[{ f: (x) => -3 * x + 6, color: C.curve }]} />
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
