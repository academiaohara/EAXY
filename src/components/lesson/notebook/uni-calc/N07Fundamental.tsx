"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_2, Lectura, n, q } from "./dibujo";
import { AreaEntre, ArrastreX, Curva, Grafica, Punto, Recta, Rotulo, Vertical } from "./grafica";
import { N07_DOUBTS } from "./tema2-dudas";
import { M7, checkM7, fM7, integralM7 } from "./tema2";

/** Cálculo · Tema 2 · 7. Función integral, teorema fundamental del Cálculo y regla de Barrow. */

type State = { x: number; checked: boolean };
const INITIAL: State = { x: M7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const x = typeof s.x === "number" && s.x >= M7.xMin && s.x <= M7.xMax ? s.x : M7.initial;
  return { x, checked: s.checked === true };
};

const f = (t: number) => 0.5 + 0.6 * t;
const F = (x: number) => 0.5 * x + 0.3 * x * x;

/** La función integral: el área desde a hasta x, que crece al mover x. */
function IntegralFigure({ beat }: { beat: number }) {
  const x = beat >= 1 ? 2.6 : 1.4;
  return (
    <Grafica label="F(x) es el área bajo f desde 0 hasta x: al mover x, el área crece" vista={{ xMin: -0.2, xMax: 3.4, yMin: -0.2, yMax: 2.6 }} xLabel="t" xMarcas={[{ v: x, label: "x" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={f} a={0} b={x} />
          <Curva e={e} f={f} />
          <Vertical e={e} x={x} color={CAL.p} dashed={false} width={1.4} />
          <Rotulo e={e} x={x / 2} y={0.4} color={CAL.f} bold>
            F(x)
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

/** F′ = f: la pendiente de F en x es la altura de f en x. */
function TfcFigure({ beat }: { beat: number }) {
  const x0 = 1.5;
  return (
    <Grafica label="La pendiente de la función integral F en x es la altura de f en x" vista={{ xMin: -0.2, xMax: 3.4, yMin: -0.2, yMax: 4.6 }}>
      {(e) => (
        <>
          <Curva e={e} f={f} color={CAL.g} />
          <Curva e={e} f={F} />
          <Rotulo e={e} x={3} y={4.2} color={CAL.f} bold>
            F
          </Rotulo>
          <Rotulo e={e} x={3.1} y={2.05} color={CAL.g} bold>
            f
          </Rotulo>
          {beat >= 1 && (
            <>
              <Recta e={e} x0={x0} y0={F(x0)} m={f(x0)} color={CAL.ok} />
              <Punto e={e} x={x0} y={F(x0)} color={CAL.ok} />
              <Punto e={e} x={x0} y={f(x0)} color={CAL.g} />
              <Vertical e={e} x={x0} color={CAL.muted} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Barrow: el área es G(b) − G(a) con cualquier primitiva. */
function BarrowFigure({ beat }: { beat: number }) {
  const a = 0.6;
  const b = 2.8;
  return (
    <Grafica label="Regla de Barrow: el área de a a b es la subida de la primitiva entre a y b" vista={{ xMin: -0.2, xMax: 3.4, yMin: -0.2, yMax: 4.6 }} xMarcas={[{ v: a, label: "a" }, { v: b, label: "b" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={f} a={a} b={b} color={CAL.g} />
          <Curva e={e} f={f} color={CAL.g} />
          {beat >= 1 && (
            <>
              <Curva e={e} f={F} />
              <Punto e={e} x={a} y={F(a)} />
              <Punto e={e} x={b} y={F(b)} />
              <line x1={q(e.X(b))} y1={q(e.Y(F(a)))} x2={q(e.X(b))} y2={q(e.Y(F(b)))} stroke={CAL.ok} strokeWidth={3} />
              <line x1={q(e.X(a))} y1={q(e.Y(F(a)))} x2={q(e.X(b))} y2={q(e.Y(F(a)))} stroke={CAL.muted} strokeDasharray="5 4" />
              <Rotulo e={e} x={b} y={(F(a) + F(b)) / 2} dx={8} anchor="start" color={CAL.ok} bold>
                G(b) − G(a)
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ x, solved, onChange }: { x: number; solved: boolean; onChange: (x: number) => void }) {
  return (
    <Grafica
      label="Reto: punto donde la función integral de 2 − t alcanza su máximo"
      vista={{ xMin: -0.3, xMax: 4.4, yMin: -2.4, yMax: 2.8 }}
      interactive
      overlay={() => <Lectura x={300} y={20} w={150} lines={[`x = ${n(x)}`, `F(x) = ${n(integralM7(x), 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={fM7} a={0} b={Math.min(x, 2)} color={CAL.ok} opacity={0.2} />
          {x > 2 && <AreaEntre e={e} f={fM7} a={2} b={x} color={CAL.bad} opacity={0.2} />}
          <Curva e={e} f={fM7} color={CAL.g} />
          <Curva e={e} f={integralM7} />
          <Rotulo e={e} x={0.4} y={2.1} color={CAL.g} bold>
            f(t) = 2 − t
          </Rotulo>
          <ArrastreX e={e} x={x} f={integralM7} label={`Punto x sobre F: ${n(x)}`} min={M7.xMin} max={M7.xMax} paso={M7.step} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function N07Fundamental() {
  const [state, setState] = useNotebookState("cal2-07", INITIAL, validate);
  const result = state.checked ? checkM7(state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "La función integral", beats: 2, tutor: { doubts: N07_DOUBTS[0] } },
    { title: "Teorema fundamental del Cálculo", beats: 2, tutor: { doubts: N07_DOUBTS[1] } },
    { title: "Regla de Barrow", beats: 2, tutor: { doubts: N07_DOUBTS[2] } },
    { title: "Cómo se calcula: derivar una integral", tutor: { doubts: N07_DOUBTS[3] } },
    { title: "Reto: el máximo de la función integral", done: solved, tutor: { doubts: N07_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-07" title="Teorema fundamental y Barrow" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el área como función del extremo">La función integral</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Fijado a, el área desde a hasta x depende de x. Es la función integral:</p>
                    <Formula tex={String.raw`F(x) = \int_a^x f(t)\,dt`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La variable de dentro, t, es muda: solo recorre el intervalo. La variable de F es el extremo x.</p>
                    <Note tone="blue">F es continua siempre que f sea integrable.</Note>
                  </Reveal>
                </div>
                <div>
                  <IntegralFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; integrar y derivar se deshacen">Teorema fundamental del Cálculo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f es continua, la función integral es derivable y su derivada es f:</p>
                    <Formula tex={String.raw`F'(x) = f(x)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al mover x un poco, el área crece una franja de altura f(x). Con un extremo g(x), se añade la cadena:</p>
                    <Formula tex={String.raw`\frac{d}{dx}\int_a^{g(x)} f(t)\,dt = f(g(x))\,g'(x)`} />
                    <Note tone="purple">Consecuencia: toda función continua tiene primitiva.</Note>
                  </Reveal>
                </div>
                <div>
                  <TfcFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; basta una primitiva">Regla de Barrow</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f es continua en [a; b] y G es cualquier primitiva:</p>
                    <Formula tex={String.raw`\int_a^b f(x)\,dx = \Big[G(x)\Big]_a^b = G(b) - G(a)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El área es lo que sube la primitiva de a a b. La constante c se va al restar.</p>
                    <Note tone="red">Barrow pide f continua en todo [a; b]: con una asíntota dentro, la integral es impropia.</Note>
                  </Reveal>
                </div>
                <div>
                  <BarrowFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: derivar una integral</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la derivada de una integral con límites que dependen de x, o un límite con una integral dentro.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-07-calculo"
                  steps={[
                    { tex: String.raw`\int_{h(x)}^{g(x)} f = \int_{a}^{g(x)} f - \int_{a}^{h(x)} f`, reason: "Si los dos límites varían, se parte en un punto fijo a." },
                    { tex: String.raw`\frac{d}{dx} = f(g(x))\,g'(x) - f(h(x))\,h'(x)`, reason: "Teorema fundamental con la regla de la cadena en cada trozo." },
                    { tex: String.raw`\lim \frac{\int_0^{x} f}{g(x)} = \frac{0}{0} \Rightarrow \text{L'Hôpital}`, reason: "En un límite 0/0, la derivada de la integral es inmediata." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el máximo de la función integral</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  <M tex={String.raw`F(x) = \int_0^x (2 - t)\,dt`} /> para x en [0; 4]. Lleva el punto al x donde F es máxima.
                </p>
                <p className="nb-caption">Arrastra el punto por la curva de F; el área verde suma y la roja resta.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure x={state.x} solved={solved} onChange={(x) => setState({ x, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
