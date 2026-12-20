"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_3, Lectura, n } from "./dibujo";
import { AreaEntre, Curva, Grafica, Rectangulos, Rotulo, Terminos } from "./grafica";
import { S05_DOUBTS } from "./tema3-dudas";
import { S5, areaS5, checkS5, fS5 } from "./tema3";

/** Cálculo · Tema 3 · 5. Series de términos positivos: criterio de la integral, armónica generalizada y comparación. */

type State = { p: number; checked: boolean };
const INITIAL: State = { p: S5.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const p = typeof s.p === "number" && s.p >= S5.pMin && s.p <= S5.pMax ? s.p : S5.initial;
  return { p, checked: s.checked === true };
};

const VISTA = { xMin: -0.2, xMax: 11, yMin: -0.08, yMax: 1.15 };
const MARCAS = [1, 2, 5, 10].map((v) => ({ v, label: String(v) }));
const inv2 = fS5(2);

/** Rectángulos de altura 1/n² que quedan bajo la curva 1/x². */
function IntegralFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Los términos 1/n² desde n = 2 son rectángulos que caben bajo la curva 1/x² desde 1" vista={VISTA} xMarcas={MARCAS} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          {beat >= 1 && <AreaEntre e={e} f={inv2} a={1} b={11} color={CAL.g} opacity={0.16} />}
          <Rectangulos e={e} f={inv2} a={1} b={11} n={10} modo="derecha" color={CAL.f} />
          <Curva e={e} f={inv2} from={0.92} to={11} color={CAL.g} />
        </>
      )}
    </Grafica>
  );
}

/** 1/nᵖ con p = 1/2, 1 y 2. */
function ArmonicaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Términos de 1/nᵖ: con p = 2 bajan deprisa (converge); con p = 1 o 1/2, despacio (diverge)" vista={VISTA} xLabel="n" xMarcas={MARCAS} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Terminos e={e} a={fS5(2)} to={10} color={CAL.ok} />
          {beat >= 1 && (
            <>
              <Terminos e={e} a={fS5(1)} to={10} color={CAL.bad} r={3} />
              <Terminos e={e} a={fS5(0.5)} to={10} color={CAL.p} r={3} />
              <Rotulo e={e} x={10} y={0.33} anchor="end" color={CAL.p}>
                p = 1/2
              </Rotulo>
              <Rotulo e={e} x={10} y={0.12} dy={-4} anchor="end" color={CAL.bad}>
                p = 1
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Comparación por paso al límite: 1/(n² + n) frente a 1/n². */
function ComparacionFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="El cociente entre 1/(n² + n) y 1/n² tiende a 1: las dos series tienen el mismo carácter" vista={{ xMin: -0.2, xMax: 16, yMin: 0.3, yMax: 1.1 }} xLabel="n" xMarcas={[{ v: 5, label: "5" }, { v: 10, label: "10" }, { v: 15, label: "15" }]} yMarcas={[{ v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Terminos e={e} a={(k) => (k * k) / (k * k + k)} to={15} />
          {beat >= 1 && <Curva e={e} f={() => 1} color={CAL.ok} dashed width={2} />}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ p, solved, onChange }: { p: number; solved: boolean; onChange: (p: number) => void }) {
  const area = areaS5(p);
  const f = fS5(p);
  return (
    <Grafica
      label="Reto: exponente p con el que el área bajo 1/xᵖ desde 1 vale 1"
      vista={VISTA}
      xMarcas={MARCAS}
      yMarcas={[{ v: 1, label: "1" }]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={250} y={18} w={190} lines={[`p = ${n(p)}`, area === null ? "área desde 1: infinita" : `área desde 1: ${n(area, 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={250} y={76} label="Bajar p" text="−" disabled={p <= S5.pMin} onPress={() => onChange(p - S5.step)} />
          <BotonSvg x={286} y={76} label="Subir p" text="+" disabled={p >= S5.pMax} onPress={() => onChange(p + S5.step)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={f} a={1} b={11} color={solved ? CAL.ok : CAL.g} opacity={0.18} />
          <Rectangulos e={e} f={f} a={1} b={11} n={10} modo="derecha" color={CAL.f} />
          <Curva e={e} f={f} from={0.92} to={11} color={solved ? CAL.ok : CAL.g} />
        </>
      )}
    </Grafica>
  );
}

export default function S05Positivas() {
  const [state, setState] = useNotebookState("cal3-05", INITIAL, validate);
  const result = state.checked ? checkS5(state.p) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Criterio de la integral", beats: 2, tutor: { doubts: S05_DOUBTS[0] } },
    { title: "La serie armónica generalizada", beats: 2, tutor: { doubts: S05_DOUBTS[1] } },
    { title: "Criterio de comparación", beats: 2, tutor: { doubts: S05_DOUBTS[2] } },
    { title: "Cómo se calcula: el carácter por comparación", tutor: { doubts: S05_DOUBTS[3] } },
    { title: "Reto: el área que vale 1", done: solved, tutor: { doubts: S05_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-05" title="Series de términos positivos" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una serie es un área con escalones">Criterio de la integral</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con términos positivos, las sumas parciales solo crecen: la serie converge o diverge a +∞, nunca oscila.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si f ≥ 0 es decreciente, la serie y la integral impropia tienen el mismo carácter:</p>
                    <Formula tex={String.raw`\sum_{n = 1}^{\infty} f(n)\ \text{converge} \iff \int_1^{+\infty} f(x)\,dx\ \text{converge}`} />
                    <Note tone="blue">Los rectángulos de altura f(n) quedan bajo la curva o por encima, según desde dónde se empiecen.</Note>
                  </Reveal>
                </div>
                <div>
                  <IntegralFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la serie de referencia">La serie armónica generalizada</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Por el criterio de la integral, con la integral de 1/xᵖ del Tema 2:</p>
                    <Formula tex={String.raw`\sum_{n = 1}^{\infty} \frac{1}{n^p}\ \text{converge} \iff p > 1`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con p = 1 es la armónica, que diverge, aunque muy despacio.</p>
                    <Note tone="purple">Es la serie con la que se comparan casi todas las demás.</Note>
                  </Reveal>
                </div>
                <div>
                  <ArmonicaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; parecerse a una conocida">Criterio de comparación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con aₙ, bₙ positivos, se calcula el límite del cociente:</p>
                    <Formula tex={String.raw`\lim_{n \to \infty} \frac{a_n}{b_n} = L`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si 0 ≤ L &lt; +∞ y Σbₙ converge, Σaₙ converge. Si 0 &lt; L ≤ +∞ y Σbₙ diverge, Σaₙ diverge. Con L finito y distinto de 0, las dos tienen el mismo carácter.</p>
                  </Reveal>
                </div>
                <div>
                  <ComparacionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: el carácter por comparación</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el carácter de una serie de términos positivos con cocientes de potencias de n.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-05-calculo"
                  steps={[
                    { tex: String.raw`a_n \to 0\ ?`, reason: "Se mira la condición necesaria: si no tiende a 0, diverge." },
                    { tex: String.raw`a_n \approx \frac{1}{n^p}`, reason: "Se queda con las potencias dominantes: p = grado de abajo − grado de arriba." },
                    { tex: String.raw`\lim \frac{a_n}{1/n^p} = L`, reason: "Se calcula el límite del cociente con la armónica generalizada." },
                    { tex: String.raw`p > 1 \Rightarrow \text{converge};\ p \le 1 \Rightarrow \text{diverge}`, reason: "Con L finito y no nulo, decide p." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el área que vale 1</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Elige p para que el área bajo <M tex={String.raw`1/x^p`} /> desde 1 valga 1. Los rectángulos son los términos de la serie desde n = 2.
                </p>
                <p className="nb-caption">Cambia p con los botones.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure p={state.p} solved={solved} onChange={(p) => setState({ p: Math.round(p * 4) / 4, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
