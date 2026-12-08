"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { a37, checkN0, es } from "./sucesiones";

export { checkN0 };

type State = { n0: number; checked: boolean };
const INITIAL: State = { n0: 3, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { n0: Math.round(num(s.n0, 3, 1, 20)), checked: s.checked === true };
};

const NX = (n: number) => 30 + n * 20.5;
const LIM_Y = 210,
  UY = 160;
const py = (v: number, L = 2) => LIM_Y - (v - L) * UY;

/** Puntos (n, aₙ) para n = 1…20 y banda (L − ε, L + ε); desde `from`, en otro color. */
function EpsPlot({ f, L, eps, from, color }: { f: (n: number) => number; L: number; eps: number; from?: number; color: string }) {
  return (
    <g pointerEvents="none">
      <rect x={20} y={py(L + eps, L)} width={440} height={2 * eps * UY} fill={`${C.tangent}22`} />
      <line x1={20} x2={460} y1={py(L, L)} y2={py(L, L)} stroke={C.tangent} strokeDasharray="6 4" />
      <text x={462} y={py(L, L) + 4} fontSize={11} fontWeight={700} fill={C.tangent} textAnchor="end">
        {`L = ${es(L)}`}
      </text>
      <text x={24} y={py(L + eps, L) - 4} fontSize={10} fill={C.tangent}>
        {`L + ${es(eps)}`}
      </text>
      <line x1={20} x2={460} y1={262} y2={262} stroke={C.ink} />
      {[1, 5, 10, 15, 20].map((n) => (
        <text key={n} x={NX(n)} y={278} textAnchor="middle" fontSize={10} fill={C.muted}>
          {n}
        </text>
      ))}
      {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => {
        const y = py(f(n), L);
        if (y < 6) return null;
        const inside = Math.abs(f(n) - L) < eps;
        return <circle key={n} cx={NX(n)} cy={y} r={4.5} fill={from !== undefined && n >= from ? color : inside ? C.curve : C.secant} />;
      })}
    </g>
  );
}

export default function S37Limite() {
  const [state, setState] = useNotebookState("n1b-37", INITIAL, validate);
  const result = state.checked ? checkN0(state.n0) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Acercarse tanto como se quiera",
      beats: 3,
      tutor: {
        say: ["Una sucesión tiene límite L si sus términos se acercan a L tanto como se quiera, a partir de cierto lugar."],
        doubts: [{ id: "alcanzar", label: "¿Tiene que llegar a L?", message: "No: 2 + 1/n nunca vale 2, pero su límite es 2." }],
      },
    },
    {
      title: "Desde qué lugar",
      beats: 3,
      tutor: {
        say: ["Para cada margen ε > 0 hay un lugar n₀ a partir del cual todos los términos están a menos de ε de L."],
        doubts: [{ id: "epsilon", label: "¿Qué pasa si ε es más pequeño?", message: "Hace falta ir más lejos: n₀ crece. Pero siempre existe." }],
      },
    },
    {
      title: "Límites infinitos",
      beats: 3,
      tutor: {
        say: ["aₙ → +∞ si los términos acaban superando cualquier número, por grande que sea."],
        doubts: [{ id: "oscilante", label: "¿Y (−1)ⁿ?", message: "No tiene límite: no se acerca a ningún número ni crece sin parar." }],
      },
    },
    {
      title: "Reto: ¿desde qué n₀?",
      done: solved,
      tutor: {
        say: ["aₙ = 2 + 1/n tiene límite 2. Mueve la línea n₀ hasta el primer lugar a partir del cual todos los términos están en la banda de ε = 0,1."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "|aₙ − 2| = 1/n. ¿Para qué n es 1/n menor que 0,1?" }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-37" title="Límite de una sucesión" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page <= 1)
          return (
            <>
              <PageHeading eyebrow={page === 0 ? "Explicar · idea" : "Explicar · definición"}>{page === 0 ? "Acercarse tanto como se quiera" : "Desde qué lugar"}</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">aₙ = 2 + 2/n</p>
                  {page === 0 ? (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>4; 3; 2,67; 2,5; 2,4; …</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>Los términos se acercan a 2 sin llegar nunca.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Formula tex="\lim_{n \to \infty} \left(2 + \tfrac{2}{n}\right) = 2" />
                      </Reveal>
                    </>
                  ) : (
                    <>
                      <Reveal at={0} beat={beat}>
                        <p>Banda de ε = 0,25 alrededor de 2.</p>
                      </Reveal>
                      <Reveal at={1} beat={beat}>
                        <p>2/n &lt; 0,25 cuando n &gt; 8: desde n₀ = 9 todos están dentro.</p>
                      </Reveal>
                      <Reveal at={2} beat={beat}>
                        <Note tone="blue">Con ε = 0,1 haría falta n₀ = 21: el margen más estrecho pide ir más lejos.</Note>
                      </Reveal>
                    </>
                  )}
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Términos de 2 + 2/n acercándose a 2">
                    <EpsPlot f={(n) => 2 + 2 / n} L={2} eps={page === 1 ? 0.25 : 0.0001} from={page === 1 && beat >= 1 ? 9 : undefined} color={C.point} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · infinito">Límites infinitos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\lim_{n\to\infty} n^2 = +\infty" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\lim_{n\to\infty} (3 - n) = -\infty" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\lim_{n\to\infty} \dfrac{1}{n} = 0" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sucesión que crece sin límite">
                    {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => {
                      const y = 262 - n * n * 0.8;
                      return y > 6 ? <circle key={n} cx={NX(n)} cy={y} r={4.5} fill={C.secant} /> : null;
                    })}
                    <line x1={20} x2={460} y1={262} y2={262} stroke={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">¿Desde qué n₀?</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  aₙ = 2 + 1/n, ε = 0,1. Mueve la línea <strong>n₀</strong> hasta el <strong>primer</strong> lugar desde el que todos los términos quedan dentro de la banda.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: lugar desde el que todos están en la banda" data-notebook-interactive="true">
                  <EpsPlot f={a37} L={2} eps={0.1} from={state.n0} color={ink} />
                  <g pointerEvents="none">
                    <line x1={NX(state.n0) - 10} x2={NX(state.n0) - 10} y1={10} y2={262} stroke={ink} strokeWidth={2} strokeDasharray="5 4" />
                    <text x={NX(state.n0) - 6} y={20} fontSize={12} fontWeight={700} fill={ink}>
                      {`n₀ = ${state.n0}`}
                    </text>
                  </g>
                  <DraggablePoint
                    x={NX(state.n0) - 10}
                    y={295}
                    label="Línea n₀"
                    color={ink}
                    step={20.5}
                    onMove={(mx) => setState(() => ({ n0: Math.max(1, Math.min(20, Math.round((mx + 10 - 30) / 20.5))), checked: false }))}
                  />
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
