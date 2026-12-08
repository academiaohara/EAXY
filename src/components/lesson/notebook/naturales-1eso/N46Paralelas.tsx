"use client";

import type { ReactNode } from "react";
import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback } from "../derivadas-1bach/shared";
import { AngleArc, polar } from "./geo";

const THETA = 65;
/** Los ocho ángulos: [cruce (0 arriba, 1 abajo), desde, hasta]. */
export const SECTORS: [number, number, number][] = [
  [0, 0, THETA],
  [0, THETA, 180],
  [0, 180, 180 + THETA],
  [0, 180 + THETA, 360],
  [1, 0, THETA],
  [1, THETA, 180],
  [1, 180, 180 + THETA],
  [1, 180 + THETA, 360],
];
/** Los que miden 65°. El 0 es el dato. */
export const EQUAL = [0, 2, 4, 6];

type State = { on: boolean[]; checked: boolean };
const INITIAL: State = { on: SECTORS.map((_, i) => i === 0), checked: false };
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const on = Array.isArray(s.on) && s.on.length === 8 ? s.on.map((v, i) => i === 0 || v === true) : INITIAL.on;
  return { on, checked: s.checked === true };
};

export function checkEqualAngles(on: boolean[]) {
  const wrong = on.map((v, i) => (v && !EQUAL.includes(i) ? i : -1)).filter((i) => i >= 0);
  const missing = EQUAL.filter((i) => !on[i]);
  if (!wrong.length && !missing.length)
    return { ok: true, message: "Conseguido: el opuesto por el vértice, el correspondiente y el alterno interno miden 65°. Los otros cuatro, 115°." };
  if (wrong.length) return { ok: false, message: `Has marcado ${wrong.length === 1 ? "un ángulo" : `${wrong.length} ángulos`} de 115°: son los suplementarios de 65°.` };
  return { ok: false, message: `Te ${missing.length === 1 ? "falta uno" : `faltan ${missing.length}`}. Hay cuatro ángulos de 65° en total.` };
}

/** Las dos paralelas y la secante. */
function Figure({
  sectors,
}: {
  sectors: (i: number, cx: number, cy: number, from: number, to: number) => ReactNode;
}) {
  const y1 = 110,
    y2 = 230;
  const x1 = 200,
    x2 = Math.round((x1 - (y2 - y1) / Math.tan((THETA * Math.PI) / 180)) * 100) / 100;
  const [ax, ay] = polar(x1, y1, 105, THETA);
  const [bx, by] = polar(x2, y2, 85, THETA + 180);
  return (
    <g>
      <line x1={20} x2={460} y1={y1} y2={y1} stroke={C.curve} strokeWidth={2.4} />
      <line x1={20} x2={460} y1={y2} y2={y2} stroke={C.curve} strokeWidth={2.4} />
      <text x={30} y={y1 - 10} fontSize={15} fontStyle="italic" fill={C.curve}>
        r
      </text>
      <text x={30} y={y2 - 10} fontSize={15} fontStyle="italic" fill={C.curve}>
        s
      </text>
      <line x1={ax} y1={ay} x2={bx} y2={by} stroke={C.ink} strokeWidth={2.4} />
      <text x={ax + 10} y={ay + 14} fontSize={15} fontStyle="italic" fill={C.ink}>
        t
      </text>
      {SECTORS.map(([k, from, to], i) => sectors(i, k === 0 ? x1 : x2, k === 0 ? y1 : y2, from, to))}
    </g>
  );
}

export default function N46Paralelas() {
  const [state, setState] = useNotebookState("n1e-46", INITIAL, validate);
  const result = state.checked ? checkEqualAngles(state.on) : null;

  const pages: NotebookPage[] = [
    {
      title: "Una secante corta a dos paralelas",
      beats: 3,
      tutor: {
        say: ["Una recta que corta a dos paralelas forma ocho ángulos. Solo hay dos medidas distintas."],
        doubts: [
          {
            id: "porque",
            label: "¿Por qué se repiten?",
            message: "La secante corta a r y a s con la misma inclinación, porque r y s son paralelas.",
          },
        ],
      },
    },
    {
      title: "Correspondientes y alternos",
      beats: 3,
      tutor: {
        say: ["Correspondientes: en la misma posición en cada cruce. Alternos internos: entre las paralelas, a lados distintos de la secante."],
        doubts: [
          {
            id: "suman",
            label: "¿Y los que no son iguales?",
            message: "Suman 180°: son suplementarios.",
          },
        ],
      },
    },
    {
      title: "Reto: todos los de 65°",
      done: result?.ok === true,
      tutor: {
        say: ["Uno de los ángulos mide 65°. Pulsa todos los demás ángulos que también miden 65°."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "En cada cruce hay dos de 65° (opuestos por el vértice) y dos de 115°.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-46"
      title="Ángulos entre paralelas"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0)
          return (
            <>
              <PageHeading eyebrow="Explicar · ocho ángulos">Una secante corta a dos paralelas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>r y s son paralelas. La secante t las corta a las dos.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>En cada cruce hay cuatro ángulos: dos de 65° y dos de 115°.</p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>El otro cruce es una copia: t corta a s con la misma inclinación.</p>
                    <Note tone="green">65° + 115° = 180°.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Dos paralelas cortadas por una secante">
                    <Figure
                      sectors={(i, cx, cy, from, to) =>
                        (i < 4 && beat >= 1) || (i >= 4 && beat >= 2) ? (
                          <AngleArc key={i} x={cx} y={cy} from={from} to={to} r={30} color={to - from === THETA ? C.secant : C.point} label={to - from === THETA ? "65°" : "115°"} />
                        ) : null
                      }
                    />
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 1) {
          const lit = beat === 0 ? [0, 4] : beat === 1 ? [2, 4] : [1, 4];
          return (
            <>
              <PageHeading eyebrow="Explicar · parejas">Correspondientes y alternos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      <strong>Correspondientes:</strong> la misma posición en cada cruce. Son iguales.
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      <strong>Alternos internos:</strong> entre r y s, uno a cada lado de t. Son iguales.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>Un ángulo de 115° y uno de 65° de distinto cruce: suman 180°.</p>
                    <Note tone="green">Ángulos con lados paralelos: o son iguales o suman 180°.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Parejas de ángulos entre paralelas">
                    <Figure
                      sectors={(i, cx, cy, from, to) =>
                        lit.includes(i) ? <AngleArc key={i} x={cx} y={cy} from={from} to={to} r={32} color={to - from === THETA ? C.secant : C.point} label={`${to - from}°`} /> : null
                      }
                    />
                  </svg>
                </div>
              </div>
            </>
          );
        }
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Todos los de 65°</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">El ángulo marcado mide 65°. Pulsa los otros ángulos que también miden 65°.</p>
                <p className="nb-caption">Pulsar un ángulo lo marca o lo desmarca.</p>
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: ángulos entre paralelas">
                  <g data-notebook-interactive>
                    <Figure
                      sectors={(i, cx, cy, from, to) => {
                        const on = state.on[i];
                        const [sx, sy] = polar(cx, cy, 44, from);
                        const [ex, ey] = polar(cx, cy, 44, to);
                        const large = to - from > 180 ? 1 : 0;
                        return (
                          <path
                            key={i}
                            role="button"
                            aria-label={`Ángulo ${i + 1}`}
                            aria-pressed={on}
                            tabIndex={i === 0 ? -1 : 0}
                            d={`M${cx},${cy} L${sx},${sy} A44,44 0 ${large} 0 ${ex},${ey} Z`}
                            fill={on ? (i === 0 ? `${C.secant}88` : solved ? `${C.tangent}88` : `${C.point}66`) : "#264e820c"}
                            stroke={on ? (i === 0 ? C.secant : solved ? C.tangent : C.point) : "#264e8233"}
                            style={{ cursor: i === 0 ? "default" : "pointer" }}
                            onClick={() => i !== 0 && setState((s) => ({ on: s.on.map((v, j) => (j === i ? !v : v)), checked: false }))}
                            onKeyDown={(e) => {
                              if (i !== 0 && (e.key === "Enter" || e.key === " ")) {
                                e.preventDefault();
                                setState((s) => ({ on: s.on.map((v, j) => (j === i ? !v : v)), checked: false }));
                              }
                            }}
                          />
                        );
                      }}
                    />
                  </g>
                  <text x={268} y={88} fontSize={14} fontWeight={600} fill={C.secant}>
                    65°
                  </text>
                </svg>
                <p className="nb-caption">Naranja: el dato. Morado: los que has marcado.</p>
              </div>
            </div>
          </>
        );
      }}
    </Notebook>
  );
}
