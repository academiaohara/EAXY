"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n } from "./dibujo";
import { ArrastreX, Curva, Grafica, Horizontal, Punto, Recta, Rotulo, Segmento } from "./grafica";
import { L09_DOUBTS } from "./tema1-dudas";
import { L9, checkL9 } from "./tema1";

/** Cálculo · Tema 1 · 9. Teoremas de Rolle y del valor medio; regla de L'Hôpital. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: L9.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= L9.cMin && s.c <= L9.cMax ? s.c : L9.initial;
  return { c, checked: s.checked === true };
};

function RolleFigure({ beat }: { beat: number }) {
  const f = (x: number) => -0.5 * (x - 0.5) * (x - 3.5) + 0.6;
  return (
    <Grafica label="Rolle: con f(a) = f(b) hay un punto de tangente horizontal" vista={{ xMin: -0.2, xMax: 4.2, yMin: -0.4, yMax: 2.4 }} xMarcas={[{ v: 0.5, label: "a" }, { v: 3.5, label: "b" }]}>
      {(e) => (
        <>
          <Curva e={e} f={f} from={0.5} to={3.5} />
          <Punto e={e} x={0.5} y={f(0.5)} color={CAL.f} />
          <Punto e={e} x={3.5} y={f(3.5)} color={CAL.f} />
          <Segmento e={e} a={[0.5, f(0.5)]} b={[3.5, f(3.5)]} color={CAL.muted} dashed />
          {beat >= 1 && (
            <>
              <Horizontal e={e} y={f(2)} color={CAL.ok} dashed={false} />
              <Punto e={e} x={2} y={f(2)} color={CAL.ok} r={5.5} />
              <Rotulo e={e} x={2} y={f(2)} dy={-12} color={CAL.ok} bold>
                f′(c) = 0
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function LagrangeFigure({ beat }: { beat: number }) {
  const f = (x: number) => Math.sqrt(x) * 1.4;
  const a = 0.25;
  const b = 4;
  const m = (f(b) - f(a)) / (b - a);
  const c = (1.4 / (2 * m)) ** 2;
  return (
    <Grafica label="Valor medio: tangente paralela a la secante" vista={{ xMin: -0.2, xMax: 4.6, yMin: -0.3, yMax: 3.4 }} xMarcas={[{ v: a, label: "a" }, { v: b, label: "b" }]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => (x >= 0 ? f(x) : NaN)} />
          <Segmento e={e} a={[a, f(a)]} b={[b, f(b)]} color={CAL.g} width={2.4} />
          <Punto e={e} x={a} y={f(a)} color={CAL.g} />
          <Punto e={e} x={b} y={f(b)} color={CAL.g} />
          {beat >= 1 && (
            <>
              <Recta e={e} x0={c} y0={f(c)} m={m} color={CAL.ok} />
              <Punto e={e} x={c} y={f(c)} color={CAL.ok} r={5.5} />
              <Rotulo e={e} x={c} y={f(c)} dx={-6} dy={-14} color={CAL.ok} anchor="end" bold>
                c
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function LHopitalFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Cerca de 0, el cociente de funciones se parece al de sus tangentes" vista={{ xMin: -1.6, xMax: 1.6, yMin: -1.6, yMax: 2 }}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => Math.exp(x) - 1} />
          <Curva e={e} f={Math.sin} color={CAL.g} />
          <Rotulo e={e} x={1.1} y={1.85} color={CAL.f}>
            eˣ − 1
          </Rotulo>
          <Rotulo e={e} x={1.35} y={0.62} color={CAL.g}>
            sen x
          </Rotulo>
          {beat >= 1 && (
            <>
              <Recta e={e} x0={0} y0={0} m={1} color={CAL.ok} dashed />
              <Rotulo e={e} x={-1.2} y={-1.4} color={CAL.ok} anchor="start" bold>
                misma tangente: el cociente → 1/1
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (c: number) => void }) {
  const { f, a, b } = L9;
  const ms = (f(b) - f(a)) / (b - a);
  const mt = 3 * c * c;
  return (
    <Grafica
      label="Reto: punto de x³ en (0; 2) con tangente paralela a la secante"
      vista={{ xMin: -0.4, xMax: 2.4, yMin: -1, yMax: 8.6 }}
      interactive
      overlay={() => (
        <Lectura
          x={44}
          y={18}
          w={170}
          lines={[`c = ${n(c)}`, `secante ${n(ms)};  tangente ${n(mt)}`]}
          tone={solved ? "ok" : "neutral"}
          align="start"
        />
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={f} />
          <Segmento e={e} a={[a, f(a)]} b={[b, f(b)]} color={CAL.g} width={2.4} />
          <Punto e={e} x={a} y={f(a)} color={CAL.g} />
          <Punto e={e} x={b} y={f(b)} color={CAL.g} />
          <Recta e={e} x0={c} y0={f(c)} m={mt} color={solved ? CAL.ok : CAL.p} />
          <ArrastreX
            e={e}
            x={c}
            f={f}
            label={`Punto c sobre la curva: ${n(c)}`}
            min={L9.cMin}
            max={L9.cMax}
            paso={L9.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={onChange}
          />
        </>
      )}
    </Grafica>
  );
}

export default function L09ValorMedio() {
  const [state, setState] = useNotebookState("cal1-09", INITIAL, validate);
  const result = state.checked ? checkL9(state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Teorema de Rolle", beats: 2, tutor: { doubts: L09_DOUBTS[0] } },
    { title: "Teorema del valor medio", beats: 2, tutor: { doubts: L09_DOUBTS[1] } },
    { title: "Regla de L'Hôpital", beats: 2, tutor: { doubts: L09_DOUBTS[2] } },
    { title: "Cómo se calcula: el punto c del valor medio", tutor: { doubts: L09_DOUBTS[3] } },
    { title: "Reto: la tangente paralela", done: solved, tutor: { doubts: L09_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-09" title="Teoremas del valor medio y L'Hôpital" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; si sale y vuelve a la misma altura, en algún punto está plana">Teorema de Rolle</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Hipótesis: f continua en [a; b], derivable en (a; b) y con <M tex="f(a) = f(b)" />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Entonces hay un c ∈ (a; b) con <M tex="f'(c) = 0" />. Por Weierstrass f tiene máximo y mínimo; si alguno está dentro, ahí la tangente es horizontal.</p>
                    <Note tone="blue">Se usa para acotar raíces: entre dos raíces de f hay una de f′. Si f′ no se anula nunca, f tiene como mucho una raíz.</Note>
                  </Reveal>
                </div>
                <div>
                  <RolleFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la velocidad media se alcanza en algún instante">Teorema del valor medio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f es continua en [a; b] y derivable en (a; b), la secante entre los extremos tiene pendiente <M tex={String.raw`\frac{f(b) - f(a)}{b - a}`} />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Hay un c ∈ (a; b) donde la tangente es paralela a ella (Lagrange):</p>
                    <Formula tex={String.raw`f'(c) = \frac{f(b) - f(a)}{b - a}`} />
                    <p className="nb-caption">Rolle es el caso f(a) = f(b). La versión con dos funciones (Cauchy) es la base de L&apos;Hôpital.</p>
                  </Reveal>
                </div>
                <div>
                  <LagrangeFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; un 0/0 se decide con las derivadas">Regla de L&apos;Hôpital</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f y g tienden a 0 (o las dos a ∞) y existe el límite del cociente de derivadas, ese es el límite:</p>
                    <Formula tex={String.raw`\lim_{x \to x_0} \frac{f(x)}{g(x)} = \lim_{x \to x_0} \frac{f'(x)}{g'(x)}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cerca de x₀ las dos funciones se parecen a sus tangentes, y el cociente de dos rectas por el mismo punto es el de sus pendientes.</p>
                    <Note tone="red">Se derivan numerador y denominador por separado, no el cociente. Y antes hay que comprobar que es 0/0 o ∞/∞.</Note>
                  </Reveal>
                </div>
                <div>
                  <LHopitalFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el punto c del valor medio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide comprobar que f cumple las hipótesis del valor medio en [a; b] y encontrar el punto c.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-09-calculo"
                  steps={[
                    { tex: String.raw`f \in C[a;\,b]`, reason: "Continua en el cerrado: se mira sobre todo en los puntos donde cambia la fórmula." },
                    { tex: String.raw`f \ \text{derivable en}\ (a;\,b)`, reason: "Derivable en el abierto: laterales iguales en los puntos de unión." },
                    { tex: String.raw`m = \frac{f(b) - f(a)}{b - a}`, reason: "Pendiente de la secante." },
                    { tex: String.raw`f'(c) = m`, reason: "Se resuelve la ecuación y se queda la solución que cae dentro de (a; b)." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la tangente paralela</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead"><M tex="f(x) = x^3" /> en [0; 2]. Busca el punto c que asegura el teorema del valor medio: donde la tangente es paralela a la secante.</p>
                <p className="nb-caption">Arrastra el punto por la curva; la recta morada es su tangente.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure c={state.c} solved={solved} onChange={(c) => setState({ c, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
