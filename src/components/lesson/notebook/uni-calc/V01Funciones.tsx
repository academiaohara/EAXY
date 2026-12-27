"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { Grafica } from "./grafica";
import { ArrastreZ, Escena3D, Linea3D, muestras, Nivel3D, Plano3D, Punto3D, Region, Rotulo3D, Superficie } from "./superficie";
import { V01_DOUBTS } from "./tema4-dudas";
import { V1, checkV1, fV1 } from "./tema4";

/** Cálculo · Tema 4 · 1. Funciones de dos variables: dominio, gráfica y curvas de nivel. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: V1.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= V1.cMin && s.c <= V1.cMax ? s.c : V1.initial;
  return { c, checked: s.checked === true };
};

const semiesfera = (x: number, y: number) => Math.sqrt(4 - x * x - y * y);
const VISTA_MAPA = { xMin: -3.5, xMax: 3.5, yMin: -2.3, yMax: 2.3 };

/** Dominio de √(4 − x² − y²): el disco de radio 2. */
function DominioFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Dominio de la raíz de 4 − x² − y²: el disco de centro el origen y radio 2, con su borde" vista={VISTA_MAPA}>
      {(e) => (
        <>
          <Region e={e} dentro={(x, y) => x * x + y * y <= 4} color={CAL.ok} opacity={0.22} />
          {beat >= 1 && <path d={`M${e.X(2)},${e.Y(0)}A${e.X(2) - e.X(0)},${e.Y(0) - e.Y(2)} 0 1 0 ${e.X(-2)},${e.Y(0)}A${e.X(2) - e.X(0)},${e.Y(0) - e.Y(2)} 0 1 0 ${e.X(2)},${e.Y(0)}`} fill="none" stroke={CAL.ok} strokeWidth={2.4} />}
        </>
      )}
    </Grafica>
  );
}

/** Gráfica de √(4 − x² − y²): media esfera sobre el disco. */
function GraficaFigure({ beat }: { beat: number }) {
  const caja = { xMin: -2.2, xMax: 2.2, yMin: -2.2, yMax: 2.2, zMin: 0, zMax: 2.4 };
  return (
    <Escena3D label="Gráfica de z igual a la raíz de 4 − x² − y²: media esfera de radio 2 sobre su dominio" caja={caja} alturaZ={0.75}>
      {(p) => (
        <>
          <Linea3D p={p} puntos={muestras((t) => [2 * Math.cos(t), 2 * Math.sin(t), 0], 0, 2 * Math.PI)} color={CAL.ok} width={1.8} />
          <Superficie p={p} f={(x, y) => semiesfera(x, y) || 0} polar={{ r: 1.999 }} n={14} />
          {beat >= 1 && (
            <>
              <Punto3D p={p} x={1} y={-1} z={semiesfera(1, -1)} caida color={CAL.p} />
              <Rotulo3D p={p} x={1} y={-1} z={semiesfera(1, -1)} dx={14} dy={-8} anchor="start" color={CAL.p}>
                (x; y; f(x; y))
              </Rotulo3D>
            </>
          )}
        </>
      )}
    </Escena3D>
  );
}

const CAJA_PARABOLOIDE = { xMin: -3, xMax: 3, yMin: -3, yMax: 3, zMin: 0, zMax: 9 };

/** Curvas de nivel del paraboloide: a su altura y proyectadas en el suelo. */
function NivelesFigure({ beat }: { beat: number }) {
  return (
    <Escena3D label="Paraboloide z = x² + y² cortado por planos horizontales: cada corte, bajado al suelo, es una circunferencia de nivel" caja={CAJA_PARABOLOIDE} alturaZ={0.8}>
      {(p) => (
        <>
          {beat >= 1 && [1, 3, 5, 7].map((c) => <Nivel3D key={c} p={p} f={fV1} c={c} enSuelo color={CAL.g} width={1.8} dashed />)}
          <Superficie p={p} f={fV1} polar={{ r: 2.999 }} n={14} opacity={0.85} />
          {[1, 3, 5, 7].map((c) => (
            <Nivel3D key={c} p={p} f={fV1} c={c} color={CAL.g} width={2.4} />
          ))}
        </>
      )}
    </Escena3D>
  );
}

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (c: number) => void }) {
  const color = solved ? CAL.ok : CAL.p;
  return (
    <Escena3D
      label="Reto: plano horizontal z = c que corta el paraboloide z = x² + y²; su curva de nivel, bajada al suelo, tiene que pasar por P(1; 2)"
      caja={CAJA_PARABOLOIDE}
      alturaZ={0.8}
      interactive
      overlay={() => <Lectura x={14} y={14} w={150} lines={[`c = ${n(c)}`, `radio del corte: ${n(Math.sqrt(c))}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(p) => (
        <>
          <Superficie p={p} f={fV1} polar={{ r: 2.999 }} n={14} opacity={0.7} />
          <Plano3D p={p} x0={0} y0={0} z0={c} a={0} b={0} r={3} color={color} opacity={0.16} />
          <Nivel3D p={p} f={fV1} c={c} color={color} width={3} />
          <Nivel3D p={p} f={fV1} c={c} enSuelo color={color} width={2} />
          <Punto3D p={p} x={V1.px} y={V1.py} z={0} color={CAL.bad} />
          <Rotulo3D p={p} x={V1.px} y={V1.py} z={0} dx={10} dy={14} anchor="start" color={CAL.bad}>
            P(1; 2)
          </Rotulo3D>
          <ArrastreZ p={p} x={3} y={-3} z={c} label={`Altura del plano: c = ${n(c)}`} min={V1.cMin} max={V1.cMax} paso={V1.step} color={color} onChange={onChange} />
        </>
      )}
    </Escena3D>
  );
}

export default function V01Funciones() {
  const [state, setState] = useNotebookState("cal4-01", INITIAL, validate);
  const result = state.checked ? checkV1(state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Funciones de dos variables", beats: 2, tutor: { doubts: V01_DOUBTS[0] } },
    { title: "La gráfica es una superficie", beats: 2, tutor: { doubts: V01_DOUBTS[1] } },
    { title: "Curvas de nivel", beats: 2, tutor: { doubts: V01_DOUBTS[2] } },
    { title: "Cómo se calcula: dominio y curvas de nivel", tutor: { doubts: V01_DOUBTS[3] } },
    { title: "Reto: la curva de nivel de un punto", done: solved, tutor: { doubts: V01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-01" title="Funciones de dos variables" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos entradas, una salida">Funciones de dos variables</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una función real de dos variables asigna un número a cada punto de un conjunto del plano:</p>
                    <Formula tex={String.raw`f: A \subset \mathbb{R}^2 \to \mathbb{R},\quad (x, y) \mapsto f(x, y)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si solo se da la fórmula, el dominio son los puntos donde se puede calcular. Para la raíz:</p>
                    <Formula tex={String.raw`f = \sqrt{4 - x^2 - y^2} \Rightarrow x^2 + y^2 \le 4`} />
                    <Note tone="blue">El dominio ya no es un intervalo, es una región del plano: aquí, un disco con su borde.</Note>
                  </Reveal>
                </div>
                <div>
                  <DominioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la altura sobre cada punto">La gráfica es una superficie</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La gráfica de f es el conjunto de puntos del espacio</p>
                    <Formula tex={String.raw`\{(x, y, f(x, y)) : (x, y) \in \operatorname{Dom} f\}`} />
                    <p>Sobre cada punto del dominio se levanta la altura f(x; y): sale una superficie.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con la raíz de 4 − x² − y² la superficie es media esfera de radio 2: z² + x² + y² = 4 con z ≥ 0.</p>
                  </Reveal>
                </div>
                <div>
                  <GraficaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el mapa topográfico">Curvas de nivel</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La curva de nivel c es el conjunto de puntos del dominio donde f vale c:</p>
                    <Formula tex={String.raw`\{(x, y) \in \operatorname{Dom} f : f(x, y) = c\}`} />
                    <p>Es el corte de la superficie con el plano horizontal z = c.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Bajadas al suelo forman un mapa, como las de un mapa topográfico. Para x² + y² son circunferencias de radio √c.</p>
                    <Note tone="purple">Donde las curvas de nivel (con saltos iguales de c) están más juntas, la superficie es más empinada.</Note>
                  </Reveal>
                </div>
                <div>
                  <NivelesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: dominio y curvas de nivel</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el dominio de f y la forma de sus curvas de nivel.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-01-calculo"
                  steps={[
                    { tex: String.raw`\sqrt{u} \Rightarrow u \ge 0;\quad \ln u \Rightarrow u > 0;\quad \frac{1}{u} \Rightarrow u \ne 0`, reason: "Se escriben las condiciones de cada raíz, logaritmo y denominador." },
                    { tex: String.raw`\operatorname{Dom} f = \{(x, y) : \text{condiciones}\}`, reason: "Se dibuja la región del plano que las cumple todas." },
                    { tex: String.raw`f(x, y) = c`, reason: "Para las curvas de nivel se iguala f a una constante." },
                    { tex: String.raw`y = g(x)\ \text{o}\ x^2 + y^2 = r^2 \ldots`, reason: "Se reconoce la curva: rectas, circunferencias, parábolas…" },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la curva de nivel de un punto</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Sube o baja el plano <M tex="z = c" /> hasta que la curva de nivel de <M tex="f = x^2 + y^2" />, bajada al suelo, pase por el punto P(1; 2).
                </p>
                <p className="nb-caption">Arrastra el punto de la esquina o usa las flechas arriba y abajo.</p>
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
