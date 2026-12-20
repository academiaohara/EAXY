"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n } from "./dibujo";
import { ArrastreY, BandaX, Curva, Grafica, Horizontal, Punto, Rotulo, Vertical } from "./grafica";
import { L06_DOUBTS } from "./tema1-dudas";
import { L6, checkL6, izquierdaL6 } from "./tema1";

/** Cálculo · Tema 1 · 6. Continuidad y los teoremas de Bolzano y Weierstrass. */

type State = { b: number; checked: boolean };
const INITIAL: State = { b: L6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const b = typeof s.b === "number" && s.b >= L6.bMin && s.b <= L6.bMax ? s.b : L6.initial;
  return { b, checked: s.checked === true };
};

function DiscontinuidadesFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Discontinuidad evitable, de salto e infinita" vista={{ xMin: -0.5, xMax: 9, yMin: -1, yMax: 4 }} xMarcas={[]} yMarcas={[]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => (x <= 2.8 ? 1 + 0.3 * x : NaN)} />
          <Punto e={e} x={1.5} y={1.45} color={CAL.f} hueco />
          <Punto e={e} x={1.5} y={2.5} color={CAL.f} />
          <Rotulo e={e} x={1.5} y={3.4} color={CAL.f} bold>
            evitable
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => (x >= 3.3 && x < 5 ? 0.6 : NaN)} color={CAL.g} />
              <Curva e={e} f={(x) => (x > 5 && x <= 6.3 ? 2 : NaN)} color={CAL.g} />
              <Punto e={e} x={5} y={0.6} color={CAL.g} />
              <Punto e={e} x={5} y={2} color={CAL.g} hueco />
              <Rotulo e={e} x={5} y={3.4} color={CAL.g} bold>
                de salto
              </Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Curva e={e} f={(x) => (x > 6.8 && Math.abs(x - 7.8) > 0.01 ? 0.3 / Math.abs(x - 7.8) : NaN)} color={CAL.bad} />
              <Vertical e={e} x={7.8} />
              <Rotulo e={e} x={8.4} y={3.4} color={CAL.bad} bold>
                infinita
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function BolzanoFigure({ beat }: { beat: number }) {
  const f = (x: number) => x ** 3 + x - 1;
  const c = 0.6823;
  return (
    <Grafica label="Bolzano: un cambio de signo obliga a cortar el eje" vista={{ xMin: -0.6, xMax: 1.6, yMin: -1.8, yMax: 2.2 }} xMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <BandaX e={e} x0={0} x1={1} color={CAL.p} opacity={0.08} />
          <Curva e={e} f={f} />
          <Punto e={e} x={0} y={-1} color={CAL.bad} />
          <Punto e={e} x={1} y={1} color={CAL.ok} />
          <Rotulo e={e} x={0} y={-1} dx={10} dy={16} color={CAL.bad} anchor="start">
            f(0) = −1 &lt; 0
          </Rotulo>
          <Rotulo e={e} x={1} y={1} dx={-8} dy={-10} color={CAL.ok} anchor="end">
            f(1) = 1 &gt; 0
          </Rotulo>
          {beat >= 1 && (
            <>
              <Punto e={e} x={c} y={0} color={CAL.p} r={5.5} />
              <Rotulo e={e} x={c} y={0} dy={-12} color={CAL.p} bold>
                c
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function WeierstrassFigure({ beat }: { beat: number }) {
  const f = (x: number) => Math.sin(1.6 * x) + 0.3 * x;
  return (
    <Grafica label="Weierstrass: en un intervalo cerrado se alcanzan máximo y mínimo" vista={{ xMin: -0.3, xMax: 4, yMin: -1, yMax: 2.4 }} xMarcas={[{ v: 0.4, label: "a" }, { v: 3.6, label: "b" }]}>
      {(e) => (
        <>
          <Curva e={e} f={f} color={CAL.muted} width={1.2} dashed />
          <Curva e={e} f={f} from={0.4} to={3.6} />
          <Punto e={e} x={0.4} y={f(0.4)} color={CAL.f} />
          <Punto e={e} x={3.6} y={f(3.6)} color={CAL.f} />
          {beat >= 1 && (
            <>
              <Horizontal e={e} y={f(1.0995)} color={CAL.ok} />
              <Punto e={e} x={1.0995} y={f(1.0995)} color={CAL.ok} r={5.5} />
              <Horizontal e={e} y={f(2.828)} color={CAL.bad} />
              <Punto e={e} x={2.828} y={f(2.828)} color={CAL.bad} r={5.5} />
              <Rotulo e={e} x={1.0995} y={f(1.0995)} dy={-12} color={CAL.ok} bold>
                máximo
              </Rotulo>
              <Rotulo e={e} x={2.828} y={f(2.828)} dy={20} color={CAL.bad} bold>
                mínimo
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ b, solved, onChange }: { b: number; solved: boolean; onChange: (b: number) => void }) {
  const salto = Math.abs(b - 0.5) > 1e-9;
  return (
    <Grafica
      label="Reto: altura del trozo derecho para que la función sea continua en 0"
      vista={{ xMin: -6, xMax: 2.5, yMin: -1.2, yMax: 2.6 }}
      interactive
      overlay={() => (
        <Lectura x={42} y={18} w={150} lines={[`b = ${n(b, 1)}`, salto ? "hay salto en 0" : "sin salto"]} tone={solved ? "ok" : salto ? "bad" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => (x < 0 ? izquierdaL6(x) : NaN)} />
          <Punto e={e} x={0} y={0.5} color={CAL.f} hueco />
          <Rotulo e={e} x={-3.2} y={0.6} dy={-14} color={CAL.f}>
            (1 − cos x)/x²
          </Rotulo>
          <Curva e={e} f={(x) => (x >= 0 ? x + b : NaN)} color={solved ? CAL.ok : CAL.g} />
          <Rotulo e={e} x={1.6} y={1.6 + b} dx={-10} dy={-10} color={CAL.g} anchor="end">
            x + b
          </Rotulo>
          <ArrastreY
            e={e}
            x={0}
            y={b}
            label={`Altura del trozo derecho en x = 0: b = ${n(b, 1)}`}
            min={L6.bMin}
            max={L6.bMax}
            paso={L6.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={onChange}
          />
        </>
      )}
    </Grafica>
  );
}

export default function L06Continuidad() {
  const [state, setState] = useNotebookState("cal1-06", INITIAL, validate);
  const result = state.checked ? checkL6(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Continuidad y discontinuidades", beats: 3, tutor: { doubts: L06_DOUBTS[0] } },
    { title: "Teorema de Bolzano", beats: 2, tutor: { doubts: L06_DOUBTS[1] } },
    { title: "Teorema de Weierstrass", beats: 2, tutor: { doubts: L06_DOUBTS[2] } },
    { title: "Cómo se calcula: un parámetro para que sea continua", tutor: { doubts: L06_DOUBTS[3] } },
    { title: "Reto: une los dos trozos", done: solved, tutor: { doubts: L06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-06" title="Continuidad: Bolzano y Weierstrass" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dibujar sin levantar el lápiz">Continuidad y discontinuidades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>f es <strong>continua</strong> en x₀ si existe el límite, existe f(x₀) y coinciden:</p>
                    <Formula tex={String.raw`\lim_{x \to x_0} f(x) = f(x_0)`} />
                    <p>Si el límite existe pero no coincide con f(x₀) (o f(x₀) no existe), la discontinuidad es <strong>evitable</strong>: se arregla redefiniendo un punto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>De <strong>salto</strong>: los dos laterales existen y son números distintos.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p><strong>Esencial</strong>: algún lateral no existe o es infinito (asíntota vertical).</p>
                    <Note tone="blue">Las funciones elementales son continuas en todo su dominio: solo hay que mirar los puntos donde cambia la fórmula o se anula un denominador.</Note>
                  </Reveal>
                </div>
                <div>
                  <DiscontinuidadesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; asegurar que hay una raíz sin calcularla">Teorema de Bolzano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f es continua en [a; b] y toma signos distintos en los extremos, <M tex="f(a)\,f(b) < 0" />…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>…existe al menos un c ∈ (a; b) con f(c) = 0.</p>
                    <Formula tex={String.raw`f(a)\,f(b) < 0 \Rightarrow \exists c \in (a;\,b):\ f(c) = 0`} />
                    <Note tone="red">Bolzano da existencia, no unicidad. Para probar que la raíz es única hay que añadir que f es estrictamente monótona.</Note>
                    <p className="nb-caption">Generalización (valores intermedios): f toma todos los valores entre f(a) y f(b).</p>
                  </Reveal>
                </div>
                <div>
                  <BolzanoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; los extremos están garantizados">Teorema de Weierstrass</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f es continua en un intervalo <strong>cerrado y acotado</strong> [a; b]…</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>…alcanza en él un máximo y un mínimo absolutos.</p>
                    <Note tone="red">Las dos hipótesis hacen falta: 1/x en (0; 1] no tiene máximo (no es cerrado) y x en [0; +∞) tampoco (no es acotado).</Note>
                  </Reveal>
                </div>
                <div>
                  <WeierstrassFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un parámetro para que sea continua</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se da una función a trozos con un parámetro y se pide su valor para que sea continua en el punto donde cambia la fórmula.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-06-calculo"
                  steps={[
                    { tex: String.raw`f(x) = \begin{cases} g(x) & x < x_0 \\ h(x) & x \ge x_0 \end{cases}`, reason: "Fuera de x₀ cada trozo es elemental y continuo: solo hay que estudiar x₀." },
                    { tex: String.raw`\lim_{x \to x_0^-} f(x) = \lim_{x \to x_0^-} g(x)`, reason: "Límite por la izquierda con la fórmula de la izquierda (a menudo, una indeterminación)." },
                    { tex: String.raw`\lim_{x \to x_0^+} f(x) = h(x_0)`, reason: "Por la derecha y en el punto vale la otra fórmula." },
                    { tex: String.raw`\lim_{x \to x_0^-} g(x) = h(x_0)`, reason: "Se igualan: sale una ecuación con el parámetro." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: une los dos trozos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La función vale <M tex={String.raw`\frac{1 - \cos x}{x^2}`} /> si x &lt; 0 y <M tex="x + b" /> si x ≥ 0. Sube o baja el trozo de la derecha hasta que sea continua en 0.</p>
                <p className="nb-caption">Arrastra el punto del trozo derecho en x = 0.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure b={state.b} solved={solved} onChange={(b) => setState({ b, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
