"use client";

import type { ReactNode } from "react";

import { Notebook, Reveal, type NotebookPage, CheckButton } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { decimalNumber } from "../format";

/** Física y Química 2.º ESO · 01 La actividad científica · 4. Tablas, gráficas y proporcionalidad. */

/** Medidas del muelle: masa (g) y alargamiento (cm), con el pequeño error de toda medida. */
export const DATA: [number, number][] = [
  [100, 2.1],
  [200, 3.9],
  [300, 6.1],
  [400, 7.9],
];
const X = (g: number) => 60 + g * 0.85;
const Y = (cm: number) => 270 - cm * 24;
const ENDG = 450;

type State = { end: number; checked: boolean };
const INITIAL: State = { end: 5, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const e = typeof s.end === "number" && Number.isFinite(s.end) ? Math.max(0, Math.min(10, Math.round(s.end * 5) / 5)) : 5;
  return { end: e, checked: s.checked === true };
};

/** `end` es el alargamiento de la recta en 450 g; la buena pasa por 2 cm cada 100 g (9 cm en 450 g). */
export function checkFit(end: number) {
  const perHundred = (end / ENDG) * 100;
  const k = decimalNumber(perHundred, 1).plain;
  if (Math.abs(perHundred - 2) <= 0.1)
    return { ok: true, message: `Conseguido: unos ${k} cm cada 100 g. Con 350 g, el muelle se alargará unos 7 cm.` };
  return {
    ok: false,
    message: perHundred > 2 ? `Tu recta sube ${k} cm cada 100 g: pasa por encima de los puntos.` : `Tu recta sube ${k} cm cada 100 g: pasa por debajo de los puntos.`,
  };
}

function Axes({ children }: { children?: ReactNode }) {
  return (
    <>
      <line x1={X(0)} x2={X(ENDG) + 10} y1={Y(0)} y2={Y(0)} stroke={C.ink} strokeWidth={1.6} />
      <line x1={X(0)} x2={X(0)} y1={Y(0)} y2={Y(10)} stroke={C.ink} strokeWidth={1.6} />
      {[100, 200, 300, 400].map((g) => (
        <g key={g}>
          <line x1={X(g)} x2={X(g)} y1={Y(0) - 4} y2={Y(0) + 4} stroke={C.ink} />
          <text x={X(g)} y={Y(0) + 20} textAnchor="middle" fontSize={12} fill={C.muted}>
            {g}
          </text>
        </g>
      ))}
      {[2, 4, 6, 8, 10].map((c) => (
        <g key={c}>
          <line x1={X(0) - 4} x2={X(0) + 4} y1={Y(c)} y2={Y(c)} stroke={C.ink} />
          <text x={X(0) - 8} y={Y(c) + 4} textAnchor="end" fontSize={12} fill={C.muted}>
            {c}
          </text>
        </g>
      ))}
      <text x={X(ENDG)} y={Y(0) + 38} textAnchor="end" fontSize={13} fill={C.muted}>
        masa (g)
      </text>
      <text x={X(0) + 6} y={Y(10) - 6} fontSize={13} fill={C.muted}>
        alargamiento (cm)
      </text>
      {children}
    </>
  );
}

export default function L04Graficas() {
  const [state, setState] = useNotebookState("fq2-04", INITIAL, validate);
  const result = state.checked ? checkFit(state.end) : null;

  const pages: NotebookPage[] = [
    {
      title: "De la tabla a la gráfica",
      beats: 3,
      tutor: {
        say: ["Los datos se ordenan en una tabla y luego se dibujan: cada fila de la tabla es un punto."],
        doubts: [{ id: "ejes", label: "¿Qué va en cada eje?", message: "En el horizontal, lo que cambias (la masa); en el vertical, lo que mides (el alargamiento). Cada eje con su unidad." }],
      },
    },
    {
      title: "Proporcionalidad directa",
      beats: 2,
      tutor: {
        say: ["Si al doblar una magnitud se dobla la otra, son directamente proporcionales."],
        doubts: [{ id: "unir", label: "¿Se unen los puntos?", message: "No uno a uno: se traza la recta que mejor pasa entre ellos, porque cada medida tiene un pequeño error." }],
      },
    },
    {
      title: "¿Es proporcional?",
      beats: 2,
      tutor: {
        say: ["La gráfica lo dice de un vistazo: una recta que pasa por el origen."],
        doubts: [{ id: "recta", label: "¿Y una recta que no pasa por el origen?", message: "Las magnitudes están relacionadas, pero no son proporcionales: al doblar una, la otra no se dobla." }],
      },
    },
    {
      title: "Ajusta la recta",
      done: result?.ok === true,
      tutor: {
        say: ["Mueve el extremo de la recta hasta que pase lo más cerca posible de todos los puntos."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Deja la mitad de los puntos un poco por encima y la otra mitad un poco por debajo." }],
      },
    },
  ];

  return (
    <Notebook lessonId="fq2-04" title="Tablas, gráficas y proporcionalidad" level="Física y Química; 2.º ESO" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0) {
          const shown = beat === 0 ? 0 : beat === 1 ? 2 : 4;
          const [mass, extension] = DATA[Math.max(0, shown - 1)];
          const stretch = extension * 6;
          return (
            <>
              <PageHeading eyebrow="Explicar; ordenar los datos">De la tabla a la gráfica</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Se cuelgan masas de un muelle y se mide cuánto se alarga. Una columna por magnitud, con su unidad.</p>
                    <table className="nb-table">
                      <thead>
                        <tr>
                          <th>masa (g)</th>
                          <th>alargamiento (cm)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {DATA.map(([g, c]) => (
                          <tr key={g} style={g === mass ? { backgroundColor: `${C.secant}18` } : undefined}>
                            <td>{g}</td>
                            <td>{decimalNumber(c, 1).plain}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Cada fila se convierte en un punto: la masa en el eje horizontal y el alargamiento en el vertical.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Los puntos casi forman una recta: no están perfectamente alineados porque toda medida tiene un error.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label={`Muelle con ${mass} g y alargamiento de ${decimalNumber(extension, 1).plain} cm. Gráfica de las medidas.`}>
                    <Axes>
                      <g transform="translate(122 42)">
                        <rect x={-28} y={-4} width={56} height={8} rx={2} fill={C.ink} />
                        <path
                          d={`M0 4 V10 ${Array.from({ length: 13 }, (_, i) => `L${i % 2 ? 10 : -10} ${10 + i * (32 + stretch) / 12}`).join(" ")} l10 4 v6`}
                          fill="none" stroke={C.ink} strokeWidth={2} strokeLinejoin="round"
                        />
                        <rect x={-28} y={52 + stretch} width={56} height={24} rx={4} fill="#fffef7" stroke={C.secant} strokeWidth={2} />
                        <text y={68 + stretch} textAnchor="middle" fill={C.secant} fontSize={14}>{mass} g</text>
                        <path d={`M17 52 H45 M38 52 v${stretch} M30 ${52 + stretch} H45`} fill="none" stroke={C.secant} strokeWidth={1.6} />
                        <text x={51} y={56 + stretch / 2} fontSize={14} fill={C.secant}>{decimalNumber(extension, 1).plain} cm</text>
                      </g>
                      {shown > 0 && (
                        <path
                          d={`M${X(0)} ${Y(extension)} ${Y(extension) < 124 + stretch ? `H84 M230 ${Y(extension)}` : ""} H${X(mass)} V${Y(0)}`}
                          fill="none" stroke={C.secant} strokeDasharray="4 4" strokeWidth={1.5}
                        />
                      )}
                      {DATA.slice(0, shown).map(([g, c]) => (
                        <circle key={g} cx={X(g)} cy={Y(c)} r={6} fill={g === mass ? C.secant : C.curve} />
                      ))}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar; el cociente constante">Proporcionalidad directa</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Con el doble de masa, el doble de alargamiento: el cociente es siempre el mismo, unos 2 cm por cada 100 g.</p>
                    <Formula tex="\dfrac{2\ \text{cm}}{100\ \text{g}} = \dfrac{4\ \text{cm}}{200\ \text{g}} = \dfrac{6\ \text{cm}}{300\ \text{g}}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Ese cociente es la <strong>constante de proporcionalidad</strong>: la pendiente de una recta que pasa por el origen.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Recta por el origen entre los puntos">
                    <Axes>
                      {beat >= 1 && <line x1={X(0)} y1={Y(0)} x2={X(ENDG)} y2={Y(9)} stroke={C.secant} strokeWidth={2.6} />}
                      {DATA.map(([g, c]) => (
                        <circle key={g} cx={X(g)} cy={Y(c)} r={6} fill={C.curve} />
                      ))}
                    </Axes>
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar; mirar la gráfica">¿Es proporcional?</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>El precio de las naranjas y su peso: recta que sale del origen. Sí es proporcional.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>La factura de un móvil con cuota fija: es una recta, pero empieza en la cuota. No es proporcional: el doble de minutos no cuesta el doble.</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Una recta por el origen y otra que no pasa por él">
                    <line x1={60} x2={440} y1={270} y2={270} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={60} x2={60} y1={270} y2={30} stroke={C.ink} strokeWidth={1.6} />
                    <line x1={60} y1={270} x2={420} y2={60} stroke={C.tangent} strokeWidth={2.6} />
                    <text x={410} y={52} textAnchor="end" fontSize={14} fill={C.tangent}>
                      proporcional
                    </text>
                    {beat >= 1 && (
                      <>
                        <line x1={60} y1={190} x2={420} y2={110} stroke={C.derivative} strokeWidth={2.6} />
                        <circle cx={60} cy={190} r={6} fill={C.derivative} />
                        <text x={420} y={134} textAnchor="end" fontSize={14} fill={C.derivative}>
                          no proporcional
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Construye y comprueba; sin respuestas escritas">Ajusta la recta</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Traza la recta por el origen que mejor representa las medidas del muelle.</p>
                <p className="nb-caption">Arrastra el punto morado del final de la recta hacia arriba o hacia abajo.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <CheckButton onClick={() => setState((s) => ({ ...s, checked: true }))} />
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ajustar una recta a las medidas del muelle">
                  <Axes>
                    <line x1={X(0)} y1={Y(0)} x2={X(ENDG)} y2={Y(state.end)} stroke={solved ? C.tangent : C.secant} strokeWidth={2.6} />
                    {DATA.map(([g, c]) => (
                      <circle key={g} cx={X(g)} cy={Y(c)} r={6} fill={C.curve} />
                    ))}
                    {solved && (
                      <>
                        <line x1={X(350)} x2={X(350)} y1={Y(0)} y2={Y(7)} stroke={C.tangent} strokeDasharray="4 4" />
                        <line x1={X(0)} x2={X(350)} y1={Y(7)} y2={Y(7)} stroke={C.tangent} strokeDasharray="4 4" />
                      </>
                    )}
                    <DraggablePoint
                      x={X(ENDG)}
                      y={Y(state.end)}
                      label={`Final de la recta a ${decimalNumber(state.end, 1).plain} cm`}
                      color={solved ? C.tangent : C.point}
                      step={24 / 5}
                      onMove={(_, my) => {
                        const e = Math.max(0, Math.min(10, Math.round(((270 - my) / 24) * 5) / 5));
                        setState((s) => (s.end === e ? s : { end: e, checked: false }));
                      }}
                    />
                  </Axes>
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
