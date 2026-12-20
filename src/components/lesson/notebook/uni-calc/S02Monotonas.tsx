"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_3, Lectura, n } from "./dibujo";
import { ArrastreY, BandaY, Grafica, Horizontal, Rotulo, Terminos } from "./grafica";
import { S02_DOUBTS } from "./tema3-dudas";
import { S2, aS2, checkS2 } from "./tema3";

/** Cálculo · Tema 3 · 2. Sucesiones acotadas y monótonas; toda monótona y acotada converge. */

type State = { y: number; checked: boolean };
const INITIAL: State = { y: S2.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const y = typeof s.y === "number" && s.y >= S2.yMin && s.y <= S2.yMax ? s.y : S2.initial;
  return { y, checked: s.checked === true };
};

const VISTA = { xMin: -0.6, xMax: 16, yMin: -0.4, yMax: 3.2 };
const MARCAS_N = [5, 10, 15].map((v) => ({ v, label: String(v) }));
const oscila = (k: number) => 1.4 + (k % 2 === 0 ? 0.8 : -0.6) / Math.sqrt(k);
const crece = (k: number) => 2.6 - 2 / k;

function AcotadaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Sucesión acotada: todos sus términos caben entre dos alturas" vista={VISTA} xLabel="n" yLabel="aₙ" xMarcas={MARCAS_N}>
      {(e) => (
        <>
          {beat >= 1 && (
            <>
              <BandaY e={e} y0={0.7} y1={2.3} color={CAL.g} opacity={0.12} />
              <Horizontal e={e} y={2.3} color={CAL.g} />
              <Horizontal e={e} y={0.7} color={CAL.g} />
              <Rotulo e={e} x={15} y={2.3} dy={-8} anchor="end" color={CAL.g} bold>
                b
              </Rotulo>
              <Rotulo e={e} x={15} y={0.7} dy={16} anchor="end" color={CAL.g} bold>
                a
              </Rotulo>
            </>
          )}
          <Terminos e={e} a={oscila} to={15} />
        </>
      )}
    </Grafica>
  );
}

function MonotonaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Sucesión creciente: cada término es mayor o igual que el anterior" vista={VISTA} xLabel="n" yLabel="aₙ" xMarcas={MARCAS_N}>
      {(e) => (
        <>
          <Terminos e={e} a={crece} to={15} palos />
          {beat >= 1 && (
            <>
              <Horizontal e={e} y={2.6} color={CAL.ok} />
              <Rotulo e={e} x={8} y={2.6} dy={-8} color={CAL.ok} bold>
                supremo = límite
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RecurrenciaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="a₁ = 0 y cada término es la raíz de 2 más el anterior: crece y no pasa de 2" vista={VISTA} xLabel="n" yLabel="aₙ" xMarcas={MARCAS_N} yMarcas={[{ v: 2, label: "2" }]}>
      {(e) => (
        <>
          <Terminos e={e} a={aS2} to={beat >= 1 ? 15 : 4} palos />
          {beat >= 1 && <Horizontal e={e} y={2} color={CAL.ok} />}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ y, solved, onChange }: { y: number; solved: boolean; onChange: (y: number) => void }) {
  const encima = Array.from({ length: 15 }, (_, i) => aS2(i + 1)).filter((v) => v > y + 1e-9).length;
  return (
    <Grafica
      label="Reto: recta horizontal en el límite de la sucesión recurrente"
      vista={VISTA}
      xLabel="n"
      yLabel="aₙ"
      xMarcas={MARCAS_N}
      yMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }, { v: 3, label: "3" }]}
      interactive
      overlay={() => <Lectura x={250} y={210} w={170} lines={[`altura = ${n(y)}`, `términos por encima: ${encima}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <Horizontal e={e} y={y} color={solved ? CAL.ok : CAL.p} />
          <Terminos e={e} a={aS2} to={15} palos resaltar={(_, v) => (v > y + 1e-9 ? CAL.bad : undefined)} />
          <ArrastreY e={e} x={12} y={y} label={`Altura de la recta: ${n(y)}`} min={S2.yMin} max={S2.yMax} paso={S2.step} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function S02Monotonas() {
  const [state, setState] = useNotebookState("cal3-02", INITIAL, validate);
  const result = state.checked ? checkS2(state.y) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Sucesiones acotadas", beats: 2, tutor: { doubts: S02_DOUBTS[0] } },
    { title: "Sucesiones monótonas", beats: 2, tutor: { doubts: S02_DOUBTS[1] } },
    { title: "Monótona y acotada: converge", beats: 2, tutor: { doubts: S02_DOUBTS[2] } },
    { title: "Cómo se calcula: una sucesión recurrente", tutor: { doubts: S02_DOUBTS[3] } },
    { title: "Reto: el techo de la sucesión", done: solved, tutor: { doubts: S02_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-02" title="Monótonas y acotadas" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un suelo y un techo">Sucesiones acotadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>{"{aₙ}"} está acotada si hay dos números a y b que la encierran:</p>
                    <Formula tex={String.raw`a \le a_n \le b\quad \text{para todo } n`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Toda sucesión convergente está acotada. Al revés no: (−1)ⁿ está acotada y no converge.</p>
                  </Reveal>
                </div>
                <div>
                  <AcotadaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; siempre en el mismo sentido">Sucesiones monótonas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Es creciente si cada término es mayor o igual que el anterior, y decreciente si es menor o igual:</p>
                    <Formula tex={String.raw`a_n \le a_{n + 1}\quad \text{o}\quad a_n \ge a_{n + 1}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se comprueba con el signo de aₙ₊₁ − aₙ, o comparando aₙ₊₁/aₙ con 1 si los términos son positivos.</p>
                  </Reveal>
                </div>
                <div>
                  <MonotonaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; un teorema para converger sin calcular">Monótona y acotada: converge</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si una sucesión es monótona y acotada, es convergente. Una creciente se va pegando a su menor cota superior:</p>
                    <Formula tex={String.raw`a_1 = 0,\quad a_{n + 1} = \sqrt{2 + a_n}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Esta crece y no pasa de 2, así que converge. El teorema dice que el límite existe, no cuánto vale.</p>
                    <Note tone="purple">Para calcularlo se pasa al límite en la recurrencia.</Note>
                  </Reveal>
                </div>
                <div>
                  <RecurrenciaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una sucesión recurrente</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide estudiar la convergencia de una sucesión dada por recurrencia y su límite.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-02-calculo"
                  steps={[
                    { tex: String.raw`a_n \le b \Rightarrow a_{n + 1} \le b`, reason: "Se prueba por inducción que está acotada." },
                    { tex: String.raw`a_n \le a_{n + 1}`, reason: "Se prueba, también por inducción, que es monótona." },
                    { tex: String.raw`l = g(l)`, reason: "Converge; se pasa al límite en aₙ₊₁ = g(aₙ) y se resuelve." },
                    { tex: String.raw`a_1 \le l \le b`, reason: "Si salen varias soluciones, se queda la compatible con la cota y el sentido." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el techo de la sucesión</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  <M tex={String.raw`a_1 = 0,\ a_{n + 1} = \sqrt{2 + a_n}`} />. Lleva la recta horizontal al límite de la sucesión: la menor altura que ningún término supera.
                </p>
                <p className="nb-caption">Arrastra el asa de la recta; los términos que la pasan se pintan de rojo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure y={state.y} solved={solved} onChange={(y) => setState({ y, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
