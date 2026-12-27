"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_2, Lectura, n } from "./dibujo";
import { AreaEntre, ArrastreX, Curva, Grafica, Punto, Rotulo, Vertical } from "./grafica";
import { N10_DOUBTS } from "./tema2-dudas";
import { M10, areaIzqM10, checkM10 } from "./tema2";

/** Cálculo · Tema 2 · 10. Áreas de regiones planas: bajo una curva (con signo) y entre dos curvas. */

type State = { k: number; checked: boolean };
const INITIAL: State = { k: M10.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.k === "number" && s.k >= M10.kMin && s.k <= M10.kMax ? s.k : M10.initial;
  return { k, checked: s.checked === true };
};

/** Área con signo: se parte en los cortes con el eje. */
function CortesFigure({ beat }: { beat: number }) {
  const f = (x: number) => x * (x - 2) * (x + 1) * 0.5;
  return (
    <Grafica label="Para el área se parte en los cortes con el eje y se suman valores absolutos" vista={{ xMin: -1.6, xMax: 2.6, yMin: -1.4, yMax: 1.4 }}>
      {(e) => (
        <>
          <AreaEntre e={e} f={f} a={-1} b={0} color={CAL.ok} opacity={0.25} />
          <AreaEntre e={e} f={f} a={0} b={2} color={beat >= 1 ? CAL.ok : CAL.bad} opacity={0.25} />
          <Curva e={e} f={f} />
          {[-1, 0, 2].map((x) => (
            <Punto key={x} e={e} x={x} y={0} color={CAL.bad} r={3.5} />
          ))}
          {beat >= 1 && (
            <Rotulo e={e} x={1} y={-0.85} color={CAL.ok} bold>
              |∫| en cada trozo
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Entre dos curvas: la de arriba menos la de abajo. */
function EntreFigure({ beat }: { beat: number }) {
  const f = (x: number) => 4 - x * x;
  const g = (x: number) => x + 2;
  return (
    <Grafica label="Región entre la parábola 4 − x² y la recta x + 2, que se cortan en −2 y 1" vista={{ xMin: -3, xMax: 2.4, yMin: -1.6, yMax: 5 }}>
      {(e) => (
        <>
          {beat >= 1 && <AreaEntre e={e} f={f} g={g} a={-2} b={1} color={CAL.g} opacity={0.3} />}
          <Curva e={e} f={f} />
          <Curva e={e} f={g} color={CAL.p} />
          <Punto e={e} x={-2} y={0} color={CAL.bad} r={4} />
          <Punto e={e} x={1} y={3} color={CAL.bad} r={4} />
          {beat >= 1 && (
            <Rotulo e={e} x={-0.5} y={2.4} color={CAL.g} bold>
              f − g
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Área que llega al infinito: e^(−x) desde 0 tiene área 1. */
function InfinitaFigure({ beat }: { beat: number }) {
  const f = (x: number) => Math.exp(-x);
  return (
    <Grafica label="La región bajo e^(−x) desde 0 hasta el infinito tiene área 1" vista={{ xMin: -0.4, xMax: 7, yMin: -0.1, yMax: 1.3 }}>
      {(e) => (
        <>
          <AreaEntre e={e} f={f} a={0} b={7} color={CAL.f} opacity={beat >= 1 ? 0.28 : 0.12} />
          <Curva e={e} f={f} />
          {beat >= 1 && (
            <Rotulo e={e} x={3} y={0.6} color={CAL.f} bold>
              área = 1
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

const sup = (x: number) => x;
const inf = (x: number) => x * x;

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const left = areaIzqM10(k);
  const right = 1 / 6 - left;
  return (
    <Grafica
      label="Reto: recta vertical que parte en dos mitades la región entre y = x e y = x²"
      vista={{ xMin: -0.1, xMax: 1.2, yMin: -0.1, yMax: 1.2 }}
      xMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}
      yMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}
      interactive
      overlay={() => <Lectura x={56} y={20} w={170} lines={[`k = ${n(k)}`, `izquierda ${n(left, 4)}`, `derecha ${n(right, 4)}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={sup} g={inf} a={0} b={k} color={solved ? CAL.ok : CAL.g} opacity={0.32} />
          <AreaEntre e={e} f={sup} g={inf} a={k} b={1} color={solved ? CAL.ok : CAL.f} opacity={0.2} />
          <Curva e={e} f={sup} from={0} to={1.15} color={CAL.p} />
          <Curva e={e} f={inf} from={0} to={1.1} />
          <Vertical e={e} x={k} color={solved ? CAL.ok : CAL.p} dashed={false} width={1.4} />
          <ArrastreX e={e} x={k} f={sup} label={`Recta x = k: ${n(k)}`} min={M10.kMin} max={M10.kMax} paso={M10.step} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function N10Areas() {
  const [state, setState] = useNotebookState("cal2-10", INITIAL, validate);
  const result = state.checked ? checkM10(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Área bajo una curva", beats: 2, tutor: { doubts: N10_DOUBTS[0] } },
    { title: "Área entre dos curvas", beats: 2, tutor: { doubts: N10_DOUBTS[1] } },
    { title: "Regiones no acotadas", beats: 2, tutor: { doubts: N10_DOUBTS[2] } },
    { title: "Cómo se calcula: el área entre dos curvas", tutor: { doubts: N10_DOUBTS[3] } },
    { title: "Reto: dos mitades", done: solved, tutor: { doubts: N10_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-10" title="Áreas de regiones planas" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el área siempre es positiva">Área bajo una curva</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El área entre la gráfica, el eje y las rectas x = a y x = b es la integral del valor absoluto:</p>
                    <Formula tex={String.raw`A = \int_a^b |f(x)|\,dx`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la práctica se buscan los cortes con el eje, se integra en cada trozo y se suman los valores absolutos.</p>
                    <Note tone="red">Si se integra de una vez, las partes de abajo restan y el resultado no es el área.</Note>
                  </Reveal>
                </div>
                <div>
                  <CortesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; arriba menos abajo">Área entre dos curvas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Entre f y g, de a a b:</p>
                    <Formula tex={String.raw`A = \int_a^b |f(x) - g(x)|\,dx`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Los límites suelen ser los puntos de corte, f(x) = g(x). Entre dos cortes seguidos se integra la de arriba menos la de abajo:</p>
                    <Formula tex={String.raw`\int_{-2}^{1} \big((4 - x^2) - (x + 2)\big)\,dx = \frac{9}{2}`} />
                  </Reveal>
                </div>
                <div>
                  <EntreFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; regiones que no acaban">Regiones no acotadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Las fórmulas valen también con a = −∞ o b = +∞: el área es una integral impropia.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\int_0^{+\infty} e^{-x}\,dx = \lim_{t \to +\infty} \left(1 - e^{-t}\right) = 1`} />
                    <Note tone="purple">Si la impropia diverge, la región tiene área infinita.</Note>
                  </Reveal>
                </div>
                <div>
                  <InfinitaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el área entre dos curvas</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el área de la región encerrada entre dos gráficas.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-10-calculo"
                  steps={[
                    { tex: String.raw`f(x) = g(x)`, reason: "Se buscan los puntos de corte: son los límites." },
                    { tex: String.raw`f(x_m) > g(x_m)`, reason: "En un punto de cada trozo se mira cuál está arriba." },
                    { tex: String.raw`A = \sum \int_{x_i}^{x_{i + 1}} (\text{arriba} - \text{abajo})\,dx`, reason: "Se integra la diferencia en cada trozo y se suman." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: dos mitades</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La región entre <M tex="y = x" /> e <M tex="y = x^2" /> tiene área 1/6. Coloca la recta x = k que la parte en dos regiones de la misma área.
                </p>
                <p className="nb-caption">Arrastra el punto por la recta y = x.</p>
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
