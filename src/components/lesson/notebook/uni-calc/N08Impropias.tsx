"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_2, Lectura, n } from "./dibujo";
import { AreaEntre, ArrastreX, Curva, Grafica, Horizontal, Rotulo, Vertical } from "./grafica";
import { N08_DOUBTS } from "./tema2-dudas";
import { M8, areaM8, checkM8, fM8 } from "./tema2";

/** Cálculo · Tema 2 · 8. Integrales impropias de primera especie (intervalo no acotado) y criterio de comparación. */

type State = { t: number; checked: boolean };
const INITIAL: State = { t: M8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = typeof s.t === "number" && s.t >= M8.tMin && s.t <= M8.tMax ? s.t : M8.initial;
  return { t, checked: s.checked === true };
};

const VISTA = { xMin: -0.4, xMax: 14.5, yMin: -0.1, yMax: 1.2 };

/** Se integra hasta t y se hace crecer t. */
function LimiteFigure({ beat }: { beat: number }) {
  const t = beat >= 1 ? 12 : 4;
  return (
    <Grafica label="La integral hasta infinito es el límite de la integral hasta t cuando t crece" vista={VISTA} xMarcas={[{ v: 1, label: "1" }, { v: t, label: "t" }]} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={fM8} a={1} b={t} />
          <Curva e={e} f={fM8} from={0.9} />
          <Vertical e={e} x={t} color={CAL.p} dashed={false} width={1.4} />
        </>
      )}
    </Grafica>
  );
}

/** 1/x frente a 1/x²: una diverge y la otra converge. */
function ComparaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="1/x y 1/x² desde 1: la primera baja demasiado despacio y su área es infinita; la segunda tiene área 1" vista={VISTA} xMarcas={[{ v: 1, label: "1" }]} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={(x) => 1 / x} a={1} b={14.5} color={CAL.bad} opacity={0.14} />
          <Curva e={e} f={(x) => 1 / x} from={0.9} color={CAL.bad} />
          <Rotulo e={e} x={11} y={0.2} color={CAL.bad} bold>
            1/x: diverge
          </Rotulo>
          {beat >= 1 && (
            <>
              <AreaEntre e={e} f={fM8} a={1} b={14.5} color={CAL.ok} opacity={0.3} />
              <Curva e={e} f={fM8} from={0.9} color={CAL.ok} />
              <Rotulo e={e} x={4.4} y={0.24} color={CAL.ok} bold>
                1/x²: converge a 1
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Criterio: f se comporta como K/x^α en el infinito. */
function CriterioFigure({ beat }: { beat: number }) {
  const f = (x: number) => (x + 1) / (x * x * x + 1);
  return (
    <Grafica label="(x + 1)/(x³ + 1) se pega a 1/x² en el infinito: tienen el mismo carácter" vista={VISTA} xMarcas={[{ v: 1, label: "1" }]} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Curva e={e} f={f} from={0.9} />
          {beat >= 1 && (
            <>
              <Curva e={e} f={fM8} from={0.9} color={CAL.ok} dashed width={2} />
              <Rotulo e={e} x={6} y={0.3} color={CAL.ok} bold>
                ∼ 1/x²
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ t, solved, onChange }: { t: number; solved: boolean; onChange: (t: number) => void }) {
  return (
    <Grafica
      label="Reto: límite t con área bajo 1/x² desde 1 igual a 0,9"
      vista={VISTA}
      xMarcas={[{ v: 1, label: "1" }, { v: 5, label: "5" }, { v: 10, label: "10" }]}
      yMarcas={[{ v: 1, label: "1" }]}
      interactive
      overlay={() => <Lectura x={290} y={20} w={160} lines={[`t = ${n(t)}`, `área = ${n(areaM8(t), 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={fM8} a={1} b={t} color={solved ? CAL.ok : CAL.f} opacity={0.25} />
          <Curva e={e} f={fM8} from={0.9} />
          <Horizontal e={e} y={1} color={CAL.muted} />
          <Vertical e={e} x={t} color={solved ? CAL.ok : CAL.p} dashed={false} width={1.4} />
          <ArrastreX e={e} x={t} f={fM8} label={`Límite superior t: ${n(t)}`} min={M8.tMin} max={M8.tMax} paso={M8.step} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function N08Impropias() {
  const [state, setState] = useNotebookState("cal2-08", INITIAL, validate);
  const result = state.checked ? checkM8(state.t) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Integrar hasta el infinito", beats: 2, tutor: { doubts: N08_DOUBTS[0] } },
    { title: "Convergente o divergente", beats: 2, tutor: { doubts: N08_DOUBTS[1] } },
    { title: "Criterio de comparación", beats: 2, tutor: { doubts: N08_DOUBTS[2] } },
    { title: "Cómo se calcula: una impropia de primera especie", tutor: { doubts: N08_DOUBTS[3] } },
    { title: "Reto: el área que se acerca a 1", done: solved, tutor: { doubts: N08_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-08" title="Impropias de primera especie" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un límite de integrales">Integrar hasta el infinito</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el intervalo no está acotado, la integral es impropia de primera especie. Se integra hasta t y se pasa al límite:</p>
                    <Formula tex={String.raw`\int_a^{+\infty} f(x)\,dx = \lim_{t \to +\infty} \int_a^t f(x)\,dx`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si es de −∞ a +∞, se parte en un punto c y cada mitad tiene que converger por su cuenta.</p>
                  </Reveal>
                </div>
                <div>
                  <LimiteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; un área infinita puede ser finita">Convergente o divergente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el límite es un número, la integral es convergente; si es infinito, divergente; si no existe, oscilante.</p>
                    <Formula tex={String.raw`\int_1^{+\infty} \frac{dx}{x} = \lim_{t \to +\infty} \ln t = +\infty`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\int_1^{+\infty} \frac{dx}{x^2} = \lim_{t \to +\infty} \left(1 - \frac{1}{t}\right) = 1`} />
                    <Note tone="purple">En general, la integral de 1/x^α desde 1 converge si α &gt; 1 y diverge si α ≤ 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <ComparaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; decidir sin calcular">Criterio de comparación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con f ≥ 0, se compara con 1/x^α en el infinito:</p>
                    <Formula tex={String.raw`\lim_{x \to +\infty} \frac{f(x)}{1/x^{\alpha}} = K`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si K es un número distinto de 0, la integral se comporta como la de 1/x^α. Si K ≠ +∞ y α &gt; 1, converge; si K ≠ 0 y α ≤ 1, diverge.</p>
                    <Note tone="blue">Para elegir α se mira el grado: arriba menos abajo.</Note>
                  </Reveal>
                </div>
                <div>
                  <CriterioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una impropia de primera especie</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide estudiar el carácter de una integral hasta +∞ y, si converge, su valor.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-08-calculo"
                  steps={[
                    { tex: String.raw`\int_a^{+\infty} f = \lim_{t \to +\infty} \int_a^t f`, reason: "Se escribe como límite." },
                    { tex: String.raw`\int_a^t f = G(t) - G(a)`, reason: "Barrow hasta t, con t como si fuera un número." },
                    { tex: String.raw`\lim_{t \to +\infty} \big(G(t) - G(a)\big)`, reason: "Si el límite es finito, converge y ese es su valor." },
                    { tex: String.raw`f \sim \frac{K}{x^{\alpha}}`, reason: "Si no hay primitiva cómoda, basta el criterio de comparación." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el área que se acerca a 1</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  El área bajo <M tex="1/x^2" /> desde 1 hasta t nunca pasa de 1. Lleva t hasta donde el área vale justo 0,9.
                </p>
                <p className="nb-caption">Arrastra el punto por la curva.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure t={state.t} solved={solved} onChange={(t) => setState({ t, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
