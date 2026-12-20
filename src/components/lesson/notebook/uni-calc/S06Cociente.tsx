"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_3, Lectura, n } from "./dibujo";
import { BandaY, Grafica, Horizontal, Rotulo, Terminos } from "./grafica";
import { S06_DOUBTS } from "./tema3-dudas";
import { S6, checkS6, cocienteS6 } from "./tema3";

/** Cálculo · Tema 3 · 6. Criterios del cociente y de la raíz para series de términos positivos. */

type State = { c: number; checked: boolean };
const INITIAL: State = { c: S6.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const c = typeof s.c === "number" && s.c >= S6.cMin && s.c <= S6.cMax ? s.c : S6.initial;
  return { c, checked: s.checked === true };
};

const MARCAS_N = [5, 10, 15].map((v) => ({ v, label: String(v) }));
const VISTA = { xMin: -0.6, xMax: 16, yMin: 0, yMax: 2.4 };

/** Cociente de términos consecutivos de 2ⁿ/n!: tiende a 0. */
function CocienteFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Cociente entre términos consecutivos de 2ⁿ/n!: vale 2/(n + 1) y tiende a 0, por debajo de 1" vista={VISTA} xLabel="n" xMarcas={MARCAS_N} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <BandaY e={e} y0={0} y1={1} color={CAL.ok} opacity={0.1} />
          <Horizontal e={e} y={1} color={CAL.ink} />
          <Terminos e={e} a={(k) => 2 / (k + 1)} to={beat >= 1 ? 15 : 3} />
          {beat >= 1 && (
            <Rotulo e={e} x={14} y={1.6} anchor="end" color={CAL.bad}>
              l &gt; 1: diverge
            </Rotulo>
          )}
          {beat >= 1 && (
            <Rotulo e={e} x={14} y={0.6} anchor="end" color={CAL.ok}>
              l &lt; 1: converge
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Raíz n-ésima de (n/(2n + 1))ⁿ: tiende a 1/2. */
function RaizFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Raíz n-ésima del término de (n/(2n + 1)) elevado a n: es n/(2n + 1) y tiende a 1/2" vista={VISTA} xLabel="n" xMarcas={MARCAS_N} yMarcas={[{ v: 0.5, label: "1/2" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={1} color={CAL.ink} />
          {beat >= 1 && <Horizontal e={e} y={0.5} color={CAL.ok} />}
          <Terminos e={e} a={(k) => k / (2 * k + 1)} to={15} />
        </>
      )}
    </Grafica>
  );
}

/** 1/n y 1/n²: el cociente tiende a 1 en las dos, y una diverge y la otra converge. */
function NoDecideFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Cocientes de 1/n y de 1/n²: los dos tienden a 1, aunque una serie diverge y la otra converge" vista={VISTA} xLabel="n" xMarcas={MARCAS_N} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={1} color={CAL.ink} />
          <Terminos e={e} a={(k) => k / (k + 1)} to={15} color={CAL.bad} />
          {beat >= 1 && <Terminos e={e} a={(k) => (k * k) / ((k + 1) * (k + 1))} to={15} color={CAL.ok} r={3} />}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ c, solved, onChange }: { c: number; solved: boolean; onChange: (c: number) => void }) {
  return (
    <Grafica
      label="Reto: menor c con la que converge la serie de n² entre c elevado a n"
      vista={{ xMin: -0.6, xMax: 16, yMin: 0, yMax: 4 }}
      xLabel="n"
      xMarcas={MARCAS_N}
      yMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={250} y={18} w={190} lines={[`c = ${n(c)}`, `el cociente tiende a ${n(1 / c, 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={250} y={76} label="Bajar c" text="−" disabled={c <= S6.cMin} onPress={() => onChange(c - S6.step)} />
          <BotonSvg x={286} y={76} label="Subir c" text="+" disabled={c >= S6.cMax} onPress={() => onChange(c + S6.step)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <BandaY e={e} y0={0} y1={1} color={CAL.ok} opacity={0.1} />
          <Horizontal e={e} y={1} color={CAL.ink} />
          <Horizontal e={e} y={1 / c} color={solved ? CAL.ok : CAL.p} />
          <Terminos e={e} a={cocienteS6(c)} to={15} color={solved ? CAL.ok : CAL.f} />
        </>
      )}
    </Grafica>
  );
}

export default function S06Cociente() {
  const [state, setState] = useNotebookState("cal3-06", INITIAL, validate);
  const result = state.checked ? checkS6(state.c) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Criterio del cociente", beats: 2, tutor: { doubts: S06_DOUBTS[0] } },
    { title: "Criterio de la raíz", beats: 2, tutor: { doubts: S06_DOUBTS[1] } },
    { title: "Cuando el límite es 1", beats: 2, tutor: { doubts: S06_DOUBTS[2] } },
    { title: "Cómo se calcula: elegir el criterio", tutor: { doubts: S06_DOUBTS[3] } },
    { title: "Reto: la menor base que converge", done: solved, tutor: { doubts: S06_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-06" title="Criterios del cociente y de la raíz" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; compararse con una geométrica">Criterio del cociente</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con aₙ &gt; 0, se mira cuánto se multiplica cada término respecto del anterior:</p>
                    <Formula tex={String.raw`\lim_{n \to \infty} \frac{a_{n + 1}}{a_n} = l`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si l &lt; 1, la serie converge; si l &gt; 1, diverge. A la larga se comporta como una geométrica de razón l.</p>
                    <Note tone="blue">Va bien con factoriales y potencias de n, porque se simplifican al dividir.</Note>
                  </Reveal>
                </div>
                <div>
                  <CocienteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; para potencias de exponente n">Criterio de la raíz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con aₙ ≥ 0, se calcula la raíz n-ésima del término general:</p>
                    <Formula tex={String.raw`\lim_{n \to \infty} \sqrt[n]{a_n} = l`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las conclusiones son las mismas: l &lt; 1 converge, l &gt; 1 diverge. Si existe el límite del cociente, el de la raíz vale lo mismo.</p>
                    <Formula tex={String.raw`\sqrt[n]{\left(\frac{n}{2n + 1}\right)^{n}} = \frac{n}{2n + 1} \to \frac{1}{2}`} />
                  </Reveal>
                </div>
                <div>
                  <RaizFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; el caso en que no deciden">Cuando el límite es 1</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si l = 1, ni el cociente ni la raíz deciden. Le pasa a toda la armónica generalizada:</p>
                    <Formula tex={String.raw`\frac{1/(n + 1)^p}{1/n^p} = \left(\frac{n}{n + 1}\right)^{p} \to 1`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con p = 1 diverge y con p = 2 converge: hay que usar comparación o la integral.</p>
                    <Note tone="red">Con cocientes de polinomios el límite siempre es 1: para esas series no sirve.</Note>
                  </Reveal>
                </div>
                <div>
                  <NoDecideFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: elegir el criterio</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el carácter de una serie de términos positivos.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-06-calculo"
                  steps={[
                    { tex: String.raw`n!,\ c^n \Rightarrow \frac{a_{n + 1}}{a_n}`, reason: "Factoriales o potencias de base fija: cociente." },
                    { tex: String.raw`(\ldots)^n \Rightarrow \sqrt[n]{a_n}`, reason: "Todo elevado a n: raíz." },
                    { tex: String.raw`\frac{P(n)}{Q(n)} \Rightarrow \text{comparación}`, reason: "Cocientes de polinomios o raíces: comparación con 1/nᵖ." },
                    { tex: String.raw`l < 1 \Rightarrow \text{converge};\ l > 1 \Rightarrow \text{diverge}`, reason: "Se concluye; con l = 1 se cambia de criterio." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: la menor base que converge</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Los puntos son los cocientes <M tex={String.raw`a_{n + 1}/a_n`} /> de <M tex={String.raw`a_n = n^2/c^n`} />. Elige la menor c del control con la que la serie converge.
                </p>
                <p className="nb-caption">Cambia c con los botones; la franja verde es la zona por debajo de 1.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure c={state.c} solved={solved} onChange={(c) => setState({ c: Math.round(c * 2) / 2, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
