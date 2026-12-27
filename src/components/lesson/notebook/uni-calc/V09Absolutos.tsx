"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { Curva, Grafica, Punto, Rotulo } from "./grafica";
import { Niveles, Region } from "./superficie";
import { V09_DOUBTS } from "./tema4-dudas";
import { V9, angulo, bordeV9, checkV9, fV9 } from "./tema4";

/** Cálculo · Tema 4 · 9. Extremos absolutos en un compacto: interior y borde. */

type State = { deg: number; checked: boolean };
const INITIAL: State = { deg: V9.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const deg = typeof s.deg === "number" && s.deg >= 0 && s.deg < 360 && s.deg % V9.step === 0 ? s.deg : V9.initial;
  return { deg, checked: s.checked === true };
};

const VISTA = { xMin: -3.4, xMax: 3.4, yMin: -2.2, yMax: 2.2 };
const NIVELES = [0, 1, 2, 3, 4, 5] as const;
const dentro = (x: number, y: number) => x * x + y * y <= 4;
const fDisco = (x: number, y: number) => (dentro(x, y) ? fV9(x, y) : NaN);
const borde = (deg: number): [number, number] => {
  const t = (deg * Math.PI) / 180;
  return [V9.r * Math.cos(t), V9.r * Math.sin(t)];
};

/** El disco (compacto) con las curvas de nivel de f dentro. */
function CompactoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Disco cerrado de radio 2 con las curvas de nivel de x² + y² − x: f alcanza en él un máximo y un mínimo" vista={VISTA}>
      {(e) => (
        <>
          <Region e={e} dentro={dentro} color={CAL.ok} opacity={0.14} />
          <Niveles e={e} f={(x, y) => (x * x + y * y <= 4.05 ? fV9(x, y) : NaN)} niveles={NIVELES} />
          {beat >= 1 && (
            <>
              <Punto e={e} x={0.5} y={0} color={CAL.f} />
              <Punto e={e} x={-2} y={0} color={CAL.bad} />
              <Rotulo e={e} x={0.5} y={0} dy={-10} color={CAL.f} bold>
                mín
              </Rotulo>
              <Rotulo e={e} x={-2} y={0} dx={-18} dy={-10} color={CAL.bad} bold>
                máx
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Dentro: el único punto crítico. */
function InteriorFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Curvas de nivel de x² + y² − x: circunferencias centradas en (1/2; 0), su único punto crítico" vista={VISTA}>
      {(e) => (
        <>
          <Niveles e={e} f={fDisco} niveles={[-0.1, 0.5, 1.5, 3, 4.5]} />
          <Region e={e} dentro={dentro} color={CAL.ok} opacity={0.08} />
          <Punto e={e} x={0.5} y={0} color={CAL.f} />
          {beat >= 1 && (
            <Rotulo e={e} x={0.5} y={0} dy={22} color={CAL.f} bold>
              f(1/2; 0) = −1/4
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

/** El borde parametrizado: h(θ) = 4 − 2 cos θ. */
function BordeFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Valor de f en el borde, h(θ) = 4 − 2 cos θ, para θ entre 0 y 2π: mínimo 2 en θ = 0 y máximo 6 en θ = π"
      vista={{ xMin: -0.4, xMax: 6.8, yMin: -0.6, yMax: 7 }}
      xLabel="θ"
      yLabel="h"
      xMarcas={[{ v: Math.PI, label: "π" }, { v: 2 * Math.PI, label: "2π" }]}
      yMarcas={[{ v: 2, label: "2" }, { v: 6, label: "6" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={(t) => 4 - 2 * Math.cos(t)} from={0} to={2 * Math.PI} color={CAL.g} />
          {beat >= 1 && (
            <>
              <Punto e={e} x={Math.PI} y={6} color={CAL.bad} />
              <Punto e={e} x={0} y={2} color={CAL.f} />
              <Punto e={e} x={2 * Math.PI} y={2} color={CAL.f} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ deg, solved, onChange }: { deg: number; solved: boolean; onChange: (deg: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  const [px, py] = borde(deg);
  return (
    <Grafica
      label="Reto: punto que recorre el borde del disco de radio 2 sobre las curvas de nivel de x² + y² − x"
      vista={VISTA}
      interactive
      overlay={() => (
        <g>
          <Lectura x={312} y={18} w={150} lines={[`θ = ${n(deg)}°`, `f = ${n(bordeV9(deg))}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={312} y={74} w={70} label="Girar a la izquierda" text="+15°" onPress={() => onChange(angulo(deg + V9.step))} />
          <BotonSvg x={388} y={74} w={70} label="Girar a la derecha" text="−15°" onPress={() => onChange(angulo(deg - V9.step))} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Region e={e} dentro={dentro} color={CAL.ok} opacity={0.1} />
          <Niveles e={e} f={(x, y) => (x * x + y * y <= 4.05 ? fV9(x, y) : NaN)} niveles={NIVELES} />
          <Punto e={e} x={0.5} y={0} color={CAL.f} r={3.5} />
          <Punto e={e} x={px} y={py} color={color} r={6} />
        </>
      )}
    </Grafica>
  );
}

export default function V09Absolutos() {
  const [state, setState] = useNotebookState("cal4-09", INITIAL, validate);
  const result = state.checked ? checkV9(state.deg) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Weierstrass en el plano", beats: 2, tutor: { doubts: V09_DOUBTS[0] } },
    { title: "Candidatos del interior", beats: 2, tutor: { doubts: V09_DOUBTS[1] } },
    { title: "Candidatos del borde", beats: 2, tutor: { doubts: V09_DOUBTS[2] } },
    { title: "Cómo se calcula: extremos absolutos", tutor: { doubts: V09_DOUBTS[3] } },
    { title: "Reto: el máximo está en el borde", done: solved, tutor: { doubts: V09_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-09" title="Extremos absolutos" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; cerrado y acotado">Weierstrass en el plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Un conjunto es compacto si es cerrado (contiene su borde) y acotado (cabe en una bola).</p>
                    <p>Si f es continua en un compacto, alcanza en él un máximo y un mínimo absolutos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para f = x² + y² − x en el disco x² + y² ≤ 4, el mínimo está dentro y el máximo en el borde.</p>
                    <Note tone="blue">Absoluto: el mayor (o menor) valor en todo el conjunto, no solo cerca del punto.</Note>
                  </Reveal>
                </div>
                <div>
                  <CompactoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; gradiente nulo dentro">Candidatos del interior</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dentro, un extremo tiene que ser un punto crítico:</p>
                    <Formula tex={String.raw`f_x = 2x - 1 = 0,\quad f_y = 2y = 0 \Rightarrow \left(\tfrac{1}{2},\ 0\right)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Está dentro del disco y f vale −1/4. No hace falta clasificarlo: basta con comparar su valor con los demás candidatos.</p>
                  </Reveal>
                </div>
                <div>
                  <InteriorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; una variable en el borde">Candidatos del borde</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el borde x = 2 cos θ, y = 2 sen θ, y f se convierte en una función de una variable:</p>
                    <Formula tex={String.raw`h(\theta) = 4 - 2\cos\theta,\quad \theta \in [0, 2\pi]`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sus extremos dan dos candidatos más: (2; 0), con f = 2, y (−2; 0), con f = 6.</p>
                    <Note tone="purple">También se puede estudiar el borde con Lagrange: es la siguiente lección.</Note>
                  </Reveal>
                </div>
                <div>
                  <BordeFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: extremos absolutos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se piden el máximo y el mínimo absolutos de f en una región cerrada y acotada.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-09-calculo"
                  steps={[
                    { tex: String.raw`\nabla f = 0\ \text{dentro}`, reason: "Se buscan los puntos críticos del interior." },
                    { tex: String.raw`\text{borde} \to h(t)`, reason: "Se parametriza cada trozo del borde y se buscan sus extremos (o se usa Lagrange)." },
                    { tex: String.raw`\text{esquinas}`, reason: "Se añaden los vértices del borde, si los hay." },
                    { tex: String.raw`f(\text{candidatos})`, reason: "Se evalúa f en todos: el mayor valor es el máximo y el menor, el mínimo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el máximo está en el borde</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  En el disco <M tex={String.raw`x^2 + y^2 \le 4`} />, el único crítico de <M tex="f = x^2 + y^2 - x" /> es el mínimo. Recorre el borde y deja el punto donde f alcanza su máximo absoluto.
                </p>
                <p className="nb-caption">Cada pulsación gira 15° alrededor del origen.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure deg={state.deg} solved={solved} onChange={(deg) => setState({ deg, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
