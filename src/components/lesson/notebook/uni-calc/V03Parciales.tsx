"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { ArrastreY, Curva, Grafica, Punto, Recta } from "./grafica";
import { Escena3D, Linea3D, muestras, Punto3D, Rotulo3D, Superficie } from "./superficie";
import { V03_DOUBTS } from "./tema4-dudas";
import { V3, checkV3, fV3 } from "./tema4";

/** Cálculo · Tema 4 · 3. Derivadas parciales: derivar con la otra variable fija. */

type State = { m: number; checked: boolean };
const INITIAL: State = { m: V3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const m = typeof s.m === "number" && s.m >= V3.mMin && s.m <= V3.mMax ? s.m : V3.initial;
  return { m, checked: s.checked === true };
};

const CAJA = { xMin: 0, xMax: 2, yMin: 0, yMax: 3, zMin: 0, zMax: 12 };
const corte = (x: number) => fV3(x, V3.y0);

/** Superficie z = x²y y su corte con el plano y = 2. */
function CorteFigure({ beat }: { beat: number }) {
  return (
    <Escena3D label="Superficie z = x²y cortada por el plano y = 2: el corte es la curva z = 2x²" caja={CAJA} azimut={-30} alturaZ={0.8}>
      {(p) => (
        <>
          <Superficie p={p} f={fV3} n={18} opacity={0.85} />
          {beat >= 1 && (
            <>
              <Linea3D p={p} puntos={[[0, 2, 0], [2, 2, 0], [2, 2, 12], [0, 2, 12]]} cerrada color={CAL.g} width={1.4} dashed />
              <Linea3D p={p} puntos={muestras((x) => [x, 2, corte(x)], 0, 2)} color={CAL.g} width={3} />
              <Punto3D p={p} x={1} y={2} z={2} color={CAL.p} />
              <Rotulo3D p={p} x={2} y={2} z={8} dx={8} anchor="start" color={CAL.g}>
                y = 2
              </Rotulo3D>
            </>
          )}
        </>
      )}
    </Escena3D>
  );
}

/** Las dos tangentes en P: en la dirección x (pendiente fx) y en la dirección y (pendiente fy). */
function TangentesFigure({ beat }: { beat: number }) {
  return (
    <Escena3D label="En P(1; 2; 2) la tangente al corte y = 2 tiene pendiente 4 y la del corte x = 1, pendiente 1" caja={CAJA} azimut={-30} alturaZ={0.8}>
      {(p) => (
        <>
          <Superficie p={p} f={fV3} n={18} opacity={0.7} />
          <Linea3D p={p} puntos={muestras((x) => [x, 2, corte(x)], 0, 2)} color={CAL.g} width={2.4} />
          <Linea3D p={p} puntos={[[0.45, 2, 2 - 4 * 0.55], [1.55, 2, 2 + 4 * 0.55]]} color={CAL.g} width={3} />
          <Rotulo3D p={p} x={1.55} y={2} z={4.2} dx={6} anchor="start" color={CAL.g}>
            fx = 4
          </Rotulo3D>
          {beat >= 1 && (
            <>
              <Linea3D p={p} puntos={muestras((y) => [1, y, fV3(1, y)], 0, 3)} color={CAL.p} width={2.4} />
              <Linea3D p={p} puntos={[[1, 0.8, 0.8], [1, 3, 3]]} color={CAL.p} width={3} />
              <Rotulo3D p={p} x={1} y={3} z={3} dy={-8} color={CAL.p}>
                fy = 1
              </Rotulo3D>
            </>
          )}
          <Punto3D p={p} x={1} y={2} z={2} color={CAL.bad} />
        </>
      )}
    </Escena3D>
  );
}

/** El corte, dibujado en el plano: g(x) = 2x² y su tangente en x = 1. */
function CortePlanoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="El corte g(x) = f(x; 2) = 2x², con su tangente en x = 1, de pendiente 4" vista={{ xMin: -0.5, xMax: 2.6, yMin: -1, yMax: 11 }} yLabel="z">
      {(e) => (
        <>
          <Curva e={e} f={corte} color={CAL.g} />
          {beat >= 1 && <Recta e={e} x0={1} y0={2} m={4} color={CAL.ok} />}
          <Punto e={e} x={1} y={2} color={CAL.bad} />
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ m, solved, onChange }: { m: number; solved: boolean; onChange: (m: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica
      label="Reto: recta por P(1; 2) sobre el corte z = 2x² de la superficie z = x²y con el plano y = 2"
      vista={{ xMin: -0.5, xMax: 2.6, yMin: -1, yMax: 11 }}
      yLabel="z"
      interactive
      overlay={() => <Lectura x={52} y={18} w={150} lines={[`pendiente: ${n(m)}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <Curva e={e} f={corte} color={CAL.g} />
          <Recta e={e} x0={V3.x0} y0={2} m={m} color={color} />
          <Punto e={e} x={V3.x0} y={2} color={CAL.bad} />
          <ArrastreY e={e} x={2} y={2 + m} label={`Pendiente de la recta: ${n(m)}`} min={2 + V3.mMin} max={2 + V3.mMax} paso={V3.step} color={color} onChange={(y) => onChange(Number((y - 2).toFixed(6)))} />
        </>
      )}
    </Grafica>
  );
}

export default function V03Parciales() {
  const [state, setState] = useNotebookState("cal4-03", INITIAL, validate);
  const result = state.checked ? checkV3(state.m) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Derivada parcial", beats: 2, tutor: { doubts: V03_DOUBTS[0] } },
    { title: "Dos pendientes en cada punto", beats: 2, tutor: { doubts: V03_DOUBTS[1] } },
    { title: "Derivar con la otra fija", beats: 2, tutor: { doubts: V03_DOUBTS[2] } },
    { title: "Cómo se calcula: derivadas parciales", tutor: { doubts: V03_DOUBTS[3] } },
    { title: "Reto: la pendiente del corte", done: solved, tutor: { doubts: V03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-03" title="Derivadas parciales" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; mover solo una variable">Derivada parcial</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La derivada parcial respecto de x es la derivada de f cuando solo se mueve x e y queda fija:</p>
                    <Formula tex={String.raw`\frac{\partial f}{\partial x}(x_0, y_0) = \lim_{t \to 0} \frac{f(x_0 + t, y_0) - f(x_0, y_0)}{t}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Dejar y = y₀ fija es cortar la superficie con el plano y = y₀: queda una curva de una variable, y su derivada es fx.</p>
                    <Note tone="blue">Se escribe fx, ∂f/∂x o D₁f. Con fy se corta por x = x₀.</Note>
                  </Reveal>
                </div>
                <div>
                  <CorteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; pendiente en x y pendiente en y">Dos pendientes en cada punto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En P(1; 2; 2), el corte y = 2 es z = 2x²; su tangente tiene pendiente fx(1; 2) = 4.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El corte x = 1 es z = y; su pendiente es fy(1; 2) = 1. Cada parcial mide cómo sube la superficie en una dirección de los ejes.</p>
                    <Note tone="purple">Que existan las dos parciales no asegura que f sea continua: solo miran dos direcciones.</Note>
                  </Reveal>
                </div>
                <div>
                  <TangentesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; las reglas de siempre">Derivar con la otra fija</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se usan las reglas de una variable, tratando la otra como una constante:</p>
                    <Formula tex={String.raw`f = x^2 y + \operatorname{sen}(xy)`} />
                    <Formula tex={String.raw`f_x = 2xy + y\cos(xy);\quad f_y = x^2 + x\cos(xy)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con n variables hay n parciales, una por variable; las demás se dejan fijas en cada una.</p>
                  </Reveal>
                </div>
                <div>
                  <CortePlanoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: derivadas parciales</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se piden las parciales de f en un punto.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-03-calculo"
                  steps={[
                    { tex: String.raw`y = \text{constante}`, reason: "Para fx se trata y como un número." },
                    { tex: String.raw`f_x(x, y)`, reason: "Se deriva respecto de x con las reglas de una variable." },
                    { tex: String.raw`f_y(x, y)`, reason: "Igual para fy, con x fija." },
                    { tex: String.raw`f_x(x_0, y_0),\ f_y(x_0, y_0)`, reason: "Se sustituye el punto. Si f está definida a trozos, se usa la definición con el límite." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la pendiente del corte</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La curva es el corte de <M tex="f = x^2 y" /> con el plano <M tex="y = 2" />. Inclina la recta por P hasta que sea tangente: su pendiente será <M tex={String.raw`\frac{\partial f}{\partial x}(1, 2)`} />.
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
