"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_3, Lectura, n } from "./dibujo";
import { Curva, Grafica, Horizontal, Rotulo, Terminos } from "./grafica";
import { S03_DOUBTS } from "./tema3-dudas";
import { S3, aS3, checkS3 } from "./tema3";

/** Cálculo · Tema 3 · 3. Cálculo de límites de sucesiones: funciones, indeterminaciones, infinitésimos y Stolz. */

type State = { k: number; checked: boolean };
const INITIAL: State = { k: S3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.k === "number" && s.k >= S3.kMin && s.k <= S3.kMax ? s.k : S3.initial;
  return { k, checked: s.checked === true };
};

const MARCAS_N = [10, 20, 30].map((v) => ({ v, label: String(v) }));

/** La sucesión ln n / n sobre la gráfica de ln x / x: sus términos son valores de la función. */
function FuncionFigure({ beat }: { beat: number }) {
  const f = (x: number) => Math.log(x) / x;
  return (
    <Grafica label="Los términos de ln n / n son puntos de la gráfica de ln x / x, que tiende a 0" vista={{ xMin: -0.6, xMax: 31, yMin: -0.1, yMax: 0.45 }} xLabel="n" xMarcas={MARCAS_N}>
      {(e) => (
        <>
          {beat >= 1 && <Curva e={e} f={f} from={1} to={31} color={CAL.g} width={2} />}
          <Terminos e={e} a={f} to={30} r={3} />
        </>
      )}
    </Grafica>
  );
}

/** (1 + 1/n)ⁿ sube hacia e. */
function NumeroEFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="(1 + 1/n) elevado a n: una indeterminación 1 elevado a infinito que tiende al número e" vista={{ xMin: -0.6, xMax: 31, yMin: 1.8, yMax: 2.85 }} xLabel="n" xMarcas={MARCAS_N} yMarcas={[{ v: 2, label: "2" }, { v: Math.E, label: "e" }]}>
      {(e) => (
        <>
          {beat >= 1 && <Horizontal e={e} y={Math.E} color={CAL.ok} />}
          <Terminos e={e} a={aS3(1)} to={30} r={3} />
        </>
      )}
    </Grafica>
  );
}

/** Stolz: (1 + 2 + … + n)/n² → 1/2. */
function StolzFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="(1 + 2 + … + n)/n² tiende a 1/2, como dice el criterio de Stolz" vista={{ xMin: -0.6, xMax: 31, yMin: 0.4, yMax: 1.05 }} xLabel="n" xMarcas={MARCAS_N} yMarcas={[{ v: 0.5, label: "1/2" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Terminos e={e} a={(k) => (k + 1) / (2 * k)} to={30} r={3} />
          {beat >= 1 && <Horizontal e={e} y={0.5} color={CAL.ok} />}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const objetivo = Math.exp(2);
  return (
    <Grafica
      label="Reto: valor de k con el que (1 + k/n) elevado a n tiende a e²"
      vista={{ xMin: -0.6, xMax: 31, yMin: -0.6, yMax: 12 }}
      xLabel="n"
      xMarcas={MARCAS_N}
      yMarcas={[{ v: objetivo, label: "e²" }]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={56} y={18} w={170} lines={[`k = ${n(k)}`, `a₃₀ = ${n(aS3(k)(30), 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={236} y={20} label="Bajar k" text="−" disabled={k <= S3.kMin} onPress={() => onChange(k - S3.step)} />
          <BotonSvg x={272} y={20} label="Subir k" text="+" disabled={k >= S3.kMax} onPress={() => onChange(k + S3.step)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Horizontal e={e} y={objetivo} color={CAL.ok} />
          <Horizontal e={e} y={Math.exp(k)} color={solved ? CAL.ok : CAL.p} dashed />
          <Terminos e={e} a={aS3(k)} to={30} r={3} color={solved ? CAL.ok : CAL.f} />
          <Rotulo e={e} x={30} y={Math.exp(k)} dy={-8} anchor="end" color={CAL.p}>
            eᵏ
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function S03Limites() {
  const [state, setState] = useNotebookState("cal3-03", INITIAL, validate);
  const result = state.checked ? checkS3(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Usar funciones para calcular límites", beats: 2, tutor: { doubts: S03_DOUBTS[0] } },
    { title: "La indeterminación 1 elevado a infinito", beats: 2, tutor: { doubts: S03_DOUBTS[1] } },
    { title: "Infinitésimos y criterio de Stolz", beats: 2, tutor: { doubts: S03_DOUBTS[2] } },
    { title: "Cómo se calcula: el límite de una sucesión", tutor: { doubts: S03_DOUBTS[3] } },
    { title: "Reto: el límite e²", done: solved, tutor: { doubts: S03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-03" title="Cálculo de límites de sucesiones" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; lo que vale para funciones vale para sucesiones">Usar funciones para calcular límites</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los límites de sucesiones cumplen las mismas propiedades que los de funciones (suma, producto, cociente), y si f es continua:</p>
                    <Formula tex={String.raw`\lim f(a_n) = f(\lim a_n)`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si f(x) → l cuando x → +∞, también f(n) → l. Así se puede usar L&apos;Hôpital con la función:</p>
                    <Formula tex={String.raw`\lim_{x \to +\infty} \frac{\ln x}{x} = \lim_{x \to +\infty} \frac{1/x}{1} = 0`} />
                  </Reveal>
                </div>
                <div>
                  <FuncionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la base tiende a 1 y el exponente a infinito">La indeterminación 1 elevado a infinito</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si aₙ → 1 y bₙ → ∞, aₙ − 1 es un infinitésimo equivalente a ln aₙ, y:</p>
                    <Formula tex={String.raw`\lim a_n^{\,b_n} = e^{\lim b_n (a_n - 1)}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\lim \left(1 + \frac{k}{n}\right)^{n} = e^{\lim n \cdot \frac{k}{n}} = e^{k}`} />
                    <Note tone="purple">Con k = 1 sale el número e.</Note>
                  </Reveal>
                </div>
                <div>
                  <NumeroEFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; dos herramientas">Infinitésimos y criterio de Stolz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si aₙ → 0, valen las equivalencias de funciones: sen aₙ ∼ aₙ, ln(1 + aₙ) ∼ aₙ, eᵃⁿ − 1 ∼ aₙ, 1 − cos aₙ ∼ aₙ²/2. Se cambian en productos y cocientes.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Stolz, para cocientes con sumas: si bₙ es monótona y diverge (o ambas tienden a 0),</p>
                    <Formula tex={String.raw`\lim \frac{a_n - a_{n - 1}}{b_n - b_{n - 1}} = l \Rightarrow \lim \frac{a_n}{b_n} = l`} />
                    <Note tone="blue">Con aₙ = 1 + 2 + … + n y bₙ = n², sale n/(2n − 1) → 1/2.</Note>
                  </Reveal>
                </div>
                <div>
                  <StolzFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el límite de una sucesión</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el límite de una sucesión con alguna indeterminación.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-03-calculo"
                  steps={[
                    { tex: String.raw`\frac{\infty}{\infty},\ \frac{0}{0},\ 1^{\infty},\ \infty - \infty`, reason: "Se sustituye y se identifica la indeterminación." },
                    { tex: String.raw`1^{\infty} \Rightarrow e^{\lim b_n(a_n - 1)}`, reason: "Potencias: se pasa al exponente con la fórmula del número e." },
                    { tex: String.raw`\frac{\sum}{n^k} \Rightarrow \text{Stolz}`, reason: "Sumas de n términos entre una potencia de n: Stolz." },
                    { tex: String.raw`f(n) \Rightarrow \text{L'Hôpital en } f(x)`, reason: "Si es una función de n, se puede pasar a x y usar L'Hôpital." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el límite e²</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Elige k para que <M tex={String.raw`\left(1 + \frac{k}{n}\right)^{n}`} /> tienda a e², la recta verde.
                </p>
                <p className="nb-caption">Cambia k con los botones y mira hacia dónde se acercan los términos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure k={state.k} solved={solved} onChange={(k) => setState({ k: Math.round(k * 2) / 2, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
