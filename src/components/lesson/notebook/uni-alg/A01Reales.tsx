"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, Lectura, n } from "../uni-calc/dibujo";
import { ArrastreX, BandaX, Curva, Grafica, Horizontal, Punto, Rotulo, Vertical } from "../uni-calc/grafica";
import { A01_DOUBTS } from "./tema1-dudas";
import { LEVEL, R1, checkR1 } from "./tema1";

/** Álgebra Lineal · Tema 1 · 1. Números reales: valor absoluto, distancia y desigualdades. */

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: R1.a, b: R1.b, checked: false };
const inRange = (v: unknown, fallback: number) =>
  typeof v === "number" && Number.isFinite(v) && v >= R1.min && v <= R1.max ? v : fallback;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: inRange(s.a, R1.a), b: inRange(s.b, R1.b), checked: s.checked === true };
};

const abs = Math.abs;

function ValorAbsolutoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Gráficas de |x| y de |x − 3|" vista={{ xMin: -4, xMax: 7, yMin: -1, yMax: 5 }}>
      {(e) => (
        <>
          <Curva e={e} f={abs} color={CAL.muted} dashed width={1.4} />
          <Rotulo e={e} x={-3} y={3.6} color={CAL.muted}>|x|</Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => abs(x - 3)} />
              <Punto e={e} x={3} y={0} color={CAL.f} />
              <Rotulo e={e} x={6} y={3.6} color={CAL.f}>|x − 3|</Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function EntornoFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="|x − 3| < 1: la gráfica queda por debajo de y = 1 entre 2 y 4"
      vista={{ xMin: -1, xMax: 7, yMin: -1, yMax: 4 }}
      xMarcas={[{ v: 2, label: "2" }, { v: 3, label: "3" }, { v: 4, label: "4" }]}
      yMarcas={[{ v: 1, label: "1" }]}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => abs(x - 3)} />
          {beat >= 1 && <Horizontal e={e} y={1} color={CAL.g} />}
          {beat >= 2 && (
            <>
              <BandaX e={e} x0={2} x1={4} color={CAL.ok} opacity={0.16} />
              <Punto e={e} x={2} y={1} color={CAL.ok} hueco />
              <Punto e={e} x={4} y={1} color={CAL.ok} hueco />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

const tramos = (x: number) => abs(x + 1) + abs(x - 4);

function TramosFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="|x + 1| + |x − 4| por tramos: pasa de 7 fuera de [−2; 5]"
      vista={{ xMin: -5, xMax: 8, yMin: -1, yMax: 13 }}
      xMarcas={[{ v: -2, label: "−2" }, { v: -1, label: "−1" }, { v: 4, label: "4" }, { v: 5, label: "5" }]}
      yMarcas={[{ v: 5, label: "5" }, { v: 7, label: "7" }]}
    >
      {(e) => (
        <>
          {beat >= 0 && (
            <>
              <Vertical e={e} x={-1} color={CAL.muted} width={1.2} />
              <Vertical e={e} x={4} color={CAL.muted} width={1.2} />
            </>
          )}
          <Curva e={e} f={tramos} />
          {beat >= 1 && <Horizontal e={e} y={7} color={CAL.g} />}
          {beat >= 2 && (
            <>
              <BandaX e={e} x0={-5} x1={-2} color={CAL.ok} opacity={0.16} />
              <BandaX e={e} x0={5} x1={8} color={CAL.ok} opacity={0.16} />
              <Punto e={e} x={-2} y={7} color={CAL.ok} hueco />
              <Punto e={e} x={5} y={7} color={CAL.ok} hueco />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({
  a,
  b,
  solved,
  onA,
  onB,
}: {
  a: number;
  b: number;
  solved: boolean;
  onA: (x: number) => void;
  onB: (x: number) => void;
}) {
  return (
    <Grafica
      label="Reto: soluciones de x² − |x − 1| = 1"
      vista={{ xMin: -3.2, xMax: 3.2, yMin: -2.5, yMax: 8 }}
      xMarcas={[-3, -2, -1, 1, 2, 3].map((v) => ({ v, label: n(v) }))}
      yMarcas={[{ v: 1, label: "1" }, { v: 4, label: "4" }]}
      interactive
      overlay={() => (
        <Lectura
          x={48}
          y={14}
          w={160}
          lines={[`f(${n(a)}) = ${n(R1.f(a))}`, `f(${n(b)}) = ${n(R1.f(b))}`]}
          tone={solved ? "ok" : "neutral"}
        />
      )}
    >
      {(e) => (
        <>
          <Horizontal e={e} y={1} color={CAL.g} />
          <Vertical e={e} x={1} color={CAL.muted} width={1.2} />
          <Curva e={e} f={R1.f} />
          <ArrastreX e={e} x={a} f={R1.f} label={`Primera asa sobre la curva: x = ${n(a)}`} min={R1.min} max={R1.max} paso={R1.step} color={solved ? CAL.ok : CAL.p} onChange={onA} />
          <ArrastreX e={e} x={b} f={R1.f} label={`Segunda asa sobre la curva: x = ${n(b)}`} min={R1.min} max={R1.max} paso={R1.step} color={solved ? CAL.ok : CAL.p} onChange={onB} />
        </>
      )}
    </Grafica>
  );
}

export default function A01Reales() {
  const [state, setState] = useNotebookState("alg1-01", INITIAL, validate);
  const result = state.checked ? checkR1(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Valor absoluto", beats: 2, tutor: { doubts: A01_DOUBTS[0] } },
    { title: "Distancia y entornos", beats: 3, tutor: { doubts: A01_DOUBTS[1] } },
    { title: "Varios valores absolutos: por tramos", beats: 3, tutor: { doubts: A01_DOUBTS[2] } },
    { title: "Cómo se calcula: una inecuación con dos valores absolutos", tutor: { doubts: A01_DOUBTS[3] } },
    { title: "Reto: los cortes con y = 1", done: solved, tutor: { doubts: A01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="alg1-01" title="Números reales y valor absoluto" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el tamaño de un número sin su signo">Valor absoluto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los reales forman un <strong>cuerpo ordenado</strong>: se suman, se multiplican y se comparan. Al sumar lo mismo a los dos lados una desigualdad se mantiene; al multiplicar por un negativo, cambia de sentido.</p>
                    <Formula tex={String.raw`|x| = \begin{cases} x & x \ge 0 \\ -x & x < 0 \end{cases}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><M tex="|x - a|" /> es la <strong>distancia</strong> entre x y a: la gráfica de <M tex="|x|" /> desplazada hasta a.</p>
                    <Formula tex={String.raw`|xy| = |x|\,|y|; \qquad |x + y| \le |x| + |y|`} />
                    <Note tone="blue">La segunda es la desigualdad triangular: el valor absoluto de una suma no pasa de la suma de los valores absolutos.</Note>
                  </Reveal>
                </div>
                <div>
                  <ValorAbsolutoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; desigualdades con un valor absoluto">Distancia y entornos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><M tex="|x - 3| < 1" /> pide los x que están a menos de 1 de 3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En la gráfica: los x donde <M tex="|x - 3|" /> queda por debajo de la recta y = 1.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Es un intervalo abierto centrado en 3, el <strong>entorno</strong> de radio 1:</p>
                    <Formula tex={String.raw`|x - a| < r \iff a - r < x < a + r`} />
                    <Note tone="blue">Con «mayor que» salen dos semirrectas: |x − a| &gt; r es x &lt; a − r o x &gt; a + r.</Note>
                  </Reveal>
                </div>
                <div>
                  <EntornoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; quitar los valores absolutos">Varios valores absolutos: por tramos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cada valor absoluto cambia de expresión donde se anula lo de dentro. En <M tex="|x + 1| + |x - 4|" /> eso pasa en −1 y en 4: quedan tres tramos, y en cada uno la función es una recta.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para resolver <M tex="|x + 1| + |x - 4| > 7" /> comparamos la gráfica con la recta y = 7.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>En el tramo central la suma vale 5 (la distancia de −1 a 4): nunca pasa de 7. Por fuera, sí.</p>
                    <Formula tex={String.raw`x \in (-\infty;\,-2) \cup (5;\,+\infty)`} />
                  </Reveal>
                </div>
                <div>
                  <TramosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una inecuación con dos valores absolutos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se busca dónde <M tex="|x + 1| + |x - 4| > 7" />. Se parte la recta por los ceros de dentro y se resuelve una inecuación sin valores absolutos en cada tramo.</p>
                  <p className="nb-caption">Cada solución vale solo si cae en su tramo.</p>
                </div>
                <WorkedSteps
                  id="alg1-01-calculo"
                  steps={[
                    { tex: String.raw`x + 1 = 0 \Rightarrow x = -1; \quad x - 4 = 0 \Rightarrow x = 4`, reason: "Buscamos dónde se anula cada valor absoluto: ahí cambia de expresión." },
                    { tex: String.raw`x < -1:\ -(x + 1) - (x - 4) > 7 \Rightarrow x < -2`, reason: "A la izquierda de −1 los dos interiores son negativos y les cambiamos el signo." },
                    { tex: String.raw`-1 \le x \le 4:\ (x + 1) - (x - 4) = 5 \le 7`, reason: "En el tramo central la suma vale 5 siempre, que no pasa de 7: no hay soluciones." },
                    { tex: String.raw`x > 4:\ (x + 1) + (x - 4) > 7 \Rightarrow x > 5`, reason: "A la derecha de 4 los dos interiores son positivos." },
                    { tex: String.raw`x \in (-\infty;\,-2) \cup (5;\,+\infty)`, reason: "Juntamos las soluciones de los tramos." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: los cortes con y = 1</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Lleva las dos asas a los puntos donde <M tex="x^2 - |x - 1|" /> vale 1: son las soluciones de <M tex="x^2 - |x - 1| = 1" />.</p>
                <p className="nb-caption">Las asas van por la curva de 0,25 en 0,25. La línea discontinua en x = 1 separa los dos tramos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure
                  a={state.a}
                  b={state.b}
                  solved={solved}
                  onA={(a) => setState((s) => ({ ...s, a, checked: false }))}
                  onB={(b) => setState((s) => ({ ...s, b, checked: false }))}
                />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
