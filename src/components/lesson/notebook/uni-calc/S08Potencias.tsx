"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_3, Lectura, n } from "./dibujo";
import { ArrastreX, BandaX, Curva, Grafica, Punto, Rotulo, Vertical } from "./grafica";
import { S08_DOUBTS } from "./tema3-dudas";
import { S8, checkS8, fS8, parcialS8 } from "./tema3";

/** Cálculo · Tema 3 · 8. Series de potencias, radio e intervalo de convergencia. */

type State = { x: number; checked: boolean };
const INITIAL: State = { x: S8.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const x = typeof s.x === "number" && s.x >= S8.xMin && s.x <= S8.xMax ? s.x : S8.initial;
  return { x, checked: s.checked === true };
};

const geo = (x: number) => 1 / (1 - x);
const geoN = (N: number) => (x: number) => {
  let s = 0;
  for (let i = 0; i <= N; i += 1) s += Math.pow(x, i);
  return s;
};
const VISTA_GEO = { xMin: -1.8, xMax: 1.8, yMin: -1, yMax: 6 };

/** Sumas parciales de Σxⁿ frente a 1/(1 − x). */
function PotenciasFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Sumas parciales de 1 + x + x² + …: se pegan a 1/(1 − x) entre −1 y 1, y fuera se separan" vista={VISTA_GEO} xMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <BandaX e={e} x0={-1} x1={1} color={CAL.ok} opacity={0.08} />
          <Curva e={e} f={geo} from={-1.8} to={0.97} color={CAL.g} width={3} />
          <Curva e={e} f={geoN(3)} color={CAL.p} width={1.6} />
          {beat >= 1 && <Curva e={e} f={geoN(10)} color={CAL.f} width={1.6} />}
        </>
      )}
    </Grafica>
  );
}

/** Intervalo de convergencia: centro x₀, radio R. */
function RadioFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="La serie converge en un intervalo centrado en x₀ de radio R; fuera no converge" vista={{ xMin: -4, xMax: 6, yMin: -1, yMax: 1 }} sinCuadricula xMarcas={[{ v: -2, label: "x₀ − R" }, { v: 1, label: "x₀" }, { v: 4, label: "x₀ + R" }]}>
      {(e) => (
        <>
          <BandaX e={e} x0={-2} x1={4} color={CAL.ok} opacity={0.14} />
          <Punto e={e} x={1} y={0} color={CAL.f} />
          {beat >= 1 && (
            <>
              <Punto e={e} x={-2} y={0} hueco color={CAL.p} />
              <Punto e={e} x={4} y={0} hueco color={CAL.p} />
              <Rotulo e={e} x={1} y={0.5} color={CAL.ok} bold>
                converge
              </Rotulo>
              <Rotulo e={e} x={-3.2} y={0.5} color={CAL.bad}>
                no
              </Rotulo>
              <Rotulo e={e} x={5.2} y={0.5} color={CAL.bad}>
                no
              </Rotulo>
              <Rotulo e={e} x={4} y={-0.5} color={CAL.p}>
                ¿?
              </Rotulo>
              <Rotulo e={e} x={-2} y={-0.5} color={CAL.p}>
                ¿?
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Extremos: Σxⁿ/n converge en −1 y diverge en 1. */
function ExtremosFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Σxⁿ/n tiene radio 1: en x = −1 converge (alternada) y en x = 1 diverge (armónica)" vista={{ xMin: -2, xMax: 2, yMin: -1, yMax: 1 }} sinCuadricula xMarcas={[{ v: -1, label: "−1" }, { v: 0, label: "0" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <BandaX e={e} x0={-1} x1={1} color={CAL.ok} opacity={0.14} />
          {beat >= 1 && (
            <>
              <Punto e={e} x={-1} y={0} color={CAL.ok} />
              <Punto e={e} x={1} y={0} hueco color={CAL.bad} />
              <Rotulo e={e} x={-1} y={0.5} color={CAL.ok}>
                Leibniz
              </Rotulo>
              <Rotulo e={e} x={1} y={0.5} color={CAL.bad}>
                armónica
              </Rotulo>
            </>
          )}
          <Vertical e={e} x={0} color={CAL.muted} />
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ x, solved, onChange }: { x: number; solved: boolean; onChange: (x: number) => void }) {
  const izq = 2 * S8.centro - x;
  return (
    <Grafica
      label="Reto: extremo derecho del intervalo de convergencia de la serie de (x − 1) elevado a n entre 3 elevado a n"
      vista={{ xMin: -3, xMax: 7, yMin: -1, yMax: 7 }}
      xMarcas={[{ v: -2, label: "−2" }, { v: 1, label: "1" }, { v: 4, label: "4" }, { v: 6, label: "6" }]}
      interactive
      overlay={() => <Lectura x={56} y={18} w={190} lines={[`intervalo: (${n(izq)}; ${n(x)})`, `|x − 1|/3 en el extremo: ${n(Math.abs(x - 1) / 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <BandaX e={e} x0={izq} x1={x} color={solved ? CAL.ok : CAL.p} opacity={0.12} />
          <Curva e={e} f={fS8} from={-3} to={3.85} color={CAL.g} width={3} />
          <Curva e={e} f={parcialS8(8)} color={CAL.f} width={1.6} />
          <Punto e={e} x={S8.centro} y={0} color={CAL.f} />
          <ArrastreX e={e} x={x} f={() => 0} label={`Extremo derecho del intervalo: ${n(x)}`} min={S8.xMin} max={S8.xMax} paso={S8.step} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function S08Potencias() {
  const [state, setState] = useNotebookState("cal3-08", INITIAL, validate);
  const result = state.checked ? checkS8(state.x) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Series de potencias", beats: 2, tutor: { doubts: S08_DOUBTS[0] } },
    { title: "Radio de convergencia", beats: 2, tutor: { doubts: S08_DOUBTS[1] } },
    { title: "Los extremos del intervalo", beats: 2, tutor: { doubts: S08_DOUBTS[2] } },
    { title: "Cómo se calcula: el intervalo de convergencia", tutor: { doubts: S08_DOUBTS[3] } },
    { title: "Reto: hasta dónde converge", done: solved, tutor: { doubts: S08_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-08" title="Series de potencias" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un polinomio que no se acaba">Series de potencias</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una serie de potencias centrada en x₀ define una función allí donde converge:</p>
                    <Formula tex={String.raw`f(x) = \sum_{n = 0}^{\infty} a_n (x - x_0)^n`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La geométrica es la más sencilla: con |x| &lt; 1,</p>
                    <Formula tex={String.raw`1 + x + x^2 + \cdots = \frac{1}{1 - x}`} />
                    <Note tone="blue">El desarrollo en serie de potencias de una función, si existe, es único.</Note>
                  </Reveal>
                </div>
                <div>
                  <PotenciasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; hasta dónde llega">Radio de convergencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con la raíz (o el cociente) de los coeficientes:</p>
                    <Formula tex={String.raw`L = \lim \sqrt[n]{|a_n|} = \lim \frac{|a_{n + 1}|}{|a_n|};\quad R = \frac{1}{L}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La serie converge absolutamente en (x₀ − R; x₀ + R) y no converge fuera de [x₀ − R; x₀ + R]. Si L = 0, R = +∞; si L = +∞, solo converge en x₀.</p>
                  </Reveal>
                </div>
                <div>
                  <RadioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; los bordes se estudian a mano">Los extremos del intervalo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En x₀ ± R el radio no dice nada: se sustituye y se estudia la serie numérica que sale.</p>
                    <Formula tex={String.raw`\sum \frac{x^n}{n}:\quad x = 1 \Rightarrow \sum \frac{1}{n};\quad x = -1 \Rightarrow \sum \frac{(-1)^n}{n}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La primera diverge y la segunda converge por Leibniz: el intervalo es [−1; 1).</p>
                  </Reveal>
                </div>
                <div>
                  <ExtremosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el intervalo de convergencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el intervalo de convergencia de una serie de potencias.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-08-calculo"
                  steps={[
                    { tex: String.raw`a_n,\ x_0`, reason: "Se identifican los coeficientes y el centro." },
                    { tex: String.raw`R = \frac{1}{\lim \sqrt[n]{|a_n|}}`, reason: "Se calcula el radio con la raíz o el cociente." },
                    { tex: String.raw`x = x_0 \pm R`, reason: "Se sustituyen los extremos y se estudia cada serie numérica." },
                    { tex: String.raw`(x_0 - R;\ x_0 + R)\ \text{más los extremos que converjan}`, reason: "Se escribe el intervalo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: hasta dónde converge</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  <M tex={String.raw`\sum_{n = 0}^{\infty} \frac{(x - 1)^n}{3^n}`} /> suma <M tex={String.raw`\frac{3}{4 - x}`} /> (en verde). Lleva el extremo derecho del intervalo de convergencia a su sitio; el izquierdo se mueve a la vez.
                </p>
                <p className="nb-caption">Arrastra el punto por el eje; la curva azul es la suma de nueve términos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure x={state.x} solved={solved} onChange={(x) => setState({ x, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
