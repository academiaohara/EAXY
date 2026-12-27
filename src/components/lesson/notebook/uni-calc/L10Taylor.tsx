"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL, Lectura, n } from "./dibujo";
import { Curva, Grafica, Punto, Rotulo, Segmento, Vertical, polinomio } from "./grafica";
import { L10_DOUBTS } from "./tema1-dudas";
import { L10, checkL10, cotaL10, taylorExp } from "./tema1";

/** Cálculo · Tema 1 · 10. Fórmula de Taylor: polinomio, resto de Lagrange y desarrollos. */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: L10.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= L10.nMin && s.n <= L10.nMax ? s.n : L10.initial;
  return { n: k, checked: s.checked === true };
};

const COLORS = [CAL.g, CAL.p, CAL.ok];

function PolinomioFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Polinomios de Taylor de la exponencial en 0, de grado 1, 2 y 3" vista={{ xMin: -2.5, xMax: 2.2, yMin: -1, yMax: 6 }}>
      {(e) => (
        <>
          <Curva e={e} f={Math.exp} width={3.4} />
          <Rotulo e={e} x={1.9} y={5.6} color={CAL.f} bold>
            eˣ
          </Rotulo>
          {[1, 2, 3].map((k, i) =>
            beat >= i ? <Curva key={k} e={e} f={taylorExp(k)} color={COLORS[i]} dashed={i < beat} width={2} /> : null,
          )}
          {[1, 2, 3].map((k, i) =>
            beat >= i ? (
              <Rotulo key={`r${k}`} e={e} x={-2.3} y={taylorExp(k)(-2.3)} dx={4} dy={k === 2 ? -10 : 16} color={COLORS[i]} anchor="start">
                {`P${["₁", "₂", "₃"][i]}`}
              </Rotulo>
            ) : null,
          )}
          <Punto e={e} x={0} y={1} color={CAL.f} />
        </>
      )}
    </Grafica>
  );
}

function RestoFigure({ beat }: { beat: number }) {
  const P2 = polinomio([1, 1, 0.5]);
  const x = 1.6;
  return (
    <Grafica label="El resto es la distancia entre la función y el polinomio" vista={{ xMin: -0.5, xMax: 2.2, yMin: -0.3, yMax: 6 }} xMarcas={[{ v: x, label: "x" }]}>
      {(e) => (
        <>
          <Curva e={e} f={Math.exp} />
          <Curva e={e} f={P2} color={CAL.g} />
          <Punto e={e} x={0} y={1} color={CAL.f} />
          <Rotulo e={e} x={0.4} y={P2(0.4)} dy={22} color={CAL.g}>
            P₂
          </Rotulo>
          {beat >= 1 && (
            <>
              <Vertical e={e} x={x} color={CAL.muted} />
              <Segmento e={e} a={[x, P2(x)]} b={[x, Math.exp(x)]} color={CAL.bad} width={4} />
              <Rotulo e={e} x={x} y={(P2(x) + Math.exp(x)) / 2} dx={10} color={CAL.bad} anchor="start" bold>
                R₂(x)
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function DesarrollosFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Seno y su polinomio de grado 3 alrededor de 0" vista={{ xMin: -3.5, xMax: 3.5, yMin: -2, yMax: 2 }}>
      {(e) => (
        <>
          <Curva e={e} f={Math.sin} />
          <Rotulo e={e} x={2.5} y={0.9} color={CAL.f}>
            sen x
          </Rotulo>
          <Curva e={e} f={(x) => x} color={CAL.g} dashed width={1.6} />
          {beat >= 1 && (
            <>
              <Curva e={e} f={polinomio([0, 1, 0, -1 / 6])} color={CAL.ok} />
              <Rotulo e={e} x={-2.6} y={1.3} color={CAL.ok}>
                x − x³/6
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ deg, solved, onChange }: { deg: number; solved: boolean; onChange: (k: number) => void }) {
  const cota = cotaL10(deg);
  const ok = cota < L10.tol;
  return (
    <Grafica
      label="Reto: grado del polinomio de Taylor de eˣ para aproximar e con error menor que 0,001"
      vista={{ xMin: -1.5, xMax: 2.4, yMin: -0.8, yMax: 10 }}
      interactive
      overlay={() => (
        <g>
          <Lectura
            x={44}
            y={16}
            w={196}
            lines={[`grado n = ${deg}`, `Pₙ(1) = ${n(taylorExp(deg)(1), 5)}`, `cota 3/(n + 1)! = ${n(cota, 5)}`]}
            tone={solved ? "ok" : ok ? "neutral" : "bad"}
            align="start"
          />
          <BotonSvg x={250} y={20} label="Bajar el grado" text="−" disabled={deg <= L10.nMin} onPress={() => onChange(deg - 1)} />
          <BotonSvg x={286} y={20} label="Subir el grado" text="+" disabled={deg >= L10.nMax} onPress={() => onChange(deg + 1)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Curva e={e} f={Math.exp} width={3.4} />
          <Curva e={e} f={taylorExp(deg)} color={solved ? CAL.ok : CAL.g} />
          <Vertical e={e} x={1} color={CAL.muted} />
          <Punto e={e} x={1} y={Math.E} color={CAL.f} />
          <Rotulo e={e} x={1} y={Math.E} dx={-10} dy={-6} color={CAL.f} anchor="end">
            e
          </Rotulo>
        </>
      )}
    </Grafica>
  );
}

export default function L10Taylor() {
  const [state, setState] = useNotebookState("cal1-10", INITIAL, validate);
  const result = state.checked ? checkL10(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "El polinomio de Taylor", beats: 3, tutor: { doubts: L10_DOUBTS[0] } },
    { title: "El resto de Lagrange", beats: 2, tutor: { doubts: L10_DOUBTS[1] } },
    { title: "Desarrollos que hay que saber", beats: 2, tutor: { doubts: L10_DOUBTS[2] } },
    { title: "Cómo se calcula: aproximar y acotar el error", tutor: { doubts: L10_DOUBTS[3] } },
    { title: "Reto: el grado suficiente", done: solved, tutor: { doubts: L10_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-10" title="Fórmula de Taylor" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; un polinomio que copia la función cerca de un punto">El polinomio de Taylor</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>La tangente copia el valor y la pendiente de f en x₀: es el polinomio de grado 1.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si además copia la curvatura (la derivada segunda), se pega más. El de grado n copia las n primeras derivadas:</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex={String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(x_0)}{k!}\,(x - x_0)^k`} />
                    <p>Con x₀ = 0 se llama de MacLaurin. La aproximación es <strong>local</strong>: buena cerca de x₀ y peor lejos.</p>
                  </Reveal>
                </div>
                <div>
                  <PolinomioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánto se equivoca el polinomio">El resto de Lagrange</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>resto</strong> es el error: <M tex="R_n(x) = f(x) - P_n(x)" />.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si f tiene derivada n + 1, se escribe como el siguiente término, pero con la derivada en un punto c desconocido entre x₀ y x:</p>
                    <Formula tex={String.raw`R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}\,(x - x_0)^{n+1}`} />
                    <Note tone="blue">Para acotar el error se busca el mayor valor posible de |f⁽ⁿ⁺¹⁾| entre x₀ y x.</Note>
                  </Reveal>
                </div>
                <div>
                  <RestoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; los desarrollos de MacLaurin de siempre">Desarrollos que hay que saber</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex={String.raw`e^x = 1 + x + \tfrac{x^2}{2!} + \tfrac{x^3}{3!} + \cdots;\quad \ln(1+x) = x - \tfrac{x^2}{2} + \tfrac{x^3}{3} - \cdots`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\operatorname{sen} x = x - \tfrac{x^3}{3!} + \tfrac{x^5}{5!} - \cdots;\quad \cos x = 1 - \tfrac{x^2}{2!} + \tfrac{x^4}{4!} - \cdots`} />
                    <p>Sirven para los límites en que las equivalencias no bastan (sumas y restas): se desarrolla cada término hasta el primer orden que no se cancela.</p>
                    <Note tone="blue">El seno solo tiene potencias impares y el coseno solo pares: el seno es impar y el coseno, par.</Note>
                  </Reveal>
                </div>
                <div>
                  <DesarrollosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: aproximar y acotar el error</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide aproximar f(x₁) con el polinomio de grado n en x₀ y dar una cota del error.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal1-10-calculo"
                  steps={[
                    { tex: String.raw`f(x_0),\ f'(x_0),\ \dots,\ f^{(n)}(x_0)`, reason: "Derivamos n veces y evaluamos en x₀." },
                    { tex: String.raw`f(x_1) \approx P_n(x_1)`, reason: "Sustituimos x₁ en el polinomio." },
                    { tex: String.raw`|R_n(x_1)| = \frac{|f^{(n+1)}(c)|}{(n+1)!}\,|x_1 - x_0|^{n+1}`, reason: "Escribimos el resto con c entre x₀ y x₁." },
                    { tex: String.raw`|f^{(n+1)}(c)| \le K`, reason: "Acotamos la derivada en todo el intervalo entre x₀ y x₁, por arriba." },
                    { tex: String.raw`|R_n(x_1)| \le \frac{K}{(n+1)!}\,|x_1 - x_0|^{n+1}`, reason: "Esa es la cota del error." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el grado suficiente</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Quieres el número e con el polinomio de Taylor de <M tex="e^x" /> en 0, evaluado en x = 1, con un error menor que 0,001. Elige el menor grado que lo asegura.</p>
                <p className="nb-caption">Cambia el grado con los botones del dibujo. Como e &lt; 3, el resto en 1 está acotado por 3/(n + 1)!.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure deg={state.n} solved={solved} onChange={(k) => setState({ n: k, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
