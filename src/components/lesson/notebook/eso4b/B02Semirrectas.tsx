"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { IntervalLine } from "./IntervalLine";
import { checkComun, inequality, type Interval } from "./intervalos";

export { checkComun };

type State = { iv: Interval; checked: boolean };
const INITIAL: State = { iv: { a: -1, b: 2, ca: true, cb: true }, checked: false };
const end = (v: unknown, fb: number | null) => (v === null ? null : typeof v === "number" && Number.isFinite(v) ? Math.max(-6, Math.min(6, Math.round(v * 2) / 2)) : fb);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const iv = (s.iv ?? {}) as Partial<Interval>;
  return {
    iv: { a: end(iv.a, -1), b: end(iv.b, 2), ca: iv.ca !== false, cb: iv.cb !== false },
    checked: s.checked === true,
  };
};

/** Rótulo a la izquierda de una recta pequeña. */
function Row({ y, label, iv, color }: { y: number; label: string; iv: Interval; color: string }) {
  return (
    <g>
      <text x={8} y={y - 30} fontSize={13} fontWeight={700} fill={color}>
        {label}
      </text>
      <IntervalLine iv={iv} y={y} color={color} showNotation={false} />
    </g>
  );
}

const SEMIS: [string, Interval][] = [
  ["x > 2", { a: 2, b: null, ca: false, cb: false }],
  ["x ≥ 2", { a: 2, b: null, ca: true, cb: false }],
  ["x < 2", { a: null, b: 2, ca: false, cb: false }],
  ["x ≤ 2", { a: null, b: 2, ca: false, cb: true }],
];

export default function B02Semirrectas() {
  const [state, setState] = useNotebookState("n4b-02", INITIAL, validate);
  const result = state.checked ? checkComun(state.iv) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Tramos sin final",
      beats: 3,
      tutor: {
        say: ["Una semirrecta es un intervalo con un extremo en el infinito: sigue sin final hacia un lado."],
        doubts: [{ id: "infinito", label: "¿El infinito es un número?", message: "No: indica que el tramo no se acaba. Por eso nunca puede «entrar»." }],
      },
    },
    {
      title: "El infinito, con paréntesis",
      beats: 3,
      tutor: {
        say: ["En el lado del infinito siempre va paréntesis: [2, +∞) es correcto; [2, +∞] no."],
        doubts: [{ id: "recta", label: "¿Y toda la recta?", message: "ℝ = (−∞, +∞): los dos lados sin final." }],
      },
    },
    {
      title: "Dos semirrectas a la vez",
      beats: 3,
      tutor: {
        say: ["Si un número tiene que cumplir dos condiciones, se busca la parte común de los dos tramos."],
        doubts: [{ id: "vacio", label: "¿Y si no se solapan?", message: "Entonces no hay ningún número que cumpla las dos: la solución es vacía, ∅." }],
      },
    },
    {
      title: "Reto: la parte común",
      done: solved,
      tutor: {
        say: ["Construye en la recta de abajo los números que cumplen a la vez x > −2 y x ≥ 1."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Si un número es ≥ 1, ya es > −2. ¿Cuál de las dos condiciones manda?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-02" title="Semirrectas y recta real" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · semirrectas">Tramos sin final</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">El signo de la desigualdad dice hacia dónde se abre el tramo.</p>
                  <Reveal at={0} beat={beat}>
                    <p>x &gt; 2 y x ≥ 2: todos los números a la derecha de 2. Con ≥, el 2 entra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>x &lt; 2 y x ≤ 2: todos los de la izquierda.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">La flecha del dibujo apunta hacia donde «abre» el signo: x &gt; 2 apunta a la derecha.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Las cuatro semirrectas con extremo 2">
                    {SEMIS.map(([label, iv], i) => (i < 2 || beat >= 1 ? <Row key={label} y={60 + i * 72} label={label} iv={iv} color={i < 2 ? C.point : C.curve} /> : null))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · notación">El infinito, con paréntesis</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Las mismas semirrectas en notación de intervalo:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x > 2 \to (2, +\infty) \qquad x \ge 2 \to [2, +\infty)" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="x < 2 \to (-\infty, 2) \qquad x \le 2 \to (-\infty, 2]" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">[2, +∞] está mal escrito: el infinito no es un número y no puede entrar.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Semirrecta x ≥ 2 con su notación">
                    <IntervalLine iv={beat >= 1 ? { a: null, b: 2, ca: false, cb: true } : { a: 2, b: null, ca: true, cb: false }} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2) {
          const s1: Interval = { a: -1, b: null, ca: true, cb: false };
          const s2: Interval = { a: null, b: 4, ca: false, cb: false };
          return (
            <>
              <PageHeading eyebrow="Explicar · intersección">Dos semirrectas a la vez</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">x ≥ −1 y, a la vez, x &lt; 4.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Se dibujan las dos semirrectas, una encima de otra.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La parte común es el tramo donde se solapan:</p>
                    <Formula tex="[-1, 4) \quad\Leftrightarrow\quad -1 \le x < 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">x &lt; −2 y x &gt; 1 no se solapan: no hay ningún número que cumpla las dos.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parte común de x ≥ −1 y x < 4">
                    <Row y={60} label="x ≥ −1" iv={s1} color={C.curve} />
                    <Row y={140} label="x < 4" iv={s2} color={C.secant} />
                    {beat >= 1 && <Row y={230} label={`a la vez: ${inequality({ a: -1, b: 4, ca: true, cb: false })}`} iv={{ a: -1, b: 4, ca: true, cb: false }} color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        }

        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">La parte común</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  En la recta de abajo, construye los números que cumplen <strong>a la vez</strong> x &gt; −2 y x ≥ 1. Arrastra un extremo más allá del final de la recta para llevarlo al infinito.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: parte común de x > −2 y x ≥ 1" data-notebook-interactive="true">
                  <Row y={50} label="x > −2" iv={{ a: -2, b: null, ca: false, cb: false }} color={C.curve} />
                  <Row y={120} label="x ≥ 1" iv={{ a: 1, b: null, ca: true, cb: false }} color={C.secant} />
                  <text x={8} y={180} fontSize={13} fontWeight={700} fill={C.point}>
                    a la vez:
                  </text>
                  <IntervalLine iv={state.iv} y={214} color={solved ? C.tangent : C.point} onChange={(iv) => setState(() => ({ iv, checked: false }))} />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
