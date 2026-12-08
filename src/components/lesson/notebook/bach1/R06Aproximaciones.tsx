"use client";

import type { ReactNode } from "react";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { checkRedondeo, es } from "./reales";

export { checkRedondeo };

// Recta ampliada de 3,10 a 3,18 con marcas cada 0,005 (k = 0…16).
const BASE = 3.1,
  STEP = 0.005,
  N = 16,
  X0 = 50,
  X1 = 430,
  Y = 170;
const DX = (X1 - X0) / N;
const val = (k: number) => Math.round((BASE + k * STEP) * 1000) / 1000;
const px = (k: number) => X0 + k * DX;

type State = { lo: number; hi: number; checked: boolean };
const INITIAL: State = { lo: 4, hi: 12, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const lo = Math.round(num(s.lo, 4, 0, N - 1));
  return { lo, hi: Math.max(lo + 1, Math.round(num(s.hi, 12, 1, N))), checked: s.checked === true };
};

/** Recta ampliada con las centésimas en negrita. */
function Zoom({ children }: { children?: ReactNode }) {
  return (
    <g>
      <g pointerEvents="none">
        <line x1={X0 - 16} x2={X1 + 16} y1={Y} y2={Y} stroke={C.ink} strokeWidth={1.6} />
        {Array.from({ length: N + 1 }, (_, k) => {
          const major = k % 2 === 0;
          return (
            <g key={k}>
              <line x1={px(k)} x2={px(k)} y1={Y - (major ? 8 : 4)} y2={Y + (major ? 8 : 4)} stroke={C.ink} strokeWidth={major ? 1.6 : 1} />
              {major && (
                <text x={px(k)} y={Y + 26} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.ink}>
                  {es(val(k), 2)}
                </text>
              )}
            </g>
          );
        })}
      </g>
      {children}
    </g>
  );
}

export default function R06Aproximaciones() {
  const [state, setState] = useNotebookState("n1b-06", INITIAL, validate);
  const result = state.checked ? checkRedondeo(val(state.lo), val(state.hi)) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "Error absoluto",
      beats: 3,
      tutor: {
        say: ["El error absoluto es la distancia entre el valor real y la aproximación."],
        doubts: [{ id: "desconocido", label: "¿Y si no conozco el valor real?", message: "Entonces se da una cota: un número que seguro que el error no supera." }],
      },
    },
    {
      title: "Cota del error al redondear",
      beats: 3,
      tutor: {
        say: ["Al redondear, el error es como mucho media unidad del último orden que se escribe."],
        doubts: [{ id: "ceros", label: "¿417 y 417,00 son lo mismo?", message: "Como número sí; como aproximación no: 417,00 dice que se ha redondeado a centésimas." }],
      },
    },
    {
      title: "Error relativo",
      beats: 3,
      tutor: {
        say: ["El error relativo divide el error absoluto entre el valor: compara errores de medidas de distinto tamaño."],
        doubts: [{ id: "porcentaje", label: "¿Se da en %?", message: "A menudo sí: se multiplica por 100." }],
      },
    },
    {
      title: "Reto: lo que se redondea a 3,14",
      done: solved,
      tutor: {
        say: ["Arrastra los dos extremos hasta abarcar justo los números que, redondeados a centésimas, dan 3,14."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Media centésima a cada lado del 3,14." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-06" title="Aproximaciones y errores" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · error absoluto">Error absoluto</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">√2 = 1,41421… aproximado por 1,41.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="E_a = |1{,}41421\ldots - 1{,}41| \approx 0{,}0042" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Aproximado por 1,4, el error es mayor:</p>
                    <Formula tex="E_a \approx 0{,}0142" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Cuantas más cifras correctas, menor error.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Distancia entre raíz de 2 y sus aproximaciones">
                    <line x1={40} x2={440} y1={170} y2={170} stroke={C.ink} strokeWidth={1.6} />
                    {[
                      [1.4, "1,4", C.secant, 1],
                      [1.41, "1,41", C.point, 0],
                      [Math.SQRT2, "√2", C.tangent, -1],
                    ].map(([v, t, col, at]) =>
                      beat >= (at as number) ? (
                        <g key={t as string}>
                          <circle cx={40 + ((v as number) - 1.395) * 18000} cy={170} r={5} fill={col as string} />
                          <text x={40 + ((v as number) - 1.395) * 18000} y={t === "√2" ? 150 : 196} textAnchor="middle" fontSize={13} fontWeight={700} fill={col as string}>
                            {t}
                          </text>
                        </g>
                      ) : null,
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · media unidad">Cota del error al redondear</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Una medida redondeada a unidades: 417.</p>
                  <Reveal at={0} beat={beat}>
                    <p>El valor real está entre 416,5 y 417,5.</p>
                    <Formula tex="E_a \leq 0{,}5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si se escribe 417,00, se ha redondeado a centésimas:</p>
                    <Formula tex="E_a \leq 0{,}005" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">Los ceros finales de una aproximación también informan.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Franja de valores que se redondean a 417">
                    <line x1={40} x2={440} y1={170} y2={170} stroke={C.ink} strokeWidth={1.6} />
                    {[416, 417, 418].map((v, i) => (
                      <g key={v}>
                        <line x1={90 + i * 150} x2={90 + i * 150} y1={162} y2={178} stroke={C.ink} />
                        <text x={90 + i * 150} y={198} textAnchor="middle" fontSize={13} fill={C.ink}>
                          {v}
                        </text>
                      </g>
                    ))}
                    <rect x={165} y={160} width={150} height={20} fill={`${C.point}33`} stroke={C.point} />
                    <text x={165} y={150} textAnchor="middle" fontSize={12} fill={C.point}>
                      416,5
                    </text>
                    <text x={315} y={150} textAnchor="middle" fontSize={12} fill={C.point}>
                      417,5
                    </text>
                    {beat >= 1 && <rect x={238.5} y={155} width={3} height={30} fill={C.secant} />}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · comparar errores">Error relativo</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Dos medidas con error absoluto de 1 cm:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="\text{un lápiz de 15 cm: } E_r = \dfrac{1}{15} \approx 0{,}067" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="\text{un aula de 800 cm: } E_r = \dfrac{1}{800} \approx 0{,}0013" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El mismo error absoluto pesa mucho más en la medida pequeña: 6,7 % frente a 0,13 %.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Un centímetro de error en un lápiz y en un aula">
                    <rect x={40} y={90} width={60} height={20} rx={4} fill={`${C.secant}66`} />
                    <rect x={100} y={90} width={4} height={20} fill={C.secant} />
                    {beat >= 1 && (
                      <>
                        <rect x={40} y={190} width={400} height={20} rx={4} fill={`${C.curve}44`} />
                        <rect x={440} y={190} width={1} height={20} fill={C.secant} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Lo que se redondea a 3,14</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  La recta está ampliada: cada marca pequeña es media centésima. Arrastra los extremos hasta abarcar los números que, redondeados a centésimas, dan <strong>3,14</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: números que se redondean a 3,14" data-notebook-interactive="true">
                  <Zoom>
                    <rect x={px(state.lo)} y={Y - 12} width={px(state.hi) - px(state.lo)} height={24} fill={`${ink}33`} stroke={ink} pointerEvents="none" />
                    <text x={px(state.lo)} y={Y - 48} textAnchor="middle" fontSize={13} fontWeight={700} fill={ink} pointerEvents="none">
                      {es(val(state.lo), 3)}
                    </text>
                    <text x={px(state.hi)} y={Y - 48} textAnchor="middle" fontSize={13} fontWeight={700} fill={ink} pointerEvents="none">
                      {es(val(state.hi), 3)}
                    </text>
                    <DraggablePoint
                      x={px(state.lo)}
                      y={Y - 28}
                      label="Extremo izquierdo de la franja"
                      color={ink}
                      step={DX}
                      onMove={(mx) => setState((s) => ({ ...s, lo: Math.max(0, Math.min(s.hi - 1, Math.round((mx - X0) / DX))), checked: false }))}
                    />
                    <DraggablePoint
                      x={px(state.hi)}
                      y={Y - 28}
                      label="Extremo derecho de la franja"
                      color={ink}
                      step={DX}
                      onMove={(mx) => setState((s) => ({ ...s, hi: Math.min(N, Math.max(s.lo + 1, Math.round((mx - X0) / DX))), checked: false }))}
                    />
                  </Zoom>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
