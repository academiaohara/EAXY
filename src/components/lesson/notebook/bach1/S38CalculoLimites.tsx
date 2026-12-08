"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { a38, checkLimiteB, es } from "./sucesiones";

export { checkLimiteB };

type State = { b: number; checked: boolean };
const INITIAL: State = { b: 4, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { b: Math.round(num(s.b, 4, 1, 6)), checked: s.checked === true };
};

const NX = (n: number) => 40 + n * 13;
const BASE = 230,
  UY = 60;
const BX0 = 120,
  BX1 = 400,
  BY = 285;
const bx = (b: number) => BX0 + ((b - 1) / 5) * (BX1 - BX0);

/** Puntos (n, aₙ) para n = 1…30 sobre el eje y, opcionalmente, una recta horizontal de referencia. */
function Dots({ f, color, line, lineColor = C.secant }: { f: (n: number) => number; color: string; line?: number; lineColor?: string }) {
  return (
    <g pointerEvents="none">
      <line x1={30} x2={450} y1={BASE} y2={BASE} stroke={C.ink} />
      {[1, 2, 3].map((v) => (
        <text key={v} x={26} y={BASE - v * UY + 4} textAnchor="end" fontSize={10} fill={C.muted}>
          {v}
        </text>
      ))}
      {line !== undefined && (
        <>
          <line x1={30} x2={450} y1={BASE - line * UY} y2={BASE - line * UY} stroke={lineColor} strokeDasharray="6 4" />
          <text x={452} y={BASE - line * UY + 4} fontSize={11} fontWeight={700} fill={lineColor}>
            {es(line)}
          </text>
        </>
      )}
      {Array.from({ length: 30 }, (_, i) => i + 1).map((n) => {
        const y = BASE - f(n) * UY;
        return y > 6 && y < BASE + 30 ? <circle key={n} cx={NX(n)} cy={y} r={3.6} fill={color} /> : null;
      })}
    </g>
  );
}

export default function S38CalculoLimites() {
  const [state, setState] = useNotebookState("n1b-38", INITIAL, validate);
  const result = state.checked ? checkLimiteB(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Los límites básicos",
      beats: 3,
      tutor: {
        say: ["1/n → 0; nᵏ → +∞ si k > 0; y rⁿ → 0 si |r| < 1. Con estas piezas se calculan casi todos los demás."],
        doubts: [{ id: "constante", label: "¿Y una constante?", message: "El límite de una sucesión constante es esa constante." }],
      },
    },
    {
      title: "Cociente de polinomios en n",
      beats: 3,
      tutor: {
        say: ["Se divide arriba y abajo entre la mayor potencia de n del denominador: los términos con 1/n desaparecen."],
        doubts: [{ id: "indeterminacion", label: "¿Por qué no vale ∞/∞?", message: "∞/∞ no dice nada: depende de quién crece más deprisa. Por eso se divide." }],
      },
    },
    {
      title: "La regla de los grados",
      beats: 3,
      tutor: {
        say: ["Si el grado de arriba es mayor, el límite es ±∞; si es igual, el cociente de coeficientes principales; si es menor, 0."],
        doubts: [{ id: "signo", label: "¿+∞ o −∞?", message: "Lo decide el signo del cociente de los coeficientes principales." }],
      },
    },
    {
      title: "Reto: límite 1,5",
      done: solved,
      tutor: {
        say: ["Los puntos son aₙ = (3n² + n)/(b·n² + 4). Mueve b hasta que se amontonen sobre la recta 1,5."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Mismo grado arriba y abajo: el límite es 3/b." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-38" title="Cálculo de límites de sucesiones" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · piezas">Los límites básicos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\lim \tfrac{1}{n} = 0" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\lim n^2 = +\infty" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\lim \left(\tfrac{1}{2}\right)^n = 0" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Sucesiones básicas">
                    <Dots f={[(n: number) => 1 / n, (n: number) => (n * n) / 30, (n: number) => 0.5 ** n * 3][Math.min(beat, 2)]!} color={C.curve} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · dividir">Cociente de polinomios en n</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">lim (4n + 1)/(2n + 5)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="= \lim \dfrac{4 + \tfrac{1}{n}}{2 + \tfrac{5}{n}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>1/n → 0 y 5/n → 0.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="= \dfrac{4}{2} = 2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Términos de (4n + 1)/(2n + 5) acercándose a 2">
                    <Dots f={(n) => (4 * n + 1) / (2 * n + 5)} color={C.curve} line={beat >= 2 ? 2 : undefined} lineColor={C.tangent} />
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · grados">La regla de los grados</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\lim \dfrac{5n^2 + 1}{2n^2 - 3} = \dfrac{5}{2} = 2{,}5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\lim \dfrac{n + 7}{n^2} = 0" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="\lim \dfrac{n^3}{n^2 + 1} = +\infty" />
                    <Note tone="green">Mismo grado: cociente de coeficientes. Menor arriba: 0. Mayor arriba: ∞.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tres cocientes de polinomios">
                    <Dots
                      f={[(n: number) => (5 * n * n + 1) / (2 * n * n - 3), (n: number) => (n + 7) / (n * n), (n: number) => (n ** 3 / (n * n + 1)) / 8][Math.min(beat, 2)]!}
                      color={[C.curve, C.point, C.secant][Math.min(beat, 2)]!}
                      line={beat === 0 ? 2.5 : undefined}
                      lineColor={C.tangent}
                    />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Límite 1,5</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  aₙ = (3n² + n)/(b·n² + 4). Mueve <strong>b</strong> hasta que los puntos se amontonen sobre la recta <strong>1,5</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: elegir b para que el límite sea 1,5" data-notebook-interactive="true">
                  <Dots f={(n) => a38(state.b, n)} color={ink} line={1.5} />
                  <g pointerEvents="none">
                    <line x1={BX0 - 10} x2={BX1 + 10} y1={BY} y2={BY} stroke={C.ink} />
                    {[1, 2, 3, 4, 5, 6].map((v) => (
                      <text key={v} x={bx(v)} y={BY + 18} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {v}
                      </text>
                    ))}
                    <text x={BX0 - 24} y={BY + 5} textAnchor="end" fontSize={15} fontWeight={700} fill={ink}>
                      b
                    </text>
                  </g>
                  <DraggablePoint
                    x={bx(state.b)}
                    y={BY}
                    label="Valor de b"
                    color={ink}
                    step={(BX1 - BX0) / 5}
                    onMove={(mx) => setState(() => ({ b: Math.max(1, Math.min(6, Math.round(((mx - BX0) / (BX1 - BX0)) * 5) + 1)), checked: false }))}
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
