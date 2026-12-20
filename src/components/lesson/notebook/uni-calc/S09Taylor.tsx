"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_3, Lectura, n } from "./dibujo";
import { Curva, Grafica, Punto, Vertical } from "./grafica";
import { S09_DOUBTS } from "./tema3-dudas";
import { S9, checkS9, cotaS9, taylorS9 } from "./tema3";

/** Cálculo · Tema 3 · 9. Derivación e integración de series de potencias y series de Taylor. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: S9.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= S9.nMin && s.n <= S9.nMax ? s.n : S9.initial;
  return { n: k, checked: s.checked === true };
};

const VISTA = { xMin: -2, xMax: 2, yMin: -1.6, yMax: 1.6 };
/** Suma parcial de 1 − x² + x⁴ − … con N términos. */
const geoAlt = (N: number) => (x: number) => {
  let s = 0;
  for (let k = 0; k < N; k += 1) s += (k % 2 === 0 ? 1 : -1) * Math.pow(x, 2 * k);
  return s;
};
const expN = (N: number) => (x: number) => {
  let s = 0;
  let t = 1;
  for (let k = 0; k <= N; k += 1) {
    s += t;
    t *= x / (k + 1);
  }
  return s;
};
const senN = (N: number) => (x: number) => {
  let s = 0;
  for (let k = 0; k < N; k += 1) {
    let fact = 1;
    for (let i = 2; i <= 2 * k + 1; i += 1) fact *= i;
    s += ((k % 2 === 0 ? 1 : -1) * Math.pow(x, 2 * k + 1)) / fact;
  }
  return s;
};

function IntegrarFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="1/(1 + x²) y su serie (arriba); al integrar término a término sale la serie de arctg x" vista={VISTA} xMarcas={[{ v: -1, label: "−1" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => 1 / (1 + x * x)} color={CAL.g} width={3} />
          <Curva e={e} f={geoAlt(4)} color={CAL.g} width={1.4} dashed />
          {beat >= 1 && (
            <>
              <Curva e={e} f={Math.atan} color={CAL.f} width={3} />
              <Curva e={e} f={taylorS9(4)} color={CAL.f} width={1.4} dashed />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function TaylorFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="eˣ y sus sumas de Taylor con 2 y 5 términos: cada término más la pega en una zona mayor" vista={{ xMin: -3, xMax: 2.5, yMin: -1, yMax: 8 }}>
      {(e) => (
        <>
          <Curva e={e} f={Math.exp} color={CAL.g} width={3} />
          <Curva e={e} f={expN(1)} color={CAL.p} width={1.6} />
          {beat >= 1 && <Curva e={e} f={expN(4)} color={CAL.f} width={1.6} />}
        </>
      )}
    </Grafica>
  );
}

function SenoFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="sen x y sus sumas de Taylor con 2 y 5 términos" vista={{ xMin: -7, xMax: 7, yMin: -2, yMax: 2 }} xMarcas={[{ v: -Math.PI, label: "−π" }, { v: Math.PI, label: "π" }]}>
      {(e) => (
        <>
          <Curva e={e} f={Math.sin} color={CAL.g} width={3} />
          <Curva e={e} f={senN(2)} color={CAL.p} width={1.6} />
          {beat >= 1 && <Curva e={e} f={senN(5)} color={CAL.f} width={1.6} />}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const p = taylorS9(k);
  return (
    <Grafica
      label="Reto: menor número de términos de la serie de arctg x con error menor que 0,001 en x = 0,5"
      vista={VISTA}
      xMarcas={[{ v: -1, label: "−1" }, { v: S9.x, label: "0,5" }, { v: 1, label: "1" }]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={250} y={210} w={190} lines={[`${k} términos`, `cota del error: ${n(cotaS9(k), 5)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={250} y={170} label="Menos términos" text="−" disabled={k <= S9.nMin} onPress={() => onChange(k - 1)} />
          <BotonSvg x={286} y={170} label="Más términos" text="+" disabled={k >= S9.nMax} onPress={() => onChange(k + 1)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Vertical e={e} x={S9.x} color={CAL.muted} />
          <Curva e={e} f={Math.atan} color={CAL.g} width={3} />
          <Curva e={e} f={p} color={solved ? CAL.ok : CAL.f} width={1.8} />
          <Punto e={e} x={S9.x} y={p(S9.x)} color={solved ? CAL.ok : CAL.f} />
        </>
      )}
    </Grafica>
  );
}

export default function S09Taylor() {
  const [state, setState] = useNotebookState("cal3-09", INITIAL, validate);
  const result = state.checked ? checkS9(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Derivar e integrar término a término", beats: 2, tutor: { doubts: S09_DOUBTS[0] } },
    { title: "La serie de Taylor", beats: 2, tutor: { doubts: S09_DOUBTS[1] } },
    { title: "Desarrollos que hay que saber", beats: 2, tutor: { doubts: S09_DOUBTS[2] } },
    { title: "Cómo se calcula: el desarrollo de una función", tutor: { doubts: S09_DOUBTS[3] } },
    { title: "Reto: arctg 0,5 con tres decimales", done: solved, tutor: { doubts: S09_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-09" title="Series de Taylor" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; como si fuera un polinomio">Derivar e integrar término a término</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dentro de su intervalo (x₀ − R; x₀ + R), una serie de potencias es continua, se deriva y se integra término a término, con el mismo radio:</p>
                    <Formula tex={String.raw`f'(x) = \sum_{n = 1}^{\infty} n a_n (x - x_0)^{n - 1};\quad \int f = \sum_{n = 0}^{\infty} \frac{a_n (x - x_0)^{n + 1}}{n + 1}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Integrando la geométrica de razón −x² sale la serie de la arcotangente:</p>
                    <Formula tex={String.raw`\frac{1}{1 + x^2} = \sum (-1)^n x^{2n} \Rightarrow \operatorname{arctg} x = \sum \frac{(-1)^n x^{2n + 1}}{2n + 1}`} />
                  </Reveal>
                </div>
                <div>
                  <IntegrarFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el polinomio de Taylor sin final">La serie de Taylor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f tiene derivadas de todos los órdenes en x₀, su serie de Taylor es:</p>
                    <Formula tex={String.raw`\sum_{n = 0}^{\infty} \frac{f^{(n)}(x_0)}{n!} (x - x_0)^n`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Coincide con f justo donde el resto de Taylor tiende a 0. Si f ya es una serie de potencias, sus coeficientes son aₙ = f⁽ⁿ⁾(x₀)/n!.</p>
                    <Note tone="purple">Es el polinomio de Taylor del Tema 1 con infinitos términos.</Note>
                  </Reveal>
                </div>
                <div>
                  <TaylorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; la tabla de desarrollos en 0">Desarrollos que hay que saber</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`e^x = \sum \frac{x^n}{n!};\quad \operatorname{sen} x = \sum \frac{(-1)^n x^{2n + 1}}{(2n + 1)!};\quad \cos x = \sum \frac{(-1)^n x^{2n}}{(2n)!}`} />
                    <p>Las tres valen para todo x real.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\ln(1 + x) = \sum \frac{(-1)^n x^{n + 1}}{n + 1}\ (-1; 1];\quad \frac{1}{1 + x} = \sum (-1)^n x^n\ (-1; 1)`} />
                    <Note tone="blue">De estas salen casi todas las demás, sustituyendo, multiplicando, derivando o integrando.</Note>
                  </Reveal>
                </div>
                <div>
                  <SenoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el desarrollo de una función</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el desarrollo en serie de potencias de una función en un entorno de 0.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-09-calculo"
                  steps={[
                    { tex: String.raw`f(x) = g(u(x))`, reason: "Se busca un desarrollo conocido g y se sustituye u: −x², 2x, x/2…" },
                    { tex: String.raw`f = h' \ \text{o}\ f = \int h`, reason: "Si f es la derivada o la integral de una conocida, se deriva o integra término a término." },
                    { tex: String.raw`|u(x)| < R_g`, reason: "Se traslada el intervalo de convergencia con la sustitución." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: arctg 0,5 con tres decimales</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Suma términos de <M tex={String.raw`x - \frac{x^3}{3} + \frac{x^5}{5} - \cdots`} /> hasta que, en x = 0,5, el error sea menor que 0,001. Busca el menor número de términos.
                </p>
                <p className="nb-caption">Añade o quita términos con los botones; en x = 0,5 la serie es alternada.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure k={state.n} solved={solved} onChange={(k) => setState({ n: k, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
