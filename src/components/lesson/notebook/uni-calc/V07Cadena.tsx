"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { ArrastreX, Curva, Grafica, Punto, Recta, Rotulo } from "./grafica";
import { Escena3D, Flecha, Linea3D, muestras, Niveles, Punto3D, Superficie, TINTAS } from "./superficie";
import { V07_DOUBTS } from "./tema4-dudas";
import { V7, checkV7, derivadaV7, fV7 } from "./tema4";

/** Cálculo · Tema 4 · 7. Funciones vectoriales, jacobiana, regla de la cadena y derivación implícita. */

type State = { t: number; checked: boolean };
const INITIAL: State = { t: V7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const t = typeof s.t === "number" && s.t >= V7.tMin && s.t <= V7.tMax ? s.t : V7.initial;
  return { t, checked: s.checked === true };
};

const VISTA = { xMin: -2.6, xMax: 2.6, yMin: -0.8, yMax: 2.6 };
const NIVELES = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5] as const;
const parabola = (x: number) => x * x;

/** El camino r(t) = (t; t²) sobre las curvas de nivel x + y = c, con su velocidad. */
function CaminoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Camino r(t) = (t; t²) sobre las rectas de nivel de f = x + y; en t = 1 su vector velocidad es (1; 2)" vista={VISTA}>
      {(e) => (
        <>
          <Niveles e={e} f={fV7} niveles={NIVELES} color={CAL.f} width={1.2} />
          <Curva e={e} f={parabola} color={CAL.g} width={3} />
          {beat >= 1 && (
            <>
              <Flecha e={e} de={[1, 1]} a={[1.45, 1.9]} color={CAL.p} />
              <Rotulo e={e} x={1.6} y={2.05} color={CAL.p} bold>
                r′(1)
              </Rotulo>
            </>
          )}
          <Punto e={e} x={1} y={1} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

/** f ∘ r en el espacio: el camino levantado hasta la gráfica de f = x + y. */
function ComposicionFigure({ beat }: { beat: number }) {
  const caja = { xMin: -1.5, xMax: 1.5, yMin: 0, yMax: 2.4, zMin: -1.5, zMax: 4 };
  return (
    <Escena3D label="Gráfica de f = x + y (un plano) con el camino (t; t²) en el suelo y, encima, su altura t + t²" caja={caja} alturaZ={0.75}>
      {(p) => (
        <>
          <Linea3D p={p} puntos={muestras((t) => [t, t * t, -1.5], -1.5, 1.5)} color={CAL.g} width={2.2} />
          <Superficie p={p} f={fV7} n={10} tinta={TINTAS.azul} opacity={0.55} />
          {beat >= 1 && <Linea3D p={p} puntos={muestras((t) => [t, t * t, t + t * t], -1.5, 1.5)} color={CAL.p} width={3} />}
          {beat >= 1 && <Punto3D p={p} x={-0.5} y={0.25} z={-0.25} color={CAL.ok} caida />}
        </>
      )}
    </Escena3D>
  );
}

/** Derivación implícita: la circunferencia x² + y² = 1 y su tangente en (0,6; 0,8), de pendiente −x/y = −0,75. */
function ImplicitaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Circunferencia x² + y² = 1 y su tangente en (0,6; 0,8), de pendiente −0,75" vista={{ xMin: -1.9, xMax: 1.9, yMin: -1.23, yMax: 1.23 }}>
      {(e) => (
        <>
          <Niveles e={e} f={(x, y) => x * x + y * y} niveles={[1]} color={CAL.f} width={2.6} />
          {beat >= 1 && <Recta e={e} x0={0.6} y0={0.8} m={-0.75} color={CAL.ok} />}
          <Punto e={e} x={0.6} y={0.8} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ t, solved, onChange }: { t: number; solved: boolean; onChange: (t: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const len = Math.hypot(1, 2 * t);
  return (
    <Grafica
      label="Reto: punto que recorre el camino (t; t²) sobre las rectas de nivel de f = x + y"
      vista={VISTA}
      interactive
      overlay={() => <Lectura x={52} y={18} w={170} lines={[`t = ${n(t)}`, `(f ∘ r)′(t) = ${n(derivadaV7(t))}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <Niveles e={e} f={fV7} niveles={NIVELES} color={CAL.f} width={1.2} resaltar={{ c: t + t * t, color }} />
          <Curva e={e} f={parabola} color={CAL.g} width={3} />
          <Flecha e={e} de={[t, t * t]} a={[t + 0.6 / len, t * t + (1.2 * t) / len]} color={color} />
          <ArrastreX e={e} x={t} f={parabola} label={`Punto del camino: t = ${n(t)}`} min={V7.tMin} max={V7.tMax} paso={V7.step} color={color} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function V07Cadena() {
  const [state, setState] = useNotebookState("cal4-07", INITIAL, validate);
  const result = state.checked ? checkV7(state.t) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Funciones vectoriales y jacobiana", beats: 2, tutor: { doubts: V07_DOUBTS[0] } },
    { title: "Regla de la cadena", beats: 2, tutor: { doubts: V07_DOUBTS[1] } },
    { title: "Derivación implícita", beats: 2, tutor: { doubts: V07_DOUBTS[2] } },
    { title: "Cómo se calcula: la regla de la cadena", tutor: { doubts: V07_DOUBTS[3] } },
    { title: "Reto: donde el camino no cambia f", done: solved, tutor: { doubts: V07_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-07" title="Regla de la cadena y derivada implícita" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; varias salidas">Funciones vectoriales y jacobiana</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una función vectorial f: ℝⁿ → ℝᵐ tiene m funciones coordenadas. Un camino r(t) = (x(t); y(t)) es una de ℝ en ℝ².</p>
                    <Formula tex={String.raw`r(t) = (t,\ t^2),\quad r'(t) = (1,\ 2t)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Su diferencial tiene por matriz la jacobiana: una fila por cada coordenada, una columna por cada variable.</p>
                    <Formula tex={String.raw`J f = \begin{pmatrix} \frac{\partial f_1}{\partial x_1} & \cdots & \frac{\partial f_1}{\partial x_n} \\ \vdots & & \vdots \\ \frac{\partial f_m}{\partial x_1} & \cdots & \frac{\partial f_m}{\partial x_n} \end{pmatrix}`} />
                  </Reveal>
                </div>
                <div>
                  <CaminoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; multiplicar jacobianas">Regla de la cadena</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La diferencial de una composición es la composición de diferenciales: se multiplican las jacobianas.</p>
                    <Formula tex={String.raw`J(g \circ f)(x_0) = J g(f(x_0)) \cdot J f(x_0)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para f de dos variables a lo largo de un camino r(t):</p>
                    <Formula tex={String.raw`(f \circ r)'(t) = f_x\,x'(t) + f_y\,y'(t) = \nabla f \cdot r'(t)`} />
                    <Note tone="blue">Con f = x + y y r = (t; t²): (f ∘ r)′ = 1 + 2t, igual que derivar t + t² directamente.</Note>
                  </Reveal>
                </div>
                <div>
                  <ComposicionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; y definida sin despejar">Derivación implícita</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si F(x₀; y₀) = 0 y Fy(x₀; y₀) ≠ 0, cerca del punto F(x; y) = 0 define y como función de x (teorema de la función implícita).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Derivando F(x; y(x)) = 0 con la cadena:</p>
                    <Formula tex={String.raw`F_x + F_y\,y' = 0 \Rightarrow y' = -\frac{F_x}{F_y}`} />
                    <p>Para x² + y² − 1 = 0, y′ = −x/y: en (0,6; 0,8) vale −0,75.</p>
                  </Reveal>
                </div>
                <div>
                  <ImplicitaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la regla de la cadena</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la derivada de z = f(x; y) con x e y funciones de t.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-07-calculo"
                  steps={[
                    { tex: String.raw`f_x,\ f_y`, reason: "Se calculan las parciales de f." },
                    { tex: String.raw`x'(t),\ y'(t)`, reason: "Se derivan las funciones de t." },
                    { tex: String.raw`\frac{dz}{dt} = f_x\,x' + f_y\,y'`, reason: "Se suman los productos." },
                    { tex: String.raw`x = x(t),\ y = y(t)`, reason: "Se escriben las parciales en función de t y se sustituye el valor de t." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: donde el camino no cambia f</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Recorre el camino <M tex="r(t) = (t, t^2)" /> sobre las rectas de nivel de <M tex="f = x + y" /> hasta el punto donde f deja de bajar y empieza a subir: allí <M tex={String.raw`(f \circ r)'(t) = 0`} />.
                </p>
                <p className="nb-caption">Arrastra el punto por la parábola o usa las flechas izquierda y derecha. La recta resaltada es la curva de nivel del punto.</p>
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
