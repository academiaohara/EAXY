"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { Grafica, Punto, Rotulo } from "./grafica";
import { Flecha, Niveles } from "./superficie";
import { V05_DOUBTS } from "./tema4-dudas";
import { V5, angulo, checkV5, direccionalV5, fV5 } from "./tema4";

/** Cálculo · Tema 4 · 5. Derivada direccional y gradiente. */

type State = { deg: number; checked: boolean };
const INITIAL: State = { deg: V5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const deg = typeof s.deg === "number" && s.deg >= 0 && s.deg < 360 && s.deg % V5.step === 0 ? s.deg : V5.initial;
  return { deg, checked: s.checked === true };
};

const VISTA = { xMin: -3.1, xMax: 3.1, yMin: -2, yMax: 2 };
const NIVELES = [0.5, 1, 2, 3, 4] as const;
const P: [number, number] = [V5.px, V5.py];
const dir = (deg: number, len = 1): [number, number] => {
  const t = (deg * Math.PI) / 180;
  return [P[0] + len * Math.cos(t), P[1] + len * Math.sin(t)];
};

/** Derivada direccional: una dirección u desde P sobre el mapa de niveles. */
function DireccionFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Mapa de curvas de nivel de x² + y² y una dirección u desde P(−1; 1)" vista={VISTA}>
      {(e) => (
        <>
          <Niveles e={e} f={fV5} niveles={NIVELES} />
          <Flecha e={e} de={P} a={dir(200)} color={CAL.p} />
          <Rotulo e={e} x={dir(200, 1.2)[0]} y={dir(200, 1.2)[1]} color={CAL.p} bold>
            u
          </Rotulo>
          {beat >= 1 && <Flecha e={e} de={P} a={dir(135, 1.2)} color={CAL.ok} />}
          {beat >= 1 && (
            <Rotulo e={e} x={dir(135, 1.45)[0]} y={dir(135, 1.45)[1]} color={CAL.ok} bold>
              ∇f
            </Rotulo>
          )}
          <Punto e={e} x={P[0]} y={P[1]} color={CAL.bad} />
        </>
      )}
    </Grafica>
  );
}

/** Gradientes en varios puntos: perpendiculares a las curvas de nivel y hacia donde f sube. */
function GradienteFigure({ beat }: { beat: number }) {
  const puntos: [number, number][] = [
    [1, 0],
    [0.7, -1],
    [-1.4, -0.6],
    [-1, 1],
    [1.6, 1.1],
  ];
  return (
    <Grafica label="Gradientes de x² + y² en varios puntos: cada flecha es perpendicular a su circunferencia de nivel y apunta hacia fuera" vista={VISTA}>
      {(e) => (
        <>
          <Niveles e={e} f={fV5} niveles={NIVELES} />
          {beat >= 1 &&
            puntos.map(([x, y]) => <Flecha key={`${x}${y}`} e={e} de={[x, y]} a={[x + 0.35 * x, y + 0.35 * y]} color={CAL.ok} width={2} />)}
          {puntos.map(([x, y]) => (
            <Punto key={`p${x}${y}`} e={e} x={x} y={y} r={3.5} color={CAL.bad} />
          ))}
        </>
      )}
    </Grafica>
  );
}

/** Máxima subida, máxima bajada y dirección sin cambio. */
function MaximaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Desde P: el gradiente es la dirección de máxima subida, su opuesto la de máxima bajada y la tangente a la curva de nivel no cambia f" vista={VISTA}>
      {(e) => (
        <>
          <Niveles e={e} f={fV5} niveles={NIVELES} />
          <Flecha e={e} de={P} a={dir(135, 1.1)} color={CAL.ok} />
          {beat >= 1 && (
            <>
              <Flecha e={e} de={P} a={dir(315, 1.1)} color={CAL.bad} />
              <Flecha e={e} de={P} a={dir(45, 1.1)} color={CAL.muted} />
              <Flecha e={e} de={P} a={dir(225, 1.1)} color={CAL.muted} />
              <Rotulo e={e} x={dir(315, 1.3)[0]} y={dir(315, 1.3)[1]} color={CAL.bad}>
                baja más
              </Rotulo>
              <Rotulo e={e} x={dir(45, 1.3)[0]} y={dir(45, 1.3)[1]} color={CAL.muted}>
                0
              </Rotulo>
            </>
          )}
          <Rotulo e={e} x={dir(135, 1.35)[0]} y={dir(135, 1.35)[1]} color={CAL.ok} bold>
            sube más
          </Rotulo>
          <Punto e={e} x={P[0]} y={P[1]} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ deg, solved, onChange }: { deg: number; solved: boolean; onChange: (deg: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica
      label="Reto: dirección u desde P(−1; 1) sobre las curvas de nivel de x² + y²"
      vista={VISTA}
      interactive
      overlay={() => (
        <g>
          <Lectura x={290} y={18} w={170} lines={[`ángulo de u: ${n(deg)}°`, `derivada en u: ${n(direccionalV5(deg))}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={290} y={74} w={56} label="Girar a la izquierda" text="+15°" onPress={() => onChange(angulo(deg + V5.step))} />
          <BotonSvg x={352} y={74} w={56} label="Girar a la derecha" text="−15°" onPress={() => onChange(angulo(deg - V5.step))} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Niveles e={e} f={fV5} niveles={NIVELES} />
          <Flecha e={e} de={P} a={dir(deg, 1.1)} color={color} />
          <Punto e={e} x={P[0]} y={P[1]} color={CAL.bad} />
        </>
      )}
    </Grafica>
  );
}

export default function V05Gradiente() {
  const [state, setState] = useNotebookState("cal4-05", INITIAL, validate);
  const result = state.checked ? checkV5(state.deg) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Derivada direccional", beats: 2, tutor: { doubts: V05_DOUBTS[0] } },
    { title: "El gradiente", beats: 2, tutor: { doubts: V05_DOUBTS[1] } },
    { title: "Dirección de máxima subida", beats: 2, tutor: { doubts: V05_DOUBTS[2] } },
    { title: "Cómo se calcula: una derivada direccional", tutor: { doubts: V05_DOUBTS[3] } },
    { title: "Reto: hacia donde más sube", done: solved, tutor: { doubts: V05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-05" title="Gradiente y derivada direccional" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; pendiente en cualquier dirección">Derivada direccional</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con un vector unitario u, la derivada direccional mide cuánto cambia f al salir del punto en esa dirección:</p>
                    <Formula tex={String.raw`D_u f(x_0, y_0) = \lim_{t \to 0} \frac{f((x_0, y_0) + t\,u) - f(x_0, y_0)}{t}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si f es diferenciable, se calcula con el producto escalar por el gradiente:</p>
                    <Formula tex={String.raw`D_u f = \nabla f \cdot u = f_x u_1 + f_y u_2`} />
                    <Note tone="red">u tiene que ser unitario: si dan un vector v, se divide antes por su módulo.</Note>
                  </Reveal>
                </div>
                <div>
                  <DireccionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; un vector con las dos parciales">El gradiente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El gradiente junta las parciales en un vector:</p>
                    <Formula tex={String.raw`\nabla f(x_0, y_0) = \big(f_x(x_0, y_0),\ f_y(x_0, y_0)\big)`} />
                    <p>Para x² + y² es (2x; 2y).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En cada punto, el gradiente es perpendicular a la curva de nivel que pasa por él y apunta hacia los niveles más altos.</p>
                  </Reveal>
                </div>
                <div>
                  <GradienteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el coseno decide">Dirección de máxima subida</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si α es el ángulo entre u y el gradiente:</p>
                    <Formula tex={String.raw`D_u f = |\nabla f|\,\cos\alpha`} />
                    <p>Es máxima con α = 0: en la dirección del gradiente, y vale |∇f|.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es mínima, −|∇f|, en la dirección contraria, y vale 0 en las dos direcciones tangentes a la curva de nivel.</p>
                  </Reveal>
                </div>
                <div>
                  <MaximaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una derivada direccional</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la derivada de f en P en la dirección que va hacia Q, y la dirección de derivada máxima.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-05-calculo"
                  steps={[
                    { tex: String.raw`\nabla f(P)`, reason: "Se calculan las parciales en P." },
                    { tex: String.raw`v = Q - P,\quad u = \frac{v}{|v|}`, reason: "Se halla el vector de la dirección y se hace unitario." },
                    { tex: String.raw`D_u f(P) = \nabla f(P) \cdot u`, reason: "Se hace el producto escalar." },
                    { tex: String.raw`u_{\max} = \frac{\nabla f(P)}{|\nabla f(P)|},\quad D_{\max} = |\nabla f(P)|`, reason: "La derivada máxima va en la dirección del gradiente y vale su módulo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: hacia donde más sube</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Gira la dirección u desde P(−1; 1) hasta la dirección en la que <M tex="f = x^2 + y^2" /> sube más deprisa.
                </p>
                <p className="nb-caption">Cada pulsación gira 15°.</p>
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
