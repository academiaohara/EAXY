"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap } from "../eso4a/probabilidad-dibujo";
import { checkComunDenominador } from "./polinomios";

export { checkComunDenominador };

const OPTIONS = ["x", "2", "x + 1", "x − 1"] as const;
type State = { f1: string | null; f2: string | null; checked: boolean };
const INITIAL: State = { f1: null, f2: null, checked: false };
const pick = (v: unknown) => ((OPTIONS as readonly string[]).includes(v as string) ? (v as string) : null);
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { f1: pick(s.f1), f2: pick(s.f2), checked: s.checked === true };
};

/** Fracción dibujada: numerador, raya y denominador, centrada en (x, y). */
function Frac({ x, y, num, den, color = C.ink, size = 22 }: { x: number; y: number; num: string; den: string; color?: string; size?: number }) {
  const w = Math.max(num.length, den.length) * size * 0.5 + 16;
  return (
    <g fontFamily="Georgia, serif" fontSize={size} fill={color} pointerEvents="none">
      <text x={x} y={y - 10} textAnchor="middle">
        {num}
      </text>
      <line x1={x - w / 2} x2={x + w / 2} y1={y} y2={y} stroke={color} strokeWidth={1.8} />
      <text x={x} y={y + size + 2} textAnchor="middle">
        {den}
      </text>
    </g>
  );
}

const wrap = (f: string) => (f.length > 1 ? `(${f})` : f);

export default function B09FraccionesSuma() {
  const [state, setState] = useNotebookState("n4b-09", INITIAL, validate);
  const result = state.checked ? checkComunDenominador(state.f1, state.f2) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Con el mismo denominador",
      beats: 3,
      tutor: {
        say: ["Si los denominadores son iguales, se suman o restan los numeradores y se deja el denominador."],
        doubts: [{ id: "denominador", label: "¿Se suman también los denominadores?", message: "No. 1/x + 2/x = 3/x, no 3/(2x)." }],
      },
    },
    {
      title: "Con distinto denominador",
      beats: 3,
      tutor: {
        say: ["Se buscan fracciones equivalentes con el mismo denominador, multiplicando arriba y abajo."],
        doubts: [{ id: "cual", label: "¿Qué denominador común elijo?", message: "El más sencillo que contenga a todos: con x y 2x, basta 2x." }],
      },
    },
    {
      title: "Denominadores con binomios",
      beats: 3,
      tutor: {
        say: ["Si los denominadores no tienen factores comunes, el común es su producto."],
        doubts: [{ id: "signo", label: "¿Qué pasa con el signo al restar?", message: "El − afecta a todo el segundo numerador: −2(x − 1) = −2x + 2." }],
      },
    },
    {
      title: "Reto: el mismo denominador",
      done: solved,
      tutor: {
        say: ["Elige por qué multiplicar arriba y abajo cada fracción para que las dos queden con el mismo denominador."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "x − 1 y x + 1 no tienen nada en común: el denominador común es su producto." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-09" title="Suma y resta de fracciones algebraicas" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · mismo denominador">Con el mismo denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Igual que con fracciones numéricas.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\dfrac{3x}{x + 2} + \dfrac{x - 1}{x + 2} = \dfrac{4x - 1}{x + 2}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{5}{x} - \dfrac{x + 1}{x} = \dfrac{5 - x - 1}{x} = \dfrac{4 - x}{x}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Al restar, el − cambia el signo de todo el segundo numerador: −(x + 1) = −x − 1.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de dos fracciones con el mismo denominador">
                    <Frac x={100} y={150} num="3x" den="x + 2" color={C.curve} />
                    <text x={170} y={160} textAnchor="middle" fontSize={26} fill={C.ink}>
                      +
                    </text>
                    <Frac x={240} y={150} num="x − 1" den="x + 2" color={C.curve} />
                    {beat >= 0 && (
                      <>
                        <text x={310} y={160} textAnchor="middle" fontSize={26} fill={C.ink}>
                          =
                        </text>
                        <Frac x={390} y={150} num="4x − 1" den="x + 2" color={C.tangent} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · denominador común">Con distinto denominador</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">2/x + 3/(2x)</p>
                  <Reveal at={0} beat={beat}>
                    <p>El denominador común es 2x. La primera se multiplica arriba y abajo por 2:</p>
                    <Formula tex="\dfrac{2}{x} = \dfrac{4}{2x}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{4}{2x} + \dfrac{3}{2x} = \dfrac{7}{2x}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Multiplicar arriba y abajo por lo mismo no cambia el valor de la fracción.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Fracción multiplicada arriba y abajo por 2">
                    <Frac x={100} y={150} num="2" den="x" color={C.curve} />
                    {beat >= 0 && (
                      <>
                        <text x={160} y={160} textAnchor="middle" fontSize={20} fill={C.point}>
                          · 2/2 →
                        </text>
                        <Frac x={230} y={150} num="4" den="2x" color={C.point} />
                      </>
                    )}
                    {beat >= 1 && (
                      <>
                        <text x={285} y={160} textAnchor="middle" fontSize={26} fill={C.ink}>
                          +
                        </text>
                        <Frac x={340} y={150} num="3" den="2x" color={C.curve} />
                        <text x={395} y={160} textAnchor="middle" fontSize={26} fill={C.ink}>
                          =
                        </text>
                        <Frac x={445} y={150} num="7" den="2x" color={C.tangent} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · binomios">Denominadores con binomios</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">1/x + 2/(x + 1)</p>
                  <Reveal at={0} beat={beat}>
                    <p>Denominador común: x(x + 1).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\dfrac{x + 1}{x(x + 1)} + \dfrac{2x}{x(x + 1)}" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= \dfrac{3x + 1}{x^2 + x}" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cada fracción se multiplica por el denominador de la otra">
                    <Frac x={110} y={130} num="1" den="x" color={C.curve} />
                    <Frac x={330} y={130} num="2" den="x + 1" color={C.secant} />
                    {beat >= 1 && (
                      <>
                        <text x={110} y={210} textAnchor="middle" fontSize={15} fill={C.secant}>
                          · (x + 1) arriba y abajo
                        </text>
                        <text x={330} y={210} textAnchor="middle" fontSize={15} fill={C.curve}>
                          · x arriba y abajo
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const den1 = state.f1 ? `(x − 1)${wrap(state.f1)}` : "x − 1";
        const den2 = state.f2 ? `(x + 1)${wrap(state.f2)}` : "x + 1";
        const num1 = state.f1 ? `3${wrap(state.f1)}` : "3";
        const num2 = state.f2 ? `2${wrap(state.f2)}` : "2";
        const chips = (which: "f1" | "f2", y: number) =>
          OPTIONS.map((o, i) => {
            const on = state[which] === o;
            return (
              <Tap
                key={`${which}${o}`}
                label={`Multiplicar la ${which === "f1" ? "primera" : "segunda"} fracción por ${o}`}
                pressed={on}
                onTap={() => setState((s) => ({ ...s, [which]: on ? null : o, checked: false }))}
              >
                <rect x={40 + i * 64} y={y} width={56} height={32} rx={8} fill={on ? `${ink}33` : "#fffef7"} stroke={on ? ink : C.ink} strokeWidth={on ? 2.2 : 1} />
                <text x={68 + i * 64} y={y + 21} textAnchor="middle" fontSize={14} fontFamily="Georgia, serif" fill={C.ink}>
                  · {o.length > 1 ? `(${o})` : o}
                </text>
              </Tap>
            );
          });
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El mismo denominador</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Para restar <strong>3/(x − 1) − 2/(x + 1)</strong>, elige por qué multiplicar arriba y abajo cada fracción hasta que las dos tengan el mismo denominador.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: elegir los factores de cada fracción" data-notebook-interactive="true">
                  <Frac x={130} y={80} num={num1} den={den1} color={C.curve} size={20} />
                  <text x={240} y={90} textAnchor="middle" fontSize={26} fill={C.ink}>
                    −
                  </text>
                  <Frac x={350} y={80} num={num2} den={den2} color={C.secant} size={20} />
                  <text x={40} y={170} fontSize={12} fill={C.muted}>
                    1.ª fracción
                  </text>
                  {chips("f1", 178)}
                  <text x={40} y={242} fontSize={12} fill={C.muted}>
                    2.ª fracción
                  </text>
                  {chips("f2", 250)}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
