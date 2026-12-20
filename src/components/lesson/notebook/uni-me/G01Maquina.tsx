"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { Formula, Note, PageHeading, WorkedSteps } from "../primitives";
import { useNotebookState } from "../state";
import { Feedback } from "../derivadas-1bach/shared";
import { LEVEL2 } from "./fasores";
import { L21, checkS1, syncSpeed } from "./sincrona";
import { G01_DOUBTS } from "./tema2-dudas";
import { PolesChallengeFigure, SyncRotorFigure, TurboVsHydraulicFigure } from "./tema2-figuras";

/** Máquinas Eléctricas · Tema 2 · 1. La máquina síncrona. */

type State = { pairs: number; checked: boolean };
const INITIAL: State = { pairs: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const ok = typeof s.pairs === "number" && Number.isInteger(s.pairs) && s.pairs >= L21.min && s.pairs <= L21.max;
  return { pairs: ok ? (s.pairs as number) : 2, checked: s.checked === true };
};

export default function G01Maquina() {
  const [state, setState] = useNotebookState("me2-01", INITIAL, validate);
  const result = state.checked ? checkS1(state.pairs) : null;
  const solved = result?.ok === true;
  const n = syncSpeed(L21.f, state.pairs);
  const change = (d: number) =>
    setState((s) => ({ pairs: Math.max(L21.min, Math.min(L21.max, s.pairs + d)), checked: false }));

  const pages: NotebookPage[] = [
    { title: "Un rotor que gira con el campo", beats: 2, tutor: { doubts: G01_DOUBTS[0] } },
    { title: "Turbo o hidráulico", beats: 2, tutor: { doubts: G01_DOUBTS[1] } },
    { title: "Cómo se calcula: polos, velocidad y frecuencia", tutor: { doubts: G01_DOUBTS[2] } },
    { title: "Reto: el alternador de una central", done: solved, tutor: { doubts: G01_DOUBTS[3] } },
  ];

  return (
    <Notebook lessonId="me2-01" title="La máquina síncrona" level={LEVEL2} pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; el rotor es un imán que gira">Un rotor que gira con el campo</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El rotor lleva un devanado alimentado con corriente continua (la excitación): es un electroimán de p pares de polos. La turbina lo hace girar.</p>
                    <p>Su campo, al girar, induce en el devanado trifásico del estátor una tensión E₀ de frecuencia f.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex={String.raw`n = \frac{60\,f}{p}\ \text{(r/min)}`} />
                    <p>Conectado a la red, gira siempre a esa velocidad: la de sincronismo. Por eso se llama síncrona.</p>
                    <Note tone="blue">E₀ crece con la corriente de excitación: es lo que se regula desde el rotor.</Note>
                  </Reveal>
                </div>
                <div>
                  <SyncRotorFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; la turbina decide la forma del rotor">Turbo o hidráulico</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p><strong>Rotor cilíndrico (turboalternador):</strong> turbinas de vapor o gas, muy rápidas. Dos o cuatro polos, rotor largo y estrecho para aguantar la fuerza centrífuga.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p><strong>Polos salientes (hidráulico):</strong> turbinas de agua, lentas. Muchos polos, rotor ancho y corto.</p>
                    <Note tone="purple">En los problemas del tema, las dos se modelan igual: E₀ detrás de una reactancia síncrona X<sub>s</sub>.</Note>
                  </Reveal>
                </div>
                <div>
                  <TurboVsHydraulicFigure beat={beat} />
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Cómo se calcula; fórmula y proceso">Cómo se calcula: polos, velocidad y frecuencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Datos: la velocidad de la turbina o el número de polos, y la frecuencia de la red. Se piden los polos, la velocidad o la frecuencia.</p>
                  <p className="nb-caption">Los problemas con números de este tipo están en los ejercicios del tema.</p>
                </div>
                <WorkedSteps
                  id="me2-01-calculo"
                  steps={[
                    { tex: String.raw`n_s = \frac{60\,f}{p}`, reason: "La velocidad de sincronismo depende de la frecuencia y de los pares de polos p." },
                    { tex: String.raw`p = \frac{60\,f}{n}`, reason: "Con la velocidad de la turbina se sacan los pares de polos; el número de polos es 2p y tiene que salir entero." },
                    { tex: String.raw`f = \frac{p\,n}{60}`, reason: "Aislado de la red, la frecuencia sigue a la velocidad. Conectado a una red, la red impone frecuencia y velocidad." },
                  ]}
                />
              </div>
            </>
          );
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Reto: el alternador de una central</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Una turbina Kaplan gira a 300 r/min. Monta el rotor del alternador para que dé 50 Hz.</p>
                <p className="nb-caption">Pulsa los botones del dibujo para quitar o añadir pares de polos.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <PolesChallengeFigure pairs={state.pairs} n={n} solved={solved} onChange={change} />
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
