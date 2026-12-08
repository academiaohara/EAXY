"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IntervalLine } from "../eso4b/IntervalLine";
import type { Interval } from "../eso4b/intervalos";
import { checkInecuacion } from "./reales";

export { checkInecuacion };

type State = { iv: Interval; checked: boolean };
const INITIAL: State = { iv: { a: 0, b: 2, ca: true, cb: true }, checked: false };
const end = (v: unknown, fb: number | null) =>
  v === null ? null : typeof v === "number" && Number.isFinite(v) ? Math.max(-6, Math.min(6, Math.round(v * 2) / 2)) : fb;
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const iv = (s.iv ?? {}) as Partial<Interval>;
  return { iv: { a: end(iv.a, 0), b: end(iv.b, 2), ca: iv.ca !== false, cb: iv.cb !== false }, checked: s.checked === true };
};

export default function R04Inecuaciones() {
  const [state, setState] = useNotebookState("n1b-04", INITIAL, validate);
  const result = state.checked ? checkInecuacion(state.iv) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Desigualdad e inecuación",
      beats: 3,
      tutor: {
        say: ["Una desigualdad compara dos números; una inecuación tiene incógnita y sus soluciones suelen ser un intervalo entero."],
        doubts: [{ id: "infinitas", label: "¿Por qué tantas soluciones?", message: "Porque no se busca un valor que iguale, sino todos los que cumplen la comparación." }],
      },
    },
    {
      title: "Transformaciones que mantienen la solución",
      beats: 3,
      tutor: {
        say: ["Sumar o restar, y multiplicar o dividir por un positivo, no cambian el sentido. Por un negativo, sí."],
        doubts: [{ id: "por-que", label: "¿Por qué cambia el sentido?", message: "Multiplicar por −1 refleja la recta en el 0: lo que estaba a la derecha pasa a la izquierda." }],
      },
    },
    {
      title: "Resolver una inecuación de primer grado",
      beats: 3,
      tutor: {
        say: ["Se despeja x como en una ecuación, con cuidado al dividir entre negativos, y se escribe la solución como intervalo."],
        doubts: [{ id: "comprobar", label: "¿Cómo compruebo?", message: "Prueba un número de dentro y uno de fuera del intervalo en la inecuación original." }],
      },
    },
    {
      title: "Reto: −2x ≥ 6",
      done: solved,
      tutor: {
        say: ["Construye en la recta la solución de −2x ≥ 6: mueve los extremos y abre o cierra cada uno tocando su paréntesis."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Prueba x = −5 y x = 0 en −2x ≥ 6: ¿cuál la cumple?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-04" title="Desigualdades e inecuaciones" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar">Desigualdad e inecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Desigualdad: 3 &lt; 7. Es cierta o falsa.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Inecuación: x + 2 &lt; 7. Depende de x.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Soluciones: todos los x &lt; 5, el intervalo (−∞, 5).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Solución de x + 2 menor que 7">
                    {beat >= 2 && <IntervalLine iv={{ a: null, b: 5, ca: false, cb: false }} y={150} color={C.point} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · equivalencias">Transformaciones que mantienen la solución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Partimos de 1 &lt; 3.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="1 + 2 < 3 + 2 \qquad 2 \cdot 1 < 2 \cdot 3" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(-1) \cdot 1 > (-1) \cdot 3 \;\Leftrightarrow\; -1 > -3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Al multiplicar o dividir por un número negativo, la desigualdad cambia de sentido.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="1 y 3 reflejados en −1 y −3">
                    <IntervalLine iv={{ a: 1, b: 3, ca: true, cb: true }} y={110} color={C.curve} showNotation={false} />
                    {beat >= 1 && <IntervalLine iv={{ a: -3, b: -1, ca: true, cb: true }} y={220} color={C.secant} showNotation={false} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · un ejemplo">Resolver una inecuación de primer grado</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3x − 5 &lt; x + 3</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="3x - x < 3 + 5 \;\Rightarrow\; 2x < 8" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x < 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Solución: (−∞, 4). El 4 no entra: 3 · 4 − 5 = 7 no es menor que 7.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Solución x menor que 4">
                    {beat >= 1 && <IntervalLine iv={{ a: null, b: 4, ca: false, cb: false }} y={150} color={C.point} showNotation={beat >= 2} />}
                  </svg>
                </div>
              </div>
            </>
          );

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">−2x ≥ 6</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Construye la solución de <strong>−2x ≥ 6</strong>. Arrastra un extremo más allá del borde para llevarlo a ±∞ y toca su paréntesis para abrirlo o cerrarlo.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: solución de −2x ≥ 6" data-notebook-interactive="true">
                  <IntervalLine iv={state.iv} y={150} color={solved ? C.tangent : C.point} onChange={(iv) => setState(() => ({ iv, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
