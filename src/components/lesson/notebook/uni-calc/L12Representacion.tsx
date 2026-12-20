"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n } from "./dibujo";
import { ArrastreY, Curva, Grafica, Horizontal, Punto, Recta, Rotulo, Segmento, Vertical } from "./grafica";
import { L12_DOUBTS } from "./tema1-dudas";
import { L12, checkL12, rectaL12 } from "./tema1";

/** Cálculo · Tema 1 · 12. Concavidad, puntos de inflexión, asíntotas y representación gráfica. */

type State = { ya: number; yb: number; checked: boolean };
const INITIAL: State = { ...L12.initial, checked: false };
const inRange = (v: unknown): v is number => typeof v === "number" && v >= L12.yMin && v <= L12.yMax;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    ya: inRange(s.ya) ? s.ya : L12.initial.ya,
    yb: inRange(s.yb) ? s.yb : L12.initial.yb,
    checked: s.checked === true,
  };
};

function ConvexaFigure({ beat }: { beat: number }) {
  const g = (x: number) => 0.25 * x ** 3 - 0.75 * x + 0.5;
  return (
    <Grafica label="Convexa a la derecha, cóncava a la izquierda e inflexión en medio" vista={{ xMin: -2.6, xMax: 2.6, yMin: -1.6, yMax: 2.6 }}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => (x <= 0 ? g(x) : NaN)} color={CAL.g} />
          <Curva e={e} f={(x) => (x >= 0 ? g(x) : NaN)} />
          <Segmento e={e} a={[0.6, g(0.6)]} b={[2.2, g(2.2)]} color={CAL.f} dashed />
          <Rotulo e={e} x={1.6} y={2.2} color={CAL.f} bold>
            convexa: f″ ≥ 0
          </Rotulo>
          <Segmento e={e} a={[-2.2, g(-2.2)]} b={[-0.6, g(-0.6)]} color={CAL.g} dashed />
          <Rotulo e={e} x={-1.6} y={2.2} color={CAL.g} bold>
            cóncava: f″ ≤ 0
          </Rotulo>
          {beat >= 1 && (
            <>
              <Recta e={e} x0={0} y0={g(0)} m={-0.75} color={CAL.p} dashed width={1.6} />
              <Punto e={e} x={0} y={g(0)} color={CAL.p} r={5.5} />
              <Rotulo e={e} x={0} y={g(0)} dx={10} dy={-10} color={CAL.p} anchor="start" bold>
                inflexión
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function AsintotasFigure({ beat }: { beat: number }) {
  const { f } = L12;
  return (
    <Grafica label="Asíntota vertical x = 1 y asíntota oblicua y = x + 1" vista={{ xMin: -5, xMax: 7, yMin: -7, yMax: 11 }}>
      {(e) => (
        <>
          <Curva e={e} f={f} />
          {beat >= 0 && <Vertical e={e} x={1} />}
          {beat >= 0 && (
            <Rotulo e={e} x={1} y={-6} dx={8} color={CAL.bad} anchor="start" bold>
              x = 1
            </Rotulo>
          )}
          {beat >= 1 && <Recta e={e} x0={0} y0={1} m={1} color={CAL.ok} dashed />}
          {beat >= 1 && (
            <Rotulo e={e} x={5.2} y={6.2} dx={-6} dy={18} color={CAL.ok} anchor="end" bold>
              y = x + 1
            </Rotulo>
          )}
          {beat >= 2 && (
            <>
              <Punto e={e} x={1 + Math.SQRT2} y={f(1 + Math.SQRT2)} color={CAL.p} />
              <Punto e={e} x={1 - Math.SQRT2} y={f(1 - Math.SQRT2)} color={CAL.p} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function EstudioFigure({ beat }: { beat: number }) {
  const h = (x: number) => x * Math.exp(-x);
  return (
    <Grafica label="Estudio completo de x por e elevado a menos x" vista={{ xMin: -1, xMax: 6, yMin: -1, yMax: 0.8 }}>
      {(e) => (
        <>
          <Horizontal e={e} y={0} color={CAL.ok} />
          <Curva e={e} f={h} />
          <Punto e={e} x={0} y={0} color={CAL.f} />
          <Punto e={e} x={1} y={h(1)} color={CAL.ok} r={5} />
          <Rotulo e={e} x={1} y={h(1)} dy={-12} color={CAL.ok}>
            máximo (1; 1/e)
          </Rotulo>
          {beat >= 1 && (
            <>
              <Punto e={e} x={2} y={h(2)} color={CAL.p} r={5} />
              <Rotulo e={e} x={2} y={h(2)} dx={8} dy={-8} color={CAL.p} anchor="start">
                inflexión x = 2
              </Rotulo>
              <Rotulo e={e} x={5} y={0} dy={-10} color={CAL.ok}>
                y = 0 a la derecha
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ ya, yb, solved, onChange }: { ya: number; yb: number; solved: boolean; onChange: (ya: number, yb: number) => void }) {
  const { f, xa, xb } = L12;
  const { m, n: c } = rectaL12(ya, yb);
  return (
    <Grafica
      label="Reto: coloca la asíntota oblicua de (x² + 1)/(x − 1)"
      vista={{ xMin: -5, xMax: 7, yMin: L12.yMin, yMax: L12.yMax }}
      interactive
      overlay={() => <Lectura x={44} y={16} w={168} lines={[`y = ${n(m, 2)} x ${c < 0 ? "−" : "+"} ${n(Math.abs(c), 2)}`]} tone={solved ? "ok" : "neutral"} />}
    >
      {(e) => (
        <>
          <Curva e={e} f={f} />
          <Vertical e={e} x={1} />
          <Recta e={e} x0={xa} y0={ya} m={m} color={solved ? CAL.ok : CAL.g} />
          <ArrastreY e={e} x={xa} y={ya} label={`Punto de la recta en x = −4: ${n(ya)}`} min={L12.yMin} max={L12.yMax} paso={L12.step} color={solved ? CAL.ok : CAL.p} onChange={(v) => onChange(v, yb)} />
          <ArrastreY e={e} x={xb} y={yb} label={`Punto de la recta en x = 6: ${n(yb)}`} min={L12.yMin} max={L12.yMax} paso={L12.step} color={solved ? CAL.ok : CAL.p} onChange={(v) => onChange(ya, v)} />
        </>
      )}
    </Grafica>
  );
}

export default function L12Representacion() {
  const [state, setState] = useNotebookState("cal1-12", INITIAL, validate);
  const result = state.checked ? checkL12(state.ya, state.yb) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Concavidad e inflexión", beats: 2, tutor: { doubts: L12_DOUBTS[0] } },
    { title: "Asíntotas", beats: 3, tutor: { doubts: L12_DOUBTS[1] } },
    { title: "Estudio completo de una función", beats: 2, tutor: { doubts: L12_DOUBTS[2] } },
    { title: "Cómo se calcula: la asíntota oblicua", tutor: { doubts: L12_DOUBTS[3] } },
    { title: "Reto: coloca la asíntota", done: solved, tutor: { doubts: L12_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-12" title="Concavidad, asíntotas y representación" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; hacia dónde se curva la gráfica">Concavidad e inflexión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>f es <strong>convexa</strong> si el segmento entre dos puntos de la gráfica queda por encima de ella, y <strong>cóncava</strong> si queda por debajo. Con f″:</p>
                    <Formula tex={String.raw`f'' \ge 0 \iff \text{convexa};\quad f'' \le 0 \iff \text{cóncava}`} />
                    <Note tone="red">Algunos libros usan los nombres al revés. Lo seguro es decir con qué signo de f″ se trabaja.</Note>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Un <strong>punto de inflexión</strong> es donde cambia la curvatura. Si f es dos veces derivable ahí, f″(x₀) = 0; y si además f‴(x₀) ≠ 0, seguro que lo es.</p>
                  </Reveal>
                </div>
                <div>
                  <ConvexaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; rectas a las que se pega la gráfica">Asíntotas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Vertical</strong> x = x₀ si algún lateral es ±∞. Se buscan donde se anula un denominador o en el borde del dominio.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Oblicua</strong> y = mx + n (por la derecha) si <M2 /> Si m = 0 es <strong>horizontal</strong>. Por la izquierda se repite con x → −∞.</p>
                    <Formula tex={String.raw`m = \lim_{x \to +\infty} \frac{f(x)}{x};\qquad n = \lim_{x \to +\infty} \big(f(x) - m\,x\big)`} />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Aquí <span className="nb-nowrap">(x² + 1)/(x − 1)</span> tiene x = 1, y = x + 1, y extremos en x = 1 ± √2.</p>
                  </Reveal>
                </div>
                <div>
                  <AsintotasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el orden de un estudio completo">Estudio completo de una función</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <ol>
                      <li>Dominio, simetrías y periodicidad.</li>
                      <li>Cortes con los ejes.</li>
                      <li>Continuidad y derivabilidad.</li>
                      <li>Monotonía y extremos (signo de f′).</li>
                    </ol>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <ol start={5}>
                      <li>Curvatura e inflexión (signo de f″).</li>
                      <li>Asíntotas.</li>
                      <li>Dibujo con todo lo anterior.</li>
                    </ol>
                    <Note tone="blue">Para x·e⁻ˣ: f′ = (1 − x)e⁻ˣ da el máximo en 1; f″ = (x − 2)e⁻ˣ da la inflexión en 2; y = 0 es asíntota por la derecha.</Note>
                  </Reveal>
                </div>
                <div>
                  <EstudioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la asíntota oblicua</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la asíntota oblicua (u horizontal) de f por la derecha o por la izquierda.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-12-calculo"
                  steps={[
                    { tex: String.raw`m = \lim_{x \to \pm\infty} \frac{f(x)}{x}`, reason: "Se calcula m. Si es ±∞ no hay asíntota oblicua por ese lado." },
                    { tex: String.raw`m = 0 \Rightarrow y = \lim_{x \to \pm\infty} f(x)`, reason: "Si m = 0, la asíntota es horizontal (si el límite es un número)." },
                    { tex: String.raw`n = \lim_{x \to \pm\infty} \big(f(x) - m\,x\big)`, reason: "Con m ≠ 0 se calcula n; tiene que salir un número." },
                    { tex: String.raw`y = m\,x + n`, reason: "La asíntota. En una racional, m y n salen también de dividir los polinomios." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: coloca la asíntota</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Coloca la recta naranja sobre la asíntota oblicua de <span className="nb-nowrap">f(x) = (x² + 1)/(x − 1)</span>.</p>
                <p className="nb-caption">Arrastra los dos puntos de la recta, en x = −4 y en x = 6.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure ya={state.ya} yb={state.yb} solved={solved} onChange={(ya, yb) => setState({ ya, yb, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

/** Frase de la definición de asíntota oblicua, en TeX dentro del párrafo. */
function M2() {
  return <span className="nb-nowrap">f(x) − (mx + n) → 0 cuando x → +∞.</span>;
}
