"use client";

import { Notebook, Reveal, type NotebookPage } from "../notebook";
import { DraggablePoint, Formula, Note, PageHeading } from "../primitives";
import { useNotebookState } from "../state";
import { C } from "../kit";
import { Feedback, num } from "../derivadas-1bach/shared";
import { Dot } from "./geo";
import { Axes, pair, plane } from "./graficas";

/** Plano de las explicaciones: x de −6 a 6, y de −4 a 4. */
const E = { ux: 30, ox: 240, oy: 170 };
const ep = plane(E.ux, E.ux, E.ox, E.oy);
const ETX = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];
const ETY = [-4, -3, -2, -1, 1, 2, 3, 4];

/** Plano del reto: x de −7 a 7, y de −5 a 5. */
const R = { ux: 26, ox: 240, oy: 160 };
const rp = plane(R.ux, R.ux, R.ox, R.oy);

type P = [number, number];
const NAMES = ["A", "B", "C"] as const;
export const TARGETS: P[] = [
  [-3, 2],
  [0, -4],
  [5, 0],
];

type State = { pts: P[]; checked: boolean };
const INITIAL: State = {
  pts: [
    [1, 1],
    [2, 2],
    [3, 3],
  ],
  checked: false,
};
const validate = (raw: unknown): State => {
  const s = (raw ?? {}) as Partial<State>;
  const pts =
    Array.isArray(s.pts) && s.pts.length === 3
      ? s.pts.map((p, i) => {
          const q = Array.isArray(p) ? p : [];
          return [Math.round(num(q[0], INITIAL.pts[i]![0], -7, 7)), Math.round(num(q[1], INITIAL.pts[i]![1], -5, 5))] as P;
        })
      : INITIAL.pts;
  return { pts, checked: s.checked === true };
};

/** Reto: colocar A(−3, 2), B(0, −4) y C(5, 0). */
export function checkPoints(pts: P[]) {
  for (let i = 0; i < 3; i++) {
    const [x, y] = pts[i]!,
      [tx, ty] = TARGETS[i]!;
    if (x === tx && y === ty) continue;
    if (x === ty && y === tx) return { ok: false, message: `${NAMES[i]} está en ${pair(x, y)}: has cambiado el orden. Primero va la x, después la y.` };
    return { ok: false, message: `${NAMES[i]} está en ${pair(x, y)}, no en ${pair(tx, ty)}.` };
  }
  return { ok: true, message: "Conseguido: A en el segundo cuadrante, B sobre el eje Y y C sobre el eje X." };
}

export default function N61Coordenadas() {
  const [state, setState] = useNotebookState("n1e-61", INITIAL, validate);
  const result = state.checked ? checkPoints(state.pts) : null;

  const pages: NotebookPage[] = [
    {
      title: "Descartes y el plano",
      beats: 2,
      tutor: {
        say: ["Como en un tablero, cada punto del plano se localiza con dos números."],
        doubts: [
          {
            id: "para",
            label: "¿Para qué sirve?",
            message: "Con números, la geometría se puede tratar con álgebra: rectas, distancias y figuras se calculan.",
          },
        ],
      },
    },
    {
      title: "Ejes y origen",
      beats: 3,
      tutor: {
        say: ["Desde el origen: primero se avanza en horizontal (la x), después en vertical (la y)."],
        doubts: [
          {
            id: "nombres",
            label: "¿Abscisa y ordenada?",
            message: "La abscisa es la primera coordenada, la x. La ordenada es la segunda, la y.",
          },
        ],
      },
    },
    {
      title: "Cuadrantes y signos",
      beats: 2,
      tutor: {
        say: ["Los ejes parten el plano en cuatro cuadrantes. Los signos de x e y dicen en cuál está el punto."],
        doubts: [
          {
            id: "orden",
            label: "¿En qué orden se numeran?",
            message: "Del I al IV en sentido contrario a las agujas del reloj, empezando arriba a la derecha.",
          },
        ],
      },
    },
    {
      title: "Intercambiar coordenadas",
      beats: 2,
      tutor: {
        say: ["(4, 1) y (1, 4) son puntos distintos: el orden importa."],
        doubts: [
          {
            id: "igual",
            label: "¿Alguno no cambia?",
            message: "Los que tienen las dos coordenadas iguales, como (2, 2): están en la diagonal.",
          },
        ],
      },
    },
    {
      title: "Reto: coloca los puntos",
      done: result?.ok === true,
      tutor: {
        say: ["Arrastra A, B y C a sus coordenadas."],
        doubts: [
          {
            id: "pista",
            label: "Dame una pista",
            message: "B tiene x = 0: está sobre el eje Y. C tiene y = 0: está sobre el eje X.",
          },
        ],
      },
    },
  ];

  return (
    <Notebook
      lessonId="n1e-61"
      title="Coordenadas cartesianas"
      level="1.º de ESO"
      pages={pages}
      onReset={() => setState(INITIAL)}
    >
      {(page, beat) => {
        if (page === 0) {
          const cols = ["a", "b", "c", "d", "e"];
          const s = 34,
            bx = 50,
            by = 60;
          const mp = plane(26, 26, 300, 220);
          return (
            <>
              <PageHeading eyebrow="Explicar · dos números para cada punto">Descartes y el plano</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>En un tablero, una casilla se nombra con columna y fila: c3.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      En el siglo XVII, <strong>Descartes</strong> hizo lo mismo con los puntos del plano: dos números, sus <strong>coordenadas cartesianas</strong>.
                    </p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Tablero con la casilla c3 y plano con el punto (3, 2)">
                    {cols.map((c, i) =>
                      [0, 1, 2, 3, 4].map((j) => (
                        <rect
                          key={`${c}${j}`}
                          x={bx + i * s}
                          y={by + (4 - j) * s}
                          width={s}
                          height={s}
                          fill={i === 2 && j === 2 ? `${C.secant}88` : (i + j) % 2 ? "#fffef7" : `${C.curve}22`}
                          stroke={C.muted}
                          strokeWidth={1}
                        />
                      )),
                    )}
                    {cols.map((c, i) => (
                      <text key={c} x={bx + i * s + s / 2} y={by + 5 * s + 18} textAnchor="middle" fontSize={13} fill={C.ink}>
                        {c}
                      </text>
                    ))}
                    {[1, 2, 3, 4, 5].map((n) => (
                      <text key={n} x={bx - 10} y={by + (5 - n) * s + s / 2 + 5} textAnchor="end" fontSize={13} fill={C.ink}>
                        {n}
                      </text>
                    ))}
                    {beat >= 1 && (
                      <>
                        <Axes ux={26} ox={300} oy={220} x0={0} x1={5} y0={0} y1={5} xTicks={[1, 2, 3, 4, 5]} yTicks={[1, 2, 3, 4, 5]} />
                        <circle cx={mp.px(3)} cy={mp.py(2)} r={6} fill={C.secant} />
                        <text x={mp.px(3) + 10} y={mp.py(2) - 8} fontSize={14} fill={C.secant}>
                          (3, 2)
                        </text>
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 1)
          return (
            <>
              <PageHeading eyebrow="Explicar · primero x, después y">Ejes y origen</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>
                      Dos rectas perpendiculares: el <strong>eje X</strong> (horizontal) y el <strong>eje Y</strong> (vertical). Se cortan en el{" "}
                      <strong>origen</strong> O = (0, 0).
                    </p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>
                      La <strong>abscisa</strong> x = 4: cuatro unidades a la derecha.
                    </p>
                  </Reveal>
                  <Reveal at={2} beat={beat}>
                    <p>
                      La <strong>ordenada</strong> y = 3: tres hacia arriba.
                    </p>
                    <Formula tex="P = (4,\, 3)" />
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Plano cartesiano con el punto (4, 3)">
                    <Axes ux={E.ux} ox={E.ox} oy={E.oy} x0={-6} x1={6} y0={-4} y1={4} xTicks={ETX} yTicks={ETY} xLabel="X" yLabel="Y" />
                    <Dot x={ep.px(0)} y={ep.py(0)} name="O" dx={-18} dy={18} />
                    {beat >= 1 && <line x1={ep.px(0)} x2={ep.px(4)} y1={ep.py(0)} y2={ep.py(0)} stroke={C.secant} strokeWidth={4} />}
                    {beat >= 2 && (
                      <>
                        <line x1={ep.px(4)} x2={ep.px(4)} y1={ep.py(0)} y2={ep.py(3)} stroke={C.derivative} strokeWidth={4} />
                        <Dot x={ep.px(4)} y={ep.py(3)} name="P(4, 3)" color={C.point} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        if (page === 2) {
          const q = [
            { n: "I", s: "(+, +)", x: 3, y: 2.5 },
            { n: "II", s: "(−, +)", x: -3, y: 2.5 },
            { n: "III", s: "(−, −)", x: -3, y: -2.5 },
            { n: "IV", s: "(+, −)", x: 3, y: -2.5 },
          ];
          return (
            <>
              <PageHeading eyebrow="Explicar · los signos">Cuadrantes y signos</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>Los ejes dividen el plano en cuatro cuadrantes. El signo de cada coordenada dice a qué lado del eje está el punto.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <Note tone="green">Sobre el eje Y, x = 0. Sobre el eje X, y = 0. Esos puntos no están en ningún cuadrante.</Note>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los cuatro cuadrantes con sus signos">
                    <rect x={ep.px(0)} y={ep.py(4)} width={6 * E.ux} height={4 * E.ux} fill={`${C.curve}18`} />
                    <rect x={ep.px(-6)} y={ep.py(0)} width={6 * E.ux} height={4 * E.ux} fill={`${C.curve}18`} />
                    <Axes ux={E.ux} ox={E.ox} oy={E.oy} x0={-6} x1={6} y0={-4} y1={4} xLabel="X" yLabel="Y" />
                    {q.map((c) => (
                      <g key={c.n}>
                        <text x={ep.px(c.x)} y={ep.py(c.y)} textAnchor="middle" fontSize={20} fontWeight={600} fill={C.curve}>
                          {c.n}
                        </text>
                        <text x={ep.px(c.x)} y={ep.py(c.y) + 22} textAnchor="middle" fontSize={15} fill={C.ink}>
                          {c.s}
                        </text>
                      </g>
                    ))}
                    {beat >= 1 && (
                      <>
                        <Dot x={ep.px(0)} y={ep.py(3)} name="(0, 3)" color={C.point} />
                        <Dot x={ep.px(-5)} y={ep.py(0)} name="(−5, 0)" color={C.point} dx={-10} dy={-12} />
                      </>
                    )}
                  </svg>
                </div>
              </div>
            </>
          );
        }
        if (page === 3)
          return (
            <>
              <PageHeading eyebrow="Explicar · el orden importa">Intercambiar coordenadas</PageHeading>
              <div className="nb-columns">
                <div>
                  <Reveal at={0} beat={beat}>
                    <p>(4, 1) y (1, 4) tienen los mismos números, pero son puntos distintos: uno es el reflejo del otro en la diagonal.</p>
                  </Reveal>
                  <Reveal at={1} beat={beat}>
                    <p>Solo los puntos de la diagonal, con x = y, no cambian al intercambiar: (2, 2) sigue siendo (2, 2).</p>
                  </Reveal>
                </div>
                <div>
                  <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Los puntos (4, 1) y (1, 4), simétricos respecto a la diagonal">
                    <Axes ux={E.ux} ox={E.ox} oy={E.oy} x0={-6} x1={6} y0={-4} y1={4} xTicks={ETX} yTicks={ETY} xLabel="X" yLabel="Y" />
                    <line x1={ep.px(-4)} y1={ep.py(-4)} x2={ep.px(4.6)} y2={ep.py(4.6)} stroke={C.muted} strokeWidth={1.6} strokeDasharray="6 4" />
                    <Dot x={ep.px(4)} y={ep.py(1)} name="(4, 1)" color={C.secant} />
                    <Dot x={ep.px(1)} y={ep.py(4)} name="(1, 4)" color={C.derivative} />
                    {beat >= 1 && <Dot x={ep.px(2)} y={ep.py(2)} name="(2, 2)" color={C.tangent} />}
                  </svg>
                </div>
              </div>
            </>
          );
        const solved = result?.ok === true;
        return (
          <>
            <PageHeading eyebrow="Tu construcción · sin respuestas escritas">Coloca los puntos</PageHeading>
            <div className="nb-columns">
              <div>
                <p className="nb-lead">Arrastra cada punto a su sitio:</p>
                <Formula tex="A = (-3,\, 2) \qquad B = (0,\, -4) \qquad C = (5,\, 0)" />
                <div className="nb-controls" data-notebook-interactive>
                  <button type="button" onClick={() => setState((s) => ({ ...s, checked: true }))}>
                    Comprobar construcción
                  </button>
                </div>
                <Feedback result={result} />
              </div>
              <div>
                <svg className="nb-graph" viewBox="0 0 480 320" role="img" aria-label="Reto: plano con tres puntos móviles">
                  <Axes
                    ux={R.ux}
                    ox={R.ox}
                    oy={R.oy}
                    x0={-7}
                    x1={7}
                    y0={-5}
                    y1={5}
                    xTicks={[-6, -4, -2, 2, 4, 6]}
                    yTicks={[-4, -2, 2, 4]}
                    xLabel="X"
                    yLabel="Y"
                  />
                  {state.pts.map(([x, y], i) => (
                    <g key={NAMES[i]}>
                      <text x={rp.px(x) + 12} y={rp.py(y) - 10} fontSize={15} fontWeight={600} fill={solved ? C.tangent : C.point} pointerEvents="none">
                        {NAMES[i]}
                      </text>
                      <DraggablePoint
                        x={rp.px(x)}
                        y={rp.py(y)}
                        label={NAMES[i]!}
                        color={solved ? C.tangent : C.point}
                        step={R.ux}
                        onMove={(mx, my) =>
                          setState((s) => ({
                            pts: s.pts.map((p, j) => (j === i ? ([Math.max(-7, Math.min(7, Math.round(rp.unx(mx)))), Math.max(-5, Math.min(5, Math.round(rp.uny(my))))] as P) : p)),
                            checked: false,
                          }))
                        }
                      />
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
