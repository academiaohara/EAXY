"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { Tap, toggle } from "../eso4a/probabilidad-dibujo";
import { checkDistancia, es } from "./reales";

export { checkDistancia };

const MIN = -6,
  MAX = 8,
  X0 = 40,
  STEP = 28,
  Y = 170;
const px = (v: number) => X0 + (v - MIN) * STEP;

type State = { marks: number[]; checked: boolean };
const INITIAL: State = { marks: [], checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const marks = Array.isArray(s.marks) ? s.marks.filter((v): v is number => Number.isInteger(v) && v >= MIN && v <= MAX) : [];
  return { marks: [...new Set(marks)], checked: s.checked === true };
};

/** Recta de −6 a 8 con un tramo resaltado entre `from` y `to`. */
function Line({ from, to, label, color = C.point }: { from?: number; to?: number; label?: string; color?: string }) {
  return (
    <g pointerEvents="none">
      <line x1={X0 - 16} x2={px(MAX) + 16} y1={Y} y2={Y} stroke={C.ink} strokeWidth={1.6} />
      {Array.from({ length: MAX - MIN + 1 }, (_, k) => MIN + k).map((v) => (
        <g key={v}>
          <line x1={px(v)} x2={px(v)} y1={Y - 5} y2={Y + 5} stroke={C.ink} />
          <text x={px(v)} y={Y + 22} textAnchor="middle" fontSize={11} fill={v === 0 ? C.ink : C.muted} fontWeight={v === 0 ? 700 : 400}>
            {es(v)}
          </text>
        </g>
      ))}
      {from !== undefined && to !== undefined && (
        <>
          <line x1={px(from)} x2={px(to)} y1={Y - 30} y2={Y - 30} stroke={color} strokeWidth={4} />
          <line x1={px(from)} x2={px(from)} y1={Y - 38} y2={Y - 22} stroke={color} strokeWidth={2} />
          <line x1={px(to)} x2={px(to)} y1={Y - 38} y2={Y - 22} stroke={color} strokeWidth={2} />
          {label && (
            <text x={(px(from) + px(to)) / 2} y={Y - 42} textAnchor="middle" fontSize={14} fontWeight={700} fill={color}>
              {label}
            </text>
          )}
        </>
      )}
    </g>
  );
}

export default function R03ValorAbsoluto() {
  const [state, setState] = useNotebookState("n1b-03", INITIAL, validate);
  const result = state.checked ? checkDistancia(state.marks) : null;
  const solved = result?.ok === true;

  const pages: NotebookPage[] = [
    {
      title: "La distancia al cero",
      beats: 3,
      tutor: {
        say: ["El valor absoluto de un número es su distancia al 0: nunca es negativo."],
        doubts: [{ id: "signo", label: "¿|−x| es negativo?", message: "No: si x = −3, −x = 3 y |−x| = 3. El valor absoluto siempre da 0 o positivo." }],
      },
    },
    {
      title: "Definición por casos y propiedades",
      beats: 3,
      tutor: {
        say: ["Si x es positivo o cero, |x| = x; si es negativo, |x| = −x, que ya es positivo."],
        doubts: [{ id: "triangular", label: "¿Por qué |a + b| ≤ |a| + |b|?", message: "Si a y b tienen signos distintos, al sumarlos se compensan y el resultado se acerca al 0." }],
      },
    },
    {
      title: "Distancia entre dos números",
      beats: 3,
      tutor: {
        say: ["La distancia entre a y b es |b − a|: da lo mismo restar en un orden que en el otro."],
        doubts: [{ id: "orden", label: "¿|a − b| o |b − a|?", message: "Son iguales: un número y su opuesto tienen el mismo valor absoluto." }],
      },
    },
    {
      title: "Reto: |x − 2| = 3",
      done: solved,
      tutor: {
        say: ["Toca en la recta todos los números que están a distancia 3 del 2."],
        doubts: [{ id: "pista", label: "Dame una pista", message: "Desde el 2, tres pasos hacia un lado y tres hacia el otro." }],
      },
    },
  ];

  return (
    <Notebook lessonId="n1b-03" title="Valor absoluto y distancia" level="1.º de Bachillerato" pages={pages} onReset={() => setState(INITIAL)}>
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · valor absoluto">La distancia al cero</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">−5 y 5 están a la misma distancia del 0.</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="|-5| = 5 \qquad |5| = 5" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="|-7| + |3| - |-2| = 7 + 3 - 2 = 8" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">El valor absoluto se queda con el tamaño y olvida el signo.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="−5 y 5 a la misma distancia del cero">
                    <Line from={-5} to={0} label="5" color={C.secant} />
                    {beat >= 0 && (
                      <g pointerEvents="none">
                        <line x1={px(0)} x2={px(5)} y1={Y - 60} y2={Y - 60} stroke={C.tangent} strokeWidth={4} />
                        <text x={(px(0) + px(5)) / 2} y={Y - 72} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.tangent}>
                          5
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · por casos">Definición por casos y propiedades</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="|x| = \begin{cases} x & \text{si } x \geq 0 \\ -x & \text{si } x < 0 \end{cases}" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="|a \cdot b| = |a| \cdot |b|" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="|a + b| \leq |a| + |b|" />
                    <Note tone="green">Con a = 4 y b = −6: |−2| = 2 y 4 + 6 = 10.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Suma de 4 y −6 en la recta">
                    <Line />
                    {beat >= 2 && (
                      <g pointerEvents="none">
                        <line x1={px(0)} x2={px(4)} y1={Y - 30} y2={Y - 30} stroke={C.curve} strokeWidth={4} />
                        <line x1={px(4)} x2={px(-2)} y1={Y - 50} y2={Y - 50} stroke={C.secant} strokeWidth={4} />
                        <circle cx={px(-2)} cy={Y} r={6} fill={C.point} />
                        <text x={px(2)} y={Y - 36} textAnchor="middle" fontSize={12} fill={C.curve}>
                          +4
                        </text>
                        <text x={px(1)} y={Y - 56} textAnchor="middle" fontSize={12} fill={C.secant}>
                          −6
                        </text>
                      </g>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );

        if (page === 2)
          return (
            <>
              <PageHeading eyebrow="Explicar · distancia">Distancia entre dos números</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">Distancia entre −4 y 3:</p>
                  <Reveal at={0} beat={beat}>
                    <Formula tex="d(-4, 3) = |3 - (-4)| = 7" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Formula tex="d(3, -4) = |-4 - 3| = |-7| = 7" />
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="blue">Por eso |x − a| se lee «distancia de x a a».</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Distancia entre −4 y 3">
                    <Line from={-4} to={3} label={beat >= 0 ? "7" : undefined} />
                  </svg>
                </div>
              </div>
            </>
          );

        const ink = solved ? C.tangent : C.point;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">|x − 2| = 3</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">
                  Toca en la recta <strong>todos</strong> los números que están a <strong>distancia 3 del 2</strong>.
                </p>
                <div className="nb-controls" data-notebook-interactive="true">
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="group" aria-label="Reto: números a distancia 3 del 2" data-notebook-interactive="true">
                  <Line />
                  <circle cx={px(2)} cy={Y} r={5} fill={C.ink} pointerEvents="none" />
                  {Array.from({ length: MAX - MIN + 1 }, (_, k) => MIN + k).map((v) => {
                    const on = state.marks.includes(v);
                    return (
                      <Tap key={v} label={`Número ${es(v)}`} pressed={on} onTap={() => setState((s) => ({ marks: toggle(s.marks, v), checked: false }))}>
                        <rect x={px(v) - 13} y={Y - 26} width={26} height={60} fill="transparent" />
                        {on && <circle cx={px(v)} cy={Y} r={9} fill={`${ink}55`} stroke={ink} strokeWidth={2.4} />}
                      </Tap>
                    );
                  })}
                  {state.marks.map((v) => (
                    <g key={v} pointerEvents="none">
                      <line x1={px(2)} x2={px(v)} y1={Y - 40} y2={Y - 40} stroke={ink} strokeWidth={2} strokeDasharray="5 3" />
                      <text x={(px(2) + px(v)) / 2} y={Y - 48} textAnchor="middle" fontSize={12} fontWeight={700} fill={ink}>
                        {es(Math.abs(v - 2))}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
