"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_2, Lectura, n, q } from "./dibujo";
import { AreaEntre, ArrastreY, Curva, Grafica, Horizontal, Rotulo, Vertical } from "./grafica";
import { N06_DOUBTS } from "./tema2-dudas";
import { M6, checkM6, fM6 } from "./tema2";

/** Cálculo · Tema 2 · 6. Propiedades de la integral definida y teorema del valor promedio. */

type State = { h: number; checked: boolean };
const INITIAL: State = { h: M6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const h = typeof s.h === "number" && s.h >= M6.hMin && s.h <= M6.hMax ? s.h : M6.initial;
  return { h, checked: s.checked === true };
};

const g = (x: number) => Math.sin(x) * 1.2;

/** Aditividad: la integral de a a b es la de a a c más la de c a b. */
function AditivaFigure({ beat }: { beat: number }) {
  const f = (x: number) => 0.8 + 0.5 * Math.sin(1.4 * x) + 0.2 * x;
  return (
    <Grafica label="La región de a a b se parte en dos en c: las áreas se suman" vista={{ xMin: -0.2, xMax: 4.6, yMin: -0.2, yMax: 2.4 }} xMarcas={[{ v: 0.4, label: "a" }, { v: 2.2, label: "c" }, { v: 4.1, label: "b" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={f} a={0.4} b={2.2} color={CAL.f} />
          <AreaEntre e={e} f={f} a={2.2} b={4.1} color={beat >= 1 ? CAL.g : CAL.f} />
          {beat >= 1 && <Vertical e={e} x={2.2} color={CAL.ink} width={1.2} />}
          <Curva e={e} f={f} />
        </>
      )}
    </Grafica>
  );
}

/** Signo: por debajo del eje la integral cuenta en negativo. */
function SignoFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Entre 0 y 2π la integral de 1,2 sen x es 0: la parte de arriba y la de abajo se compensan"
      vista={{ xMin: -0.3, xMax: 6.8, yMin: -1.6, yMax: 1.6 }}
      xMarcas={[{ v: Math.PI, label: "π" }, { v: 2 * Math.PI, label: "2π" }]}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={g} a={0} b={Math.PI} color={CAL.ok} opacity={0.22} />
          <AreaEntre e={e} f={g} a={Math.PI} b={2 * Math.PI} color={CAL.bad} opacity={0.22} />
          <Curva e={e} f={g} />
          <Rotulo e={e} x={Math.PI / 2} y={0.5} color={CAL.ok} bold>
            +
          </Rotulo>
          <Rotulo e={e} x={(3 * Math.PI) / 2} y={-0.45} color={CAL.bad} bold>
            −
          </Rotulo>
          {beat >= 1 && (
            <Rotulo e={e} x={5.2} y={1.3} color={CAL.ink} bold>
              ∫ = 0, área = 4,8
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Valor promedio: el rectángulo de altura f(c) tiene la misma área. */
function PromedioFigure({ beat }: { beat: number }) {
  const f = (x: number) => 0.4 + 0.5 * x;
  const mean = 0.4 + 0.5 * 2.25;
  return (
    <Grafica label="El valor promedio: un rectángulo con la misma área que la región" vista={{ xMin: -0.2, xMax: 4.6, yMin: -0.2, yMax: 2.6 }} xMarcas={[{ v: 0.5, label: "a" }, { v: 2.25, label: "c" }, { v: 4, label: "b" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={f} a={0.5} b={4} />
          <Curva e={e} f={f} />
          {beat >= 1 && (
            <>
              <rect x={q(e.X(0.5))} y={q(e.Y(mean))} width={q(e.X(4) - e.X(0.5))} height={q(e.Y(0) - e.Y(mean))} fill="none" stroke={CAL.ok} strokeWidth={2} />
              <Rotulo e={e} x={2.25} y={mean} dy={-10} color={CAL.ok} bold>
                f(c)
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ h, solved, onChange }: { h: number; solved: boolean; onChange: (h: number) => void }) {
  return (
    <Grafica
      label="Reto: altura del rectángulo sobre [0; 3] con la misma área que bajo x²"
      vista={{ xMin: -0.3, xMax: 3.6, yMin: -0.5, yMax: 10 }}
      interactive
      overlay={() => (
        <Lectura x={60} y={20} w={170} lines={[`altura = ${n(h)}`, `rectángulo: ${n(3 * h)}`, "bajo la curva: 9"]} tone={solved ? "ok" : "neutral"} align="start" />
      )}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={fM6} a={0} b={3} />
          <rect x={q(e.X(0))} y={q(e.Y(h))} width={q(e.X(3) - e.X(0))} height={q(e.Y(0) - e.Y(h))} fill={solved ? CAL.ok : CAL.p} fillOpacity={0.12} stroke={solved ? CAL.ok : CAL.p} strokeWidth={1.8} />
          <Curva e={e} f={fM6} from={0} to={3.3} />
          <Horizontal e={e} y={h} color={solved ? CAL.ok : CAL.p} />
          <ArrastreY e={e} x={1.5} y={h} label={`Altura del rectángulo: ${n(h)}`} min={M6.hMin} max={M6.hMax} paso={M6.step} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function N06Propiedades() {
  const [state, setState] = useNotebookState("cal2-06", INITIAL, validate);
  const result = state.checked ? checkM6(state.h) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Linealidad y aditividad", beats: 2, tutor: { doubts: N06_DOUBTS[0] } },
    { title: "Signo y desigualdades", beats: 2, tutor: { doubts: N06_DOUBTS[1] } },
    { title: "Teorema del valor promedio", beats: 2, tutor: { doubts: N06_DOUBTS[2] } },
    { title: "Cómo se calcula: el valor promedio", tutor: { doubts: N06_DOUBTS[3] } },
    { title: "Reto: el rectángulo de la misma área", done: solved, tutor: { doubts: N06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-06" title="Propiedades y valor promedio" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; sumar funciones y sumar intervalos">Linealidad y aditividad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La integral definida es lineal, como la indefinida:</p>
                    <Formula tex={String.raw`\int_a^b (k f + g) = k\int_a^b f + \int_a^b g`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Y se puede partir el intervalo en un punto c:</p>
                    <Formula tex={String.raw`\int_a^b f = \int_a^c f + \int_c^b f`} />
                    <Note tone="blue">Por convenio, la integral de a a a es 0 y cambiar el orden de los límites cambia el signo.</Note>
                  </Reveal>
                </div>
                <div>
                  <AditivaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; integral no es lo mismo que área">Signo y desigualdades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Por debajo del eje la integral cuenta en negativo. Si f ≥ 0 la integral es ≥ 0, y si f ≤ g, también lo son sus integrales:</p>
                    <Formula tex={String.raw`f \le g \Rightarrow \int_a^b f \le \int_a^b g`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Para el área se integra el valor absoluto:</p>
                    <Formula tex={String.raw`\left|\int_a^b f\right| \le \int_a^b |f|`} />
                  </Reveal>
                </div>
                <div>
                  <SignoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; la altura media">Teorema del valor promedio</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f es continua en [a; b], hay un c en [a; b] donde f vale su media:</p>
                    <Formula tex={String.raw`f(c) = \frac{1}{b - a}\int_a^b f(x)\,dx`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El rectángulo de base b − a y altura f(c) tiene la misma área que la región bajo f.</p>
                    <Note tone="purple">Sale de Weierstrass y los valores intermedios: la media está entre el mínimo y el máximo de f.</Note>
                  </Reveal>
                </div>
                <div>
                  <PromedioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el valor promedio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el valor promedio de f en [a; b] y el punto c donde se alcanza.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-06-calculo"
                  steps={[
                    { tex: String.raw`I = \int_a^b f(x)\,dx`, reason: "Se calcula la integral con Barrow." },
                    { tex: String.raw`\bar f = \frac{I}{b - a}`, reason: "Se divide entre la longitud del intervalo." },
                    { tex: String.raw`f(c) = \bar f`, reason: "Se resuelve y se queda la solución que está en [a; b]." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el rectángulo de la misma área</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Ajusta la altura del rectángulo sobre [0; 3] para que tenga la misma área que la región bajo <M tex="f(x) = x^2" />: esa altura es el valor promedio.
                </p>
                <p className="nb-caption">Arrastra el asa del lado de arriba del rectángulo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure h={state.h} solved={solved} onChange={(h) => setState({ h, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
