"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_3, Lectura } from "./dibujo";
import { BandaY, Grafica, Horizontal, Rotulo, Terminos, Vertical } from "./grafica";
import { S01_DOUBTS } from "./tema3-dudas";
import { S1, aS1, checkS1 } from "./tema3";

/** Cálculo · Tema 3 · 1. Sucesiones de números reales y límite de una sucesión. */

type State = { n0: number; checked: boolean };
const INITIAL: State = { n0: S1.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const n0 = typeof s.n0 === "number" && Number.isInteger(s.n0) && s.n0 >= S1.nMin && s.n0 <= S1.nMax ? s.n0 : S1.initial;
  return { n0, checked: s.checked === true };
};

const VISTA = { xMin: -0.6, xMax: 21, yMin: 1.5, yMax: 3.2 };
const MARCAS_N = [5, 10, 15, 20].map((v) => ({ v, label: String(v) }));

function SucesionFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Los términos de aₙ = (2n + 1)/n: un punto por cada n natural" vista={VISTA} xLabel="n" yLabel="aₙ" xMarcas={MARCAS_N} yMarcas={[{ v: 2, label: "2" }, { v: 3, label: "3" }]}>
      {(e) => (
        <>
          <Terminos e={e} a={aS1} to={beat >= 1 ? 20 : 5} palos={false} />
          {beat >= 1 && (
            <Rotulo e={e} x={3} y={2.85} anchor="start" color={CAL.f} bold>
              3; 2,5; 2,33; 2,25…
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

function LimiteFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Banda de radio ε alrededor del límite: desde un n₀ todos los términos caen dentro" vista={VISTA} xLabel="n" yLabel="aₙ" xMarcas={MARCAS_N} yMarcas={[{ v: 2, label: "l" }]}>
      {(e) => (
        <>
          <BandaY e={e} y0={1.8} y1={2.2} />
          <Horizontal e={e} y={2} color={CAL.ok} />
          {beat >= 1 && <Vertical e={e} x={5} color={CAL.p} dashed={false} width={1.4} />}
          <Terminos e={e} a={aS1} to={20} resaltar={(k, v) => (beat >= 1 && k > 5 ? (Math.abs(v - 2) < 0.2 ? CAL.ok : CAL.bad) : undefined)} />
          {beat >= 1 && (
            <Rotulo e={e} x={5} y={3.05} dx={6} anchor="start" color={CAL.p} bold>
              n₀
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

function TiposFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Tres comportamientos: 1/n converge a 0; n/4 diverge; (−1)ⁿ oscila" vista={{ xMin: -0.6, xMax: 13, yMin: -1.6, yMax: 3.4 }} xLabel="n" xMarcas={[{ v: 5, label: "5" }, { v: 10, label: "10" }]}>
      {(e) => (
        <>
          <Terminos e={e} a={(k) => 1 / k} to={12} color={CAL.ok} />
          {beat >= 1 && (
            <>
              <Terminos e={e} a={(k) => k / 4} to={12} color={CAL.bad} />
              <Terminos e={e} a={(k) => (k % 2 === 0 ? 1 : -1)} to={12} color={CAL.g} r={3} />
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ n0, solved, onChange }: { n0: number; solved: boolean; onChange: (n0: number) => void }) {
  const fuera = Array.from({ length: 20 - n0 }, (_, i) => n0 + 1 + i).filter((k) => Math.abs(aS1(k) - 2) >= S1.eps).length;
  return (
    <Grafica
      label="Reto: menor n₀ a partir del cual los términos de (2n + 1)/n están a menos de 0,1 de 2"
      vista={{ xMin: -0.6, xMax: 21, yMin: 1.7, yMax: 2.7 }}
      xLabel="n"
      yLabel="aₙ"
      xMarcas={MARCAS_N}
      yMarcas={[{ v: 2, label: "2" }, { v: 2.1, label: "2,1" }, { v: 2.5, label: "2,5" }]}
      interactive
      overlay={() => (
        <g>
          <Lectura x={250} y={18} w={150} lines={[`n₀ = ${n0}`, `fuera después: ${fuera}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={408} y={20} label="Bajar n₀" text="−" disabled={n0 <= S1.nMin} onPress={() => onChange(n0 - 1)} />
          <BotonSvg x={444} y={20} label="Subir n₀" text="+" disabled={n0 >= S1.nMax} onPress={() => onChange(n0 + 1)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <BandaY e={e} y0={2 - S1.eps} y1={2 + S1.eps} />
          <Horizontal e={e} y={2} color={CAL.ok} />
          <Vertical e={e} x={n0 + 0.5} color={solved ? CAL.ok : CAL.p} dashed={false} width={1.4} />
          <Terminos
            e={e}
            a={aS1}
            to={20}
            resaltar={(k, v) => (k <= n0 ? CAL.muted : Math.abs(v - 2) < S1.eps ? CAL.ok : CAL.bad)}
          />
        </>
      )}
    </Grafica>
  );
}

export default function S01Sucesiones() {
  const [state, setState] = useNotebookState("cal3-01", INITIAL, validate);
  const result = state.checked ? checkS1(state.n0) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Qué es una sucesión", beats: 2, tutor: { doubts: S01_DOUBTS[0] } },
    { title: "El límite de una sucesión", beats: 2, tutor: { doubts: S01_DOUBTS[1] } },
    { title: "Convergente, divergente u oscilante", beats: 2, tutor: { doubts: S01_DOUBTS[2] } },
    { title: "Cómo se calcula: un límite por la definición", tutor: { doubts: S01_DOUBTS[3] } },
    { title: "Reto: desde qué término", done: solved, tutor: { doubts: S01_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-01" title="Sucesiones y límite" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; una lista infinita de números">Qué es una sucesión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Una sucesión asigna a cada natural n un número real aₙ. Se escribe {"{aₙ}"} y suele venir dada por su término general:</p>
                    <Formula tex={String.raw`a_n = \frac{2n + 1}{n}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Se dibuja como puntos sueltos: solo hay término en n = 1, 2, 3…, no entre medias.</p>
                    <Note tone="blue">También puede venir dada por recurrencia: cada término a partir del anterior.</Note>
                  </Reveal>
                </div>
                <div>
                  <SucesionFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la definición con ε">El límite de una sucesión</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>{"{aₙ}"} tiene límite l si, para cada ε &gt; 0, hay un n₀ tal que todos los términos posteriores están a menos de ε de l:</p>
                    <Formula tex={String.raw`n > n_0 \Rightarrow |a_n - l| < \varepsilon`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es la definición ε–δ de funciones con x → +∞, pero n solo toma valores naturales. El límite, si existe, es único.</p>
                    <Note tone="purple">Cuanto más estrecha la banda, más lejos hay que ir a buscar n₀.</Note>
                  </Reveal>
                </div>
                <div>
                  <LimiteFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; tres comportamientos">Convergente, divergente u oscilante</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Es convergente si su límite es un número real, como 1/n → 0.</p>
                    <Formula tex={String.raw`\lim_{n \to \infty} \frac{1}{n} = 0`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Es divergente si tiende a +∞ o a −∞ (pasa de cualquier cota M), y oscilante si no tiene límite, como (−1)ⁿ.</p>
                    <Note tone="blue">aₙ → 0 es lo mismo que |aₙ| → 0.</Note>
                  </Reveal>
                </div>
                <div>
                  <TiposFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: un límite por la definición</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide demostrar que aₙ → l o hallar el n₀ que corresponde a un ε dado.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-01-calculo"
                  steps={[
                    { tex: String.raw`|a_n - l|`, reason: "Se simplifica la distancia al límite hasta dejarla en función de n." },
                    { tex: String.raw`|a_n - l| < \varepsilon \iff n > g(\varepsilon)`, reason: "Se despeja n de la desigualdad." },
                    { tex: String.raw`n_0 = \lfloor g(\varepsilon) \rfloor`, reason: "n₀ es la parte entera: todos los n posteriores cumplen la desigualdad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: desde qué término</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  <M tex={String.raw`a_n = \frac{2n + 1}{n} \to 2`} />. Con ε = 0,1, coloca el menor n₀ a partir del cual todos los términos caen dentro de la banda.
                </p>
                <p className="nb-caption">Mueve la raya con los botones; los términos de después se pintan de verde si caen dentro y de rojo si no.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <RetoFigure n0={state.n0} solved={solved} onChange={(n0) => setState({ n0, checked: false })} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}

