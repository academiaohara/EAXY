"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { CAL, LEVEL_2, Lectura, n } from "./dibujo";
import { AreaEntre, ArrastreX, Curva, Grafica, Rotulo, Vertical } from "./grafica";
import { N09_DOUBTS } from "./tema2-dudas";
import { M9, areaM9, checkM9, fM9 } from "./tema2";

/** Cálculo · Tema 2 · 9. Impropias de segunda especie (función no acotada) y funciones Gamma y Beta. */

type State = { eps: number; checked: boolean };
const INITIAL: State = { eps: M9.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const eps = typeof s.eps === "number" && s.eps >= M9.eMin && s.eps <= M9.eMax ? s.eps : M9.initial;
  return { eps, checked: s.checked === true };
};

const VISTA = { xMin: -0.08, xMax: 1.2, yMin: -0.4, yMax: 11 };

/** Se integra desde ε y se acerca ε al punto donde f no está acotada. */
function SegundaFigure({ beat }: { beat: number }) {
  const eps = beat >= 1 ? 0.02 : 0.25;
  return (
    <Grafica label="1/√x no está acotada cerca de 0: se integra desde ε y se acerca ε a 0" vista={VISTA} xMarcas={[{ v: eps, label: "ε" }, { v: 1, label: "1" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={fM9} a={eps} b={1} />
          <Curva e={e} f={fM9} from={0.005} to={1.2} />
          <Vertical e={e} x={eps} color={CAL.p} dashed={false} width={1.4} />
        </>
      )}
    </Grafica>
  );
}

/** 1/√x converge y 1/x diverge en (0; 1]: el criterio va al revés que en el infinito. */
function CriterioFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="En (0; 1], 1/x sube demasiado rápido y su área es infinita; 1/√x tiene área 2" vista={VISTA} xMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Curva e={e} f={fM9} from={0.005} to={1.2} color={CAL.ok} />
          <Rotulo e={e} x={0.62} y={2.5} color={CAL.ok} bold anchor="start">
            1/√x: converge
          </Rotulo>
          {beat >= 1 && (
            <>
              <Curva e={e} f={(x) => 1 / x} from={0.09} to={1.2} color={CAL.bad} />
              <Rotulo e={e} x={0.18} y={8} color={CAL.bad} bold anchor="start">
                1/x: diverge
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

/** Gamma: Γ(p) = ∫₀^∞ x^(p−1) e^(−x) dx; para p = 3 es 2! = 2. */
function GammaFigure({ beat }: { beat: number }) {
  const g = (x: number) => x * x * Math.exp(-x);
  return (
    <Grafica label="Integrando de Γ(3): x² e^(−x), con área total 2" vista={{ xMin: -0.4, xMax: 10, yMin: -0.05, yMax: 0.7 }} yMarcas={[{ v: 0.5, label: "0,5" }]}>
      {(e) => (
        <>
          <AreaEntre e={e} f={g} a={0} b={10} color={CAL.g} opacity={beat >= 1 ? 0.3 : 0.12} />
          <Curva e={e} f={g} color={CAL.g} />
          {beat >= 1 && (
            <Rotulo e={e} x={6} y={0.45} color={CAL.g} bold>
              Γ(3) = 2! = 2
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ eps, solved, onChange }: { eps: number; solved: boolean; onChange: (eps: number) => void }) {
  return (
    <Grafica
      label="Reto: límite inferior ε con área bajo 1/√x hasta 1 igual a 1,6"
      vista={VISTA}
      xMarcas={[{ v: 0.25, label: "0,25" }, { v: 0.5, label: "0,5" }, { v: 1, label: "1" }]}
      interactive
      overlay={() => <Lectura x={290} y={20} w={160} lines={[`ε = ${n(eps)}`, `área = ${n(areaM9(eps), 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />}
    >
      {(e) => (
        <>
          <AreaEntre e={e} f={fM9} a={eps} b={1} color={solved ? CAL.ok : CAL.f} opacity={0.25} />
          <Curva e={e} f={fM9} from={0.005} to={1.2} />
          <Vertical e={e} x={1} color={CAL.muted} />
          <ArrastreX e={e} x={eps} f={fM9} label={`Límite inferior ε: ${n(eps)}`} min={M9.eMin} max={M9.eMax} paso={M9.step} color={solved ? CAL.ok : CAL.p} onChange={onChange} />
        </>
      )}
    </Grafica>
  );
}

export default function N09Segunda() {
  const [state, setState] = useNotebookState("cal2-09", INITIAL, validate);
  const result = state.checked ? checkM9(state.eps) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Funciones no acotadas", beats: 2, tutor: { doubts: N09_DOUBTS[0] } },
    { title: "Criterio cerca del punto", beats: 2, tutor: { doubts: N09_DOUBTS[1] } },
    { title: "Funciones Gamma y Beta", beats: 2, tutor: { doubts: N09_DOUBTS[2] } },
    { title: "Cómo se calcula: una impropia de segunda especie", tutor: { doubts: N09_DOUBTS[3] } },
    { title: "Reto: acercarse al 0", done: solved, tutor: { doubts: N09_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal2-09" title="Impropias de segunda especie; Gamma y Beta" level={LEVEL_2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; acercarse a la asíntota">Funciones no acotadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si f no está acotada cerca de un extremo, la integral es impropia de segunda especie. Se integra desde un punto ε y se acerca:</p>
                    <Formula tex={String.raw`\int_a^b f = \lim_{t \to a^+} \int_t^b f`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`\int_0^1 \frac{dx}{\sqrt{x}} = \lim_{t \to 0^+} \left(2 - 2\sqrt{t}\right) = 2`} />
                    <Note tone="red">Si la asíntota está dentro de [a; b], se parte en ella y cada trozo tiene que converger.</Note>
                  </Reveal>
                </div>
                <div>
                  <SegundaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; ahora el exponente debe ser pequeño">Criterio cerca del punto</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Cerca de la asíntota en a se compara con 1/(x − a)^α:</p>
                    <Formula tex={String.raw`\lim_{x \to a^+} \frac{f(x)}{1/(x - a)^{\alpha}} = K`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Converge si α &lt; 1 (con K finito) y diverge si α ≥ 1 (con K ≠ 0). Es al revés que en el infinito.</p>
                    <Note tone="purple">La integral de 1/x^α en (0; 1] converge si α &lt; 1; la de 1/x^α en [1; +∞), si α &gt; 1. Con α = 1 diverge en las dos.</Note>
                  </Reveal>
                </div>
                <div>
                  <CriterioFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; funciones definidas por integrales">Funciones Gamma y Beta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Dos impropias que convergen para p, q &gt; 0 y se usan como funciones:</p>
                    <Formula tex={String.raw`\Gamma(p) = \int_0^{+\infty} x^{p - 1}e^{-x}\,dx;\quad B(p, q) = \int_0^1 x^{p - 1}(1 - x)^{q - 1}\,dx`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Sus propiedades permiten calcular muchas integrales sin buscar primitivas:</p>
                    <Formula tex={String.raw`\Gamma(p + 1) = p\,\Gamma(p);\ \Gamma(n) = (n - 1)!;\ \Gamma\!\left(\tfrac12\right) = \sqrt{\pi};\ B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}`} />
                  </Reveal>
                </div>
                <div>
                  <GammaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una impropia de segunda especie</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el carácter de una integral en un intervalo acotado donde la función no está acotada.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal2-09-calculo"
                  steps={[
                    { tex: String.raw`f(x) \to \infty\ \text{en}\ x = c`, reason: "Se buscan los puntos donde f no está acotada (ceros del denominador, ln en 0…)." },
                    { tex: String.raw`\int_a^b = \int_a^c + \int_c^b`, reason: "Si el punto está dentro, se parte la integral en él." },
                    { tex: String.raw`\lim_{t \to c^-} \int_a^t f`, reason: "Cada trozo se escribe como límite, o se compara con 1/(x − c)^α." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: acercarse al 0</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  <M tex={String.raw`1/\sqrt{x}`} /> no está acotada cerca de 0, pero su área en (0; 1] es finita. Lleva el límite inferior ε hasta donde el área de ε a 1 vale 1,6.
                </p>
                <p className="nb-caption">Arrastra el punto por la curva.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure eps={state.eps} solved={solved} onChange={(eps) => setState({ eps, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
