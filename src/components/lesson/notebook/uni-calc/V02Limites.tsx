"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { ArrastreY, Grafica, Punto, Recta, Rotulo, Horizontal } from "./grafica";
import { Escena3D, Niveles, Region, Superficie, TINTAS } from "./superficie";
import { V02_DOUBTS } from "./tema4-dudas";
import { V2, checkV2, fV2, limiteV2 } from "./tema4";

/** Cálculo · Tema 4 · 2. Límites dobles: definición, trayectorias, polares y continuidad. */

type State = { m: number; checked: boolean };
const INITIAL: State = { m: V2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = typeof s.m === "number" && s.m >= V2.mMin && s.m <= V2.mMax ? s.m : V2.initial;
  return { m, checked: s.checked === true };
};

const VISTA = { xMin: -3.4, xMax: 3.4, yMin: -2.2, yMax: 2.2 };
const NIVELES = [-0.8, -0.5, -0.2, 0.2, 0.5, 0.8] as const;

/** Bola de radio δ alrededor de (x₀; y₀). */
function BolaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Bola de centro (x₀; y₀) y radio δ: los puntos a menos de δ, sin contar el centro" vista={VISTA} xMarcas={[{ v: 1, label: "x₀" }]} yMarcas={[{ v: 0.6, label: "y₀" }]}>
      {(e) => (
        <>
          <Region e={e} dentro={(x, y) => (x - 1) ** 2 + (y - 0.6) ** 2 < 1.21} color={CAL.p} opacity={0.18} />
          <Punto e={e} x={1} y={0.6} hueco color={CAL.p} />
          {beat >= 1 && (
            <>
              <line x1={e.X(1)} y1={e.Y(0.6)} x2={e.X(2.1)} y2={e.Y(0.6)} stroke={CAL.p} strokeWidth={1.6} />
              <Rotulo e={e} x={1.55} y={0.6} dy={-8} color={CAL.p}>
                δ
              </Rotulo>
              <Rotulo e={e} x={1} y={1.9} color={CAL.ink}>
                |f(x; y) − l| &lt; ε
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Curvas de nivel de (x² − y²)/(x² + y²): rectas por el origen; cada recta tiene su propio valor. */
function TrayectoriasFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Curvas de nivel de (x² − y²)/(x² + y²): son rectas por el origen; por y = 0 la función vale 1 y por y = x vale 0" vista={VISTA}>
      {(e) => (
        <>
          <Niveles e={e} f={fV2} niveles={NIVELES} color={CAL.f} />
          {beat >= 1 && (
            <>
              <Horizontal e={e} y={0} color={CAL.ok} dashed={false} width={3} />
              <Recta e={e} x0={0} y0={0} m={1} color={CAL.p} width={3} />
              <Rotulo e={e} x={2.6} y={0} dy={-8} color={CAL.ok} bold>
                f = 1
              </Rotulo>
              <Rotulo e={e} x={1.75} y={1.75} dx={-24} color={CAL.p} bold>
                f = 0
              </Rotulo>
            </>
          )}
          <Punto e={e} x={0} y={0} hueco color={CAL.bad} />
        </>
      )}
    </Grafica>
  );
}

/** x²y/(x² + y²): en polares r·cos²θ·sen θ, que se aplasta hacia 0 al acercarse al origen. */
const g = (x: number, y: number) => (x === 0 && y === 0 ? 0 : (x * x * y) / (x * x + y * y));
function PolaresFigure({ beat }: { beat: number }) {
  const caja = { xMin: -2, xMax: 2, yMin: -2, yMax: 2, zMin: -1.2, zMax: 1.2 };
  return (
    <Escena3D label="Gráfica de x²y/(x² + y²): la superficie se va aplastando hacia el origen, donde el límite es 0" caja={caja} alturaZ={0.6}>
      {(p) => <Superficie p={p} f={g} polar={{ r: 2 }} n={14} tinta={beat >= 1 ? TINTAS.verde : TINTAS.azul} />}
    </Escena3D>
  );
}

function RetoFigure({ m, solved, onChange }: { m: number; solved: boolean; onChange: (m: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica
      label="Reto: recta y = mx por el origen sobre las curvas de nivel de (x² − y²)/(x² + y²)"
      vista={VISTA}
      interactive
      overlay={() => <Lectura x={52} y={18} w={210} lines={[`recta y = ${n(m)}x`, `f por la recta: ${n(limiteV2(m), 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <Niveles e={e} f={fV2} niveles={NIVELES} color={CAL.f} />
          <Recta e={e} x0={0} y0={0} m={m} color={color} width={3} />
          <Punto e={e} x={0} y={0} hueco color={CAL.bad} />
          <ArrastreY e={e} x={1} y={m} label={`Pendiente de la recta: m = ${n(m)}`} min={V2.mMin} max={V2.mMax} paso={V2.step} color={color} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function V02Limites() {
  const [state, setState] = useNotebookState("cal4-02", INITIAL, validate);
  const result = state.checked ? checkV2(state.m) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Límite doble", beats: 2, tutor: { doubts: V02_DOUBTS[0] } },
    { title: "Límites por trayectorias", beats: 2, tutor: { doubts: V02_DOUBTS[1] } },
    { title: "Polares y continuidad", beats: 2, tutor: { doubts: V02_DOUBTS[2] } },
    { title: "Cómo se calcula: un límite doble", tutor: { doubts: V02_DOUBTS[3] } },
    { title: "Reto: una trayectoria con límite 0", done: solved, tutor: { doubts: V02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-02" title="Límites y continuidad" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; acercarse por todas partes">Límite doble</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El límite de f en (x₀; y₀) es l si f se acerca a l cuando (x; y) se acerca a (x₀; y₀), por donde sea:</p>
                    <Formula tex={String.raw`0 < \|(x, y) - (x_0, y_0)\| < \delta \Rightarrow |f(x, y) - l| < \varepsilon`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ahora el entorno es una bola: un disco de radio δ. Si el límite existe, es único.</p>
                    <Note tone="blue">En una variable solo se llega por dos lados; en el plano se llega por infinitos caminos.</Note>
                  </Reveal>
                </div>
                <div>
                  <BolaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos caminos, dos valores">Límites por trayectorias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si el límite existe, se obtiene el mismo valor por cualquier conjunto que llegue al punto. Por las rectas y = mx:</p>
                    <Formula tex={String.raw`\lim_{x \to 0} \frac{x^2 - m^2x^2}{x^2 + m^2x^2} = \frac{1 - m^2}{1 + m^2}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Depende de m: por y = 0 da 1 y por y = x da 0. Por tanto, el límite doble no existe.</p>
                    <Note tone="red">Al revés no sirve: que todas las rectas den lo mismo no prueba que el límite exista.</Note>
                  </Reveal>
                </div>
                <div>
                  <TrayectoriasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; acotar por la distancia">Polares y continuidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En el origen, con x = r cos θ e y = r sen θ: el límite es l si |f − l| ≤ h(r) para todo θ, con h(r) → 0.</p>
                    <Formula tex={String.raw`\left|\frac{x^2 y}{x^2 + y^2}\right| = r\cos^2\theta\,|\operatorname{sen}\theta| \le r \to 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>f es continua en (x₀; y₀) si el límite existe y vale f(x₀; y₀). Polinomios y sus operaciones son continuos en su dominio.</p>
                    <Formula tex={String.raw`\lim_{(x, y) \to (x_0, y_0)} f(x, y) = f(x_0, y_0)`} />
                  </Reveal>
                </div>
                <div>
                  <PolaresFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un límite doble</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide estudiar el límite de f en el origen, donde aparece 0/0.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-02-calculo"
                  steps={[
                    { tex: String.raw`y = mx,\quad y = x^2 \ldots`, reason: "Se prueba por rectas y curvas que lleguen al punto." },
                    { tex: String.raw`\text{dos valores distintos} \Rightarrow \nexists \lim`, reason: "Si dos caminos dan valores distintos, el límite no existe." },
                    { tex: String.raw`x = r\cos\theta,\ y = r\operatorname{sen}\theta`, reason: "Si todos dan l, se pasa a polares para demostrarlo." },
                    { tex: String.raw`|f - l| \le h(r) \to 0`, reason: "Se acota sin θ por una función de r que tienda a 0." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: una trayectoria con límite 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  <M tex={String.raw`f = \frac{x^2 - y^2}{x^2 + y^2}`} /> vale 1 por el eje x. Gira la recta <M tex="y = mx" /> hasta una por la que f tienda a 0: con eso queda probado que el límite en el origen no existe.
                </p>
                <p className="nb-caption">Arrastra el punto de la recta o usa las flechas arriba y abajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure m={state.m} solved={solved} onChange={(m) => setState({ m, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
