"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Scale, tiltFor, type Eq } from "./balanza";

/** Reto: 2x + 5 = 17. */
const RETO: Eq = { l: { x: 2, u: 5 }, r: { x: 0, u: 17 } };

type State = { x: number; checked: boolean };
const INITIAL: State = { x: 2, checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  return { x: Math.round(num(s.x, 2, 0, 10)), checked: s.checked === true };
};

export function checkBox(x: number) {
  const l = 2 * x + 5;
  if (l === 17) return { ok: true, message: "Conseguido: x = 6. Comprobación: 2 · 6 + 5 = 17." };
  return { ok: false, message: `Con x = ${x}, el plato izquierdo pesa 2 · ${x} + 5 = ${l}: ${l < 17 ? "menos" : "más"} que 17.` };
}

export default function N39Ecuaciones() {
  const [state, setState] = useNotebookState("n1e-39", INITIAL, validate);
  const result = state.checked ? checkBox(state.x) : null;

  const pages: NotebookPage[] = [
    {
      title: "Ecuación o identidad",
      beats: 2,
      tutor: {
        say: ["Una ecuación solo se cumple para algunos valores de la letra. Una identidad, para todos."],
        doubts: [
          {
            id: "resolver",
            label: "¿Las identidades se resuelven?",
            message: "No: no hay nada que buscar, se cumplen siempre.",
          },
        ],
      },
    },
    {
      title: "Las piezas de una ecuación",
      beats: 3,
      tutor: {
        say: ["Una ecuación tiene dos miembros separados por el igual. La letra es la incógnita."],
        doubts: [
          {
            id: "grado",
            label: "¿Qué es «de primer grado»?",
            message: "Que la incógnita aparece sin exponente: x, no x².",
          },
        ],
      },
    },
    {
      title: "La solución",
      beats: 3,
      tutor: {
        say: ["La solución es el valor que equilibra la balanza: los dos miembros valen lo mismo."],
        doubts: [
          {
            id: "comprobar",
            label: "¿Cómo compruebo una solución?",
            message: "Sustituye la letra en cada miembro y calcula. Si salen iguales, es solución.",
          },
        ],
      },
    },
    {
      title: "Reto: el peso de la caja",
      done: result?.ok === true,
      tutor: {
        say: ["La balanza muestra 2x + 5 = 17. Cambia el peso de cada caja hasta que quede equilibrada."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "Las dos cajas tienen que pesar 17 − 5 = 12 entre las dos.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-39"
      title="Ecuaciones"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ¿para qué valores?">Ecuación o identidad</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Ecuación:</strong> solo se cumple para algunos valores.
                    </p>
                    <Formula tex="3x - 4 = 8 \quad\text{solo si } x = 4" />
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Identidad:</strong> se cumple siempre.
                    </p>
                    <Formula tex="6x - 4x = 2x \quad\text{para todo } x" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Valores de x que cumplen cada igualdad">
                    {[0, 1, 2, 3, 4, 5, 6].map((v, i) => {
                      const eq = 3 * v - 4 === 8;
                      return (
                        <g key={v}>
                          <text x={70 + i * 55} y={60} textAnchor="middle" fontSize={16} fill={C.muted}>
                            x = {v}
                          </text>
                          <circle cx={70 + i * 55} cy={110} r={14} fill={eq ? C.tangent : "#fffef7"} stroke={eq ? C.tangent : C.derivative} strokeWidth={2} />
                          {beat >= 1 && <circle cx={70 + i * 55} cy={200} r={14} fill={C.tangent} stroke={C.tangent} strokeWidth={2} />}
                        </g>
                      );
                    })}
                    <text x={30} y={115} textAnchor="end" fontSize={13} fill={C.ink}>
                      ec.
                    </text>
                    {beat >= 1 && (
                      <text x={30} y={205} textAnchor="end" fontSize={13} fill={C.ink}>
                        id.
                      </text>
                    )}
                  </svg>
                  <p className="nb-caption">Verde: valores para los que la igualdad se cumple.</p>
                </div>
              </div>
            </>
          );
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · nombres">Las piezas de una ecuación</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      A la izquierda del igual, el <strong>primer miembro</strong>; a la derecha, el <strong>segundo</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      Cada sumando es un <strong>término</strong>. La letra es la <strong>incógnita</strong>.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Note tone="green">En la balanza: cada miembro es un plato.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Partes de la ecuación 3x + 2 = 14">
                    <text x={118} y={150} textAnchor="middle" fontSize={44} fill={C.ink}>
                      3
                    </text>
                    <text x={148} y={150} textAnchor="middle" fontSize={44} fontStyle="italic" fill={beat >= 1 ? C.point : C.ink}>
                      x
                    </text>
                    <text x={208} y={150} textAnchor="middle" fontSize={44} fill={C.ink}>
                      + 2
                    </text>
                    <text x={274} y={150} textAnchor="middle" fontSize={44} fill={C.ink}>
                      =
                    </text>
                    <text x={338} y={150} textAnchor="middle" fontSize={44} fill={C.ink}>
                      14
                    </text>
                    {beat >= 0 && (
                      <>
                        <path d="M98,170 H246" stroke={C.curve} strokeWidth={3} />
                        <text x={172} y={196} textAnchor="middle" fontSize={15} fill={C.curve}>
                          1.er miembro
                        </text>
                        <path d="M306,170 H370" stroke={C.secant} strokeWidth={3} />
                        <text x={338} y={196} textAnchor="middle" fontSize={15} fill={C.secant}>
                          2.º miembro
                        </text>
                      </>
                    )}
                    {beat >= 1 && (
                      <>
                        <path d="M148,96 L148,112" stroke={C.point} strokeWidth={2} />
                        <text x={148} y={86} textAnchor="middle" fontSize={15} fill={C.point}>
                          incógnita
                        </text>
                        <text x={240} y={250} textAnchor="middle" fontSize={15} fill={C.muted}>
                          términos: 3x, 2 y 14
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const eq: Eq = { l: { x: 3, u: 2 }, r: { x: 0, u: 14 } };
          const x = beat === 0 ? 3 : 4;
          return (
            <>
              <PageHeading eyebrow="Explicar · equilibrar">La solución</PageHeading>
              <div className="nb-columns">
                <div>
                  <p className="nb-lead">3x + 2 = 14</p>
                  <Reveal at={0} beat={beat}>
                    <p>Si cada caja pesa 3: 3 · 3 + 2 = 11. La izquierda pesa menos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Si pesa 4: 3 · 4 + 2 = 14. Equilibrio.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <Formula tex="x = 4" />
                    <Note tone="green">La solución es el valor que hace iguales los dos miembros.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Balanza con 3x + 2 y 14">
                    <Scale eq={eq} tilt={tiltFor(eq, x)} label={String(x)} />
                  </svg>
                  <p className="nb-caption">Cada caja lleva escrito lo que pesa.</p>
                </div>
              </div>
            </>
          );
        }
        const x = state.x;
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">El peso de la caja</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">La balanza es 2x + 5 = 17. Arrastra P para cambiar lo que pesa cada caja hasta equilibrarla.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: balanza 2x + 5 = 17">
                  <Scale eq={RETO} tilt={tiltFor(RETO, x)} label={String(x)} boxColor={solved ? C.tangent : C.point} />
                  <line x1={60} x2={420} y1={20} y2={20} stroke={C.muted} />
                  {Array.from({ length: 11 }, (_, k) => (
                    <g key={k}>
                      <line x1={60 + k * 36} x2={60 + k * 36} y1={15} y2={25} stroke={C.muted} />
                      <text x={60 + k * 36} y={40} textAnchor="middle" fontSize={11} fill={C.muted}>
                        {k}
                      </text>
                    </g>
                  ))}
                  <text x={60 + x * 36} y={56} textAnchor="middle" fontSize={13} fontWeight={600} fill={C.point} pointerEvents="none">
                    P
                  </text>
                  <DraggablePoint
                    x={60 + x * 36}
                    y={20}
                    label="P"
                    color={C.point}
                    step={36}
                    onMove={(px) => {
                      const v = Math.max(0, Math.min(10, Math.round((px - 60) / 36)));
                      setState((s) => ({ ...s, x: v, checked: false }));
                    }}
                  />
                </svg>
                <p className="nb-caption">Arriba, la escala del peso de cada caja.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
