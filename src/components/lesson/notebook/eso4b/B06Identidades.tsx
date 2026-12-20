"use client";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkCuadrado } from "./polinomios";

import { hsub } from "../svg-sub";
export { checkCuadrado };

type State = { b: number; checked: boolean };
const INITIAL: State = { b: 1, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { b: Math.round(num(s.b, 1, 0, 6)), checked: s.checked === true };
};

const X = 140; // lo que mide x en el dibujo
const U = 20; // lo que mide 1

/**
 * Cuadrado de lado x + b hecho con fichas: x² (azul), 2b tiras x · 1 (moradas)
 * y b² cuadraditos (verdes). Esquina superior izquierda en (x0, y0).
 */
function SquareTiles({ b, x0 = 40, y0 = 30, labels = true }: { b: number; x0?: number; y0?: number; labels?: boolean }) {
  const side = X + b * U;
  return (
    <g pointerEvents="none">
      <rect x={x0} y={y0} width={X} height={X} fill={`${C.curve}33`} stroke={C.curve} strokeWidth={2} />
      {labels && (
        <text x={x0 + X / 2} y={y0 + X / 2 + 7} textAnchor="middle" fontSize={20} fontFamily="Georgia, serif" fill={C.curve}>
          {hsub("x²")}
        </text>
      )}
      {Array.from({ length: b }, (_, k) => (
        <g key={k}>
          <rect x={x0 + X + k * U} y={y0} width={U} height={X} fill={`${C.point}33`} stroke={C.point} />
          <rect x={x0} y={y0 + X + k * U} width={X} height={U} fill={`${C.point}33`} stroke={C.point} />
          {Array.from({ length: b }, (_, j) => (
            <rect key={j} x={x0 + X + k * U} y={y0 + X + j * U} width={U} height={U} fill={`${C.tangent}44`} stroke={C.tangent} />
          ))}
        </g>
      ))}
      {labels && (
        <>
          <line x1={x0} x2={x0 + X} y1={y0 - 10} y2={y0 - 10} stroke={C.curve} />
          <text x={x0 + X / 2} y={y0 - 16} textAnchor="middle" fontSize={14} fill={C.curve}>
            x
          </text>
          {b > 0 && (
            <>
              <line x1={x0 + X} x2={x0 + side} y1={y0 - 10} y2={y0 - 10} stroke={C.point} />
              <text x={x0 + X + (b * U) / 2} y={y0 - 16} textAnchor="middle" fontSize={14} fill={C.point}>
                {b}
              </text>
            </>
          )}
        </>
      )}
    </g>
  );
}

export default function B06Identidades() {
  const [state, setState] = useNotebookState("n4b-06", INITIAL, validate);
  const result = state.checked ? checkCuadrado(state.b) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Cuadrado de una suma",
      beats: 3,
      tutor: {
        say: ["(a + b)² no es a² + b²: faltan los dos rectángulos a · b del medio."],
        doubts: [{ id: "por-que", label: "¿Por qué dos veces ab?", message: "Al cuadrado de lado a + b le caben un a², un b² y dos rectángulos de a por b." }],
      },
    },
    {
      title: "Cuadrado de una diferencia",
      beats: 3,
      tutor: {
        say: ["(a − b)² = a² − 2ab + b². El último término siempre es positivo."],
        doubts: [{ id: "signo", label: "¿Por qué +b²?", message: "Porque (−b)² = b²: al quitar dos tiras se quita dos veces el cuadradito de la esquina, y hay que devolver uno." }],
      },
    },
    {
      title: "Suma por diferencia",
      beats: 3,
      tutor: {
        say: ["(a + b)(a − b) = a² − b²: los términos cruzados se anulan."],
        doubts: [{ id: "factorizar", label: "¿Sirve para factorizar?", message: "Sí, al revés: x² − 25 = (x + 5)(x − 5)." }],
      },
    },
    {
      title: "Reto: el cuadrado de x² + 6x + 9",
      done: solved,
      tutor: {
        say: ["Arrastra el lado del cuadrado hasta que sus fichas formen x² + 6x + 9."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Cuenta las tiras moradas: tienen que ser 6. Y los cuadraditos, 9." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n4b-06" title="Identidades notables" level="4.º de ESO B" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar; (a + b)²">Cuadrado de una suma</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Un cuadrado de lado x + 2.</p>
                  <Reveal at={0} beat={beat}>
                    <p>Dentro caben un cuadrado x² y un cuadradito de lado 2 (2² = 4).</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Y dos rectángulos de x por 2: 2 · 2x = 4x.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="(x + 2)^2 = x^2 + 4x + 4" />
                    <Formula tex="(a + b)^2 = a^2 + 2ab + b^2" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de lado x + 2 hecho con fichas">
                    <SquareTiles b={2} />
                    {beat >= 1 && (
                      <text x={300} y={140} fontSize={16} fill={C.point}>
                        2 tiras · 2 = 4x
                      </text>
                    )}
                    {beat >= 0 && (
                      <text x={300} y={225} fontSize={16} fill={C.tangent}>
                        {hsub("2² = 4")}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; (a − b)²">Cuadrado de una diferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x − 7)²</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="(x - 7)^2 = x^2 - 2 \cdot 7 \cdot x + 7^2" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(x - 7)^2 = x^2 - 14x + 49" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="red">Error frecuente: terminar en −49. (−7)² = +49.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Cuadrado de una diferencia: al quitar dos tiras se devuelve un cuadradito">
                    <rect x={60} y={40} width={220} height={220} fill={`${C.curve}22`} stroke={C.curve} strokeWidth={2} />
                    <rect x={60} y={40} width={150} height={150} fill={`${C.tangent}22`} stroke={C.tangent} strokeWidth={2} />
                    <text x={135} y={122} textAnchor="middle" fontSize={18} fontFamily="Georgia, serif" fill={C.tangent}>
                      {hsub("(x − 7)²")}
                    </text>
                    {beat >= 0 && (
                      <>
                        <rect x={210} y={40} width={70} height={220} fill={`${C.derivative}22`} stroke={C.derivative} strokeDasharray="5 4" />
                        <rect x={60} y={190} width={220} height={70} fill={`${C.derivative}22`} stroke={C.derivative} strokeDasharray="5 4" />
                      </>
                    )}
                    {beat >= 1 && (
                      <text x={245} y={232} textAnchor="middle" fontSize={15} fontWeight={700} fill={C.point}>
                        +49
                      </text>
                    )}
                    <text x={170} y={30} textAnchor="middle" fontSize={14} fill={C.curve}>
                      x
                    </text>
                    <text x={245} y={30} textAnchor="middle" fontSize={14} fill={C.derivative}>
                      7
                    </text>
                    {beat >= 0 && (
                      <text x={300} y={150} fontSize={14} fill={C.derivative}>
                        se quitan dos tiras 7 · x
                      </text>
                    )}
                    {beat >= 1 && (
                      <text x={300} y={232} fontSize={14} fill={C.point}>
                        la esquina se quitó dos veces
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; (a + b)(a − b)">Suma por diferencia</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">(x + 5)(x − 5)</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="x^2 - 5x + 5x - 25" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="(x + 5)(x - 5) = x^2 - 25" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Se usa para simplificar: (x + 5)² − (x − 3)² = 16x + 16.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los términos cruzados se anulan">
                    <text x={240} y={120} textAnchor="middle" fontSize={26} fontFamily="Georgia, serif" fill={C.ink}>
                      {hsub("x² ")}<tspan fill={C.secant} textDecoration={beat >= 1 ? "line-through" : undefined}>− 5x</tspan>{" "}
                      <tspan fill={C.secant} textDecoration={beat >= 1 ? "line-through" : undefined}>+ 5x</tspan> − 25
                    </text>
                    {beat >= 1 && (
                      <text x={240} y={190} textAnchor="middle" fontSize={26} fontFamily="Georgia, serif" fill={C.tangent}>
                        {hsub("x² − 25")}
                      </text>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        const side = X + state.b * U;
        return (
          <>
            <PageHeading eyebrow="Tu construcción; sin respuestas escritas">El cuadrado de x² + 6x + 9</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Arrastra la esquina del cuadrado para cambiar su lado x + b hasta que sus fichas formen <strong>x² + 6x + 9</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: cuadrado de fichas de lado x + b" data-notebook-interactive="true">
                  <SquareTiles b={state.b} />
                  <DraggablePoint
                    x={40 + side}
                    y={30 + side}
                    label="Esquina del cuadrado"
                    color={ink}
                    step={U}
                    onMove={(mx, my) => {
                      const b = Math.round(((mx - 40 - X) / U + (my - 30 - X) / U) / 2);
                      setState(() => ({ b: Math.max(0, Math.min(6, b)), checked: false }));
                    }}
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
