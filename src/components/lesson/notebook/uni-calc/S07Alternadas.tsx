"use client";

import { Notebook, Reveal, CheckButton, type NotebookPage } from "../notebook";
import { Formula, M, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { BotonSvg, CAL, LEVEL_3, Lectura, n, q } from "./dibujo";
import { BandaY, Grafica, Horizontal, Rotulo, Terminos } from "./grafica";
import { S07_DOUBTS } from "./tema3-dudas";
import { S7, SUMA_S7, checkS7, parcialS7 } from "./tema3";

/** Cálculo · Tema 3 · 7. Convergencia absoluta y series alternadas (criterio de Leibniz y cota del error). */

type State = { n: number; checked: boolean };
const INITIAL: State = { n: S7.initial, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const k = typeof s.n === "number" && Number.isInteger(s.n) && s.n >= S7.nMin && s.n <= S7.nMax ? s.n : S7.initial;
  return { n: k, checked: s.checked === true };
};

const VISTA = { xMin: -0.6, xMax: 21, yMin: 0.35, yMax: 1.08 };
const MARCAS_N = [5, 10, 15, 20].map((v) => ({ v, label: String(v) }));
const MARCAS_Y = [{ v: SUMA_S7, label: "ln 2" }, { v: 1, label: "1" }];
/** Sumas parciales de Σ (−1)ⁿ⁺¹/n²: convergen de forma absoluta. */
const parcialCuadrados = (k: number) => {
  let s = 0;
  for (let i = 1; i <= k; i += 1) s += (i % 2 === 1 ? 1 : -1) / (i * i);
  return s;
};

function AbsolutaFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="1 − 1/4 + 1/9 − …: converge, y también la serie de sus valores absolutos" vista={{ xMin: -0.6, xMax: 21, yMin: 0.6, yMax: 1.7 }} xLabel="n" xMarcas={MARCAS_N} yMarcas={[{ v: 1, label: "1" }]}>
      {(e) => (
        <>
          <Terminos e={e} a={parcialCuadrados} to={20} r={3} />
          {beat >= 1 && (
            <>
              <Terminos
                e={e}
                a={(k) => {
                  let s = 0;
                  for (let i = 1; i <= k; i += 1) s += 1 / (i * i);
                  return s;
                }}
                to={20}
                r={3}
                color={CAL.g}
              />
              <Rotulo e={e} x={20} y={1.64} dy={-6} anchor="end" color={CAL.g}>
                Σ |aₙ| converge
              </Rotulo>
            </>
          )}
        </>
      )}
    </Grafica>
  );
}

function LeibnizFigure({ beat }: { beat: number }) {
  return (
    <Grafica label="Sumas parciales de 1 − 1/2 + 1/3 − …: saltan arriba y abajo de ln 2, cada vez menos" vista={VISTA} xLabel="n" xMarcas={MARCAS_N} yMarcas={MARCAS_Y}>
      {(e) => (
        <>
          {beat >= 1 && <Horizontal e={e} y={SUMA_S7} color={CAL.ok} />}
          {Array.from({ length: 19 }, (_, i) => i + 1).map((k) => (
            <line key={k} x1={q(e.X(k))} y1={q(e.Y(parcialS7(k)))} x2={q(e.X(k + 1))} y2={q(e.Y(parcialS7(k + 1)))} stroke={CAL.muted} strokeWidth={1} />
          ))}
          <Terminos e={e} a={parcialS7} to={20} r={3} resaltar={(k) => (k % 2 === 1 ? CAL.f : CAL.g)} />
        </>
      )}
    </Grafica>
  );
}

function ErrorFigure({ beat }: { beat: number }) {
  const k = 4;
  const s = parcialS7(k);
  return (
    <Grafica label="Con cuatro términos, la suma está a menos de 1/5 (el siguiente término) de la suma parcial" vista={VISTA} xLabel="n" xMarcas={MARCAS_N} yMarcas={MARCAS_Y}>
      {(e) => (
        <>
          {beat >= 1 && <BandaY e={e} y0={s - 1 / (k + 1)} y1={s + 1 / (k + 1)} color={CAL.p} opacity={0.12} />}
          <Horizontal e={e} y={SUMA_S7} color={CAL.ok} />
          <Terminos e={e} a={parcialS7} to={k} r={4} />
          {beat >= 1 && (
            <Rotulo e={e} x={k} y={s + 1 / (k + 1)} dx={10} dy={14} anchor="start" color={CAL.p} bold>
              |S − S₄| &lt; 1/5
            </Rotulo>
          )}
        </>
      )}
    </Grafica>
  );
}

function RetoFigure({ k, solved, onChange }: { k: number; solved: boolean; onChange: (k: number) => void }) {
  const cota = 1 / (k + 1);
  return (
    <Grafica
      label="Reto: menor número de términos con el que la cota de Leibniz del error baja de 0,1"
      vista={{ xMin: -0.6, xMax: 31, yMin: 0.3, yMax: 1.12 }}
      xLabel="n"
      xMarcas={[{ v: 10, label: "10" }, { v: 20, label: "20" }, { v: 30, label: "30" }]}
      yMarcas={MARCAS_Y}
      interactive
      overlay={() => (
        <g>
          <Lectura x={250} y={210} w={190} lines={[`n = ${k} términos`, `cota del error: 1/${k + 1} = ${n(cota, 3)}`]} tone={solved ? "ok" : "neutral"} align="start" />
          <BotonSvg x={250} y={170} label="Menos términos" text="−" disabled={k <= S7.nMin} onPress={() => onChange(k - 1)} />
          <BotonSvg x={286} y={170} label="Más términos" text="+" disabled={k >= S7.nMax} onPress={() => onChange(k + 1)} />
        </g>
      )}
    >
      {(e) => (
        <>
          <BandaY e={e} y0={SUMA_S7 - S7.tol} y1={SUMA_S7 + S7.tol} color={CAL.ok} opacity={0.12} />
          <Horizontal e={e} y={SUMA_S7} color={CAL.ok} />
          <Terminos e={e} a={parcialS7} to={k} r={3} color={solved ? CAL.ok : CAL.f} />
        </>
      )}
    </Grafica>
  );
}

export default function S07Alternadas() {
  const [state, setState] = useNotebookState("cal3-07", INITIAL, validate);
  const result = state.checked ? checkS7(state.n) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    { title: "Convergencia absoluta", beats: 2, tutor: { doubts: S07_DOUBTS[0] } },
    { title: "Series alternadas: criterio de Leibniz", beats: 2, tutor: { doubts: S07_DOUBTS[1] } },
    { title: "La cota del error", beats: 2, tutor: { doubts: S07_DOUBTS[2] } },
    { title: "Cómo se calcula: una serie con signos", tutor: { doubts: S07_DOUBTS[3] } },
    { title: "Reto: cuántos términos bastan", done: solved, tutor: { doubts: S07_DOUBTS[4] } },
  ];

  return (
    <Notebook lessonId="cal3-07" title="Convergencia absoluta y series alternadas" level={LEVEL_3} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; quitar los signos">Convergencia absoluta</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Σaₙ es absolutamente convergente si converge la serie de valores absolutos. Y entonces la serie también converge:</p>
                    <Formula tex={String.raw`\sum |a_n|\ \text{converge} \Rightarrow \sum a_n\ \text{converge}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Así se usan los criterios de términos positivos con series de cualquier signo.</p>
                    <Note tone="red">Al revés no: 1 − 1/2 + 1/3 − … converge, pero sin signos es la armónica. Se dice condicionalmente convergente.</Note>
                  </Reveal>
                </div>
                <div>
                  <AbsolutaFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; un signo sí y otro no">Series alternadas: criterio de Leibniz</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Si aₙ &gt; 0 es decreciente y tiende a 0, la serie alternada converge:</p>
                    <Formula tex={String.raw`\sum_{n = 1}^{\infty} (-1)^{n} a_n`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Las sumas parciales saltan por encima y por debajo de la suma S, con saltos cada vez más pequeños.</p>
                    <Formula tex={String.raw`1 - \frac{1}{2} + \frac{1}{3} - \cdots = \ln 2`} />
                  </Reveal>
                </div>
                <div>
                  <LeibnizFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; cuánto me equivoco al cortar">La cota del error</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Como S queda siempre entre dos sumas parciales seguidas, el error de cortar en n es menor que el primer término que no se suma:</p>
                    <Formula tex={String.raw`|S - S_n| < a_{n + 1}`} />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Con 1 − 1/2 + 1/3 − 1/4, el error es menor que 1/5.</p>
                    <Note tone="purple">Sirve para decidir cuántos términos hay que sumar para una precisión dada.</Note>
                  </Reveal>
                </div>
                <div>
                  <ErrorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: una serie con signos</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Se pide el carácter de una serie con signos, o cuántos términos sumar para un error dado.</p>
                  <p className="nb-caption">Los ejercicios con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="cal3-07-calculo"
                  steps={[
                    { tex: String.raw`\sum |a_n|`, reason: "Se estudia primero la serie de valores absolutos: si converge, converge absolutamente." },
                    { tex: String.raw`a_n \downarrow 0`, reason: "Si no, y es alternada, se comprueba que aₙ decrece y tiende a 0: Leibniz." },
                    { tex: String.raw`a_{n + 1} < \text{error} \Rightarrow n`, reason: "Para la precisión, se busca el primer término que no se suma menor que el error." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: cuántos términos bastan</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Suma términos de <M tex={String.raw`1 - \frac{1}{2} + \frac{1}{3} - \cdots`} /> hasta que la cota de Leibniz asegure un error menor que 0,1. Busca el menor número de términos.
                </p>
                <p className="nb-caption">Añade o quita términos con los botones.</p>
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
