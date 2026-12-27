"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura } from "./dibujo";
import { ArrastreX, BandaX, Curva, Grafica, Horizontal, Punto, Recta, Rotulo, type Marca } from "./grafica";
import { L03_DOUBTS } from "./tema1-dudas";
import { L3, checkL3, ventanaInicio } from "./tema1";

/** Cálculo · Tema 1 · 3. Funciones elementales: exponencial, logaritmo, trigonométricas inversas e hiperbólicas. */

type State = { k: number; checked: boolean };
const INITIAL: State = { k: L3.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.k === "number" && Number.isInteger(s.k) && s.k >= L3.kMin && s.k <= L3.kMax ? s.k : L3.initial;
  return { k, checked: s.checked === true };
};

const PI = Math.PI;
const PI_MARCAS: Marca[] = [
  { v: -PI, label: "−π" },
  { v: -PI / 2, label: "−π/2" },
  { v: PI / 2, label: "π/2" },
  { v: PI, label: "π" },
];

/** Rótulo de k·π/12 simplificado: 0, π/4, −π/2… */
function piLabel(k: number) {
  if (k === 0) return "0";
  const g = (a: number, b: number): number => (b === 0 ? a : g(b, a % b));
  const d = g(Math.abs(k), 12);
  const num = k / d;
  const den = 12 / d;
  const top = Math.abs(num) === 1 ? "π" : `${Math.abs(num)}π`;
  return `${num < 0 ? "−" : ""}${top}${den === 1 ? "" : `/${den}`}`;
}

function ExpLogFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Exponencial y logaritmo neperiano" vista={{ xMin: -3, xMax: 4, yMin: -3, yMax: 4 }}>
      {(e) => (
        <>
          <Curva e={e} f={Math.exp} />
          <Punto e={e} x={0} y={1} color={CAL.f} />
          <Rotulo e={e} x={1.65} y={3.5} color={CAL.f}>
            eˣ
          </Rotulo>
          <Rotulo e={e} x={-2.2} y={0.5} color={CAL.f}>
            → 0
          </Rotulo>
          {beat >= 1 && (
            <>
              <Recta e={e} x0={0} y0={0} m={1} color={CAL.muted} dashed width={1.3} />
              <Curva e={e} f={(t) => (t > 0 ? Math.log(t) : NaN)} color={CAL.g} />
              <Punto e={e} x={1} y={0} color={CAL.g} />
              <Rotulo e={e} x={3.4} y={1.6} color={CAL.g}>
                ln x
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function ArcosFigure({ beat }: { beat: number }) {
  return (
    <Grafica
      label="Arcoseno, arcocoseno y arcotangente"
      vista={{ xMin: -3.5, xMax: 3.5, yMin: -2, yMax: 3.6 }}
      yMarcas={[
        { v: -PI / 2, label: "−π/2" },
        { v: PI / 2, label: "π/2" },
        { v: PI, label: "π" },
      ]}
    >
      {(e) => (
        <>
          <Curva e={e} f={(x) => (Math.abs(x) <= 1 ? Math.asin(x) : NaN)} />
          <Rotulo e={e} x={1.05} y={1.55} color={CAL.f} anchor="start">
            arcsen
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => (Math.abs(x) <= 1 ? Math.acos(x) : NaN)} color={CAL.g} />
              <Rotulo e={e} x={-1.05} y={3.2} color={CAL.g} anchor="end">
                arccos
              </Rotulo>
            </>
          )}
          {beat >= 2 && (
            <>
              <Curva e={e} f={Math.atan} color={CAL.ok} />
              <Horizontal e={e} y={PI / 2} color={CAL.ok} />
              <Horizontal e={e} y={-PI / 2} color={CAL.ok} />
              <Rotulo e={e} x={2.8} y={1.05} color={CAL.ok}>
                arctg
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function HiperbolicasFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Seno y coseno hiperbólicos" vista={{ xMin: -3, xMax: 3, yMin: -3.5, yMax: 4.5 }}>
      {(e) => (
        <>
          <Curva e={e} f={(x) => Math.exp(x) / 2} color={CAL.muted} dashed width={1.3} />
          <Curva e={e} f={(x) => Math.exp(-x) / 2} color={CAL.muted} dashed width={1.3} />
          <Curva e={e} f={Math.cosh} />
          <Punto e={e} x={0} y={1} color={CAL.f} />
          <Rotulo e={e} x={-2.3} y={4.0} color={CAL.f}>
            cosh x
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={Math.sinh} color={CAL.g} />
              <Rotulo e={e} x={2.35} y={2.0} color={CAL.g} anchor="end">
                senh x
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const a = ventanaInicio(k);
  const b = a + PI;
  const repite = k % 12 !== 0;
  return (
    <Grafica
      label="Reto: ventana de anchura π donde invertir el coseno"
      vista={{ xMin: -2 * PI, xMax: 2 * PI, yMin: -1.6, yMax: 1.9 }}
      xMarcas={[{ v: -2 * PI, label: "−2π" }, ...PI_MARCAS.filter((m) => Math.abs(m.v) === PI), { v: 2 * PI, label: "2π" }, { v: 1, label: "1" }]}
      interactive
      overlay={() => (
        <Lectura
          x={300}
          y={14}
          w={160}
          lines={[`[${piLabel(k)}; ${piLabel(k + 12)}]`, repite ? "valores repetidos" : "sin repetir valores"]}
          tone={solved ? "ok" : repite ? "bad" : "neutral"}
        />
      )}
    >
      {(e) => (
        <>
          <BandaX e={e} x0={a} x1={b} color={solved ? CAL.ok : CAL.p} opacity={0.12} />
          <Curva e={e} f={Math.cos} color={CAL.muted} width={1.4} dashed />
          <Curva e={e} f={Math.cos} from={a} to={b} />
          <Punto e={e} x={1} y={Math.cos(1)} color={CAL.g} />
          <Rotulo e={e} x={1} y={Math.cos(1)} dx={10} dy={-10} color={CAL.g} anchor="start">
            x = 1
          </Rotulo>
          <ArrastreX
            e={e}
            x={a}
            f={Math.cos}
            label={`Comienzo de la ventana: ${piLabel(k)}`}
            min={ventanaInicio(L3.kMin)}
            max={ventanaInicio(L3.kMax)}
            paso={L3.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={(x) => onChange(Math.round(x / L3.step))}
          />
        </>
      )}
    </Grafica>
  );
}

export default function L03Elementales() {
  const [state, setState] = useNotebookState("cal1-03", INITIAL, validate);
  const result = state.checked ? checkL3(state.k) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Exponencial y logaritmo", beats: 2, tutor: { doubts: L03_DOUBTS[0] } },
    { title: "Trigonométricas inversas", beats: 3, tutor: { doubts: L03_DOUBTS[1] } },
    { title: "Funciones hiperbólicas", beats: 2, tutor: { doubts: L03_DOUBTS[2] } },
    { title: "Cómo se calcula: el argumento seno hiperbólico", tutor: { doubts: L03_DOUBTS[3] } },
    { title: "Reto: una ventana para el coseno", done: solved, tutor: { doubts: L03_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-03" title="Funciones elementales" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; la pareja exponencial y logaritmo">Exponencial y logaritmo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><M tex="e^x" /> está definida en todo ℝ, es siempre positiva y creciente: su imagen es (0; +∞). Tiende a 0 cuando x → −∞ y pasa por (0; 1).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El logaritmo neperiano es su inversa: dominio (0; +∞), imagen ℝ, pasa por (1; 0).</p>
                    <Formula tex={String.raw`e^{\ln x} = x\ (x > 0); \qquad \ln(e^x) = x`} />
                    <Note tone="blue">Toda potencia se escribe con base e: a^x = e^(x · ln a). Así se derivan y se calculan sus límites.</Note>
                  </Reveal>
                </div>
                <div>
                  <ExpLogFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; invertir funciones que se repiten">Trigonométricas inversas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Seno, coseno y tangente no son inyectivas: se repiten cada periodo. Para invertirlas se restringen a un tramo donde no repiten. El seno en [−π/2; π/2] da el <strong>arcoseno</strong>, de [−1; 1] en [−π/2; π/2].</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El coseno en [0; π] da el <strong>arcocoseno</strong>, de [−1; 1] en [0; π].</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>La tangente en (−π/2; π/2) da la <strong>arcotangente</strong>, definida en todo ℝ y con asíntotas horizontales y = ±π/2.</p>
                    <Formula tex={String.raw`\operatorname{sen}(\operatorname{arcsen} x) = x;\quad \operatorname{arcsen}(\operatorname{sen} x) = x \ \text{solo si}\ x \in [-\tfrac{\pi}{2}; \tfrac{\pi}{2}]`} />
                  </Reveal>
                </div>
                <div>
                  <ArcosFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; combinaciones de exponenciales">Funciones hiperbólicas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El <strong>coseno hiperbólico</strong> es la media de <M tex="e^x" /> y <M tex="e^{-x}" />: es par y su mínimo es 1. Es la forma de un cable colgado (catenaria).</p>
                    <Formula tex={String.raw`\cosh x = \frac{e^x + e^{-x}}{2}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El <strong>seno hiperbólico</strong> es la semidiferencia: es impar y creciente.</p>
                    <Formula tex={String.raw`\operatorname{senh} x = \frac{e^x - e^{-x}}{2}; \qquad \cosh^2 x - \operatorname{senh}^2 x = 1`} />
                    <Note tone="blue">Cumplen fórmulas parecidas a las trigonométricas, con algún signo cambiado: la identidad fundamental lleva un menos.</Note>
                  </Reveal>
                </div>
                <div>
                  <HiperbolicasFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el argumento seno hiperbólico</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la inversa de senh x. Despejar x lleva a una ecuación de segundo grado en <M tex="e^x" />.</p>
                  <p className="nb-caption">El mismo truco vale para el argumento coseno hiperbólico y otras inversas con exponenciales.</p>
                </div>
                <WorkedSteps
                  id="cal1-03-calculo"
                  steps={[
                    { tex: String.raw`y = \frac{e^x - e^{-x}}{2}`, reason: "Escribimos la igualdad con y." },
                    { tex: String.raw`2y\,e^x = e^{2x} - 1`, reason: "Multiplicamos por 2eˣ para quitar el exponente negativo." },
                    { tex: String.raw`t^2 - 2y\,t - 1 = 0,\quad t = e^x`, reason: "Con t = eˣ queda una ecuación de segundo grado." },
                    { tex: String.raw`t = y + \sqrt{y^2 + 1}`, reason: "De las dos raíces nos quedamos con la positiva, porque eˣ > 0." },
                    { tex: String.raw`\operatorname{argsenh} x = \ln\!\left(x + \sqrt{x^2 + 1}\right)`, reason: "Tomamos logaritmos y volvemos a llamar x a la variable." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: una ventana para el coseno</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Desliza una ventana de anchura π sobre el coseno hasta que no repita ningún valor y contenga x = 1.</p>
                <p className="nb-caption">Arrastra el comienzo de la ventana por la curva; avanza de π/12 en π/12.</p>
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
