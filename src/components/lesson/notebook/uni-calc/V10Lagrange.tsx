"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { Grafica, Punto, Recta, Rotulo } from "./grafica";
import { Escena3D, Flecha, Linea3D, muestras, Niveles, Punto3D, Superficie } from "./superficie";
import { V10_DOUBTS } from "./tema4-dudas";
import { V10, checkV10, fV10 } from "./tema4";

/** Cálculo · Tema 4 · 10. Extremos condicionados: multiplicadores de Lagrange. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: V10.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= V10.cMin && s.c <= V10.cMax ? s.c : V10.initial;
  return { c, checked: s.checked === true };
};

const VISTA = { xMin: -2.6, xMax: 4.2, yMin: -1.6, yMax: 2.8 };

/** f = x² + y² recorrida solo sobre la recta x + y = 2: una curva en la superficie con su punto más bajo. */
function RestriccionFigure({ beat }: { beat: number }) {
  const caja = { xMin: -1, xMax: 3, yMin: -1, yMax: 3, zMin: 0, zMax: 12 };
  return (
    <Escena3D label="Paraboloide z = x² + y² y, sobre él, la curva de los puntos con x + y = 2; su punto más bajo es (1; 1; 2)" caja={caja} alturaZ={0.8}>
      {(p) => (
        <>
          <Linea3D p={p} puntos={[[-1, 3, 0], [3, -1, 0]]} color={CAL.g} width={2.2} />
          <Superficie p={p} f={fV10} polar={{ r: 2, cx: 1, cy: 1 }} n={12} opacity={0.6} />
          <Linea3D p={p} puntos={muestras((t) => [t, 2 - t, fV10(t, 2 - t)], 1 - Math.SQRT2, 1 + Math.SQRT2)} color={CAL.g} width={3} />
          {beat >= 1 && <Punto3D p={p} x={1} y={1} z={2} color={CAL.ok} caida />}
        </>
      )}
    </Escena3D>
  );
}

/** En el mínimo condicionado la curva de nivel es tangente a la restricción y los gradientes son paralelos. */
function TangenciaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Circunferencias de nivel de x² + y² y la recta x + y = 2: la de nivel 2 la toca en (1; 1), donde ∇f y ∇g son paralelos" vista={VISTA}>
      {(e) => (
        <>
          <Niveles e={e} f={fV10} niveles={[0.5, 1, 3, 4.5]} color={CAL.f} width={1.2} />
          <Niveles e={e} f={fV10} niveles={[2]} color={CAL.ok} width={2.8} />
          <Recta e={e} x0={0} y0={2} m={-1} color={CAL.g} />
          {beat >= 1 && (
            <>
              <Flecha e={e} de={[1, 1]} a={[1.8, 1.8]} color={CAL.ok} />
              <Flecha e={e} de={[1, 1]} a={[1.4, 1.4]} color={CAL.g} width={3} />
              <Rotulo e={e} x={1.95} y={1.95} dx={14} color={CAL.ok} bold>
                ∇f
              </Rotulo>
            </>
          )}
          <Punto e={e} x={1} y={1} color={CAL.p} />
        </>
      )}
    </Grafica>
  );
}

/** f = 1 − x − y en la circunferencia x² + y² = 2: máximo en (−1; −1) y mínimo en (1; 1). */
function CircunferenciaFigure({ beat }: { beat: number }) {
  const g = (x: number, y: number) => 1 - x - y;
  return (
    <Grafica label="Rectas de nivel de 1 − x − y y la circunferencia x² + y² = 2: las tangentes la tocan en (1; 1), mínimo, y en (−1; −1), máximo" vista={{ xMin: -3, xMax: 3, yMin: -1.95, yMax: 1.95 }}>
      {(e) => (
        <>
          <Niveles e={e} f={g} niveles={[-2, -1, 0, 1, 2, 3, 4]} color={CAL.f} width={1.1} />
          <Niveles e={e} f={fV10} niveles={[2]} color={CAL.g} width={2.8} />
          {beat >= 1 && (
            <>
              <Niveles e={e} f={g} niveles={[-1, 3]} color={CAL.ok} width={2.6} />
              <Punto e={e} x={1} y={1} color={CAL.f} />
              <Punto e={e} x={-1} y={-1} color={CAL.bad} />
              <Rotulo e={e} x={1} y={1} dx={30} dy={-6} color={CAL.f} bold>
                mín −1
              </Rotulo>
              <Rotulo e={e} x={-1} y={-1} dx={-30} dy={14} color={CAL.bad} bold>
                máx 3
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (c: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Grafica
      label="Reto: circunferencia de nivel x² + y² = c y la recta de la restricción x + y = 2"
      vista={VISTA}
      interactive
      overlay={() => (
        <g>
          <Lectura x={330} y={18} w={130} lines={[`c = ${n(c)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={330} y={58} label="Bajar c" text="−" disabled={c <= V10.cMin} onPress={() => onChange(Math.max(V10.cMin, c - V10.step))} />
          <BotonSvg x={366} y={58} label="Subir c" text="+" disabled={c >= V10.cMax} onPress={() => onChange(Math.min(V10.cMax, c + V10.step))} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Recta e={e} x0={0} y0={2} m={-1} color={CAL.g} width={2.6} />
          <Niveles e={e} f={fV10} niveles={[c]} color={color} width={2.8} n={110} />
          <Punto e={e} x={0} y={0} r={3} color={CAL.muted} />
        </>
      )}
    </Grafica>
  );
}

export default function V10Lagrange() {
  const [state, setState] = useNotebookState("cal4-10", INITIAL, validate);
  const result = state.checked ? checkV10(state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Extremos condicionados", beats: 2, tutor: { doubts: V10_DOUBTS[0] } },
    { title: "Multiplicadores de Lagrange", beats: 2, tutor: { doubts: V10_DOUBTS[1] } },
    { title: "Restricciones compactas", beats: 2, tutor: { doubts: V10_DOUBTS[2] } },
    { title: "Cómo se calcula: el método de Lagrange", tutor: { doubts: V10_DOUBTS[3] } },
    { title: "Reto: el nivel que toca la recta", done: solved, tutor: { doubts: V10_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-10" title="Extremos condicionados" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; solo por un camino">Extremos condicionados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se buscan los extremos de f solo entre los puntos que cumplen una condición g(x; y) = 0:</p>
                    <Formula tex={String.raw`\min\ x^2 + y^2\quad \text{con}\quad x + y - 2 = 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sobre la superficie, la condición marca una curva; se busca su punto más alto o más bajo. Aquí, (1; 1), con f = 2.</p>
                    <Note tone="blue">El origen es el mínimo libre, pero no cumple la condición.</Note>
                  </Reveal>
                </div>
                <div>
                  <RestriccionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; gradientes paralelos">Multiplicadores de Lagrange</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un extremo condicionado, la curva de nivel de f es tangente a la restricción: los gradientes son paralelos.</p>
                    <Formula tex={String.raw`\nabla f = \lambda\,\nabla g,\qquad g(x, y) = 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Son tres ecuaciones con tres incógnitas (x, y, λ). λ es el multiplicador; equivale a buscar los críticos de</p>
                    <Formula tex={String.raw`L(x, y, \lambda) = f(x, y) - \lambda\,g(x, y)`} />
                  </Reveal>
                </div>
                <div>
                  <TangenciaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; evaluar y comparar">Restricciones compactas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Lagrange da candidatos, no los clasifica. Si la restricción es compacta (una circunferencia, una elipse), basta con evaluar f en ellos.</p>
                    <Formula tex={String.raw`f = 1 - x - y,\ x^2 + y^2 = 2:\quad (1, 1) \to -1;\ (-1, -1) \to 3`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con varias restricciones se suma un multiplicador por cada una:</p>
                    <Formula tex={String.raw`\nabla f = \lambda_1 \nabla g_1 + \lambda_2 \nabla g_2`} />
                  </Reveal>
                </div>
                <div>
                  <CircunferenciaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el método de Lagrange</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se piden los extremos de f con la condición g = 0.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-10-calculo"
                  steps={[
                    { tex: String.raw`f_x = \lambda g_x,\ f_y = \lambda g_y,\ g = 0`, reason: "Se plantea el sistema." },
                    { tex: String.raw`\lambda = \frac{f_x}{g_x} = \frac{f_y}{g_y}`, reason: "Se elimina λ igualando, con cuidado de no dividir por cero." },
                    { tex: String.raw`(x_k, y_k)`, reason: "Se sustituye en g = 0 y salen los candidatos." },
                    { tex: String.raw`f(x_k, y_k)`, reason: "Se evalúa f en cada uno y se decide con la forma del problema." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el nivel que toca la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Cambia el nivel c de <M tex="x^2 + y^2 = c" /> hasta que la circunferencia solo toque la recta <M tex="x + y = 2" />: ese c es el mínimo de f con la condición.
                </p>
                <p className="nb-caption">Cada pulsación cambia c en 0,5.</p>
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
