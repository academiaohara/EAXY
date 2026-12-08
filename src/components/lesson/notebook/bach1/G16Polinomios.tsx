"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkArea, polyMul, polyText } from "./algebra";

export { checkArea };

type State = { a: number; b: number; checked: boolean };
const INITIAL: State = { a: 1, b: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { a: Math.round(num(s.a, 1, 0, 5)), b: Math.round(num(s.b, 1, 0, 5)), checked: s.checked === true };
};

const X0 = 60,
  Y0 = 36,
  XL = 120,
  UL = 24;

/** Rectángulo (x + a) × (x + b) hecho de fichas: x², tiras x y unidades. */
function AreaModel({ a, b, color = C.point, labels = true }: { a: number; b: number; color?: string; labels?: boolean }) {
  const W = XL + a * UL;
  const H = XL + b * UL;
  return (
    <g pointerEvents="none">
      <rect x={X0} y={Y0} width={XL} height={XL} fill={`${C.curve}33`} stroke={C.curve} />
      {Array.from({ length: a }, (_, i) => (
        <rect key={`a${i}`} x={X0 + XL + i * UL} y={Y0} width={UL} height={XL} fill={`${C.tangent}33`} stroke={C.tangent} />
      ))}
      {Array.from({ length: b }, (_, j) => (
        <rect key={`b${j}`} x={X0} y={Y0 + XL + j * UL} width={XL} height={UL} fill={`${C.tangent}33`} stroke={C.tangent} />
      ))}
      {Array.from({ length: a * b }, (_, k) => (
        <rect key={`u${k}`} x={X0 + XL + (k % a) * UL} y={Y0 + XL + Math.floor(k / a) * UL} width={UL} height={UL} fill={`${C.secant}44`} stroke={C.secant} />
      ))}
      <rect x={X0} y={Y0} width={W} height={H} fill="none" stroke={color} strokeWidth={2.4} />
      {labels && (
        <>
          <text x={X0 + XL / 2} y={Y0 + XL / 2 + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={C.curve}>
            x²
          </text>
          <text x={X0 + W / 2} y={Y0 - 8} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
            {a ? `x + ${a}` : "x"}
          </text>
          <text x={X0 - 8} y={Y0 + H / 2} textAnchor="end" fontSize={14} fontWeight={700} fill={color}>
            {b ? `x + ${b}` : "x"}
          </text>
        </>
      )}
    </g>
  );
}

export default function G16Polinomios() {
  const [state, setState] = useNotebookState("n1b-16", INITIAL, validate);
  const result = state.checked ? checkArea(state.a, state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Polinomio, grado y valor numérico",
      beats: 3,
      tutor: {
        say: ["El grado es el mayor exponente de x. El valor numérico P(a) sale de sustituir x por a."],
        doubts: [{ id: "parentesis", label: "¿Por qué los paréntesis en P(−1)?", message: "Para que el signo se eleve con el número: (−1)² = 1, en cambio −1² = −1." }],
      },
    },
    {
      title: "Sumar y restar",
      beats: 3,
      tutor: {
        say: ["Se suman los coeficientes de los términos del mismo grado. Al restar, se cambia el signo de todo el sustraendo."],
        doubts: [{ id: "huecos", label: "¿Y si falta un grado?", message: "Ese coeficiente es 0. Conviene ordenarlos en columnas por grados." }],
      },
    },
    {
      title: "Multiplicar",
      beats: 3,
      tutor: {
        say: ["Cada término del primero multiplica a cada término del segundo, y después se agrupan los del mismo grado."],
        doubts: [{ id: "grado", label: "¿Qué grado tiene el producto?", message: "La suma de los grados de los factores." }],
      },
    },
    {
      title: "Reto: área x² + 5x + 6",
      done: solved,
      tutor: {
        say: ["Estira los lados del rectángulo (x + a) por (x + b) hasta que su área, con todas las fichas, sea x² + 5x + 6."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Las tiras x son a + b y las unidades, a · b." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-16" title="Polinomios y operaciones" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · vocabulario">Polinomio, grado y valor numérico</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">P(x) = 2x³ − x + 4</p>
                  <Reveal at={0} beat={beat}>
                    <p>Grado 3; coeficiente principal 2; término independiente 4. Falta el término en x².</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P(-1) = 2(-1)^3 - (-1) + 4 = -2 + 1 + 4 = 3" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">P(−1) = 3 quiere decir que la gráfica de P pasa por (−1, 3).</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coeficientes de P por grados">
                    {[
                      ["x³", 2],
                      ["x²", 0],
                      ["x", -1],
                      ["1", 4],
                    ].map(([g, k], i) => (
                      <g key={g as string}>
                        <rect x={60 + i * 95} y={110} width={80} height={70} rx={8} fill={k === 0 ? "#f3f3f3" : `${C.curve}18`} stroke={C.curve} />
                        <text x={100 + i * 95} y={154} textAnchor="middle" fontSize={24} fontWeight={700} fill={k === 0 ? "#aaa" : C.ink}>
                          {String(k).replace("-", "−")}
                        </text>
                        <text x={100 + i * 95} y={100} textAnchor="middle" fontSize={14} fill={C.muted}>
                          {g}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · por grados">Sumar y restar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">P = 3x³ − 4x² + x − 3 y Q = x³ + 2x² − 5</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="P + Q = 4x^3 - 2x^2 + x - 8" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="P - Q = 2x^3 - 6x^2 + x + 2" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En P − Q, el −5 de Q pasa a +5: −3 + 5 = 2.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Coeficientes en columnas por grados">
                    {[
                      ["P", [3, -4, 1, -3], C.curve],
                      ["Q", [1, 2, 0, -5], C.secant],
                      ["P − Q", [2, -6, 1, 2], C.point],
                    ].map(([n, ks, col], r) =>
                      r < 2 || beat >= 1 ? (
                        <g key={n as string}>
                          <text x={70} y={100 + r * 60} textAnchor="end" fontSize={15} fontWeight={700} fill={col as string}>
                            {n as string}
                          </text>
                          {(ks as number[]).map((k, i) => (
                            <text key={i} x={130 + i * 85} y={100 + r * 60} textAnchor="middle" fontSize={20} fill={col as string}>
                              {String(k).replace("-", "−")}
                            </text>
                          ))}
                        </g>
                      ) : null,
                    )}
                    <line x1={90} x2={420} y1={185} y2={185} stroke={C.ink} />
                    {["x³", "x²", "x", "1"].map((g, i) => (
                      <text key={g} x={130 + i * 85} y={60} textAnchor="middle" fontSize={13} fill={C.muted}>
                        {g}
                      </text>
                    ))}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · distributiva">Multiplicar</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x + 4)(x + 1) como un área:</p>
                  <Reveal at={0} beat={beat}>
                    <p>Un cuadrado x², 4 + 1 = 5 tiras de lado x y 4 · 1 = 4 unidades.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(x + 4)(x + 1) = x^2 + 5x + 4" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="(2x - 1)(x + 3) = 2x^2 + 6x - x - 3 = 2x^2 + 5x - 3" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Rectángulo de lados x + 4 y x + 1">
                    <AreaModel a={4} b={1} color={C.ink} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const { a, b } = state;
        const W = XL + a * UL;
        const H = XL + b * UL;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Área x² + 5x + 6</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra los bordes derecho e inferior del rectángulo (x + a)(x + b) hasta que su área sea <strong>x² + 5x + 6</strong>.
                </p>
                <p>Ahora: {polyText(polyMul([1, a], [1, b]))}</p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: rectángulo de área x² + 5x + 6" data-notebook-interactive="true">
                  <AreaModel a={a} b={b} color={ink} />
                  <DraggablePoint
                    x={X0 + W}
                    y={Y0 + H / 2}
                    label="Borde derecho"
                    color={ink}
                    step={UL}
                    onMove={(mx) => setState((s) => ({ ...s, a: Math.max(0, Math.min(5, Math.round((mx - X0 - XL) / UL))), checked: false }))}
                  />
                  <DraggablePoint
                    x={X0 + W / 2}
                    y={Y0 + H}
                    label="Borde inferior"
                    color={ink}
                    step={UL}
                    onMove={(_, my) => setState((s) => ({ ...s, b: Math.max(0, Math.min(5, Math.round((my - Y0 - XL) / UL))), checked: false }))}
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
