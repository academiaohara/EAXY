"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_3, Lectura, n } from "./dibujo";
import { Grafica, Horizontal, Rotulo, Terminos } from "./grafica";
import { S04_DOUBTS } from "./tema3-dudas";
import { S4, cent, checkS4, parcialS4, sumaS4 } from "./tema3";

/** Cálculo · Tema 3 · 4. Series: sumas parciales, condición necesaria y series geométricas. */

type State = { r: number; checked: boolean };
const INITIAL: State = { r: S4.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const r = typeof s.r === "number" && s.r >= S4.rMin - 1e-9 && s.r <= S4.rMax + 1e-9 ? cent(s.r) : S4.initial;
  return { r, checked: s.checked === true };
};

const MARCAS_N = [5, 10, 15, 20].map((v) => ({ v, label: String(v) }));
const armonica = (k: number) => {
  let s = 0;
  for (let i = 1; i <= k; i += 1) s += 1 / i;
  return s;
};

/** Términos 1/2ⁿ⁻¹ y sus sumas parciales. */
function ParcialesFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Términos (abajo) y sumas parciales (arriba) de 1 + 1/2 + 1/4 + …" vista={{ xMin: -0.6, xMax: 12.5, yMin: -0.2, yMax: 2.4 }} xLabel="n" xMarcas={[{ v: 5, label: "5" }, { v: 10, label: "10" }]} yMarcas={[{ v: 1, label: "1" }, { v: 2, label: "2" }]}>
      {(e) => (
        <>
          <Terminos e={e} a={(k) => Math.pow(0.5, k - 1)} to={12} palos color={CAL.g} r={3} />
          {beat >= 1 && (
            <>
              <Terminos e={e} a={parcialS4(0.5)} to={12} />
              <Rotulo e={e} x={11} y={2} dy={-10} color={CAL.f} bold>
                sₙ
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** La armónica: términos que tienden a 0 y sumas que no paran de crecer. */
function ArmonicaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Serie armónica: 1/n tiende a 0, pero sus sumas parciales crecen sin límite" vista={{ xMin: -0.6, xMax: 21, yMin: -0.2, yMax: 4 }} xLabel="n" xMarcas={MARCAS_N}>
      {(e) => (
        <>
          <Terminos e={e} a={(k) => 1 / k} to={20} palos color={CAL.g} r={3} />
          {beat >= 1 && <Terminos e={e} a={armonica} to={20} color={CAL.bad} />}
        </>
      )}
    </Grafica>
  );
}

/** Geométricas: según la razón, convergen, divergen u oscilan. */
function GeometricaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Sumas parciales de la geométrica de razón 2/3 (converge a 3) y de razón −1 (oscila)" vista={{ xMin: -0.6, xMax: 16, yMin: -0.4, yMax: 3.4 }} xLabel="n" xMarcas={[{ v: 5, label: "5" }, { v: 10, label: "10" }, { v: 15, label: "15" }]} yMarcas={[{ v: 1, label: "1" }, { v: 3, label: "3" }]}>
      {(e) => (
        <>
          <Horizontal e={e} y={3} color={CAL.ok} />
          <Terminos e={e} a={parcialS4(2 / 3)} to={15} />
          {beat >= 1 && <Terminos e={e} a={(k) => (k % 2 === 1 ? 1 : 0)} to={15} color={CAL.bad} r={3} />}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ r, solved, onChange }: { r: number; solved: boolean; onChange: (r: number) => void }) {
  return (
    <Grafica
      label="Reto: razón de la serie geométrica 1 + r + r² + … con suma 4"
      vista={{ xMin: -0.6, xMax: 26, yMin: -0.3, yMax: 8 }}
      xLabel="n"
      xMarcas={[{ v: 5, label: "5" }, { v: 10, label: "10" }, { v: 15, label: "15" }, { v: 20, label: "20" }, { v: 25, label: "25" }]}
      yMarcas={[{ v: 2, label: "2" }, { v: 4, label: "4" }, { v: 6, label: "6" }]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={250} y={210} w={170} lines={[`r = ${n(r)}`, `s₂₅ = ${n(parcialS4(r)(25), 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={250} y={170} label="Bajar r" text="−" disabled={r <= S4.rMin + 1e-9} onPress={() => onChange(r - S4.step)} />
          <BotonSvg x={286} y={170} label="Subir r" text="+" disabled={r >= S4.rMax - 1e-9} onPress={() => onChange(r + S4.step)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <Horizontal e={e} y={S4.objetivo} color={CAL.ok} />
          <Horizontal e={e} y={Math.min(sumaS4(r), 7.9)} color={solved ? CAL.ok : CAL.p} dashed />
          <Terminos e={e} a={parcialS4(r)} to={25} r={3} color={solved ? CAL.ok : CAL.f} />
        </>
      )}
    </Grafica>
  );
}

export default function S04Series() {
  const [state, setState] = useNotebookState("cal3-04", INITIAL, validate);
  const result = state.checked ? checkS4(state.r) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Sumar infinitos términos", beats: 2, tutor: { doubts: S04_DOUBTS[0] } },
    { title: "La condición necesaria", beats: 2, tutor: { doubts: S04_DOUBTS[1] } },
    { title: "La serie geométrica", beats: 2, tutor: { doubts: S04_DOUBTS[2] } },
    { title: "Cómo se calcula: la suma de una serie", tutor: { doubts: S04_DOUBTS[3] } },
    { title: "Reto: una serie que suma 4", done: solved, tutor: { doubts: S04_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-04" title="Series y series geométricas" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una serie es una sucesión de sumas">Sumar infinitos términos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dada {"{aₙ}"}, la suma parcial n-ésima es la suma de los n primeros términos:</p>
                    <Formula tex={String.raw`s_n = a_1 + a_2 + \cdots + a_n`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La serie es la sucesión de sumas parciales. Es convergente si sₙ tiene límite finito s, su suma; divergente si sₙ → ±∞; y oscilante si no tiene límite.</p>
                    <Formula tex={String.raw`\sum_{n = 1}^{\infty} a_n = \lim_{n \to \infty} s_n`} />
                  </Reveal>
                </div>
                <div>
                  <ParcialesFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; necesaria pero no suficiente">La condición necesaria</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si una serie converge, su término general tiende a 0. Por tanto, si aₙ no tiende a 0, la serie no converge:</p>
                    <Formula tex={String.raw`\sum a_n \ \text{converge} \Rightarrow a_n \to 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>El recíproco es falso: la armónica tiene 1/n → 0 y diverge.</p>
                    <Note tone="red">aₙ → 0 no basta para converger. Quitar un número finito de términos no cambia el carácter, pero sí la suma.</Note>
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
              <PageHeading eyebrow="Explicar; la única que se suma siempre">La serie geométrica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con aₙ = a₁ rⁿ⁻¹, la suma parcial y la suma, si |r| &lt; 1, son:</p>
                    <Formula tex={String.raw`s_n = \frac{a_1(1 - r^n)}{1 - r};\quad \sum_{n = 1}^{\infty} a_1 r^{n - 1} = \frac{a_1}{1 - r}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si r ≥ 1 diverge; si r ≤ −1 oscila. Con r = −1, las sumas saltan entre a₁ y 0.</p>
                  </Reveal>
                </div>
                <div>
                  <GeometricaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: la suma de una serie</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide la suma de una serie geométrica o telescópica.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-04-calculo"
                  steps={[
                    { tex: String.raw`r = \frac{a_{n + 1}}{a_n}`, reason: "Geométrica: se halla la razón y se comprueba |r| < 1." },
                    { tex: String.raw`s = \frac{\text{primer término}}{1 - r}`, reason: "Se suma con el primer término de la serie, que no tiene por qué ser a₁." },
                    { tex: String.raw`a_n = b_n - b_{n + 1} \Rightarrow s_n = b_1 - b_{n + 1}`, reason: "Telescópica: los términos se cancelan de dos en dos y la suma es b₁ − lím bₙ." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: una serie que suma 4</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Elige la razón r de <M tex={String.raw`1 + r + r^2 + \cdots`} /> para que la serie sume 4, la recta verde.
                </p>
                <p className="nb-caption">Cambia r con los botones y mira dónde se estabilizan las sumas parciales.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure r={state.r} solved={solved} onChange={(r) => setState({ r: cent(r), checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
