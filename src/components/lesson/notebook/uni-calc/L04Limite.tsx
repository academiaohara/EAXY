"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL, Lectura, n } from "./dibujo";
import { ArrastreX, BandaX, BandaY, Curva, Grafica, Horizontal, Punto, Rotulo, Vertical } from "./grafica";
import { L04_DOUBTS } from "./tema1-dudas";
import { L4, checkL4, deltaMax } from "./tema1";

/** Cálculo · Tema 1 · 4. El límite: definición ε–δ, laterales e infinitos. */

type State = { delta: number; checked: boolean };
const INITIAL: State = { delta: L4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const delta = typeof s.delta === "number" && s.delta >= L4.dMin && s.delta <= L4.dMax ? s.delta : L4.initial;
  return { delta, checked: s.checked === true };
};

/** (x² − 1)/(x − 1): vale x + 1 salvo en x = 1, donde no existe. */
const conHueco = (x: number) => (Math.abs(x - 1) < 1e-9 ? NaN : (x * x - 1) / (x - 1));

function HuecoFigure({ beat }: { beat: number }) {
  const xs = [0.4, 0.7, 0.9];
  return (
    <Grafica label="La función tiende a 2 aunque en x = 1 no esté definida" vista={{ xMin: -1, xMax: 3, yMin: -0.5, yMax: 4 }}>
      {(e) => (
        <>
          <Curva e={e} f={conHueco} />
          <Punto e={e} x={1} y={2} color={CAL.f} hueco />
          <Rotulo e={e} x={2.2} y={3.6} color={CAL.f}>
            (x² − 1)/(x − 1)
          </Rotulo>
          {beat >= 1 &&
            xs.map((x) => (
              <g key={x}>
                <Punto e={e} x={x} y={x + 1} color={CAL.p} r={3.5} />
                <Punto e={e} x={2 - x} y={3 - x} color={CAL.p} r={3.5} />
              </g>
            ))}
          {beat >= 1 && (
            <>
              <Horizontal e={e} y={2} color={CAL.ok} />
              <Rotulo e={e} x={-0.6} y={2} dy={-8} color={CAL.ok} bold>
                L = 2
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function EpsDeltaFigure({ beat }: { beat: number }) {
  const f = (x: number) => 0.5 * x * x + 1;
  const x0 = 1.5;
  const L = f(x0);
  const eps = 0.6;
  const d = Math.sqrt(2 * (L + eps - 1)) - x0;
  return (
    <Grafica
      label="Banda ε alrededor de L y entorno δ alrededor de x₀"
      vista={{ xMin: -0.5, xMax: 3, yMin: -0.5, yMax: 4.5 }}
      xMarcas={[{ v: x0, label: "x₀" }]}
      yMarcas={[{ v: L, label: "L" }]}
    >
      {(e) => (
        <>
          {beat >= 0 && <BandaY e={e} y0={L - eps} y1={L + eps} />}
          {beat >= 0 && (
            <>
              <Rotulo e={e} x={2.8} y={L + eps} dy={-6} color={CAL.ok} anchor="end">
                L + ε
              </Rotulo>
              <Rotulo e={e} x={2.8} y={L - eps} dy={16} color={CAL.ok} anchor="end">
                L − ε
              </Rotulo>
            </>
          )}
          {beat >= 1 && <BandaX e={e} x0={x0 - d} x1={x0 + d} />}
          {beat >= 1 && (
            <>
              <Vertical e={e} x={x0 - d} color={CAL.p} />
              <Vertical e={e} x={x0 + d} color={CAL.p} />
            </>
          )}
          <Curva e={e} f={f} color={beat >= 2 ? CAL.muted : CAL.f} width={beat >= 2 ? 1.6 : 2.8} />
          {beat >= 2 && <Curva e={e} f={f} from={x0 - d} to={x0 + d} color={CAL.f} width={3.6} />}
          <Punto e={e} x={x0} y={L} color={CAL.f} hueco />
        </>
      )}
    </Grafica>
  );
}

function LateralesFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Límites laterales distintos y límite infinito" vista={{ xMin: -3, xMax: 3, yMin: -2, yMax: 5 }}>
      {(e) => (
        <>
          {beat === 0 && (
            <>
              <Curva e={e} f={(x) => (x < 0 ? -1 : NaN)} />
              <Curva e={e} f={(x) => (x > 0 ? 1 : NaN)} />
              <Punto e={e} x={0} y={-1} color={CAL.f} hueco />
              <Punto e={e} x={0} y={1} color={CAL.f} hueco />
              <Rotulo e={e} x={-1.5} y={-1} dy={-10} color={CAL.f}>
                → −1 por la izquierda
              </Rotulo>
              <Rotulo e={e} x={1.5} y={1} dy={-10} color={CAL.f}>
                → 1 por la derecha
              </Rotulo>
            </>
          )}
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => 1 / (x * x)} color={CAL.g} />
              <Vertical e={e} x={0} />
              <Rotulo e={e} x={0.9} y={4.3} color={CAL.g} anchor="start">
                1/x² → +∞
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ delta, solved, onChange }: { delta: number; solved: boolean; onChange: (d: number) => void }) {
  const { x0, L, eps } = L4;
  const f = (x: number) => x * x;
  const sale = delta > deltaMax + 1e-9;
  return (
    <Grafica
      label="Reto: elige δ para ε = 0,5 en el límite de x² en 1"
      vista={{ xMin: -0.2, xMax: 2.2, yMin: -0.3, yMax: 3.2 }}
      interactive
      overlay={() => (
        <Lectura x={300} y={18} w={160} lines={[`δ = ${n(delta)}`, "ε = 0,5"]} tone={solved ? "ok" : sale ? "bad" : "neutral"} />
      )}
    >
      {(e) => (
        <>
          <BandaY e={e} y0={L - eps} y1={L + eps} />
          <BandaX e={e} x0={x0 - delta} x1={x0 + delta} color={sale ? CAL.bad : CAL.p} />
          <Curva e={e} f={f} color={CAL.muted} width={1.5} />
          <Curva e={e} f={f} from={x0 - delta} to={x0 + delta} color={sale ? CAL.bad : CAL.f} width={3.4} />
          <Punto e={e} x={x0} y={L} color={CAL.f} />
          <Vertical e={e} x={x0 - delta} color={CAL.p} />
          <ArrastreX
            e={e}
            x={x0 + delta}
            f={() => 0}
            label={`Extremo derecho del entorno: δ = ${n(delta)}`}
            min={x0 + L4.dMin}
            max={x0 + L4.dMax}
            paso={L4.step}
            color={solved ? CAL.ok : CAL.p}
            onChange={(x) => onChange(Number((x - x0).toFixed(2)))}
          />
        </>
      )}
    </Grafica>
  );
}

export default function L04Limite() {
  const [state, setState] = useNotebookState("cal1-04", INITIAL, validate);
  const result = state.checked ? checkL4(state.delta) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Acercarse sin llegar", beats: 2, tutor: { doubts: L04_DOUBTS[0] } },
    { title: "La definición ε–δ", beats: 3, tutor: { doubts: L04_DOUBTS[1] } },
    { title: "Límites laterales e infinitos", beats: 2, tutor: { doubts: L04_DOUBTS[2] } },
    { title: "Cómo se calcula: probar un límite con ε–δ", tutor: { doubts: L04_DOUBTS[3] } },
    { title: "Reto: encuentra un δ", done: solved, tutor: { doubts: L04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal1-04" title="El límite: definición ε–δ" level={LEVEL} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; qué pasa cerca de un punto">Acercarse sin llegar</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El límite mira los valores de f <strong>cerca</strong> de x₀, nunca en x₀. Aquí f no está definida en 1, pero tiene límite.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Por los dos lados, cuanto más cerca de 1 está x, más cerca de 2 está f(x):</p>
                    <Formula tex={String.raw`\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = \lim_{x \to 1} (x + 1) = 2`} />
                    <Note tone="blue">Simplificar (x − 1) es legítimo porque en el límite x ≠ 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <HuecoFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; «tan cerca como se quiera» con números">La definición ε–δ</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se fija una tolerancia ε &gt; 0 alrededor de L: una banda horizontal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El límite es L si, para cada ε, se encuentra un δ &gt; 0 tal que los x a menos de δ de x₀ (salvo el propio x₀)…</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>…tienen su imagen dentro de la banda:</p>
                    <Formula tex={String.raw`\forall \varepsilon > 0\ \exists \delta > 0:\ 0 < |x - x_0| < \delta \Rightarrow |f(x) - L| < \varepsilon`} />
                    <Note tone="red">δ depende de ε: cuanto más estrecha es la banda, más pequeño hay que tomar δ.</Note>
                  </Reveal>
                </div>
                <div>
                  <EpsDeltaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuando cada lado dice una cosa">Límites laterales e infinitos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los límites <strong>laterales</strong> solo miran un lado: <M tex={String.raw`x \to x_0^-`} /> o <M tex={String.raw`x \to x_0^+`} />. El límite existe si, y solo si, existen los dos y coinciden.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si f crece sin cota, el límite es <strong>+∞</strong>: para cada M hay un δ con f(x) &gt; M. La recta x = x₀ es entonces una asíntota vertical.</p>
                    <Formula tex={String.raw`\lim_{x \to 0} \frac{1}{x^2} = +\infty`} />
                  </Reveal>
                </div>
                <div>
                  <LateralesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: probar un límite con ε–δ</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide demostrar con la definición que el límite de f en x₀ es L. Se trabaja hacia atrás: de |f(x) − L| se saca |x − x₀|.</p>
                  <p className="nb-caption">Aquí con una recta, f(x) = m·x + c; los ejercicios del tema tienen casos con números.</p>
                </div>
                <WorkedSteps
                  id="cal1-04-calculo"
                  steps={[
                    { tex: String.raw`|f(x) - L| = |m\,x + c - (m\,x_0 + c)|`, reason: "Escribimos la distancia que hay que hacer menor que ε." },
                    { tex: String.raw`|f(x) - L| = |m|\,|x - x_0|`, reason: "Simplificamos hasta que aparezca |x − x₀|." },
                    { tex: String.raw`|m|\,|x - x_0| < \varepsilon \iff |x - x_0| < \frac{\varepsilon}{|m|}`, reason: "Despejamos |x − x₀|." },
                    { tex: String.raw`\delta = \frac{\varepsilon}{|m|}`, reason: "Ese cociente es un δ que sirve (cualquiera más pequeño también)." },
                    { tex: String.raw`0 < |x - x_0| < \delta \Rightarrow |f(x) - L| < |m|\,\delta = \varepsilon`, reason: "Comprobamos la definición de arriba abajo." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: encuentra un δ</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Para <M tex={String.raw`\lim_{x \to 1} x^2 = 1`} /> con ε = 0,5, elige un δ que funcione: la curva sobre (1 − δ; 1 + δ) tiene que quedar dentro de la banda verde.</p>
                <p className="nb-caption">Arrastra el extremo derecho del entorno sobre el eje x.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure delta={state.delta} solved={solved} onChange={(delta) => setState({ delta, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
