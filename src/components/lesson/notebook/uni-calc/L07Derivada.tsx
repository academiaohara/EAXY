"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n } from "./dibujo";
import { ArrastreY, Curva, Grafica, Punto, Recta, Rotulo, Segmento } from "./grafica";
import { L07_DOUBTS } from "./tema1-dudas";
import { L7, checkL7, rectaL7 } from "./tema1";

/** Cálculo · Tema 1 · 7. La derivada: definición, derivadas laterales y derivabilidad. */

type State = { y1: number; y2: number; checked: boolean };
const INITIAL: State = { ...L7.initial, checked: false };
const inRange = (v: unknown): v is number => typeof v === "number" && v >= L7.yMin && v <= L7.yMax;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return {
    y1: inRange(s.y1) ? s.y1 : L7.initial.y1,
    y2: inRange(s.y2) ? s.y2 : L7.initial.y2,
    checked: s.checked === true,
  };
};

function SecanteFigure({ beat }: { beat: number }) {
  const f = (x: number) => 0.4 * x * x + 0.5;
  const x0 = 1;
  const hs = [2, 1, 0.4];
  const h = hs[Math.min(beat, 2)]!;
  const m = (f(x0 + h) - f(x0)) / h;
  return (
    <Grafica
      label="La secante se convierte en tangente cuando h tiende a 0"
      vista={{ xMin: -0.5, xMax: 3.8, yMin: -0.5, yMax: 4.5 }}
      xMarcas={[{ v: x0, label: "x₀" }, { v: x0 + h, label: "x₀ + h" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={f} />
          <Recta e={e} x0={x0} y0={f(x0)} m={m} color={CAL.g} />
          {beat >= 2 && <Recta e={e} x0={x0} y0={f(x0)} m={0.8} color={CAL.ok} dashed />}
          <Segmento e={e} a={[x0, f(x0)]} b={[x0 + h, f(x0)]} color={CAL.p} dashed />
          <Segmento e={e} a={[x0 + h, f(x0)]} b={[x0 + h, f(x0 + h)]} color={CAL.p} dashed />
          <Punto e={e} x={x0} y={f(x0)} color={CAL.f} />
          <Punto e={e} x={x0 + h} y={f(x0 + h)} color={CAL.g} />
          <Rotulo e={e} x={0.2} y={4.1} color={CAL.g} anchor="start" bold>
            {`pendiente ${n(m)}`}
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

function PicoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Valor absoluto: derivadas laterales −1 y 1 en el pico" vista={{ xMin: -2.5, xMax: 2.5, yMin: -0.6, yMax: 2.6 }}>
      {(e) => (
        <>
          <Curva e={e} f={Math.abs} />
          <Punto e={e} x={0} y={0} color={CAL.f} />
          {beat >= 1 && (
            <>
              <Recta e={e} x0={0} y0={0} m={-1} color={CAL.g} dashed />
              <Recta e={e} x0={0} y0={0} m={1} color={CAL.ok} dashed />
              <Rotulo e={e} x={-1.6} y={2.2} color={CAL.g} bold>
                f′(0⁻) = −1
              </Rotulo>
              <Rotulo e={e} x={1.6} y={2.2} color={CAL.ok} bold>
                f′(0⁺) = 1
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function ContinuaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Derivable implica continua; continua no implica derivable" vista={{ xMin: -2, xMax: 2, yMin: -0.5, yMax: 2.2 }}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => Math.cbrt(x * x)} />
          <Punto e={e} x={0} y={0} color={CAL.f} />
          <Rotulo e={e} x={1.35} y={1.6} color={CAL.f}>
            ∛(x²)
          </Rotulo>
          {beat >= 1 && (
            <Rotulo e={e} x={0} y={0} dy={22} color={CAL.bad} bold>
              continua, pero tangente vertical
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ y1, y2, solved, onChange }: { y1: number; y2: number; solved: boolean; onChange: (y1: number, y2: number) => void }) {
  const { a, b } = rectaL7(y1, y2);
  const continua = Math.abs(y1 - 1) < 1e-9;
  return (
    <Grafica
      label="Reto: recta ax + b que empalma con x² en x = 1 sin pico"
      vista={{ xMin: -1.5, xMax: 3, yMin: -2.2, yMax: 6.2 }}
      interactive
      overlay={() => (
        <Lectura
          x={42}
          y={18}
          w={150}
          lines={[`a = ${n(a)};  b = ${n(b)}`, continua ? "continua en 1" : "salto en 1"]}
          tone={solved ? "ok" : continua ? "neutral" : "bad"}
        />
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => (x <= 1 ? x * x : NaN)} />
          <Curva e={e} f={(x) => (x > 1 ? x * x : NaN)} color={CAL.muted} dashed width={1.2} />
          <Punto e={e} x={1} y={1} color={CAL.f} />
          <Curva e={e} f={(x) => (x >= 1 ? a * x + b : NaN)} color={solved ? CAL.ok : CAL.g} />
          <Rotulo e={e} x={-0.8} y={0.64} dy={-12} color={CAL.f}>
            x²
          </Rotulo>
          <ArrastreY
            e={e}
            x={1}
            y={y1}
            label={`Altura de la recta en x = 1: ${n(y1)}`}
            min={L7.yMin}
            max={L7.yMax}
            paso={L7.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={(v) => onChange(v, y2)}
          />
          <ArrastreY
            e={e}
            x={2}
            y={y2}
            label={`Altura de la recta en x = 2: ${n(y2)}`}
            min={L7.yMin}
            max={L7.yMax}
            paso={L7.step}
            color={solved ? CAL.ok : CAL.g}
            onChange={(v) => onChange(y1, v)}
          />
        </>
      )}
    </Grafica>
  );
}

export default function L07Derivada() {
  const [state, setState] = useNotebookState("cal1-07", INITIAL, validate);
  const result = state.checked ? checkL7(state.y1, state.y2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "De la secante a la tangente", beats: 3, tutor: { doubts: L07_DOUBTS[0] } },
    { title: "Derivadas laterales y puntos angulosos", beats: 2, tutor: { doubts: L07_DOUBTS[1] } },
    { title: "Derivable implica continua", beats: 2, tutor: { doubts: L07_DOUBTS[2] } },
    { title: "Cómo se calcula: derivabilidad de una función a trozos", tutor: { doubts: L07_DOUBTS[3] } },
    { title: "Reto: empalma la recta", done: solved, tutor: { doubts: L07_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-07" title="La derivada: definición y derivabilidad" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la pendiente en un solo punto">De la secante a la tangente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La secante por x₀ y x₀ + h tiene pendiente el cociente incremental:</p>
                    <Formula tex={String.raw`\frac{f(x_0 + h) - f(x_0)}{h}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al acercar h a 0 la secante gira y se apoya en la curva.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Si el límite existe y es un número, f es <strong>derivable</strong> en x₀ y ese número es la pendiente de la tangente:</p>
                    <Formula tex={String.raw`f'(x_0) = \lim_{h \to 0} \frac{f(x_0 + h) - f(x_0)}{h};\quad y = f(x_0) + f'(x_0)(x - x_0)`} />
                  </Reveal>
                </div>
                <div>
                  <SecanteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando cada lado da una pendiente">Derivadas laterales y puntos angulosos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las <strong>derivadas laterales</strong> hacen el mismo límite solo con h → 0⁻ o con h → 0⁺. f es derivable si existen las dos y coinciden.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En |x| las secantes por la izquierda tienen pendiente −1 y por la derecha 1: hay un <strong>punto anguloso</strong> y no es derivable en 0.</p>
                    <Formula tex={String.raw`\lim_{h \to 0^-} \frac{|h|}{h} = -1 \ne 1 = \lim_{h \to 0^+} \frac{|h|}{h}`} />
                  </Reveal>
                </div>
                <div>
                  <PicoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; una implicación que solo va en un sentido">Derivable implica continua</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f es derivable en x₀, es continua en x₀: el numerador del cociente incremental tiene que tender a 0.</p>
                    <Formula tex={String.raw`f(x_0 + h) - f(x_0) = \frac{f(x_0 + h) - f(x_0)}{h}\cdot h \to f'(x_0)\cdot 0 = 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Al revés no: |x| y ∛(x²) son continuas en 0 y no son derivables. La segunda tiene tangente vertical: el cociente se va a infinito.</p>
                    <Note tone="red">Una discontinuidad descarta la derivada sin hacer cuentas: es lo primero que se mira.</Note>
                  </Reveal>
                </div>
                <div>
                  <ContinuaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: derivabilidad de una función a trozos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se da f a trozos (a veces con parámetros) y se pregunta si es derivable en el punto de unión x₀.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-07-calculo"
                  steps={[
                    { tex: String.raw`\lim_{x \to x_0^-} g(x) = h(x_0)`, reason: "Primero, continuidad en x₀. Si no es continua, no es derivable y se acaba." },
                    { tex: String.raw`f'(x_0^-) = g'(x_0)`, reason: "Derivada por la izquierda: se deriva la fórmula de la izquierda (si g es derivable cerca) y se evalúa." },
                    { tex: String.raw`f'(x_0^+) = h'(x_0)`, reason: "Derivada por la derecha, con la otra fórmula." },
                    { tex: String.raw`g'(x_0) = h'(x_0)`, reason: "Derivable si coinciden: con parámetros, esta es la segunda ecuación." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: empalma la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">f vale <M tex="x^2" /> si x ≤ 1 y <M tex="ax + b" /> si x &gt; 1. Coloca la recta para que f sea derivable en 1: sin salto y sin pico.</p>
                <p className="nb-caption">Arrastra los dos puntos de la recta, en x = 1 y en x = 2.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure y1={state.y1} y2={state.y2} solved={solved} onChange={(y1, y2) => setState({ y1, y2, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
