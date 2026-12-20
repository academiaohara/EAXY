"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_4, Lectura, n } from "./dibujo";
import { Escena3D, Linea3D, muestras, Nivel3D, Plano3D, Punto3D, Superficie, TINTAS } from "./superficie";
import { V08_DOUBTS } from "./tema4-dudas";
import { V8, checkV8, fV8, hessianoV8 } from "./tema4";

/** Cálculo · Tema 4 · 8. Extremos relativos: puntos críticos, sillas y criterio del hessiano. */

type State = { k: number; checked: boolean };
const INITIAL: State = { k: V8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.k === "number" && s.k >= V8.kMin && s.k <= V8.kMax ? s.k : V8.initial;
  return { k, checked: s.checked === true };
};

const cuenco = (x: number, y: number) => x * x + y * y;
const silla = (x: number, y: number) => x * x - y * y;

/** Mínimo: el plano tangente en el fondo es horizontal. */
function CriticoFigure({ beat }: { beat: number }) {
  const caja = { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5, zMin: 0, zMax: 2.4 };
  return (
    <Escena3D label="Cuenco z = x² + y²: en el mínimo, el origen, el plano tangente es horizontal y el gradiente es nulo" caja={caja} alturaZ={0.7}>
      {(p) => (
        <>
          <Superficie p={p} f={cuenco} polar={{ r: 1.5 }} n={12} opacity={0.85} />
          {beat >= 1 && <Plano3D p={p} x0={0} y0={0} z0={0.02} a={0} b={0} r={0.8} color={CAL.ok} opacity={0.35} />}
          <Punto3D p={p} x={0} y={0} z={0} color={CAL.bad} />
        </>
      )}
    </Escena3D>
  );
}

/** Silla: crítico, pero sube en una dirección y baja en otra. */
function SillaFigure({ beat }: { beat: number }) {
  const caja = { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5, zMin: -2.4, zMax: 2.4 };
  return (
    <Escena3D label="Silla z = x² − y²: el origen es crítico, pero en la dirección x es un mínimo y en la dirección y un máximo" caja={caja} alturaZ={0.75}>
      {(p) => (
        <>
          <Superficie p={p} f={silla} polar={{ r: 1.5 }} n={12} tinta={TINTAS.ambar} opacity={0.85} />
          {beat >= 1 && (
            <>
              <Linea3D p={p} puntos={muestras((x) => [x, 0, x * x], -1.5, 1.5)} color={CAL.ok} width={3} />
              <Linea3D p={p} puntos={muestras((y) => [0, y, -y * y], -1.5, 1.5)} color={CAL.bad} width={3} />
            </>
          )}
          <Punto3D p={p} x={0} y={0} z={0} color={CAL.p} />
        </>
      )}
    </Escena3D>
  );
}

/** Tabla del criterio del hessiano. */
function CriterioFigure({ beat }: { beat: number }) {
  return (
    <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Criterio: hessiano positivo y fxx positiva, mínimo; hessiano positivo y fxx negativa, máximo; hessiano negativo, silla; hessiano cero, no decide">
      <title>Criterio del hessiano</title>
      <Lectura x={40} y={24} w={400} lines={["Δ₂ > 0 y Δ₁ > 0: mínimo relativo"]} tone="ok" />
      <Lectura x={40} y={84} w={400} lines={["Δ₂ > 0 y Δ₁ < 0: máximo relativo"]} tone="p" />
      <Lectura x={40} y={144} w={400} lines={["Δ₂ < 0: punto de silla"]} tone="bad" />
      {beat >= 1 && <Lectura x={40} y={204} w={400} lines={["Δ₂ = 0: el criterio no decide"]} />}
      {beat >= 1 && (
        <text x={240} y={292} textAnchor="middle" fontSize={13} fill={CAL.muted}>
          Δ₁ = fxx; Δ₂ = fxx fyy − fxy²
        </text>
      )}
    </svg>
  );
}

const CAJA_RETO = { xMin: -1.5, xMax: 1.5, yMin: -1.5, yMax: 1.5, zMin: -3, zMax: 7 };

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const f = fV8(k);
  return (
    <Escena3D
      label={`Reto: superficie z = x² + ${n(k)}xy + y² alrededor del punto crítico en el origen`}
      caja={CAJA_RETO}
      alturaZ={0.8}
      interactive
      overlay={() => (
        <g>
          <Lectura x={14} y={14} w={150} lines={[`k = ${n(k)}`, `hessiano: ${n(hessianoV8(k))}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={14} y={70} label="Bajar k" text="−" disabled={k <= V8.kMin} onPress={() => onChange(Math.max(V8.kMin, k - V8.step))} />
          <BotonSvg x={50} y={70} label="Subir k" text="+" disabled={k >= V8.kMax} onPress={() => onChange(Math.min(V8.kMax, k + V8.step))} />
        </g>
      )}
    >
      {(p) => (
        <>
          {[0.5, 1.5].map((c) => (
            <Nivel3D key={`n${c}`} p={p} f={f} c={c} enSuelo color={CAL.f} width={1.4} />
          ))}
          {k > 2 && [-0.5, -1.5].map((c) => <Nivel3D key={`m${c}`} p={p} f={f} c={c} enSuelo color={CAL.bad} width={1.4} />)}
          <Superficie p={p} f={f} polar={{ r: 1.5 }} n={12} tinta={k > 2 ? TINTAS.ambar : TINTAS.azul} opacity={0.88} />
          <Punto3D p={p} x={0} y={0} z={0} color={CAL.p} />
        </>
      )}
    </Escena3D>
  );
}

export default function V08Extremos() {
  const [state, setState] = useNotebookState("cal4-08", INITIAL, validate);
  const result = state.checked ? checkV8(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Puntos críticos", beats: 2, tutor: { doubts: V08_DOUBTS[0] } },
    { title: "Puntos de silla", beats: 2, tutor: { doubts: V08_DOUBTS[1] } },
    { title: "Criterio del hessiano", beats: 2, tutor: { doubts: V08_DOUBTS[2] } },
    { title: "Cómo se calcula: extremos relativos", tutor: { doubts: V08_DOUBTS[3] } },
    { title: "Reto: de mínimo a silla", done: solved, tutor: { doubts: V08_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal4-08" title="Extremos relativos" level={LEVEL_4} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; arriba o abajo, plano horizontal">Puntos críticos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>(x₀; y₀) es un mínimo relativo si f(x; y) ≥ f(x₀; y₀) en una bola alrededor; máximo, con ≤.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En un extremo de un abierto con parciales, el plano tangente es horizontal: el gradiente es nulo.</p>
                    <Formula tex={String.raw`\nabla f(x_0, y_0) = (0, 0) \iff f_x = f_y = 0`} />
                    <Note tone="blue">Los puntos con gradiente nulo se llaman críticos: son los candidatos.</Note>
                  </Reveal>
                </div>
                <div>
                  <CriticoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; crítico no es extremo">Puntos de silla</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En x² − y² el origen es crítico, pero no es extremo:</p>
                    <Formula tex={String.raw`f(x, 0) = x^2 \ge 0;\quad f(0, y) = -y^2 \le 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En cualquier bola hay puntos más altos y más bajos: es un punto de silla, como la de un caballo o un paso de montaña.</p>
                  </Reveal>
                </div>
                <div>
                  <SillaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; las segundas deciden">Criterio del hessiano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con segundas continuas, en un punto crítico se miran los menores principales de la hessiana:</p>
                    <Formula tex={String.raw`\Delta_1 = f_{xx},\qquad \Delta_2 = \begin{vmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{vmatrix}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si Δ₂ = 0 hay que estudiar f cerca del punto por otro camino.</p>
                    <Note tone="purple">Con n variables: todos los Δₖ positivos, mínimo; signos alternos empezando por negativo, máximo.</Note>
                  </Reveal>
                </div>
                <div>
                  <CriterioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: extremos relativos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se piden los extremos relativos de f.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal4-08-calculo"
                  steps={[
                    { tex: String.raw`f_x = 0,\ f_y = 0`, reason: "Se resuelve el sistema: salen los puntos críticos." },
                    { tex: String.raw`H f`, reason: "Se calculan las segundas y la hessiana." },
                    { tex: String.raw`\Delta_1,\ \Delta_2\ \text{en cada punto}`, reason: "Se evalúan los menores en cada punto crítico." },
                    { tex: String.raw`\text{mínimo, máximo o silla}`, reason: "Se clasifica con el criterio; si no decide, se estudia f alrededor." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: de mínimo a silla</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  <M tex="f = x^2 + kxy + y^2" /> tiene un punto crítico en el origen. Sube k desde 1 y déjalo en el primer valor con el que el origen es un punto de silla.
                </p>
                <p className="nb-caption">Cada pulsación cambia k en 0,5. En el suelo, las curvas de nivel positivas en azul y las negativas en rojo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure k={state.k} solved={solved} onChange={(k) => setState({ k, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
